'use strict';
// Bind the same controls to the live page overlay or the restricted-page fallback.
async function bindInspectorControls({root, surface, onPage, dismiss, signal, previewGlass}) {
    const byId = id => root.getElementById(id);
    const inspect = byId('toggle'), edit = byId('toggle-edit');
    const status = byId('message'), slider = byId('glass');
    const modes = Array.from(root.querySelectorAll('input[name="vci-appearance"]'));
    const formats = Array.from(root.querySelectorAll('.seg button[data-format]'));
    const defaults = {appearance:'system', colorFormat:'hex', boxModelOverlay:true, glassTransparency:60, edgeRefraction:true};
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let current = {...defaults}, tabId = null;
    function notify(message) {
        status.hidden = !message;
        status.textContent = message || '';
    }
    function theme() {
        const appearance = ['light','dark'].includes(current.appearance) ? current.appearance : 'system';
        surface.dataset.theme = appearance==='system' ? (media.matches?'dark':'light') : appearance;
        for(const radio of modes) radio.checked = radio.value === appearance;
    }
    function transparency(value) {
        const percent = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 60;
        slider.value = String(percent);
        slider.style.setProperty('--fill',percent+'%');
        slider.setAttribute('aria-valuetext', percent+'% transparent');
        byId('glass-value').textContent = percent+'%';
        surface.style.setProperty('--transmission',String(percent/100),'important');
        surface.dataset.vciClarity=percent===100?'clear':percent>70?'high':'normal';
        previewGlass(percent,current.edgeRefraction);
    }
    function apply(changes) {
        Object.assign(current,changes);
        if(!formats.some(button=>button.dataset.format===current.colorFormat))current.colorFormat=defaults.colorFormat;
        if('appearance' in changes) theme();
        if('edgeRefraction' in changes) byId('edge-refraction').checked=current.edgeRefraction!==false;
        if('glassTransparency' in changes || 'edgeRefraction' in changes) transparency(current.glassTransparency);
        if('colorFormat' in changes) for(const button of formats) {
            button.setAttribute('aria-checked',String(button.dataset.format === current.colorFormat));
            button.tabIndex = button.dataset.format === current.colorFormat ? 0 : -1;
        }
        if('boxModelOverlay' in changes) byId('box-overlay').checked=!!current.boxModelOverlay;
    }
    function storageUpdated(changes,area) {
        if (area!=='sync'||signal.aborted) return;
        const fields={};
        for (const key of Object.keys(defaults)) if (key in changes) fields[key]=changes[key].newValue??defaults[key];
        apply(fields);
    }
    function save(field, value) {
        const before=current[field];
        apply({[field]:value});
        chrome.storage.sync.set({[field]:value}).catch(()=>{
            if(current[field]===value) apply({[field]:before});
            notify('Could not save this setting. Try again.');
        });
    }
    function send(type,extra={}) {
        return chrome.runtime.sendMessage({type,tabId,...extra});
    }
    function showState(state) {
        if(!state || state.ok===false) throw new Error('No page state');
        inspect.disabled=edit.disabled=!state.inspectable;
        for(const [button,mode,idle,stop] of [[inspect,'inspect','Inspect','Stop inspecting'],[edit,'edit','Edit styles','Stop editing']]) {
            const running=state.active&&state.mode===mode;
            button.querySelector('.lbl').textContent=running?stop:idle;
            button.classList.toggle('stop',!!running);
        }
        if (!state.inspectable) notify(state.reason || 'Chrome blocks the inspector on this page. You can still change settings.');
        const page=state.page;
        byId('page-block').hidden=!page;
        if(!page) return;
        const panel=byId('detected');
        panel.textContent='';
        const badge=(caption,kind,evidence=[])=>{
            const tag=document.createElement('span');
            tag.className='tag '+kind;
            tag.textContent=caption;
            tag.title=evidence.join('\n');
            panel.appendChild(tag);
        };
        const framework=page.detection;
        if(framework?.detected) badge('Tailwind'+(framework.version&&framework.version!=='unknown'?' '+framework.version:''),'tw',framework.evidence);
        if(framework?.bootstrap) badge('Bootstrap','bs',framework.bootstrapEvidence);
        if(!framework?.detected&&!framework?.bootstrap) badge('Custom CSS','none');
        byId('pins').textContent=String(page.pins);
        byId('edits').textContent=String(page.edits??0);
        byId('reset-edits').hidden=!page.edits;
        byId('close-pins').hidden=!page.pins;
        const {width,height,dpr}=page.viewport;
        byId('viewport').textContent=width+' × '+height+' @'+dpr+'x';
    }
    async function refresh() {
        if(tabId==null || signal.aborted)return;
        try {showState(await send('popup:getState'))}
        catch {notify('Could not read this page. Reload the tab and try again.')}
    }
    async function toggle(mode) {
        if(tabId==null || inspect.disabled || edit.disabled) return;
        inspect.disabled=edit.disabled=true;
        notify('');
        try {
            const result=await send('popup:toggle',{mode});
            if(!result?.ok) notify(result?.error||'Could not start the inspector.');
            else if(result.active) {dismiss();return}
        } catch {notify('Could not start the inspector. Reload the page.')}
        await refresh();
    }

    byId('dismiss').addEventListener('click',dismiss);
    byId('version').textContent='v'+chrome.runtime.getManifest().version;
    const context=onPage ? send('menu:context') : Promise.all([
        chrome.tabs.query({active:true,currentWindow:true}),
        chrome.commands.getAll().catch(()=>[])
    ]).then(([[tab],commands])=>({tabId:tab?.id,url:tab?.url,commands}));
    const [settings,info]=await Promise.all([chrome.storage.sync.get(defaults).catch(()=>defaults),context]);
    if(signal.aborted)return;
    apply({...defaults,...settings});
    media.addEventListener('change',theme,{signal});
    chrome.storage.onChanged.addListener(storageUpdated);
    signal.addEventListener('abort',()=>{try{chrome.storage.onChanged.removeListener(storageUpdated)}catch{}},{once:true});
    tabId=info?.tabId;
    try {
        const url=new URL(onPage?location.href:info.url);
        byId('host').textContent=url.host || url.protocol;
    }catch{byId('host').textContent='Current tab'}
    const shortcut=command=>info?.commands?.find(c=>c.name===command)?.shortcut||'Not set';
    byId('shortcut').textContent=shortcut('toggle-inspect');
    byId('shortcut-edit').textContent=shortcut('toggle-edit');
    byId('edit-shortcut').addEventListener('click',event=>{
        event.preventDefault();
        if(onPage) void send('menu:shortcuts');
        else chrome.tabs.create({url:'chrome://extensions/shortcuts'});
        dismiss();
    });
    byId('vci-appearance').addEventListener('change',event=>{
        if(modes.includes(event.target)&&event.target.checked) save('appearance',event.target.value);
    });
    slider.addEventListener('input',()=>transparency(Number(slider.value)));
    slider.addEventListener('change',()=>save('glassTransparency',Number(slider.value)));
    for (const [index,button] of formats.entries()) {
        button.addEventListener('click',()=>save('colorFormat',button.dataset.format));
        button.addEventListener('keydown',event=>{
            if(event.altKey || event.ctrlKey || event.metaKey) return;
            const n=formats.length;
            const to={ArrowRight:(index+1)%n,ArrowDown:(index+1)%n,
                ArrowLeft:(index+n-1)%n,ArrowUp:(index+n-1)%n,Home:0,End:n-1}[event.key];
            if(!Number.isInteger(to))return;
            event.preventDefault();
            formats[to].focus();
            formats[to].click();
        });
    }
    byId('edge-refraction').addEventListener('change',e=>save('edgeRefraction',e.target.checked));
    byId('box-overlay').addEventListener('change',e=>save('boxModelOverlay',e.target.checked));
    for(const [id,command] of [['close-pins','popup:closePins'],['reset-edits','popup:resetEdits']]) {
        byId(id).addEventListener('click',async()=>{
            try {
                notify('');
                const result=await send(command);
                if(!result?.ok) throw new Error('No response');
                await refresh();
            }catch{notify('Could not complete the action. Reload the page.')}
        });
    }
    const more=byId('more-keys'), keys=byId('extra-keys');
    more.addEventListener('click',()=>{
        keys.hidden=!keys.hidden;
        more.setAttribute('aria-expanded',String(!keys.hidden));
        more.firstChild.nodeValue=keys.hidden?'More keys ':'Fewer keys ';
        if(!keys.hidden)keys.scrollIntoView({block:'nearest'});
    });
    inspect.addEventListener('click',()=>void toggle('inspect'));
    edit.addEventListener('click',()=>void toggle('edit'));
    if(tabId==null) notify('This tab is unavailable.');
    else await refresh();
    return refresh;
}

const lifecycle=new AbortController();
window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});
bindInspectorControls({
    root:document, surface:document.documentElement, onPage:false,
    signal:lifecycle.signal, dismiss:()=>window.close(), previewGlass:()=>{}
}).catch(()=>{
    const msg=document.getElementById('message');
    msg.hidden=false;
    msg.textContent='Could not read settings. Close the menu and try again.';
});
