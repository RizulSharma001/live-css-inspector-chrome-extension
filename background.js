var p = [
    [
        /^(chrome|edge|brave|opera|vivaldi|about|chrome-search|chrome-untrusted|devtools|view-source):/i,
        "Browser pages cannot be inspected by extensions."
    ],
    [
        /^chrome-extension:/i,
        "Extension pages cannot be inspected."
    ],
    [
        /^https:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore)/i,
        "The Chrome Web Store blocks extensions."
    ]
];
function g(e) {
    if (!e) return null;
    for (let [t, n] of p)if (t.test(e)) return n;
    return null;
}
async function r(e, t, n) {
    try {
        let o = n === void 0 ? void 0 : {
            frameId: n
        };
        return await chrome.tabs.sendMessage(e, t, o) ?? null;
    } catch  {
        return null;
    }
}
async function f(e) {
    let t = await r(e, {
        type: "vci:ping"
    }, 0);
    return {
        active: !!t?.active,
        mode: t?.mode ?? "inspect"
    };
}
async function s(e, t, n = "inspect") {
    try {
        await chrome.action.setBadgeText({
            tabId: e,
            text: t ? n === "edit" ? "EDIT" : "ON" : ""
        }), await chrome.action.setBadgeBackgroundColor({
            tabId: e,
            color: n === "edit" ? "#5856d6" : "#0059ee"
        });
    } catch  {}
}
async function m(e) {
    try {
        return await chrome.scripting.executeScript({
            target: {
                tabId: e,
                allFrames: !0
            },
            files: [
                "content.js"
            ]
        }), {
            ok: !0,
            partial: !1
        };
    } catch (t) {
        try {
            return await chrome.scripting.executeScript({
                target: {
                    tabId: e
                },
                files: [
                    "content.js"
                ]
            }), {
                ok: !0,
                partial: !0
            };
        } catch (n) {
            let o = String(n?.message ?? n ?? t), a = "Chrome did not allow the inspector to run on this page.";
            return /file:\/\//.test(o) || /Cannot access contents of url "file/.test(o) ? a = 'To inspect local files, enable "Allow access to file URLs" for this extension in chrome://extensions.' : /Cannot access a chrome|chrome:\/\/|extensions gallery/i.test(o) ? a = "Browser pages cannot be inspected by extensions." : /must request permission|activeTab/i.test(o) && (a = "Click the extension icon or press the shortcut on this tab to grant access, then try again."), {
                ok: !1,
                partial: !1,
                error: a
            };
        }
    }
}
async function l(e, t, n = "inspect") {
    let o = await f(e), a = t ?? !(o.active && o.mode === n), u = !1;
    if (a) {
        let c = await m(e);
        if (!c.ok) return {
            ok: !1,
            active: !1,
            mode: n,
            error: c.error
        };
        u = c.partial;
    }
    await r(e, {
        type: "vci:setActive",
        active: a,
        mode: n
    });
    let i = await f(e);
    await s(e, i.active, i.mode);
    let d = i.active === a && (!a || i.mode === n);
    return {
        ok: d,
        active: i.active,
        mode: i.mode,
        partial: u,
        error: d ? void 0 : "The page did not respond. Reload it and try again."
    };
}
async function h(e) {
    let t;
    try {
        t = (await chrome.tabs.get(e)).url;
    } catch  {}
    let n = g(t);
    if (n) return {
        active: !1,
        mode: "inspect",
        inspectable: !1,
        reason: n,
        page: null
    };
    let o = await r(e, {
        type: "vci:getPageInfo"
    }, 0);
    return {
        active: !!o?.active,
        mode: o?.mode ?? "inspect",
        inspectable: !0,
        page: o
    };
}
chrome.runtime.onInstalled.addListener(()=>{
    chrome.action.setBadgeBackgroundColor({
        color: "#0059ee"
    });
    try {
        chrome.action.setBadgeTextColor?.({
            color: "#ffffff"
        });
    } catch  {}
});
chrome.commands.onCommand.addListener((e, t)=>{
    t?.id !== void 0 && (e === "toggle-inspect" ? l(t.id, void 0, "inspect") : e === "toggle-edit" && l(t.id, void 0, "edit"));
});
chrome.runtime.onMessage.addListener((e, t, n)=>((async ()=>{
        if (t.tab && e?.type?.startsWith("popup:")) {
            if(t.frameId!==0) return {ok:false};
            e={...e, tabId:t.tab.id};
        }
        switch(e?.type){
            case "menu:context":
                if (!t.tab || t.frameId!==0) return null;
                return {tabId:t.tab.id, commands:await chrome.commands.getAll().catch(()=>[])};
            case "menu:shortcuts":
                if (t.tab && t.frameId===0) await chrome.tabs.create({url:"chrome://extensions/shortcuts"});
                return {ok:true};
            case "popup:getState":
                return h(e.tabId);
            case "popup:toggle":
                return l(e.tabId, void 0, e.mode);
            case "popup:resetEdits":
                return await r(e.tabId, {type:"vci:resetEdits"}) ?? {ok:false};
            case "popup:closePins":
                return await r(e.tabId, {type:"vci:closePins"}) ?? {ok:false};
            case "content:stateChanged":
                {
                    let a = t.tab?.id;
                    return a === void 0 ? null : (await r(a, {
                        type: "vci:setActive",
                        active: e.active
                    }), await s(a, e.active), {
                        ok: !0
                    });
                }
            case "content:pageHide":
                return t.tab?.id !== void 0 && t.frameId === 0 && await s(t.tab.id, !1), null;
            case "content:pageShow":
                return t.tab?.id !== void 0 && t.frameId === 0 && await s(t.tab.id, e.active, e.mode), null;
            default:
                return;
        }
    })().then(n, (a)=>n({
            ok: !1,
            error: String(a)
        })), !0));

// Chrome's toolbar calls the extension once. Open the controls in the top document
// so the compositor can sample the current tab behind the glass.
async function openControls(tab) {
    if (tab?.id == null) return;
    try {
        if (g(tab.url)) throw new Error('Protected tab');
        const [entry] = await chrome.scripting.executeScript({
            target: {tabId: tab.id, frameIds: [0]},
            files: ['content.js', 'menu.js'],
            world: 'ISOLATED'
        });
        if (!entry || entry.result?.handled === false) throw new Error('Controls unavailable');
        return;
    } catch {
        // Protected pages and tabs without file access still get extension settings.
        const tabId = tab.id;
        try {
            await chrome.action.setPopup({tabId, popup: 'popup.html'});
            await chrome.action.openPopup({windowId: tab.windowId});
        } catch {
            // Older Chrome may only open the settings view on the next icon click.
            return;
        }
        await chrome.action.setPopup({tabId, popup: ''}).catch(()=>{});
    }
}
chrome.action.onClicked.addListener(tab=>void openControls(tab));

// Only reset a per-tab fallback when navigation starts. No URL access is needed.
chrome.tabs.onUpdated.addListener((tabId,change)=>{
    if (change.status==='loading') chrome.action.setPopup({tabId,popup:''}).catch(()=>{});
});
