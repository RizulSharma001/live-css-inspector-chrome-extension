const vm=require('node:vm');
const fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
const d=read('tests/dom.cjs');
const init=`
const location=new URL('https://dashboard.example.test/weekly');
const saved={},listeners=new Set(),messages=[],controls=[],winEvents=[];
const fake={inspectable:true,active:false,mode:'inspect',page:{edits:1,pins:2,viewport:{width:1486,height:746,dpr:1.25},detection:{detected:true,version:'v3',evidence:[]}}};
const chrome={
 runtime:{
  getManifest:()=>({version:'0.7.4'}),
  sendMessage:async msg=>{
   messages.push(msg);
   if(msg.type==='menu:context')return {tabId:11,commands:[{name:'toggle-inspect',shortcut:'Alt+Shift+I'}]};
   if(msg.type==='popup:toggle')return {ok:true,active:!fake.active};
   if(fake.deny)return {ok:false};
   if(msg.type==='popup:closePins'){fake.page.pins=0;return {ok:true}}
   if(msg.type==='popup:resetEdits'){fake.page.edits=0;return {ok:true}}
   return fake;
  }
 },
 storage:{sync:{get:async defaults=>({...defaults,...saved}),set:async o=>{Object.assign(saved,o);const ev=Object.fromEntries(Object.entries(o).map(([k,newValue])=>[k,{newValue}]));for(const f of listeners)f(ev,'sync');}},
 onChanged:{addListener:f=>listeners.add(f),removeListener:f=>listeners.delete(f)}},
 tabs:{query:async()=>[{id:11,url:'chrome://settings/'}]},commands:{getAll:async()=>[]}
};
const ResizeObserver=class{observe(){} disconnect(){}};
document.addEventListener=()=>{};
window.addEventListener=(key,handler,options)=>winEvents.push({key,handler,options});
const fire=(key,event)=>{for (const rec of winEvents)if(rec.key===key&&!rec.options.signal.aborted)rec.handler(event)};
Node.prototype.showPopover=function(){this.isConnected=true};
Node.prototype.hidePopover=function(){this.isConnected=false};
Node.prototype.getElementById=function(id){return this.all().find(n=>n.id===id)};
Node.prototype.closest=()=>null;
Node.prototype.scrollIntoView=function(){};
const query=Node.prototype.querySelectorAll;
Node.prototype.querySelectorAll=function(sel){
 if(sel==='header'||sel==='main')return this.all().filter(n=>n.tag===sel);
 if(sel==='.seg button[data-format]')return this.all().filter(n=>n.dataset.format);
 if(sel.startsWith('input['))return this.all().filter(n=>n.attrs.name==='vci-appearance');
 return query.call(this,sel);
};
const setAttr=Node.prototype.setAttribute; Node.prototype.setAttribute=function(k,v){setAttr.call(this,k,v);if(['checked','hidden','disabled'].includes(k))this[k]=true};
globalThis.__visualCssInspector__={previewGlass:(value,edge)=>{controls.push(value);edges.push(edge)},pauseHover(){}};
const edges=[];
const tick=()=>new Promise(r=>setImmediate(r));
function openMenu(){return __MENU__}
let count=0;
function check(ok,description){assert.ok(ok,description);count++;console.log('pass',description)}
(async()=>{
 check(openMenu().handled,'invocation handled');
 await tick();
 let menu=globalThis.__vciSurfaceMenu__,host=menu.host,root=host.shadowRoot;
 const $=id=>root.getElementById(id);
 check(host.css['pointer-events']==='none !important'&&root.querySelector('main').attrs.role==='dialog','transparent pass-through host with independent action pane');
 check($('version').textContent==='v0.7.4'&&$('host').textContent==='dashboard.example.test','top tab host and version');
 check($('glass-value').textContent==='60%'&&host.css['--transmission']==='0.6 !important'&&controls.at(-1)===60,'60% default across surfaces');
 check($('toggle').textContent==='Inspect'&&$('toggle-edit').textContent==='Edit styles'&&!$('toggle').disabled,'Inspect and Edit enabled');
 check($('shortcut').textContent==='Alt+Shift+I'&&$('shortcut-edit').textContent==='Not set','shortcut lookup and unset case');
 check($('edits').textContent==='1'&&$('pins').textContent==='2'&&$('viewport').textContent==='1486 × 746 @1.25x'&&$('detected').textContent==='Tailwind v3','live counts, viewport and framework');
 const modes=root.querySelectorAll('input[name="vci-appearance"]');
 check(modes[2].checked&&host.dataset.theme==='light','system appearance');
 media.matches=true;media.onchange();check(host.dataset.theme==='dark','system change');
 modes[0].checked=true;$('vci-appearance').trigger('change',{target:modes[0]});
 check(host.dataset.theme==='light'&&saved.appearance==='light','manual appearance');
 check($('glass').min==='0'&&$('glass').max==='100'&&$('glass').step==='5','full slider range');
 for(let n=0;n<=100;n+=5){
  $('glass').value=String(n);$('glass').trigger('input');
  check($('glass').css['--fill']===n+'%'&&$('glass').attrs['aria-valuetext']===n+'% transparent','track and accessibility '+n);
  check(host.css['--transmission']===String(n/100)+' !important'&&controls.at(-1)===n&&$('glass-value').textContent===n+'%','real-time transparency '+n);
 }
 check(!('glassTransparency' in saved),'no sync writes on every drag');
 $('glass').trigger('change');check(saved.glassTransparency===100,'store chosen value');
 check($('edge-refraction').checked&&edges.at(-1)===true,'edge refraction enabled by default');
 $('edge-refraction').checked=false;$('edge-refraction').trigger('change');
 check(saved.edgeRefraction===false&&controls.at(-1)===100&&edges.at(-1)===false,'flat glass at same transparency');
 $('box-overlay').checked=false;$('box-overlay').trigger('change');
 check(!saved.boxModelOverlay,'overlay switch');
 root.querySelectorAll('.seg button[data-format]')[1].click();check(saved.colorFormat==='rgb','colour format');
 $('more-keys').click();check(!$('extra-keys').hidden,'extra shortcuts');
 $('more-keys').click();check($('extra-keys').hidden,'hide shortcuts');
 const f=root.querySelectorAll('.seg button[data-format]');
 check(f.map(b=>b.tabIndex).join(',')==='-1,0,-1','one tab stop in format group');
 for (const [index,key,wanted] of [[1,'ArrowRight',2],[2,'ArrowRight',0],[0,'ArrowLeft',2],[2,'Home',0],[0,'End',2],[2,'ArrowUp',1],[1,'ArrowDown',2]]) {
   f[index].trigger('keydown',{key});
   check(f[wanted].attrs['aria-checked']==='true'&&root.activeElement===f[wanted]&&saved.colorFormat===f[wanted].dataset.format,'keyboard format '+key+' '+wanted);
 }
 f[2].trigger('keydown',{key:'ArrowLeft',altKey:true});
 check(saved.colorFormat==='hsl','leave modified navigation alone');
 fake.deny=true;$('reset-edits').click();await tick();
 check(!$('message').hidden && !$('reset-edits').hidden,'failed reset remains available and reports error');
 fake.deny=false;
 fake.active=true;$('reset-edits').click();await tick();check($('reset-edits').hidden&&$('toggle').textContent==='Stop inspecting','reset live styles and reflect active mode');
 fake.mode='edit';$('close-pins').click();await tick();check($('close-pins').hidden&&$('toggle-edit').textContent==='Stop editing','close pins while editing');
 const head=root.querySelector('header');
 head.trigger('pointerdown',{pointerId:1,clientX:22,clientY:30,button:0});
 head.trigger('pointermove',{pointerId:1,clientX:-40,clientY:170});
 check(root.querySelector('main').style.left==='8px','drag clamps to visible area');
 const pane=root.querySelector('main');
 head.trigger('pointermove',{pointerId:1,clientX:444,clientY:82});
 head.trigger('lostpointercapture',{pointerId:1});
 const normal=pane.getBoundingClientRect.bind(pane);
 pane.getBoundingClientRect=()=>({width:innerWidth,height:innerHeight,left:0,top:0});
 fire('resize',{});check(pane.style.left==='8px'&&pane.style.top==='8px','fit a temporary size change');
 pane.getBoundingClientRect=normal;
 fire('resize',{});check(pane.style.left==='432px'&&pane.style.top==='62px','recover the preferred position after resize');
 modes[1].checked=true;$('vci-appearance').trigger('change',{target:modes[1]});
 modes[0].checked=true;$('vci-appearance').trigger('change',{target:modes[0]});
 fire('resize',{});check(pane.style.left==='432px'&&pane.style.top==='62px','theme change preserves drag position');
 fire('pointerdown',{composedPath:()=>[host]});check(globalThis.__vciSurfaceMenu__,'inside click retained');
 fire('pointerdown',{composedPath:()=>[]});check(!globalThis.__vciSurfaceMenu__&&listeners.size===0,'outside click and storage cleanup');
 function reopen(){openMenu();menu=globalThis.__vciSurfaceMenu__;host=menu.host;root=host.shadowRoot}
 reopen();await tick();check($('glass-value').textContent==='100%'&&host.dataset.theme==='light','restored appearance and transparency');
 check(!$('edge-refraction').checked&&!edges.at(-1),'restored edge setting');
 $('edge-refraction').checked=true;$('edge-refraction').trigger('change');
 check(saved.edgeRefraction===true&&edges.at(-1)===true,'lens can be re-enabled');
 openMenu();check(!globalThis.__vciSurfaceMenu__,'second toolbar click closes');
 reopen();await tick();fire('keydown',{key:'Escape',preventDefault(){},stopImmediatePropagation(){}});
 check(!globalThis.__vciSurfaceMenu__,'escape closes');
 fake.active=false;reopen();await tick();$('toggle-edit').click();await tick();
 check(!globalThis.__vciSurfaceMenu__&&messages.at(-1).mode==='edit','edit action dismisses menu');
 reopen();await tick();$('toggle').click();await tick();
 check(!globalThis.__vciSurfaceMenu__&&messages.at(-1).mode==='inspect','inspect action dismisses menu');
 reopen();await tick();$('dismiss').click();check(!globalThis.__vciSurfaceMenu__&&listeners.size===0,'close button');
 fake.page=null;fake.inspectable=false;
 document.documentElement=new Node('html');
 root=document.documentElement;
 const preSub=__TREE__;
 function docElement(spec){if(typeof spec==='string')return document.createTextNode(spec);const [tag,attrs,children]=spec;let n=new Node(tag);for(let [k,v] of Object.entries(attrs))n.setAttribute(k,v);for(let s of children)n.appendChild(docElement(s));return n;}
 root.appendChild(docElement(preSub));
 document.querySelectorAll=s=>root.querySelectorAll(s);document.getElementById=$;
 __FALLBACK__
 await tick();
 check($('toggle').disabled&&$('toggle-edit').disabled&&$('page-block').hidden&&!$('message').hidden,'protected page state');
 check($('glass-value').textContent==='100%','protected page settings remain available');
 console.log(count,'control checks passed');
})();
`;
const source=read('menu.js').replace(/^[^\n]*\n/,'');
const tree=source.match(/const tree=(.+);/)[1];
const full=init.replace('__MENU__',()=>source).replace('__TREE__',()=>tree).replace('__FALLBACK__',()=>read('popup.js'));
vm.runInNewContext(d+full,{require,setImmediate,console,URL,AbortController});
