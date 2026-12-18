// Executed only in the isolated world of the selected tab's top frame.
(()=>{
    'use strict';
    const key='__vciSurfaceMenu__';
    const old=globalThis[key];
    if (old) {
        const visible=old.host.isConnected;
        old.dismiss();
        if(visible) return {handled:true};
    }
    const host=document.createElement('div');
    const root=host.attachShadow({mode:'closed'});
    // An extension-owned template made from popup.html at build time. No HTML parsing on the page.
    const tree=["main", {"tabindex": "-1", "aria-label": "Visual CSS Inspector"}, [["header", {}, [["svg", {"class": "mark", "xmlns": "http://www.w3.org/2000/svg", "viewBox": "0 0 64 64", "width": "40", "height": "40", "aria-hidden": "true"}, [["defs", {}, [["linearGradient", {"id": "vciGlassBlue", "x1": "0", "y1": "0", "x2": "0", "y2": "1"}, [["stop", {"stop-color": "#89daff"}, []], ["stop", {"offset": "0.46", "stop-color": "#2087ff"}, []], ["stop", {"offset": "1", "stop-color": "#003aee"}, []]]]]], ["rect", {"x": "2", "y": "2", "width": "60", "height": "60", "rx": "15", "fill": "url(#vciGlassBlue)", "stroke": "#086be3", "stroke-width": "1"}, []], ["rect", {"x": "4", "y": "4", "width": "56", "height": "56", "rx": "13", "fill": "none", "stroke": "white", "stroke-opacity": ".48"}, []], ["path", {"d": "M16 23v-6h6m7 0h5m7 0h5v6m0 7v3M16 30v5m0 6v4h6m7 0h2", "stroke": "#fff", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "3", "fill": "none"}, []], ["path", {"d": "M32 29l19 12-8 2 5 8-4 2-5-8-4 6z", "fill": "#fff", "stroke": "#1358bb", "stroke-width": "1", "stroke-linejoin": "round"}, []]]], ["div", {"class": "title"}, [["h1", {}, ["Visual CSS Inspector"]], ["p", {"id": "host", "class": "muted"}, ["…"]]]], ["span", {"id": "version", "class": "muted ver"}, []], ["button", {"type": "button", "id": "dismiss", "aria-label": "Close inspector menu", "title": "Close (Esc)"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M6 6l12 12M18 6 6 18"}, []]]]]]]], ["section", {"class": "primary-block"}, [["div", {"class": "actions"}, [["button", {"id": "toggle", "type": "button", "class": "primary", "disabled": "disabled"}, [["span", {"class": "ico", "aria-hidden": "true"}, [["svg", {"viewBox": "0 0 24 24", "width": "18", "height": "18"}, [["path", {"d": "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M11 4h2M11 20h2M4 11v2M20 11v2"}, []]]]]], ["span", {"class": "lbl"}, ["Inspect"]]]], ["button", {"id": "toggle-edit", "type": "button", "class": "primary edit", "disabled": "disabled"}, [["span", {"class": "ico", "aria-hidden": "true"}, [["svg", {"viewBox": "0 0 24 24", "width": "18", "height": "18"}, [["path", {"d": "M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16zM13.5 6.5l4 4"}, []]]]]], ["span", {"class": "lbl"}, ["Edit styles"]]]]]], ["p", {"class": "shortcut"}, [["span", {"title": "Shortcut: start or stop inspecting"}, [["kbd", {"id": "shortcut"}, ["Alt+Shift+I"]], ["span", {"class": "vh"}, [" inspect"]]]], ["span", {"title": "Shortcut: start or stop editing"}, [["kbd", {"id": "shortcut-edit"}, ["Alt+Shift+E"]], ["span", {"class": "vh"}, [" edit"]]]], ["a", {"href": "#", "id": "edit-shortcut"}, ["Change"]]]], ["p", {"id": "message", "class": "message", "role": "status", "hidden": ""}, []]]], ["section", {"id": "page-block", "class": "card", "aria-label": "Current page", "hidden": ""}, [["div", {"class": "line"}, [["span", {}, ["Styling detected"]], ["span", {"id": "detected"}, ["…"]]]], ["div", {"class": "line"}, [["span", {}, ["Live style edits"]], ["span", {"class": "val"}, [["b", {"id": "edits"}, ["0"]], ["button", {"id": "reset-edits", "type": "button", "class": "link", "hidden": ""}, ["Reset all"]]]]]], ["div", {"class": "line"}, [["span", {}, ["Pinned elements"]], ["span", {"class": "val"}, [["b", {"id": "pins"}, ["0"]], ["button", {"id": "close-pins", "type": "button", "class": "link", "hidden": ""}, ["Close all"]]]]]], ["div", {"class": "line"}, [["span", {}, ["Viewport"]], ["span", {"id": "viewport"}, ["…"]]]]]], ["h2", {}, ["Settings"]], ["section", {"class": "card settings", "aria-label": "Settings"}, [["div", {"class": "line vci-appearance-row"}, [["span", {"class": "lab", "id": "vci-appearance-label"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17M12 3.5v17"}, []], ["path", {"class": "fill", "d": "M12 3.5a8.5 8.5 0 0 1 0 17z"}, []]]], "Appearance"]], ["div", {"id": "vci-appearance", "role": "radiogroup", "aria-labelledby": "vci-appearance-label"}, [["label", {}, [["input", {"type": "radio", "name": "vci-appearance", "value": "light"}, []], ["span", {}, ["Light"]]]], ["label", {}, [["input", {"type": "radio", "name": "vci-appearance", "value": "dark"}, []], ["span", {}, ["Dark"]]]], ["label", {}, [["input", {"type": "radio", "name": "vci-appearance", "value": "system", "checked": "checked"}, []], ["span", {}, ["System"]]]]]]]], ["label", {"class": "line transparency", "for": "glass"}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["rect", {"x": "3.5", "y": "3.5", "width": "12", "height": "12", "rx": "3"}, []], ["rect", {"x": "8.5", "y": "8.5", "width": "12", "height": "12", "rx": "3"}, []]]], "Transparency"]], ["span", {"class": "slide"}, [["input", {"type": "range", "id": "glass", "aria-label": "Transparency", "min": "0", "max": "100", "step": "5", "value": "60"}, []], ["output", {"id": "glass-value", "for": "glass"}, ["60%"]]]]]], ["label", {"class": "line", "for": "edge-refraction"}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M8 3.5h8c3 0 4.5 1.5 4.5 4.5v8c0 3-1.5 4.5-4.5 4.5H8c-3 0-4.5-1.5-4.5-4.5V8C3.5 5 5 3.5 8 3.5Z"}, []], ["path", {"d": "M7 11c0-3 1-4 4-4m2 10c3 0 4-1 4-4"}, []]]], "Edge refraction"]], ["input", {"id": "edge-refraction", "type": "checkbox", "role": "switch", "checked": "checked"}, []]]], ["div", {"class": "line"}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M12 3.5a8.5 8.5 0 1 0 0 17c1 0 1.6-.7 1.6-1.5 0-.4-.2-.8-.5-1.1-.3-.3-.4-.6-.4-1 0-.9.7-1.5 1.5-1.5h1.9a4.4 4.4 0 0 0 4.4-4.4c0-4.1-3.8-7.5-8.5-7.5z"}, []], ["circle", {"cx": "7.6", "cy": "11.4", "r": "1.1"}, []], ["circle", {"cx": "10.4", "cy": "7.6", "r": "1.1"}, []], ["circle", {"cx": "15", "cy": "7.8", "r": "1.1"}, []]]], "Color format"]], ["div", {"class": "seg", "role": "radiogroup", "aria-label": "Color format"}, [["button", {"type": "button", "role": "radio", "data-format": "hex"}, ["HEX"]], ["button", {"type": "button", "role": "radio", "data-format": "rgb"}, ["RGB"]], ["button", {"type": "button", "role": "radio", "data-format": "hsl"}, ["HSL"]]]]]], ["label", {"class": "line"}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M12 3.5l8.5 4.5-8.5 4.5L3.5 8zM3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"}, []]]], "Box-model overlay", ["span", {"class": "vh"}, [" on hover"]]]], ["input", {"id": "box-overlay", "type": "checkbox", "role": "switch"}, []]]]]], ["div", {"class": "key-heading"}, [["h2", {}, ["While inspecting"]], ["button", {"id": "more-keys", "aria-controls": "extra-keys", "aria-expanded": "false", "type": "button"}, ["More keys ", ["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "m6 9 6 6 6-6"}, []]]]]]]], ["section", {"class": "card keys", "aria-label": "Keys while inspecting"}, [["ul", {}, [["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i pin", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M9 3.5h6M10 3.5v6L7 13.5h10l-3-4v-6M12 13.5v7"}, []]]], "Pin element"]], ["span", {}, [["span", {"class": "vh"}, ["Click or "]], ["kbd", {}, ["P"]]]]]], ["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16zM13.5 6.5l4 4"}, []]]], "Edit styles"]], ["span", {}, [["kbd", {}, ["E"]]]]]], ["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M10 9h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}, []]]], "Copy CSS", ["span", {"class": "vh"}, [" of hovered"]]]], ["span", {}, [["kbd", {}, ["C"]]]]]], ["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M6 6h12v12H6z"}, []]]], "Stop inspecting"]], ["span", {}, [["kbd", {}, ["Esc"]]]]]]]], ["ul", {"id": "extra-keys", "hidden": ""}, [["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M8 9l4-4 4 4M8 15l4 4 4-4"}, []]]], "Parent / first child"]], ["span", {}, [["kbd", {}, ["["]], ["kbd", {}, ["]"]]]]]], ["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M9 8l-4 4 4 4M15 8l4 4-4 4"}, []]]], "Previous / next sibling"]], ["span", {}, [["kbd", {}, ["Alt"]], "+", ["kbd", {}, ["←"]], ["kbd", {}, ["→"]]]]]], ["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M9 13L4 8l5-5M4 8h10.5a5.5 5.5 0 0 1 0 11H11"}, []]]], "Undo / redo edits"]], ["span", {}, [["kbd", {}, ["Ctrl"]], "+", ["kbd", {}, ["Z"]], " / ", ["kbd", {}, ["Ctrl"]], "+", ["kbd", {}, ["Shift"]], "+", ["kbd", {}, ["Z"]]]]]], ["li", {}, [["span", {"class": "lab"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M11 4h2M11 20h2M4 11v2M20 11v2"}, []]]], "Outline every element"]], ["span", {}, [["kbd", {}, ["O"]]]]]]]]]], ["footer", {"class": "muted"}, [["svg", {"class": "i", "viewBox": "0 0 24 24", "aria-hidden": "true"}, [["path", {"d": "M7.5 11V8a4.5 4.5 0 0 1 9 0v3M6 11h12v9.5H6z"}, []]]], "Runs locally in your browser.", ["span", {"class": "vh"}, [" Nothing you inspect leaves your browser."]]]]]];
    function render(spec,svg=false) {
        if(typeof spec==='string')return document.createTextNode(spec);
        const [tag,attrs,children]=spec;
        const vector=svg||tag==='svg';
        const node=vector?document.createElementNS('http://www.w3.org/2000/svg',tag):document.createElement(tag);
        for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value);
        for(const child of children)node.appendChild(render(child,vector));
        return node;
    }
    const css=new CSSStyleSheet();
    css.replaceSync("/* Neutral solid fallback for browser pages and local glass for ordinary tabs. */\n:host {\n  --ui:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;\n  --blue:linear-gradient(164deg,#007aff,#0057ed 65%,#004bdd);\n  --scheme:light;\n  --frame:#f5f5f6;\n  --solid:#f5f5f6;\n  --vci-tint:clamp(0,calc((1 - var(--transmission,.6)) * 7 / 3 / max(.7,var(--transmission,.6))),1);\n  --surface:rgb(255 255 255 / calc(1 - var(--transmission,.6)));\n  --bevel:linear-gradient(154deg,rgb(255 255 255 / calc(0.149020 * var(--vci-tint))) 0%,rgb(255 255 255 / calc(0.000000 * var(--vci-tint))) 32%,rgb(255 255 255 / calc(0.023529 * var(--vci-tint))) 70%,rgb(255 255 255 / calc(0.125490 * var(--vci-tint))) 100%);\n  --filter:blur(calc((15px - 9px * var(--transmission,.6)) * var(--vci-tint))) saturate(calc(1 + .06 * var(--vci-tint))) contrast(calc(1 - .49 * var(--vci-tint))) brightness(calc(1 + .32 * var(--vci-tint)));\n  --shell-edge:#ffffffdb;\n  --shell-shadow:0 0 0 .75px #11111824,0 16px 46px -9px #11111842,0 3px 9px #16161b16,inset 0 1px 1px white,inset 0 0 7px #ffffff6b;\n  --card:rgb(255 255 255 / calc(0.109804 * var(--vci-tint)));\n  --edge:#19191e14;\n  --rule:#1010141c;\n  --divider:#19191d30;\n  --inset:inset 0 1px 0 #ffffff61;\n  --raised:linear-gradient(#ffffffb5,#ffffff73);\n  --lift:inset 0 1px 0 #ffffffe6,0 1px 3px #0000001f,0 0 0 .5px #19191d30;\n  --track:#15151a14;\n  --selected:#fffffff2;\n  --text:#101013;\n  --sub:#232328;\n  --heading:#19191d;\n  --icon:#1558ba;\n  --link:#003fa6;\n  --focus:#004bcd;\n  --edit-text:#352bb1;\n  --edit:linear-gradient(146deg,#ffffffab,#f2f1ff6b);\n  --switch:#5a5a634f;\n  --tag:#084eb2;\n  --tag-bg:#b0d6ff7d;\n  --other:#50219b;\n  --other-bg:#eadfff;\n  --warn:#732c14;\n  --warn-bg:#fff0de;\n  --success:#004a36;\n  --success-bg:#d3fff1;\n  --scroll:#22222a4f;\n}\n:host([data-theme=\"dark\"]) {\n  --scheme:dark;\n  --frame:#242426;\n  --solid:#242426;\n  --vci-tint:clamp(0,calc((1 - var(--transmission,.6)) * 7 / 3 / max(.7,var(--transmission,.6))),1);\n  --surface:rgb(22 22 24 / calc(1 - var(--transmission,.6)));\n  --bevel:linear-gradient(154deg,rgb(255 255 255 / calc(0.047059 * var(--vci-tint))),rgb(255 255 255 / calc(0.000000 * var(--vci-tint))) 39%,rgb(0 0 0 / calc(0.031373 * var(--vci-tint))));\n  --filter:blur(calc((15px - 9px * var(--transmission,.6)) * var(--vci-tint))) saturate(calc(1 + .06 * var(--vci-tint))) brightness(calc(1 - .50 * var(--vci-tint)));\n  --shell-edge:#ffffff56;\n  --shell-shadow:0 0 0 .5px #0000004a,0 16px 46px -9px #10101569,0 3px 9px #0000002b,inset 0 1px 1px #ffffff45,inset 0 0 8px #ffffff13;\n  --card:rgb(11 11 12 / calc(0.125490 * var(--vci-tint)));\n  --edge:#ffffff26;\n  --rule:#ffffff30;\n  --divider:#ffffff55;\n  --inset:inset 0 1px 0 #ffffff0c;\n  --raised:linear-gradient(#ffffff24,#ffffff15);\n  --lift:inset 0 1px 0 #ffffff36,0 1px 3px #00000033,0 0 0 .6px #ffffff42;\n  --track:#00000029;\n  --selected:linear-gradient(#ffffff43,#ffffff31);\n  --text:#fff;\n  --sub:#ececef;\n  --heading:#fff;\n  --icon:#b9dfff;\n  --link:#bde6ff;\n  --focus:#8ed5ff;\n  --edit-text:#fff;\n  --edit:linear-gradient(150deg,#928bed63,#6b60c554);\n  --switch:#ffffff5e;\n  --tag:#abffe8;\n  --tag-bg:#063f3aaa;\n  --other:#f2deff;\n  --other-bg:#392e4e;\n  --warn:#ffdbad;\n  --warn-bg:#483123;\n  --success:#baffde;\n  --success-bg:#1b4038;\n  --scroll:#ffffff60;\n}\n@media (prefers-color-scheme:dark) {\n:host(:not([data-theme])) {\n  --scheme:dark;\n  --frame:#242426;\n  --solid:#242426;\n  --vci-tint:clamp(0,calc((1 - var(--transmission,.6)) * 7 / 3 / max(.7,var(--transmission,.6))),1);\n  --surface:rgb(22 22 24 / calc(1 - var(--transmission,.6)));\n  --bevel:linear-gradient(154deg,rgb(255 255 255 / calc(0.047059 * var(--vci-tint))),rgb(255 255 255 / calc(0.000000 * var(--vci-tint))) 39%,rgb(0 0 0 / calc(0.031373 * var(--vci-tint))));\n  --filter:blur(calc((15px - 9px * var(--transmission,.6)) * var(--vci-tint))) saturate(calc(1 + .06 * var(--vci-tint))) brightness(calc(1 - .50 * var(--vci-tint)));\n  --shell-edge:#ffffff56;\n  --shell-shadow:0 0 0 .5px #0000004a,0 16px 46px -9px #10101569,0 3px 9px #0000002b,inset 0 1px 1px #ffffff45,inset 0 0 8px #ffffff13;\n  --card:rgb(11 11 12 / calc(0.125490 * var(--vci-tint)));\n  --edge:#ffffff26;\n  --rule:#ffffff30;\n  --divider:#ffffff55;\n  --inset:inset 0 1px 0 #ffffff0c;\n  --raised:linear-gradient(#ffffff24,#ffffff15);\n  --lift:inset 0 1px 0 #ffffff36,0 1px 3px #00000033,0 0 0 .6px #ffffff42;\n  --track:#00000029;\n  --selected:linear-gradient(#ffffff43,#ffffff31);\n  --text:#fff;\n  --sub:#ececef;\n  --heading:#fff;\n  --icon:#b9dfff;\n  --link:#bde6ff;\n  --focus:#8ed5ff;\n  --edit-text:#fff;\n  --edit:linear-gradient(150deg,#928bed63,#6b60c554);\n  --switch:#ffffff5e;\n  --tag:#abffe8;\n  --tag-bg:#063f3aaa;\n  --other:#f2deff;\n  --other-bg:#392e4e;\n  --warn:#ffdbad;\n  --warn-bg:#483123;\n  --success:#baffde;\n  --success-bg:#1b4038;\n  --scroll:#ffffff60;\n}\n}\n*,*::before,*::after { box-sizing: border-box; }\n[hidden] { display:none !important; }\nmain {\n  display:grid; grid-template-columns:minmax(0,1fr); grid-auto-rows:max-content; gap:8px;\n  max-height:594px; overflow:auto; overscroll-behavior:contain;\n  padding:10px 12px 12px; border:1px solid var(--shell-edge); border-radius:17px;\n  background:var(--solid);\n  box-shadow:var(--shell-shadow); scrollbar-width:thin; scrollbar-color:var(--scroll) transparent;\n}\nmain:has(#page-block:not([hidden])) { min-height:554px; align-content:space-between; padding-block:13px 17px; }\n#page-block .line,main .keys li { min-height:25px; }\nmain .settings .line { min-height:30px; }\nmain::-webkit-scrollbar { width:5px; }\nmain::-webkit-scrollbar-thumb { background:var(--scroll); border-radius:5px; }\nh1,h2,p,ul { margin:0; }\n.vh { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }\nbutton,a,input { font:inherit; color:inherit; margin:0; padding:0; cursor:pointer; }\nbutton { appearance:none; border:none; background:none; transition:filter 120ms,box-shadow 120ms; }\n:focus-visible { outline:2px solid var(--focus); outline-offset:2px; }\nsvg.i,.ico svg { fill:none; stroke:currentColor; stroke-width:1.75; stroke-linejoin:round; stroke-linecap:round; flex:none; }\nsvg.i { width:16px; height:16px; }\nsvg.i circle,.i .fill { fill:currentColor; stroke:none; }\nsvg.pin { transform:rotate(18deg); }\n.muted { color:var(--sub); }\nheader,.actions,.lab,.val,.shortcut,.line,.keys li,.key-heading,footer { display:flex; align-items:center; }\nheader { gap:10px; }\n.mark { margin:-1px 0 -1px -1px; flex:none; filter:drop-shadow(0 2px 3px #1a32793d); }\n.title { flex:1; min-width:0; }\nh1 { font-size:14.5px; line-height:19px; letter-spacing:-.42px; font-weight:700; white-space:nowrap; }\n#host { font-weight:400; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.ver { flex:none; font-size:11.5px; }\n.primary-block { display:grid; gap:5px; }\n.actions { gap:8px; }\n.primary {\n  display:flex; justify-content:center; align-items:center; gap:7px; min-width:0; flex:1;\n  height:32px; padding:0 5px; font-size:13px; line-height:17px; font-weight:600;\n  background:var(--blue); color:white; border-radius:10px;\n  box-shadow:inset 0 1px 0 #ffffff67,inset 0 0 0 .65px #6eb7ffc2,0 2px 5px #0031bf42;\n}\n.primary.edit { background:var(--edit); color:var(--edit-text); box-shadow:var(--lift),inset 0 0 0 1px var(--edge); }\n.primary .ico { display:grid; place-items:center; }\n.primary .lbl { min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }\n.primary.stop { background:var(--raised); color:var(--text); box-shadow:var(--lift); font-size:12px; }\n.primary.stop .ico svg { display:none; }\n.primary.stop .ico::before { content:\"\"; width:10px; height:10px; border-radius:2px; background:var(--icon); }\n.primary.edit.stop .ico::before { background:var(--edit-text); }\n.primary:disabled { background:var(--track); color:var(--sub); cursor:default; box-shadow:inset 0 0 0 1px var(--edge); }\n.primary:hover:enabled { filter:brightness(1.08); }\n.primary:active:enabled { filter:brightness(.92); box-shadow:inset 0 1px 4px #07133359; }\n.shortcut { justify-content:center; gap:0; padding:0 3px; }\n.shortcut > span { position:relative; min-width:0; flex:1; display:flex; justify-content:center; padding:0 6px; }\n.shortcut > span::after { content:\"\"; position:absolute; height:14px; right:0; top:50%; margin-top:-7px; width:1px; background:var(--divider); }\nkbd {\n  display:inline-block; font:500 11px/15px var(--ui); min-width:22px; padding:1px 7px; text-align:center;\n  border-radius:5px; color:var(--text); background:var(--raised); box-shadow:var(--lift); overflow-wrap:anywhere;\n}\na,button.link { color:var(--link); text-decoration:underline; text-underline-offset:2px; font-weight:600; }\na:hover,button.link:hover,#more-keys:hover { color:var(--text); }\n#edit-shortcut { display:grid; place-items:center; width:28%; min-height:22px; }\n.message { padding:7px 10px; overflow-wrap:anywhere; border-radius:9px; color:var(--warn); background:var(--warn-bg); }\n.message.ok { color:var(--success); background:var(--success-bg); }\nh2 { font:700 14px/19px var(--ui); letter-spacing:-.28px; color:var(--heading); }\nmain > h2,.key-heading { margin:0 1px -4px; }\n.key-heading { justify-content:space-between; }\n#more-keys { display:flex; align-items:center; gap:2px; min-height:22px; font-size:11px; color:var(--sub); }\n#more-keys svg { width:13px; height:13px; }\n#more-keys[aria-expanded=\"true\"] svg { transform:rotate(180deg); }\n.card { padding:2px 9px; border-radius:9px; background:var(--card); box-shadow:var(--inset),0 0 0 1px var(--edge); }\n.line,.keys li { min-height:22px; justify-content:space-between; gap:5px; }\n.line+.line,.keys li+li,.keys ul+ul { border-top:1px solid var(--rule); }\n.lab,.val { gap:8px; min-width:0; }\n#pins,#edits { font-weight:600; }\n.val { gap:14px; }\n.val .link { position:relative; min-width:60px; min-height:22px; text-align:right; }\n.val .link::before { content:\"\"; width:1px; height:12px; position:absolute; left:0; top:5px; background:var(--divider); }\n#detected { display:flex; flex-wrap:wrap; gap:4px; justify-content:flex-end; min-width:0; }\n#detected:has(.tag+.tag) { padding:2px 0; }\n.tag { padding:0 7px; border-radius:9px; font-size:11px; line-height:17px; font-weight:600; }\n.tag.tw { color:var(--tag); background:var(--tag-bg); }\n.tag.bs { color:var(--other); background:var(--other-bg); }\n.tag.none { color:var(--sub); background:var(--track); }\n#viewport { white-space:nowrap; }\n.settings .line { min-height:28px; flex-wrap:wrap; row-gap:3px; padding:1px 0; }\n.settings svg { color:var(--icon); }\nlabel { cursor:pointer; }\n.seg,#vci-appearance { display:flex; background:var(--track); border-radius:9px; padding:1px; gap:1px; box-shadow:inset 0 0 0 .6px var(--edge); }\n#vci-appearance label { display:flex; position:relative; }\n#vci-appearance input { position:absolute; width:1px; height:1px; opacity:0; }\n.seg button,#vci-appearance span {\n  display:grid; place-items:center; border-radius:8px; height:22px; width:44px;\n  font-weight:500; font-size:11px; color:var(--text); position:relative;\n}\n#vci-appearance label:last-child span { width:52px; }\n#vci-appearance label:hover span,.seg button:hover { background:#ffffff26; }\n#vci-appearance input:checked+span,.seg button[aria-checked=\"true\"] { background:var(--selected); box-shadow:var(--lift); font-weight:600; z-index:1; }\n#vci-appearance input:focus-visible+span { outline:2px solid var(--focus); outline-offset:1px; z-index:2; }\n:is(#box-overlay,#edge-refraction) {\n  position:relative; appearance:none; width:34px; height:20px; border-radius:11px;\n  background:var(--switch); box-shadow:inset 0 1px 2px #09164027;\n}\n:is(#box-overlay,#edge-refraction)::before {\n  content:\"\"; position:absolute; left:2px; top:2px; width:16px; height:16px; border-radius:50%;\n  background:linear-gradient(white,#f2f5ff); box-shadow:0 1px 3px #07143555; transition:transform 130ms;\n}\n:is(#box-overlay,#edge-refraction):checked { background:var(--blue); }\n:is(#box-overlay,#edge-refraction):checked::before { transform:translateX(14px); }\n.keys ul { list-style:none; padding:0; }\n.keys li { min-height:23px; }\n.keys li > :last-child { flex:none; white-space:nowrap; text-align:right; color:var(--sub); font-size:11px; }\n#extra-keys li { min-height:26px; }\n#extra-keys kbd { padding-inline:4px; min-width:15px; font-size:10.5px; }\nfooter { justify-content:center; gap:6px; padding:6px 0 4px; font-size:11.5px; font-weight:400; }\nfooter svg.i { width:14px; height:14px; }\n@media (prefers-reduced-transparency:reduce),(prefers-contrast:more) {\n  main { background:var(--solid); box-shadow:none; }\n  .card { background:var(--solid); box-shadow:0 0 0 1px var(--sub); }\n}\n@media (prefers-reduced-motion:reduce) { *,*::before,*::after { transition:none !important; } }\n@media (forced-colors:active) {\n  :is(#box-overlay,#edge-refraction) { appearance:auto; }\n  :is(#box-overlay,#edge-refraction)::before { display:none; }\n  .seg button[aria-checked=\"true\"],.primary.stop,#vci-appearance input:checked+span { outline:2px solid Highlight; outline-offset:-2px; }\n  #vci-appearance input:focus-visible+span { outline-color:CanvasText; }\n}\n/* Each surface is composited independently of its crisp controls. */\nheader { gap:7px; }\n.ver { font-size:11px; }\n#dismiss {\n  flex:none; width:22px; height:22px; display:grid; place-items:center;\n  border-radius:50%; background:var(--track); color:var(--sub);\n}\n#dismiss:hover { background:var(--selected); color:var(--text); }\n#dismiss:active { transform:scale(.93); }\n#dismiss svg { width:14px; height:14px; stroke-width:2; }\n.transparency .slide { display:flex; align-items:center; gap:7px; width:144px; }\n#glass {\n  flex:1; min-width:0; height:24px; appearance:none; background:none;\n  border-radius:8px; cursor:pointer; accent-color:#007aff;\n}\n#glass::-webkit-slider-runnable-track {\n  height:4px; border-radius:5px; background:linear-gradient(90deg,#007aff var(--fill,60%),var(--divider) var(--fill,60%));\n}\n#glass::-webkit-slider-thumb {\n  appearance:none; width:15px; height:15px; border-radius:50%; margin-top:-5.5px;\n  background:white; box-shadow:0 1px 3px #19191e4a,0 0 0 .5px #17171c26;\n}\n#glass-value { flex:0 0 36px; white-space:nowrap; font-size:11.5px; text-align:right; font-variant-numeric:tabular-nums; }\n#host { font-size:11.5px; }\nmain:focus { outline:none; }\n@media (forced-colors:active) {\n  main { color:CanvasText; background:Canvas; box-shadow:none; border:1px solid CanvasText; }\n  #glass { appearance:auto; }\n  .card,.primary,#dismiss { border:1px solid ButtonText; }\n}\n:host::backdrop { background:transparent; pointer-events:none; }\nmain {\n  position:fixed; top:12px; right:14px; margin:0; width:min(332px,calc(100% - 16px));\n  min-height:0; max-height:calc(100% - 24px); pointer-events:auto; overscroll-behavior:contain;\n  font:500 12px/16px var(--ui); font-variant-numeric:tabular-nums; -webkit-font-smoothing:antialiased;\n  background:var(--solid); color:var(--text); color-scheme:var(--scheme); text-align:left;\n  direction:ltr; writing-mode:horizontal-tb; letter-spacing:normal; isolation:auto;\n  touch-action:pan-y;\n}\nmain:has(#page-block:not([hidden])) { min-height:min(551px,calc(100% - 24px)); }\nheader { user-select:none; touch-action:none; cursor:grab; }\nheader:active { cursor:grabbing; }\n@supports (backdrop-filter:blur(1px)) {\n  main { background:var(--bevel),var(--surface); backdrop-filter:var(--filter); }\n}\n@media (max-width:350px) {\n  main { right:8px; padding-inline:9px; }\n  .ver { display:none; }\n  h1 { font-size:13px; }\n  .actions { gap:5px; }\n  .primary { font-size:12px; }\n}\n@media (prefers-reduced-transparency:reduce),(prefers-contrast:more),(forced-colors:active) {\n  main { background:var(--solid); backdrop-filter:none; }\n}\n/* Keep the outer lens still when the content scrolls on smaller screens. */\nmain,main:has(#page-block:not([hidden])) {\n  display:block; min-height:0; padding:0; overflow:hidden; border-radius:21px;\n}\n.glass-content {\n  display:grid; grid-template-columns:minmax(0,1fr); grid-auto-rows:max-content;\n  gap:8px; align-content:space-between; max-height:calc(100dvh - 26px);\n  overflow:auto; overscroll-behavior:contain; padding:13px 13px 12px;\n  scrollbar-width:thin; scrollbar-color:var(--scroll) transparent;\n}\n.glass-content:has(#page-block:not([hidden])) {\n  min-height:min(569px,calc(100dvh - 26px));\n}\n.glass-content::-webkit-scrollbar { width:5px; }\n.glass-content::-webkit-scrollbar-thumb { background:var(--scroll); border-radius:5px; }\n.card { border-radius:11px; padding-inline:10px; }\n.primary { border-radius:16px; height:34px; }\n.seg,#vci-appearance { border-radius:12px; }\n.seg button,#vci-appearance span { border-radius:11px; }\n@media (max-width:350px) {\n  .glass-content { padding-inline:10px; }\n  .transparency .slide { max-width:100%; }\n}\n/* Only the perimeter receives reflected light. Keep controls above the backdrop. */\n.panel.pinned { border-radius:19px; }\n.panel.hover { border-radius:16px; }\n.panel::before,.dock::before { content:none; }\n[data-luminous]::before,[data-luminous]::after {\n  content:\"\"; position:absolute; inset:0; z-index:6; border-radius:inherit; pointer-events:none;\n}\n[data-luminous]::before {\n  background:radial-gradient(140px 140px at var(--lens-x,21%) var(--lens-y,1%),#ffffff7d,transparent 92%);\n  padding:7px; opacity:.77;\n  box-shadow:inset 0 0 4px 2.5px #161c2833,inset 0 1px 1px #fff;\n}\n:host([data-theme=\"dark\"]) [data-luminous]::before {\n  box-shadow:inset 0 0 4px 2.5px #02041044,inset 0 1px 1px #ffffffba;\n}\n[data-luminous]::after {\n  padding:1.5px;\n  background:radial-gradient(110px 110px at var(--lens-x,21%) var(--lens-y,1%),#fff,transparent),\n    linear-gradient(143deg,#fffffff5 1%,#ffffff3d 17%,#13141a19 37%,#ffffff33 52%,#1414210f 66%,#ffffffcc 92%,#ffffff7d);\n}\n[data-luminous]::before,[data-luminous]::after {\n  -webkit-mask:linear-gradient(white 0 0) content-box,linear-gradient(white 0 0);\n  -webkit-mask-composite:xor;\n  mask-composite:exclude;\n}\n@media (forced-colors:none) {\n  .actions .primary:not(.edit):not(.stop):enabled,.btn.primary:enabled {\n    color:#fff;\n    background:linear-gradient(171deg,#077cf8fa,#0061edf9 63%,#0055daf7);\n    box-shadow:inset 0 1px 0 #ffffff87,inset 0 0 0 .75px #80c2ff85,0 2px 5px #00389930;\n  }\n}\n@media (prefers-reduced-motion:no-preference) {\n  .primary,.btn,.ib,.seg button,#vci-appearance label span,#dismiss {\n    transition:transform 180ms cubic-bezier(.22,.8,.3,1.35),filter 120ms,background-color 120ms,box-shadow 120ms,color 120ms;\n  }\n  .primary:enabled:active,.btn:enabled:active,.ib:enabled:active,.seg button:active,#vci-appearance label:active span {\n    transform:scale(.958); transition-duration:80ms;\n  }\n}\n@media (prefers-reduced-transparency:reduce),(prefers-contrast:more),(forced-colors:active) {\n  [data-luminous]::before,[data-luminous]::after { display:none; }\n  main,.panel.pinned,.panel.hover,.dock { backdrop-filter:none !important; }\n}\n\n/* This also covers disabled refraction, failed filters and CSS-only rendering. */\n:host([data-vci-clarity=\"clear\"]) :is(main,.panel,.dock):not([data-refractive]) {\n  backdrop-filter:none;\n}\n/* At high transmission, provide contrast only under the UI foreground.\n   The main lens and content groups keep their original transparent fills. */\n@media (forced-colors:none) and (prefers-contrast:no-preference) and (prefers-reduced-transparency:no-preference) {\n  :host { --vci-paper:250 250 252; --vci-rail:211 212 217; }\n  :host([data-theme=\"dark\"]) { --vci-paper:24 24 28; --vci-rail:50 51 56; }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) {\n    --vci-ink-alpha:clamp(0,calc((1 - var(--vci-tint)) * .93),.93);\n    --vci-label:rgb(var(--vci-paper) / var(--vci-ink-alpha));\n    --vci-control:rgb(var(--vci-rail) / clamp(.62,calc(var(--vci-ink-alpha) + .2),.96));\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) :is(\n    main .title,main .ver,main h2,main .lab,main .slide,main #more-keys,main #edit-shortcut,\n    main #page-block .line > span,main .keys li > span:last-child,main footer,\n    .panel .name,.panel .dims,.panel .sel,.panel .num,.panel .hint,.panel .k,\n    .panel .tx,.panel .ed-l,.panel .ed-rl,.panel .ed-t,.panel .ed-u,.panel .lbl,\n    .panel .sec-h,.panel .toggle-line,.panel .note,.panel .html-pre,.panel .ed-bar > .muted,\n    .panel .ed-count:not(.bad),.panel .ed-check,.panel .ed-sum-h b,.panel .ed-pill:not(.on),\n    .panel .ed-bar > span:not(.sp),.panel .flag.info,.dock .cnt-t\n  ) {\n    background-color:var(--vci-label); border-radius:5px;\n    box-shadow:0 0 0 1px var(--vci-label); text-shadow:none;\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) :is(\n    main #vci-appearance,main .seg,main #dismiss,.panel .tabs,.panel .nav,.panel .seg,\n    .panel .btn:not(.primary):not(.held),.panel input:not([type=\"range\"]):not([type=\"checkbox\"]):not([type=\"color\"]),\n    .dock .btn:not(.toggled):not(.held)\n  ) { background-color:var(--vci-control); }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) :is(main .edit,main .stop,main kbd,.panel kbd,.panel .hint kbd) {\n    background-color:var(--vci-label);\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main :is(h2,footer) { width:fit-content; }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main footer { justify-self:center; padding:2px 6px; margin-block:3px; }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main .title { flex:0 1 auto; margin-right:auto; }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) .panel .k { justify-self:start; }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) .panel .row-hover > .k {\n    box-shadow:0 0 0 2px var(--vci-label); border-radius:5px; padding-block:1px; margin-block:3px;\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) .panel.hover .k,\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) .panel.hover .tx { box-shadow:0 0 0 1px var(--vci-label); }\n\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main :is(.lab,.keys li > span:last-child,.card:not(.settings) .line > span,.ver,h2) {\n    padding-inline:4px; margin-inline:-4px; border-radius:7px;\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main header .title { padding-inline:4px; margin-left:-4px; margin-right:auto; }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main header .ver { margin-inline:0; }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main #page-block .val {\n    justify-content:center; min-width:20px;\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) main .slide {\n    padding-inline:5px; border-radius:12px;\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) .panel :is(.sub,.foot,.ed-bar,.ed-h) > .ib:not(.tl),\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) .panel .ed-h > .chev {\n    background-color:var(--vci-label); border-radius:50%;\n  }\n  :host(:is([data-vci-clarity=\"high\"],[data-vci-clarity=\"clear\"])) .panel .row-hover:is(:hover,:focus-within) .cp {\n    background-color:var(--vci-label);\n  }\n}\n");
    root.adoptedStyleSheets=[css];
    const pane=render([tree[0],tree[1],[['div',{class:'glass-content'},tree[2]]]]);
    pane.setAttribute('role','dialog');
    root.appendChild(pane);
    for(const [name,value] of Object.entries({
        all:'initial',position:'fixed',inset:'0',margin:'0',padding:'0',border:'0',background:'transparent',
        display:'block',width:'auto',height:'auto',overflow:'visible',visibility:'visible',opacity:'1',
        'z-index':'2147483647','pointer-events':'none','color-scheme':'normal',direction:'ltr',
        'writing-mode':'horizontal-tb',transform:'none',filter:'none','backdrop-filter':'none'
    }))host.style.setProperty(name,value,'important');
    const ac=new AbortController(),signal=ac.signal;
    const previous=document.activeElement;
    let preferred=null,drag=null;
    const controller=globalThis.__visualCssInspector__;
    function dismiss(event) {
        if(signal.aborted)return;
        const restoreFocus=document.activeElement===host;
        ac.abort();
        try{host.hidePopover?.()}catch{}
        host.remove();
        if(globalThis[key]?.host===host) delete globalThis[key];
        if(restoreFocus && event?.type!=='pointerdown' && previous?.isConnected) {
            try {previous.focus({preventScroll:true})}catch{}
        }
    }
    function place(x,y) {
        const r=pane.getBoundingClientRect();
        if(!r.width||!r.height||!innerWidth||!innerHeight)return;
        pane.style.left=Math.max(8,Math.min(x,innerWidth-r.width-8))+'px';
        pane.style.top=Math.max(8,Math.min(y,innerHeight-r.height-8))+'px';
        pane.style.right='auto';
    }
    const handle=root.querySelector('header');
    handle.addEventListener('pointerdown',e=>{
        if(e.button!==0 || e.target.closest('button'))return;
        const r=pane.getBoundingClientRect();
        drag={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};
        handle.setPointerCapture(e.pointerId);
        e.preventDefault();
    },{signal});
    handle.addEventListener('pointermove',e=>{
        if(drag?.id!==e.pointerId)return;
        preferred={x:e.clientX-drag.x,y:e.clientY-drag.y};
        place(preferred.x,preferred.y);
    },{signal});
    handle.addEventListener('lostpointercapture',()=>{drag=null},{signal});
    function fit() {
        if(!host.isConnected){dismiss();return}
        // A temporary size change can clamp a dragged window to a corner.
        // Use the user's last requested position when the viewport expands again.
        if(preferred)place(preferred.x,preferred.y);
    }
    try {
        host.setAttribute('popover','manual');
        const dialogs=document.querySelectorAll('dialog:modal');
        (dialogs[dialogs.length-1]||document.documentElement).appendChild(host);
        try{host.showPopover()}catch{host.removeAttribute('popover')}
        globalThis[key]={host,dismiss};
        controller?.pauseHover?.();
        const lens=controller?.mountLens?.(root,pane);
        signal.addEventListener('abort',()=>lens?.dispose(),{once:true});
        const resize=new ResizeObserver(fit);
        resize.observe(pane);
        signal.addEventListener('abort',()=>resize.disconnect(),{once:true});
        window.addEventListener('resize',fit,{signal,passive:true});
        window.addEventListener('pagehide',dismiss,{signal});
        document.addEventListener('visibilitychange',()=>{if(document.hidden)dismiss()},{signal});
        window.addEventListener('pointerdown',event=>{
            if(!event.composedPath().includes(host))dismiss(event);
        },{capture:true,signal});
        window.addEventListener('keydown',event=>{
            if(event.key==='Escape'){
                event.preventDefault();
                event.stopImmediatePropagation();
                dismiss(event);
            }
        },{capture:true,signal});
        for(const type of ['click','input','change','dblclick','pointerdown','pointerup','mousedown','mouseup','keydown','keyup','wheel','contextmenu']){
            host.addEventListener(type,e=>e.stopPropagation(),{signal});
        }
        pane.focus({preventScroll:true});
        bindInspectorControls({root,surface:host,onPage:true,dismiss,signal,previewGlass:(value,edges)=>{
            lens?.configure(value,edges);
            controller?.previewGlass?.(value,edges);
        }})
            .then(refresh=>{if (globalThis[key]?.host===host) globalThis[key].refresh=refresh})
            .catch(()=>{
                const msg=root.getElementById('message');
                msg.textContent='Could not read settings. Reload the tab and try again.';
                msg.hidden=false;
            });
        return {handled:true};
    }catch{
        dismiss();
        return {handled:false};
    }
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

})();
