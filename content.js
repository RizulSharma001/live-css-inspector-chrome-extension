"use strict";(()=>{function H(n){let e=n.getRootNode();return e instanceof ShadowRoot?e:n.ownerDocument}function J(n){if(n.parentElement)return n.parentElement;let e=n.getRootNode();return e instanceof ShadowRoot?e.host:null}function _t(n){let e=n.shadowRoot;if(e&&e.firstElementChild){for(let t=e.firstElementChild;t;t=t.nextElementSibling)if(!bt(t))return t}for(let t=n.firstElementChild;t;t=t.nextElementSibling)if(!bt(t))return t;return null}function vt(n,e){let t=e===1?n.nextElementSibling:n.previousElementSibling;for(;t&&bt(t);)t=e===1?t.nextElementSibling:t.previousElementSibling;return t}var Yn=new Set(["SCRIPT","STYLE","LINK","META","TEMPLATE","NOSCRIPT","HEAD","TITLE","BASE"]),bt=n=>Yn.has(n.tagName);function re(n,e=2){let t=n.tagName.toLowerCase(),o=n.id?`#${n.id}`:"",i=Array.from(n.classList).slice(0,e).map(s=>`.${s}`).join(""),r=n.classList.length>e?"\u2026":"";return`${t}${o}${i}${r}`}function Ut(n,e=48){let t=n.getAttribute("aria-label")||n.getAttribute("alt")||n.getAttribute("title")||n.getAttribute("placeholder");if(t)return t.slice(0,e);let o=(n.textContent||"").replace(/\s+/g," ").trim();return o.length>e?`${o.slice(0,e-1)}\u2026`:o}function jt(n){let e=[],t=n.getRootNode();for(;t instanceof ShadowRoot;)e.unshift(t.host),t=t.host.getRootNode();return e}var I=["0px"],P=["none"],O=["auto"],Q=["normal"],Ce=[{id:"colors",title:"Colors",props:[{name:"background-color",label:"Background",kind:"color",initial:["rgba(0, 0, 0, 0)"]},{name:"background-image",label:"Background image",kind:"image",initial:P},{name:"color",label:"Text",kind:"color"},{name:"border-top-color",label:"Border top",kind:"color"},{name:"border-right-color",label:"Border right",kind:"color"},{name:"border-bottom-color",label:"Border bottom",kind:"color"},{name:"border-left-color",label:"Border left",kind:"color"},{name:"outline-color",label:"Outline",kind:"color"},{name:"text-decoration-color",label:"Decoration",kind:"color"},{name:"caret-color",label:"Caret",kind:"color",initial:O},{name:"accent-color",label:"Accent",kind:"color",initial:O},{name:"fill",kind:"color",initial:["rgb(0, 0, 0)"]},{name:"stroke",kind:"color",initial:P},{name:"opacity",initial:["1"]}]},{id:"typography",title:"Typography",props:[{name:"font-family",label:"Font family",kind:"text"},{name:"font-size",label:"Font size",kind:"length"},{name:"font-weight",label:"Font weight",initial:["400"]},{name:"font-style",label:"Font style",initial:Q},{name:"line-height",label:"Line height",kind:"length",initial:Q},{name:"letter-spacing",label:"Letter spacing",kind:"length",initial:Q},{name:"word-spacing",label:"Word spacing",kind:"length",initial:I},{name:"text-align",label:"Text align",initial:["start"]},{name:"text-decoration-line",label:"Decoration",initial:P},{name:"text-transform",label:"Transform",initial:P},{name:"white-space",label:"White-space",initial:Q},{name:"text-overflow",label:"Text overflow",initial:["clip"]},{name:"text-wrap",label:"Text wrap",initial:["wrap"]},{name:"word-break",initial:Q},{name:"vertical-align",initial:["baseline"]},{name:"list-style-type",initial:["disc"]}]},{id:"dimensions",title:"Dimensions",props:[{name:"width",kind:"length"},{name:"height",kind:"length"},{name:"min-width",kind:"length",initial:["auto","0px"]},{name:"max-width",kind:"length",initial:P},{name:"min-height",kind:"length",initial:["auto","0px"]},{name:"max-height",kind:"length",initial:P},{name:"aspect-ratio",initial:O},{name:"box-sizing",initial:["content-box"]}]},{id:"spacing",title:"Spacing",props:[{name:"margin-top",kind:"length",initial:I},{name:"margin-right",kind:"length",initial:I},{name:"margin-bottom",kind:"length",initial:I},{name:"margin-left",kind:"length",initial:I},{name:"padding-top",kind:"length",initial:I},{name:"padding-right",kind:"length",initial:I},{name:"padding-bottom",kind:"length",initial:I},{name:"padding-left",kind:"length",initial:I},{name:"row-gap",label:"Row gap",kind:"length",initial:Q,when:"flexOrGrid"},{name:"column-gap",label:"Column gap",kind:"length",initial:Q,when:"flexOrGrid"}]},{id:"borders",title:"Borders & Effects",props:[{name:"border-top-width",kind:"length",initial:I},{name:"border-right-width",kind:"length",initial:I},{name:"border-bottom-width",kind:"length",initial:I},{name:"border-left-width",kind:"length",initial:I},{name:"border-top-style",initial:P},{name:"border-right-style",initial:P},{name:"border-bottom-style",initial:P},{name:"border-left-style",initial:P},{name:"border-top-left-radius",label:"Radius top-left",kind:"length",initial:I},{name:"border-top-right-radius",label:"Radius top-right",kind:"length",initial:I},{name:"border-bottom-right-radius",label:"Radius bottom-right",kind:"length",initial:I},{name:"border-bottom-left-radius",label:"Radius bottom-left",kind:"length",initial:I},{name:"box-shadow",label:"Box shadow",initial:P},{name:"text-shadow",label:"Text shadow",initial:P},{name:"outline-style",initial:P},{name:"outline-width",kind:"length",initial:["3px","0px"]},{name:"outline-offset",kind:"length",initial:I},{name:"filter",initial:P},{name:"backdrop-filter",initial:P},{name:"transform",initial:P},{name:"transform-origin"},{name:"mix-blend-mode",initial:Q},{name:"transition",initial:["all 0s ease 0s","all"]},{name:"cursor",initial:O}]},{id:"layout",title:"Layout",props:[{name:"display"},{name:"position",initial:["static"]},{name:"top",kind:"length",initial:O,when:"positioned"},{name:"right",kind:"length",initial:O,when:"positioned"},{name:"bottom",kind:"length",initial:O,when:"positioned"},{name:"left",kind:"length",initial:O,when:"positioned"},{name:"z-index",initial:O},{name:"overflow-x",initial:["visible"]},{name:"overflow-y",initial:["visible"]},{name:"float",initial:P},{name:"visibility",initial:["visible"]},{name:"object-fit",initial:["fill"]},{name:"pointer-events",initial:O}]},{id:"flex",title:"Flexbox",props:[{name:"flex-direction",when:"flex"},{name:"flex-wrap",when:"flex"},{name:"justify-content",when:"flexOrGrid",initial:Q},{name:"align-items",when:"flexOrGrid",initial:Q},{name:"align-content",when:"flexOrGrid",initial:Q},{name:"flex-grow",label:"flex-grow (item)",when:"flexItem",initial:["0"]},{name:"flex-shrink",label:"flex-shrink (item)",when:"flexItem",initial:["1"]},{name:"flex-basis",label:"flex-basis (item)",when:"flexItem",initial:O},{name:"order",label:"order (item)",when:"flexItem",initial:["0"]},{name:"align-self",label:"align-self (item)",when:"flexItem",initial:O}]},{id:"grid",title:"Grid",props:[{name:"grid-template-columns",when:"grid",initial:P},{name:"grid-template-rows",when:"grid",initial:P},{name:"grid-auto-flow",when:"grid",initial:["row"]},{name:"grid-auto-columns",when:"grid",initial:O},{name:"grid-auto-rows",when:"grid",initial:O},{name:"justify-items",when:"grid",initial:["normal","legacy"]},{name:"grid-column",label:"grid-column (item)",when:"gridItem",initial:["auto","auto / auto"]},{name:"grid-row",label:"grid-row (item)",when:"gridItem",initial:["auto","auto / auto"]},{name:"justify-self",label:"justify-self (item)",when:"gridItem",initial:O}]}],xt=Ce.flatMap(n=>n.props),Jn=new Map(xt.map(n=>[n.name,n])),Wt=new Set(["color","font-family","font-size","font-weight","font-style","line-height","letter-spacing","word-spacing","text-align","text-transform","white-space","text-wrap","word-break","visibility","cursor","caret-color","accent-color","fill","stroke","list-style-type","text-shadow","pointer-events"]);function Kt(n,e){let t=Jn.get(n);return t?.initial?t.initial.includes(e):!1}function q(n,e,t,o){return n===e&&e===t&&t===o?n:n===t&&e===o?`${n} ${e}`:e===o?`${n} ${e} ${t}`:`${n} ${e} ${t} ${o}`}function yt(n,e){let t=e.layoutContext;switch(n.when){case"flex":return t.isFlex;case"grid":return t.isGrid;case"flexOrGrid":return t.isFlex||t.isGrid;case"flexItem":return t.parentIsFlex;case"gridItem":return t.parentIsGrid;case"positioned":return e.styles.position?.value!=="static";default:return!0}}function wt(n,e=!1){let t=n.styles,o=[],i=new Set,r=a=>t[a]?.value??"",s=(a,p)=>{p.forEach(h=>i.add(h));let d=p.map(r);!e&&p.every(h=>t[h]?.isDefault)||o.push([a,q(...d)])};for(let a of Ce)for(let p of a.props)if(!(i.has(p.name)||!yt(p,n)))if(p.name==="margin-top")s("margin",["margin-top","margin-right","margin-bottom","margin-left"]);else if(p.name==="padding-top")s("padding",["padding-top","padding-right","padding-bottom","padding-left"]);else if(p.name==="border-top-width")s("border-width",["border-top-width","border-right-width","border-bottom-width","border-left-width"]);else if(p.name==="border-top-style")s("border-style",["border-top-style","border-right-style","border-bottom-style","border-left-style"]);else if(p.name==="border-top-color")s("border-color",["border-top-color","border-right-color","border-bottom-color","border-left-color"]);else if(p.name==="border-top-left-radius")s("border-radius",["border-top-left-radius","border-top-right-radius","border-bottom-right-radius","border-bottom-left-radius"]);else{i.add(p.name);let d=t[p.name];if(!d||!e&&d.isDefault)continue;o.push([p.name,d.value])}let l=["top","right","bottom","left"].some(a=>parseFloat(r(`border-${a}-width`))>0&&r(`border-${a}-style`)!=="none");return o.filter(([a])=>l||!(a==="border-color"||a==="border-style"))}function _e(n){let e=wt(n).map(([t,o])=>`  ${t}: ${o};`).join(`
`);return`/* Computed styles for ${n.element.name}
   ${n.page.url}
   Values are browser-computed, not the original source declarations. */
${n.element.selector} {
${e}
}`}function qt(n){return wt(n).map(([e,t])=>`${e}: ${t};`).join(" ")}function Xt(n){return JSON.stringify(n,null,2)}function kt(n){return n.classes.filter(e=>e.kind==="tailwind"||e.kind==="tailwind-theme").map(e=>e.raw).join(" ")}function Zt(n,e){let t=getComputedStyle(n),o=[];for(let i=0;i<t.length;i++){let r=t[i];o.push(`  ${r}: ${t.getPropertyValue(r)};`)}return`/* Full computed style (${t.length} properties) */
${e} {
${o.join(`
`)}
}`}function Yt(n){return["font-family","font-size","font-weight","font-style","line-height","letter-spacing"].map(t=>`${t}: ${n.styles[t]?.value};`).join(`
`)}function Jt(n){return wt(n,!0).filter(([e])=>e==="margin"||e==="padding").map(([e,t])=>`${e}: ${t};`).join(`
`)}function Ue(n){let e=n.box,t=e.layout?.width??e.viewport.width,o=e.layout?.height??e.viewport.height;return`width: ${t}px;
height: ${o}px;`}var Qn=[[/^css-[a-z0-9]{4,}(?:-[A-Za-z0-9_-]+)?$/,"Emotion / CSS-in-JS"],[/^sc-[A-Za-z0-9]{3,}$/,"styled-components"],[/^jsx-\d+$/,"styled-jsx"],[/^svelte-[a-z0-9]{4,}$/,"Svelte scoped"],[/^jss\d+$/,"JSS"],[/^(?:makeStyles|Mui[A-Za-z]+-root|withStyles)-[A-Za-z0-9]+-\d+$/,"JSS / MUI"],[/^c-[A-Za-z]{5,}(?:-[A-Za-z0-9]+)*$/,"Stitches"],[/^[A-Za-z][\w-]*_[\w-]+__[A-Za-z0-9_-]{5,}$/,"CSS Modules"],[/^_[A-Za-z][\w-]*_[a-z0-9]{5,}_\d+$/,"CSS Modules"],[/^[A-Za-z][\w]*__[a-z0-9]{6,}\d*$/,"vanilla-extract / CSS Modules"],[/^astro-[A-Za-z0-9]{8}$/,"Astro scoped"],[/^ng-tns-c\d+-\d+$/,"Angular animations"]];function ve(n,e=[]){for(let[t,o]of Qn)if(t.test(n))return o;return e.some(t=>/^sc-/.test(t))&&/^[a-zA-Z]{5,8}$/.test(n)&&/[a-z]/.test(n)&&/[A-Z]/.test(n)?"styled-components":null}function Qt(n){return/[:«»]/.test(n)||/\d{3,}/.test(n)||/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(n)||/^(?:react|ember|ext|mui|radix|headlessui|rc|downshift)[-_]/i.test(n)||/^[a-z]{1,3}[0-9a-z]{6,}$/i.test(n)&&/\d/.test(n)}var eo=n=>/[A-Za-z0-9_\-]/.test(n)||n.charCodeAt(0)>=128;function to(n,e){let t="";for(;e<n.length;){let o=n[e];if(o==="\\"){let i=n.slice(e+1),r=/^[0-9a-fA-F]{1,6}/.exec(i);r?(t+=String.fromCodePoint(parseInt(r[0],16)),e+=1+r[0].length,(n[e]===" "||n[e]==="	"||n[e]===`
`)&&e++):e+1<n.length?(t+=n[e+1],e+=2):e++;continue}if(!eo(o))break;t+=o,e++}return[t,e]}function en(n){let e=[],t=0;for(;t<n.length;){let o=n[t];if(o==="["){t++;let i=null;for(;t<n.length;){let r=n[t];if(r==="\\"){t+=2;continue}if(i)r===i&&(i=null);else if(r==='"'||r==="'")i=r;else if(r==="]")break;t++}t++;continue}if(o==='"'||o==="'"){let i=o;for(t++;t<n.length&&n[t]!==i;)t+=n[t]==="\\"?2:1;t++;continue}if(o==="\\"){t+=2;continue}if(o==="."){let[i,r]=to(n,t+1);i&&e.push(i),t=Math.max(r,t+1);continue}t++}return e}function Fe(n){if(typeof CSS<"u"&&CSS.escape)return CSS.escape(n);let e="";for(let t=0;t<n.length;t++){let o=n[t],i=n.charCodeAt(t);i===0?e+="\uFFFD":i>=1&&i<=31||i===127||t===0&&/[0-9]/.test(o)||t===1&&/[0-9]/.test(o)&&n[0]==="-"?e+=`\\${i.toString(16)} `:t===0&&o==="-"&&n.length===1?e+="\\-":/[A-Za-z0-9_\-]/.test(o)||i>=128?e+=o:e+=`\\${o}`}return e}var no=["data-testid","data-test-id","data-test","data-cy","data-qa"];function $e(n,e,t){try{let o=n.querySelectorAll(e);return o.length===1&&o[0]===t}catch{return!1}}function oo(n){let e=Array.from(n.classList);return e.filter(t=>!ve(t,e)&&!/[:[\]()/!]/.test(t)&&t.length<40)}function io(n){let e=n.tagName.toLowerCase(),t=n.parentElement??n.parentNode;if(!t)return e;let o=Array.from(t.children).filter(i=>i.tagName===n.tagName);return o.length===1?e:`${e}:nth-of-type(${o.indexOf(n)+1})`}function Te(n){let t=H(n),o=[],i=n,r=0;for(;i&&r<12;){let l=i.tagName.toLowerCase();if(i.id&&!Qt(i.id)){let u=`#${Fe(i.id)}`;if($e(t,u,i)){o.unshift(u);let f=o.join(" > ");if($e(t,f,n))return{selector:f,unique:!0};break}}let a="";for(let u of no){let f=i.getAttribute(u);if(f){a=`${l}[${u}="${f.replace(/"/g,'\\"')}"]`;break}}if(!a){let u=oo(i).slice(0,2);a=l+u.map(f=>`.${Fe(f)}`).join("")}let p=[a,...o].join(" > ");if($e(t,p,n))return{selector:p,unique:!0};let d=a.includes("[")||a.includes(".")?`${a}:nth-of-type(${ro(i)})`:io(i),h=[d,...o].join(" > ");if($e(t,h,n))return{selector:h,unique:!0};o.unshift(d),i=i.parentElement,r++}let s=o.join(" > ");return{selector:s,unique:$e(t,s,n)}}function ro(n){let e=n.parentElement??n.parentNode;return e?Array.from(e.children).filter(t=>t.tagName===n.tagName).indexOf(n)+1:1}function je(n){return jt(n).map(e=>Te(e).selector)}function We(n,e){try{let t=document;for(let i of e){let r=t.querySelector(i);if(!r?.shadowRoot)return null;t=r.shadowRoot}let o=t.querySelectorAll(n);return o.length===1?o[0]:null}catch{return null}}var Me=(n,e)=>[n[0][0]*e[0]+n[0][1]*e[1]+n[0][2]*e[2],n[1][0]*e[0]+n[1][1]*e[1]+n[1][2]*e[2],n[2][0]*e[0]+n[2][1]*e[1]+n[2][2]*e[2]],so=[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]],sn=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]],ao=[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],lo=[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],qe=n=>{let e=Math.sign(n)||1,t=Math.abs(n);return t<=.04045?n/12.92:e*Math.pow((t+.055)/1.055,2.4)},St=n=>{let e=Math.sign(n)||1,t=Math.abs(n);return t<=.0031308?n*12.92:e*(1.055*Math.pow(t,1/2.4)-.055)},co=n=>{let e=1.09929682680944,t=.018053968510807,o=Math.sign(n)||1,i=Math.abs(n);return i<t*4.5?n/4.5:o*Math.pow((i+e-1)/e,1/.45)},Ct=(n,e)=>({r:St(n[0]),g:St(n[1]),b:St(n[2]),a:e}),Ae=(n,e)=>Ct(Me(so,n),e);function tn(n,e,t,o){let i=n+.3963377774*e+.2158037573*t,r=n-.1055613458*e-.0638541728*t,s=n-.0894841775*e-1.291485548*t,l=i**3,a=r**3,p=s**3;return Ct([4.0767416621*l-3.3077115913*a+.2309699292*p,-1.2684380046*l+2.6097574011*a-.3413193965*p,-.0041960863*l-.7034186147*a+1.707614701*p],o)}function nn(n,e,t,o){let i=903.2962962962963,r=216/24389,s=(n+16)/116,l=s+e/500,a=s-t/200,p=l**3>r?l**3:(116*l-16)/i,d=n>i*r?s**3:n/i,h=a**3>r?a**3:(116*a-16)/i,u=[p*.9642956764295677,d,h*.8251046025104602];return Ae(Me(sn,u),o)}function R(n,e=1){if(n===void 0||n==="none")return 0;let t=n.trim();return t.endsWith("%")?parseFloat(t)/100*e:t.endsWith("deg")?parseFloat(t):t.endsWith("turn")?parseFloat(t)*360:t.endsWith("grad")?parseFloat(t)*.9:t.endsWith("rad")?parseFloat(t)*180/Math.PI:parseFloat(t)}function on(n,e=3){let t=n.trim(),o,i=t.lastIndexOf("/");i!==-1&&(o=t.slice(i+1).trim(),t=t.slice(0,i));let r=t.includes(",")?t.split(",").map(s=>s.trim()):t.trim().split(/\s+/);return o===void 0&&r.length===e+1&&(o=r.pop()),{parts:r,alpha:o}}var rn=n=>n===void 0?1:Math.min(1,Math.max(0,R(n,1)));function po(n,e,t,o){n=(n%360+360)%360;let i=r=>{let s=(r+n/30)%12,l=e*Math.min(t,1-t);return t-l*Math.max(-1,Math.min(s-3,9-s,1))};return{r:i(0),g:i(8),b:i(4),a:o}}function an(n){let e=n.trim().toLowerCase();if(!e)return null;if(e==="transparent")return{r:0,g:0,b:0,a:0};if(e.startsWith("#")){let a=e.slice(1);if(!/^[0-9a-f]+$/.test(a)||![3,4,6,8].includes(a.length))return null;a.length<=4&&(a=[...a].map(d=>d+d).join(""));let p=d=>parseInt(a.slice(d,d+2),16)/255;return{r:p(0),g:p(2),b:p(4),a:a.length===8?p(6):1}}let t=/^([a-z-]+)\((.*)\)$/s.exec(e);if(!t)return null;let o=t[1],i=t[2];if(o==="color"){let{parts:a,alpha:p}=on(i,4),d=a.shift(),h=a.map(f=>R(f,1)),u=rn(p);switch(d){case"srgb":return{r:h[0],g:h[1],b:h[2],a:u};case"srgb-linear":return Ct(h,u);case"display-p3":return Ae(Me(ao,h.map(qe)),u);case"rec2020":return Ae(Me(lo,h.map(co)),u);case"xyz":case"xyz-d65":return Ae(h,u);case"xyz-d50":return Ae(Me(sn,h),u);default:return null}}let{parts:r,alpha:s}=on(i),l=rn(s);switch(o){case"rgb":case"rgba":return{r:R(r[0],255)/255,g:R(r[1],255)/255,b:R(r[2],255)/255,a:l};case"hsl":case"hsla":return po(R(r[0]),R(r[1],1),R(r[2],1),l);case"oklab":return tn(R(r[0],1),R(r[1],.4),R(r[2],.4),l);case"oklch":{let a=R(r[0],1),p=R(r[1],.4),d=R(r[2])*Math.PI/180;return tn(a,p*Math.cos(d),p*Math.sin(d),l)}case"lab":return nn(R(r[0],100),R(r[1],125),R(r[2],125),l);case"lch":{let a=R(r[0],100),p=R(r[1],150),d=R(r[2])*Math.PI/180;return nn(a,p*Math.cos(d),p*Math.sin(d),l)}default:return null}}function ho(n){try{if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});if(!t)return null;t.fillStyle="#010203",t.fillStyle=n,t.fillRect(0,0,1,1);let o=t.getImageData(0,0,1,1).data;return{r:o[0]/255,g:o[1]/255,b:o[2]/255,a:o[3]/255}}catch{return null}}var Xe=n=>Math.min(1,Math.max(0,n)),Et=n=>Math.round(Xe(n)*255),Ke=n=>n.toString(16).padStart(2,"0").toUpperCase(),uo=n=>Math.round(n*1e3)/1e3;function fo(n,e,t){let o=Math.max(n,e,t),i=Math.min(n,e,t),r=(o+i)/2,s=0,l=0,a=o-i;return a!==0&&(l=r>.5?a/(2-o-i):a/(o+i),o===n?s=((e-t)/a+(e<t?6:0))*60:o===e?s=((t-n)/a+2)*60:s=((n-e)/a+4)*60),[Math.round(s)%360,Math.round(l*100),Math.round(r*100)]}function M(n){let e=an(n)??ho(n);if(!e||[e.r,e.g,e.b,e.a].some(h=>Number.isNaN(h)))return null;let t=.0015,o=[e.r,e.g,e.b].some(h=>h<-t||h>1+t),i=Et(e.r),r=Et(e.g),s=Et(e.b),l=uo(e.a),[a,p,d]=fo(i/255,r/255,s/255);return{source:n.trim(),hex:`#${Ke(i)}${Ke(r)}${Ke(s)}${l<1?Ke(Math.round(l*255)):""}`,rgb:`rgb(${i}, ${r}, ${s})`,rgba:`rgba(${i}, ${r}, ${s}, ${l})`,hsl:l<1?`hsla(${a}, ${p}%, ${d}%, ${l})`:`hsl(${a}, ${p}%, ${d}%)`,alpha:l,outOfGamut:o}}var xe=n=>!n||n.alpha===0,mo=/(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\([^()]*\)|#[0-9a-fA-F]{3,8}\b|\btransparent\b/g;function Ft(n){let e=[];for(let t of n.matchAll(mo)){let o=M(t[0]);o&&e.push(o)}return e}function ee(n,e){return e==="rgb"?n.alpha<1?n.rgba:n.rgb:e==="hsl"?n.hsl:n.hex}function go(n,e,t){let o=qe(n),i=qe(e),r=qe(t),s=Math.cbrt(.4122214708*o+.5363325363*i+.0514459929*r),l=Math.cbrt(.2119034982*o+.6806995451*i+.1073969566*r),a=Math.cbrt(.0883024619*o+.2817188376*i+.6299787005*r);return[.2104542553*s+.793617785*l-.0040720468*a,1.9779984951*s-2.428592205*l+.4505937099*a,.0259040371*s+.7827717662*l-.808675766*a]}function ye(n){let e=an(n);return e?go(Xe(e.r),Xe(e.g),Xe(e.b)):null}function Ze(n,e){return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2])*100}function Ye(n,e){let t=ye(n);if(!t)return[];let[o,i,r]=t,s=Math.hypot(i,r),l=Math.atan2(r,i);return e.map(a=>{let p=Math.min(.99,Math.max(.05,o+a)),d=u=>M(`oklab(${p} ${u*Math.cos(l)} ${u*Math.sin(l)})`),h=d(s);if(h?.outOfGamut){let u=0,f=s;for(let v=0;v<14;v++){let x=(u+f)/2;d(x)?.outOfGamut?f=x:u=x}h=d(u)}return h?h.hex.slice(0,7):n})}var bo=1e5,vo=6e3,ln=new WeakMap;function cn(n){let e=[];try{for(let t of Array.from(n.styleSheets))e.push(t)}catch{}try{let t=n.adoptedStyleSheets;t&&e.push(...t)}catch{}return e}function xo(n){let e=cn(n),t=`${e.length}`;for(let o of e)try{t+=`:${o.cssRules.length}`}catch{t+=":x"}return t}function se(n,e=!1){let t=xo(n),o=ln.get(n);if(o&&!e&&o.signature===t)return o;let i=performance.now(),r={signature:t,classes:new Set,ruleCount:0,sheetCount:0,inaccessible:0,truncated:!1,tw:[],twV4:!1,bs:[],builtMs:0},s=0,l=p=>{if(!(s>=vo||r.tw.length&&r.bs.length)){s++;for(let d=0;d<p.length;d++){let h=p[d];h.charCodeAt(0)!==45||h.charCodeAt(1)!==45||(!r.tw.length&&h.startsWith("--tw-")?r.tw.push(`stylesheet declares ${h}`):!r.bs.length&&h.startsWith("--bs-")?r.bs.push(`stylesheet declares ${h}`):!r.twV4&&h==="--default-font-family"&&(r.twV4=!0))}}},a=p=>{for(let d=0;d<p.length;d++){if(r.ruleCount>=bo){r.truncated=!0;return}let h=p[d];if(r.ruleCount++,h instanceof CSSStyleRule){for(let u of en(h.selectorText))r.classes.add(u);l(h.style),h.cssRules&&h.cssRules.length&&a(h.cssRules)}else if(typeof CSSPropertyRule<"u"&&h instanceof CSSPropertyRule)h.name.startsWith("--tw-")&&(r.twV4=!0,r.tw.length<3&&r.tw.push(`@property ${h.name} registered`));else if(h instanceof CSSImportRule)try{h.styleSheet&&a(h.styleSheet.cssRules)}catch{r.inaccessible++}else"cssRules"in h&&h.cssRules&&a(h.cssRules)}};for(let p of cn(n)){r.sheetCount++;let d=null;try{d=p.cssRules}catch{r.inaccessible++;continue}d&&a(d)}return r.builtMs=Math.round(performance.now()-i),ln.set(n,r),r}function Le(n){let e=[],t=0,o=0,i="";for(let r=0;r<n.length;r++){let s=n[r];if(s==="\\"&&r+1<n.length){i+=s+n[++r];continue}if(s==="["?t++:s==="]"?t=Math.max(0,t-1):s==="("?o++:s===")"&&(o=Math.max(0,o-1)),s===":"&&t===0&&o===0){e.push(i),i="";continue}i+=s}return e.push(i),e}var yo=new Set(["sm","md","lg","xl","2xl","max-sm","max-md","max-lg","max-xl","max-2xl"]),wo=new Set(["hover","focus","focus-within","focus-visible","active","visited","target","disabled","enabled","checked","indeterminate","default","required","optional","valid","invalid","user-valid","user-invalid","in-range","out-of-range","placeholder-shown","autofill","read-only","read-write","open","inert","first","last","only","odd","even","first-of-type","last-of-type","only-of-type","empty","details-content"]),ko=new Set(["before","after","placeholder","file","marker","selection","first-line","first-letter","backdrop","*","**"]),So=new Set(["motion-safe","motion-reduce","contrast-more","contrast-less","print","portrait","landscape","forced-colors","inverted-colors","rtl","ltr","noscript","pointer-fine","pointer-coarse","pointer-none","any-pointer-fine","any-pointer-coarse","any-pointer-none","starting"]);function Eo(n){let e=n;return yo.has(n)||/^(min|max)-\[.+\]$/.test(n)||/^@/.test(n)?{name:e,type:"responsive"}:n==="dark"||n==="light"?{name:e,type:"theme"}:wo.has(n)||/^(has|not|in|aria|data|nth|nth-last|nth-of-type|nth-last-of-type)-/.test(n)?{name:e,type:"state"}:/^(group|peer)(-|\/|$)/.test(n)?{name:e,type:"group"}:ko.has(n)?{name:e,type:"pseudo"}:So.has(n)||/^supports-/.test(n)?{name:e,type:"media"}:{name:e,type:"other"}}function dn(n,e=null){let t=Le(n),o=t.pop()??"",i=t,r=null,s=e?.endsWith(":")?e.slice(0,-1):"tw";i[0]===s&&(r=`${s}:`,i=i.slice(1));let l=!1;o.startsWith("!")?(l=!0,o=o.slice(1)):o.endsWith("!")&&o.length>1&&(l=!0,o=o.slice(0,-1));let a=!1;o.startsWith("-")&&o.length>1&&(a=!0,o=o.slice(1));let p=e&&!e.endsWith(":")?e:"tw-";return!r&&o.startsWith(p)&&o.length>p.length&&(r=p,o=o.slice(p.length),o.startsWith("-")&&(a=!0,o=o.slice(1))),{raw:n,variants:i.map(Eo),utility:o,important:l,negative:a,prefix:r}}var W=String.raw`\d+(?:\.\d+)?`,De=String.raw`\d+\/\d+`,w=String.raw`(?:\[[^\]]+\]|\([^)]+\))`,Co=String.raw`(?:\/(?:\d+(?:\.\d+)?|\[[^\]]+\]|\([^)]+\)))?`,Fo="slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|mauve|olive|mist|taupe",j=String.raw`(?:(?:inherit|current|transparent|black|white)|(?:${Fo})-(?:50|[1-9]00|950)|${w})${Co}`,$t="xs|sm|md|lg|xl|[2-9]xl|3xs|2xs",$o=String.raw`(?:${W}|${De}|px|full|auto|${w})`,To=String.raw`(?:${W}|${De}|px|auto|full|screen|svw|lvw|dvw|svh|lvh|dvh|min|max|fit|none|prose|lh|${$t}|screen-(?:sm|md|lg|xl|2xl)|container|${w})`,pn="(?:-(?:x|y|t|r|b|l|s|e|bs|be))?",Ao="normal|multiply|screen|overlay|darken|lighten|color-dodge|color-burn|hard-light|soft-light|difference|exclusion|hue|saturation|color|luminosity|plus-darker|plus-lighter",m=(n,e)=>[new RegExp(`^(?:${n})$`),e];var Mo=[m("block|inline-block|inline|flex|inline-flex|grid|inline-grid|table|inline-table|table-caption|table-cell|table-column|table-column-group|table-footer-group|table-header-group|table-row-group|table-row|flow-root|contents|list-item|hidden","Layout"),m("static|fixed|absolute|relative|sticky","Layout"),m(`(?:inset|inset-x|inset-y|inset-s|inset-e|start|end|top|right|bottom|left)-${$o}`,"Layout"),m(`z-(?:\\d+|auto|${w})`,"Layout"),m("overflow(?:-x|-y)?-(?:auto|hidden|clip|visible|scroll)","Layout"),m("overscroll(?:-x|-y)?-(?:auto|contain|none)","Layout"),m("visible|invisible|collapse","Layout"),m("float-(?:start|end|right|left|none)|clear-(?:start|end|left|right|both|none)","Layout"),m("box-border|box-content|box-decoration-(?:clone|slice)","Layout"),m(`object-(?:contain|cover|fill|none|scale-down|bottom|center|left|left-bottom|left-top|right|right-bottom|right-top|top|${w})`,"Layout"),m("isolate|isolation-auto","Layout"),m(`aspect-(?:auto|square|video|${De}|\\d+|${w})`,"Layout"),m(`container|columns-(?:\\d+|auto|${$t}|${w})`,"Layout"),m("break-(?:after|before)-(?:auto|avoid|all|avoid-page|page|left|right|column)|break-inside-(?:auto|avoid|avoid-page|avoid-column)","Layout"),m(`flex-(?:row|row-reverse|col|col-reverse|wrap|wrap-reverse|nowrap|1|auto|initial|none|\\d+|${w})`,"Flexbox & Grid"),m(`basis-(?:${W}|${De}|px|auto|full|${$t}|${w})`,"Flexbox & Grid"),m(`(?:flex-)?(?:grow|shrink)(?:-\\d+|-${w})?`,"Flexbox & Grid"),m(`order-(?:\\d+|first|last|none|${w})`,"Flexbox & Grid"),m(`grid-(?:cols|rows)-(?:\\d+|none|subgrid|${w})`,"Flexbox & Grid"),m(`(?:col|row)-(?:auto|span-(?:\\d+|full|${w})|start-(?:\\d+|auto|${w})|end-(?:\\d+|auto|${w})|\\d+|${w})`,"Flexbox & Grid"),m("grid-flow-(?:row|col|dense|row-dense|col-dense)","Flexbox & Grid"),m(`auto-(?:cols|rows)-(?:auto|min|max|fr|${w})`,"Flexbox & Grid"),m(`gap(?:-x|-y)?-(?:${W}|px|${w})`,"Flexbox & Grid"),m("justify-(?:normal|start|end|center|between|around|evenly|stretch|baseline|center-safe|end-safe)","Flexbox & Grid"),m("justify-(?:items|self)-(?:auto|start|end|center|stretch|normal|center-safe|end-safe)","Flexbox & Grid"),m("content-(?:normal|center|start|end|between|around|evenly|baseline|stretch|center-safe|end-safe)","Flexbox & Grid"),m("items-(?:start|end|center|baseline|baseline-last|stretch|center-safe|end-safe)","Flexbox & Grid"),m("self-(?:auto|start|end|center|stretch|baseline|baseline-last|center-safe|end-safe)","Flexbox & Grid"),m("place-(?:content|items|self)-(?:auto|start|end|center|between|around|evenly|baseline|stretch|center-safe|end-safe)","Flexbox & Grid"),m(`(?:p|px|py|pt|pr|pb|pl|ps|pe)-(?:${W}|px|${w})`,"Spacing"),m(`(?:m|mx|my|mt|mr|mb|ml|ms|me)-(?:${W}|px|auto|${w})`,"Spacing"),m(`space-(?:x|y)-(?:${W}|px|reverse|${w})`,"Spacing"),m(`(?:w|h|size|min-w|min-h|max-w|max-h|inline|block|min-inline|max-inline|min-block|max-block)-${To}`,"Sizing"),m(`font-(?:sans|serif|mono|thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\\d+|${w})`,"Typography"),m(`font-stretch-(?:\\w+|\\d+%|${w})`,"Typography"),m(`text-(?:xs|sm|base|lg|xl|[2-9]xl)(?:\\/(?:${W}|none|tight|snug|normal|relaxed|loose|${w}))?`,"Typography"),m("text-(?:left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)","Typography"),m(`text-${j}`,"Typography"),m(`leading-(?:none|tight|snug|normal|relaxed|loose|${W}|px|${w})`,"Typography"),m(`tracking-(?:tighter|tight|normal|wide|wider|widest|${w})`,"Typography"),m("italic|not-italic|underline|overline|line-through|no-underline|uppercase|lowercase|capitalize|normal-case|truncate|antialiased|subpixel-antialiased|normal-nums|ordinal|slashed-zero|lining-nums|oldstyle-nums|proportional-nums|tabular-nums|diagonal-fractions|stacked-fractions","Typography"),m(`decoration-(?:solid|double|dotted|dashed|wavy|auto|from-font|clone|slice|\\d+|${j})`,"Typography"),m(`underline-offset-(?:auto|\\d+|${w})`,"Typography"),m("whitespace-(?:normal|nowrap|pre|pre-line|pre-wrap|break-spaces)","Typography"),m("break-(?:normal|words|all|keep)|wrap-(?:break-word|anywhere|normal)|hyphens-(?:none|manual|auto)","Typography"),m(`line-clamp-(?:\\d+|none|${w})`,"Typography"),m(`list-(?:inside|outside|none|disc|decimal|image-none|${w})`,"Typography"),m(`indent-(?:${W}|px|${w})`,"Typography"),m(`align-(?:baseline|top|middle|bottom|text-top|text-bottom|sub|super|${w})`,"Typography"),m(`content-(?:none|${w})`,"Typography"),m(`bg-${j}`,"Backgrounds"),m("bg-(?:fixed|local|scroll|repeat|no-repeat|repeat-x|repeat-y|repeat-round|repeat-space|auto|cover|contain|bottom|center|left|left-bottom|left-top|right|right-bottom|right-top|top|top-left|top-right|bottom-left|bottom-right|none|origin-(?:border|padding|content)|clip-(?:border|padding|content|text))","Backgrounds"),m(`bg-(?:gradient-to|linear-to)-(?:t|tr|r|br|b|bl|l|tl)|bg-linear-(?:\\d+|${w})|bg-(?:radial|conic)(?:-\\d+|-${w})?`,"Backgrounds"),m(`(?:from|via|to)-(?:${j}|\\d+%)`,"Backgrounds"),m(`border${pn}(?:-(?:\\d+|px|${w}))?`,"Borders"),m(`border${pn}-${j}`,"Borders"),m("border-(?:solid|dashed|dotted|double|hidden|none)","Borders"),m(`rounded(?:-(?:t|r|b|l|tl|tr|br|bl|s|e|ss|se|ee|es))?(?:-(?:none|xs|sm|md|lg|xl|2xl|3xl|4xl|full|${w}))?`,"Borders"),m(`divide-(?:x|y)(?:-(?:\\d+|reverse|${w}))?|divide-${j}|divide-(?:solid|dashed|dotted|double|none)`,"Borders"),m(`outline(?:-none|-hidden|-dashed|-dotted|-double|-solid)?|outline-(?:\\d+|${j})|outline-offset-(?:\\d+|${w})`,"Borders"),m(`(?:inset-)?ring(?:-\\d+|-inset)?|(?:inset-)?ring-${j}|ring-offset-(?:\\d+|${j})`,"Borders"),m(`(?:inset-|text-)?shadow(?:-(?:2xs|xs|sm|md|lg|xl|2xl|inner|none))?|(?:inset-|text-)?shadow-${j}`,"Effects"),m(`opacity-(?:\\d+|${w})`,"Effects"),m(`(?:mix-blend|bg-blend)-(?:${Ao})`,"Effects"),m("filter|filter-none|backdrop-filter|backdrop-filter-none","Filters"),m(`(?:backdrop-)?(?:blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|saturate|sepia|opacity)(?:-(?:none|xs|sm|md|lg|xl|2xl|3xl|\\d+|${w}))?`,"Filters"),m(`scale(?:-x|-y|-z|-3d)?(?:-(?:\\d+|${w}))?`,"Transforms"),m(`rotate(?:-x|-y|-z)?-(?:\\d+|none|${w})`,"Transforms"),m(`translate(?:-x|-y|-z)?-(?:${W}|${De}|px|full|none|${w})`,"Transforms"),m(`skew(?:-x|-y)?-(?:\\d+|${w})`,"Transforms"),m(`origin-(?:center|top|top-right|right|bottom-right|bottom|bottom-left|left|top-left|${w})`,"Transforms"),m(`transform(?:-gpu|-cpu|-none|-3d|-flat)?|perspective-(?:dramatic|near|normal|midrange|distant|none|${w})|backface-(?:visible|hidden)`,"Transforms"),m(`transition(?:-(?:none|all|colors|opacity|shadow|transform|discrete|normal|${w}))?`,"Transitions & Animation"),m(`(?:duration|delay)-(?:\\d+|initial|${w})|ease-(?:linear|in|out|in-out|initial|${w})`,"Transitions & Animation"),m(`animate-(?:none|spin|ping|pulse|bounce|${w})|will-change-(?:auto|scroll|contents|transform|${w})`,"Transitions & Animation"),m(`cursor-(?:auto|default|pointer|wait|text|move|help|not-allowed|none|context-menu|progress|cell|crosshair|vertical-text|alias|copy|no-drop|grab|grabbing|all-scroll|col-resize|row-resize|[nesw]{1,2}-resize|ew-resize|ns-resize|nesw-resize|nwse-resize|zoom-in|zoom-out|${w})`,"Interactivity"),m("pointer-events-(?:none|auto)|select-(?:none|text|all|auto)|resize(?:-none|-x|-y)?|scroll-(?:auto|smooth)","Interactivity"),m(`scroll-(?:m|p)(?:x|y|t|r|b|l|s|e)?-(?:${W}|px|${w})`,"Interactivity"),m("snap-(?:start|end|center|align-none|normal|always|none|x|y|both|mandatory|proximity)","Interactivity"),m("touch-(?:auto|none|pan-x|pan-left|pan-right|pan-y|pan-up|pan-down|pinch-zoom|manipulation)","Interactivity"),m(`appearance-(?:none|auto)|(?:accent|caret)-(?:auto|${j})|scheme-(?:normal|dark|light|light-dark|only-dark|only-light)|field-sizing-(?:fixed|content)`,"Interactivity"),m(`table-(?:auto|fixed)|caption-(?:top|bottom)|border-(?:collapse|separate)|border-spacing(?:-x|-y)?-(?:${W}|px|${w})`,"Tables"),m(`fill-(?:none|${j})|stroke-(?:none|\\d+|${j})`,"SVG"),m("sr-only|not-sr-only|forced-color-adjust-(?:auto|none)","Accessibility"),m("\\[[a-z-]+:.+\\]","Arbitrary property")],hn=[["bg","Backgrounds"],["from","Backgrounds"],["via","Backgrounds"],["to","Backgrounds"],["text","Typography"],["font","Typography"],["leading","Typography"],["tracking","Typography"],["decoration","Typography"],["border","Borders"],["rounded","Borders"],["ring","Borders"],["outline","Borders"],["divide","Borders"],["shadow","Effects"],["opacity","Effects"],["p","Spacing"],["px","Spacing"],["py","Spacing"],["pt","Spacing"],["pr","Spacing"],["pb","Spacing"],["pl","Spacing"],["m","Spacing"],["mx","Spacing"],["my","Spacing"],["mt","Spacing"],["mr","Spacing"],["mb","Spacing"],["ml","Spacing"],["space-x","Spacing"],["space-y","Spacing"],["gap","Flexbox & Grid"],["gap-x","Flexbox & Grid"],["gap-y","Flexbox & Grid"],["grid-cols","Flexbox & Grid"],["grid-rows","Flexbox & Grid"],["basis","Flexbox & Grid"],["w","Sizing"],["h","Sizing"],["size","Sizing"],["min-w","Sizing"],["max-w","Sizing"],["min-h","Sizing"],["max-h","Sizing"],["z","Layout"],["inset","Layout"],["top","Layout"],["right","Layout"],["bottom","Layout"],["left","Layout"],["aspect","Layout"],["columns","Layout"],["animate","Transitions & Animation"],["ease","Transitions & Animation"],["duration","Transitions & Animation"],["fill","SVG"],["stroke","SVG"],["accent","Interactivity"],["caret","Interactivity"],["translate-x","Transforms"],["translate-y","Transforms"],["rotate","Transforms"],["scale","Transforms"],["blur","Filters"],["drop-shadow","Filters"]];hn.sort((n,e)=>e[0].length-n[0].length);var Lo=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:\/\d+)?$/;function we(n){if(!n)return null;let e=/\[.+\]|\(--.+\)/.test(n);for(let[t,o]of Mo)if(t.test(n))return{category:o,standard:!0,arbitrary:e};for(let[t,o]of hn)if(n.startsWith(t+"-")){let i=n.slice(t.length+1);if(Lo.test(i))return{category:o,standard:!1,arbitrary:!1}}return null}var Do=/^(?:q-.+|row|column|col|col-(?:auto|grow|shrink|\d+|(?:xs|sm|md|lg|xl)(?:-\d+)?)|offset-.+|inline|wrap|no-wrap|reverse-wrap|items-(?:start|end|center|baseline|stretch)|justify-(?:start|end|center|between|around|evenly)|content-(?:start|end|center|between|around|stretch)|self-(?:start|end|center|baseline|stretch)|flex-center|gutter-.+|fit|full-(?:width|height)|relative-position|absolute(?:-.+)?|fixed(?:-.+)?|cursor-(?:pointer|not-allowed|inherit|none)|non-selectable|no-pointer-events|all-pointer-events|ellipsis(?:-.+)?|text-(?:primary|secondary|accent|positive|negative|info|warning|dark|white|black|weight-.+|h\d|subtitle\d|body\d|caption|overline|bold|italic|uppercase|lowercase|capitalize|strike|justify|left|right|center|no-wrap)|bg-(?:primary|secondary|accent|positive|negative|info|warning|dark|white|black|transparent)|shadow-(?:\d+|up-\d+|transition)|rounded-borders|order-(?:first|last|none)|hidden|invisible|block|inline-block|flex|overflow-(?:auto|hidden)|scroll|no-scroll|no-margin|no-padding|no-outline|no-border-radius|no-shadow)$/,Bo=n=>Do.test(n);function Tt(n,e,t){let o=!!e?.detected,i=!!t,r=i&&(e?.inaccessibleSheets??0)===0;return n.map(s=>{let l=i?t(s):null,a=ve(s,n);if(a)return{raw:s,kind:"generated",generator:a,variants:[],verified:l};let p=e?.prefix??null,d=dn(s,p),h=we(d.utility),u=e?.otherFrameworks.includes("Quasar")&&Bo(s)?"Quasar":void 0;if(!h)return{raw:s,kind:"custom",variants:d.variants,verified:l,framework:u};if(p&&d.prefix!==p)return{raw:s,kind:"custom",variants:d.variants,verified:l,framework:u};if(!p&&u)return{raw:s,kind:"custom",variants:d.variants,verified:l,framework:u};let f=h.standard?"tailwind":"tailwind-theme";return f==="tailwind-theme"&&(!o||l===!1&&r)&&(f="custom"),{raw:s,kind:f,utility:d.utility,variants:d.variants,important:d.important,negative:d.negative,arbitrary:h.arbitrary,category:f==="custom"?void 0:h.category,verified:l}})}var ne=n=>{let e=parseFloat(n);return Number.isFinite(e)?e:0},he=n=>Math.round(n*100)/100;function At(n,e,t=""){return{top:ne(n.getPropertyValue(`${e}-top${t}`)),right:ne(n.getPropertyValue(`${e}-right${t}`)),bottom:ne(n.getPropertyValue(`${e}-bottom${t}`)),left:ne(n.getPropertyValue(`${e}-left${t}`))}}function Je(n,e){let t=n.getBoundingClientRect(),o=At(e,"margin"),i=At(e,"border","-width"),r=At(e,"padding"),s=n instanceof HTMLElement,l=s?{width:n.offsetWidth,height:n.offsetHeight}:null,a=e.transform!=="none"||e.rotate!=="none"||e.scale!=="none"||e.translate!=="none",p=i.left+i.right,d=i.top+i.bottom,h=r.left+r.right,u=r.top+r.bottom,f,v,x=e.width,E=e.height;if(x.endsWith("px")&&E.endsWith("px")&&e.display!=="inline"){let T=e.boxSizing==="border-box";f=ne(x)-(T?p+h:0),v=ne(E)-(T?d+u:0)}else{let T=l?.width??t.width,D=l?.height??t.height;f=T-p-h,v=D-d-u}let b=null;return s&&n.offsetParent&&(b={x:n.offsetLeft,y:n.offsetTop,parent:re(n.offsetParent,1)}),{viewport:{x:he(t.x),y:he(t.y),width:he(t.width),height:he(t.height)},document:{x:he(t.x+window.scrollX),y:he(t.y+window.scrollY)},offset:b,layout:l,margin:o,border:i,padding:r,content:{width:he(Math.max(0,f)),height:he(Math.max(0,v))},boxSizing:e.boxSizing,transformed:a}}function Ro(n){let e=n.assignedSlot;if(e)return getComputedStyle(e).display==="contents"?J(e):e;let t=J(n);for(;t&&t!==document.documentElement&&getComputedStyle(t).display==="contents";)t=J(t);return t}function Po(n,e){let t=n.display,o=e?.display??"";return{isFlex:t.includes("flex"),isGrid:t.includes("grid"),parentIsFlex:o.includes("flex"),parentIsGrid:o.includes("grid")}}function Io(n){let e=n,t=0;for(;e&&t<60;){let o=M(getComputedStyle(e).backgroundColor);if(o&&!xe(o))return{color:o,from:e===n?"self":re(e,1)};e=J(e),t++}return null}function Ho(n,e){let t=[],o=(l,a,p)=>{let d=M(p);d&&t.push({property:l,label:a,formats:d})},i=M(e.backgroundColor);i&&!xe(i)&&t.push({property:"background-color",label:"Background",formats:i}),o("color","Text",e.color);let s=["top","right","bottom","left"].filter(l=>ne(e.getPropertyValue(`border-${l}-width`))>0&&e.getPropertyValue(`border-${l}-style`)!=="none");if(s.length){let l=s.map(a=>e.getPropertyValue(`border-${a}-color`));l.every(a=>a===l[0])?o("border-color",s.length===4?"Border":`Border (${s.join(", ")})`,l[0]):s.forEach((a,p)=>o(`border-${a}-color`,`Border ${a}`,l[p]))}return e.outlineStyle!=="none"&&ne(e.outlineWidth)>0&&o("outline-color","Outline",e.outlineColor),e.textDecorationLine!=="none"&&o("text-decoration-color","Decoration",e.textDecorationColor),n instanceof SVGElement&&(e.fill&&e.fill!=="none"&&!e.fill.startsWith("url")&&o("fill","Fill",e.fill),e.stroke&&e.stroke!=="none"&&!e.stroke.startsWith("url")&&o("stroke","Stroke",e.stroke)),e.caretColor&&e.caretColor!=="auto"&&e.caretColor!==e.color&&o("caret-color","Caret",e.caretColor),e.accentColor&&e.accentColor!=="auto"&&o("accent-color","Accent",e.accentColor),t}function zo(n){let e=[],t=n.backgroundImage;t&&t.includes("gradient(")&&e.push({property:"background-image",value:t,stops:Ft(t)});let o=n.borderImageSource;return o&&o.includes("gradient(")&&e.push({property:"border-image-source",value:o,stops:Ft(o)}),e}function No(n,e,t){let o=Array.from(n.classList),i=null;if(t)try{let r=H(n),s=se(r),l=r instanceof ShadowRoot?se(document):null;i=a=>s.classes.has(a)||!!l?.classes.has(a)}catch{i=null}return Tt(o,e,i)}function Mt(n,e){let t=getComputedStyle(n),o=Ro(n),i=J(n),r=o?getComputedStyle(o):null,s=i?getComputedStyle(i):null,l={},a=n.style;if(a)for(let b=0;b<a.length;b++){let T=a[b],D=a.getPropertyPriority(T);l[T]=a.getPropertyValue(T)+(D?` !${D}`:"")}let p=new Set(Object.keys(l)),d={};for(let b of xt){let T=t.getPropertyValue(b.name),D={value:T,origin:p.has(b.name)?"inline":"computed"};Wt.has(b.name)&&s&&D.origin==="computed"&&s.getPropertyValue(b.name)===T&&(D.sameAsParent=!0),Kt(b.name,T)&&(D.isDefault=!0),d[b.name]=D}let{selector:h,unique:u}=Te(n),f={};for(let b of Array.from(n.attributes))b.name!=="class"&&b.name!=="style"&&(f[b.name]=b.value.slice(0,300));let v=ne(getComputedStyle(document.documentElement).fontSize)||16,x=n.tagName.toLowerCase(),E=Ut(n);return{schema:1,capturedAt:new Date().toISOString(),page:{url:location.href,title:document.title,viewport:{width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio},rootFontSize:v},element:{tag:x,id:n.id,classes:Array.from(n.classList),name:`${re(n)}${E?` "${E.slice(0,24)}"`:""}`,selector:h,selectorUnique:u,shadowHosts:je(n),frameUrl:location.href,attributes:f,textSnippet:E,childElementCount:n.childElementCount},box:Je(n,t),styles:d,inline:l,colors:Ho(n,t),gradients:zo(t),effectiveBackground:Io(n),classes:No(n,e.detection,e.verifyClasses),layoutContext:Po(t,r)}}function Oo(n){if(!(n instanceof HTMLIFrameElement||n instanceof HTMLFrameElement))return null;try{return n.contentDocument?"same-origin":"cross-origin"}catch{return"cross-origin"}}function un(n,e){let t=getComputedStyle(n),o=Je(n,t),i=M(t.backgroundColor),r=[t.borderTopWidth,t.borderRightWidth,t.borderBottomWidth,t.borderLeftWidth],s=r.some(h=>ne(h)>0)&&t.borderTopStyle+t.borderRightStyle+t.borderBottomStyle+t.borderLeftStyle!=="nonenonenonenone",l=t.display,a=t.fontFamily.split(",")[0].replace(/["']/g,"").trim(),p=q(t.borderTopLeftRadius,t.borderTopRightRadius,t.borderBottomRightRadius,t.borderBottomLeftRadius),d=t.rowGap===t.columnGap?t.rowGap:`${t.rowGap} ${t.columnGap}`;return{el:n,name:re(n),tag:n.tagName.toLowerCase(),box:o,bg:i&&!xe(i)?i:null,gradient:t.backgroundImage.includes("gradient("),text:M(t.color),border:s?{width:q(...r),color:M(t.borderTopColor),style:t.borderTopStyle}:null,font:{size:t.fontSize,weight:t.fontWeight,family:a,lineHeight:t.lineHeight},radius:p,padding:q(t.paddingTop,t.paddingRight,t.paddingBottom,t.paddingLeft),margin:q(t.marginTop,t.marginRight,t.marginBottom,t.marginLeft),display:l,position:t.position,flex:l.includes("flex")?`${t.flexDirection} \xB7 ${t.justifyContent} \xB7 ${t.alignItems}${d!=="normal"?` \xB7 gap ${d}`:""}`:null,grid:l.includes("grid")?`${t.gridTemplateColumns.split(" ").length} cols${d!=="normal"?` \xB7 gap ${d}`:""}`:null,shadow:t.boxShadow!=="none",opacity:t.opacity,classes:Tt(Array.from(n.classList),e,null),inShadow:n.getRootNode()instanceof ShadowRoot,closedHostHint:n.tagName.includes("-")&&!n.shadowRoot&&n.childElementCount===0,iframe:Oo(n)}}var Lt=new WeakMap;function fn(n){if(Lt.has(n))return Lt.get(n);let e=new Map,t=0;for(let s of n.classes){if(++t>8e3)break;let l=Le(s),a=l[l.length-1].replace(/^!/,"").replace(/^-/,"");if(l.length>1&&/^[a-z]{1,8}$/.test(l[0])&&l[0]!=="md"&&we(l.slice(1).join(":"))?.standard){let d=`${l[0]}:`;/^(sm|lg|xl|2xl|hover|focus|active|dark|group|peer|first|last|disabled)$/.test(l[0])||e.set(d,(e.get(d)??0)+1)}let p=/^([a-z]{1,8}-)(.+)$/.exec(a);!p||we(a)?.standard||we(p[2])?.standard&&e.set(p[1],(e.get(p[1])??0)+1)}let o=null,i=0;for(let[s,l]of e)l>i&&([o,i]=[s,l]);let r=i>=8?o:null;return Lt.set(n,r),r}var Vo=["--tw-ring-offset-width","--tw-border-spacing-x","--tw-translate-x","--tw-pan-x"],Go=["--tw-border-style","--tw-shadow","--tw-ring-shadow","--tw-font-weight","--tw-translate-x"],Be=null;function Dt(n=document,e=3e3){if(Be&&Be.root===n&&performance.now()-Be.at<e)return Be.value;let t=[],o=[],i=null,r=document.documentElement,s=(n instanceof ShadowRoot?n.host:document.body)??r;try{let u=getComputedStyle(s),f=getComputedStyle(r);for(let v of Vo)if(u.getPropertyValue(v).trim()){t.push(`computed ${v} present on elements`);break}if(!t.length){for(let v of Go)if(u.getPropertyValue(v).trim()){t.push(`computed ${v} present (registered custom property)`);break}}(f.getPropertyValue("--default-font-family").trim()||f.getPropertyValue("--tw-font-sans").trim())&&t.push(":root defines Tailwind v4 theme variables"),(f.getPropertyValue("--bs-body-font-family").trim()||f.getPropertyValue("--bs-blue").trim())&&o.push(":root defines --bs-* variables")}catch{}let l=se(n);if(n instanceof ShadowRoot){let u=se(document);for(let f of u.tw)t.length<4&&t.push(f)}for(let u of l.tw)t.length<4&&!t.includes(u)&&t.push(u);for(let u of l.bs)o.length<3&&o.push(u);let a=t.length>0,p=a?fn(l)??(n instanceof ShadowRoot?fn(se(document)):null):null,d=[];try{(document.querySelector(".q-layout, .q-page, .q-btn, .q-icon, .q-chip, .q-table, .q-field")||l.classes.has("q-btn"))&&d.push("Quasar")}catch{}a&&(l.twV4||t.some(u=>u.includes("v4")||u.includes("@property"))?i="v4":t.some(u=>u.includes("--tw-ring-offset-width")||u.includes("--tw-border-spacing-x"))?i="v3":i="unknown");let h={detected:a,version:i,evidence:t,bootstrap:o.length>0,bootstrapEvidence:o,inaccessibleSheets:l.inaccessible,prefix:p,otherFrameworks:d};return Be={at:performance.now(),root:n,value:h},h}function Re(n){return n==="light"||n==="dark"?n:"system"}function _o(n,e){return n==="system"?e?"dark":"light":n}function Uo(){try{return typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null}catch{return null}}function mn(n,e,t=Uo()){let o=Re(e),i=null,r=!1,s=new Set,l=()=>{if(r)return;let p=i??o,d=_o(p,t?.matches??!1);n.dataset.theme!==d&&(n.dataset.theme=d);for(let h of s)h(p)},a=()=>{(i??o)==="system"&&l()};return t?.addEventListener("change",a),l(),{update(p){o=Re(p),l()},preview(p){i=p,l()},subscribe(p){return r?()=>{}:(s.add(p),p(i??o),()=>s.delete(p))},get choice(){return i??o},dispose(){r=!0,t?.removeEventListener("change",a),s.clear()}}}var Pe={colorFormat:"hex",boxModelOverlay:!0,appearance:"system",glassTransparency:60,edgeRefraction:true};async function gn(){try{let n=await chrome.storage.sync.get(Pe),e={...Pe,...n};return e.appearance=Re(e.appearance),e}catch{return{...Pe}}}function bn(n){let e=(t,o)=>{if(o!=="sync")return;let i={};for(let[r,s]of Object.entries(t))if(Object.hasOwn(Pe,r))i[r]=r==="appearance"?Re(s.newValue):s.newValue??Pe[r];n(i)};try{chrome.storage.onChanged.addListener(e)}catch{}return()=>{try{chrome.storage.onChanged.removeListener(e)}catch{}}}async function vn(n,e){try{if(navigator.clipboard&&window.isSecureContext&&document.hasFocus())return await navigator.clipboard.writeText(n),!0}catch{}try{let t=document.createElement("textarea");t.value=n,t.setAttribute("readonly",""),t.style.setProperty("position","fixed"),t.style.setProperty("left","-9999px"),t.style.setProperty("top","0"),t.style.setProperty("opacity","0"),e.appendChild(t);let o=document.activeElement??null;t.focus({preventScroll:!0}),t.select();let i=document.execCommand("copy");return t.remove(),o?.focus?.({preventScroll:!0}),i}catch{return!1}}// Prefer the normal anchor. Only move a card if another inspector would cover it.
function keepCardClear(origin, size, screen, obstacles, pointer, target) {
    const w = size.width, h = size.height, gap = 8;
    const right = Math.max(gap, screen.width - w - gap);
    const bottom = Math.max(gap, screen.height - h - gap);
    const norm = (x,y) => ({x:Math.max(gap,Math.min(right,x)),y:Math.max(gap,Math.min(bottom,y))});
    const start = norm(origin.x,origin.y);
    const overlap = (pos,rect,space=gap) =>
        Math.max(0,Math.min(pos.x+w,rect.right+space)-Math.max(pos.x,rect.left-space)) *
        Math.max(0,Math.min(pos.y+h,rect.bottom+space)-Math.max(pos.y,rect.top-space));
    const occupied = obstacles.filter(o=>o.width>0 && o.height>0);
    if (!occupied.some(rect=>overlap(start,rect))) return start;
    const xs = [start.x,gap,right], ys = [start.y,gap,bottom];
    for(const bar of occupied) {
        xs.push(bar.left-w-gap,bar.right+gap);
        ys.push(bar.top-h-gap,bar.bottom+gap);
    }
    let best=start, min=Infinity;
    for (const x of xs) for(const y of ys) {
        const pos=norm(x,y);
        const blocksPointer = pointer && pointer.x>=pos.x-3 && pointer.x<=pos.x+w+3 &&
            pointer.y>=pos.y-3 && pointer.y<=pos.y+h+3;
        const cover=occupied.reduce((sum,rect)=>sum+overlap(pos,rect),0);
        const distance=Math.hypot(pos.x-start.x,pos.y-start.y);
        const score=(blocksPointer?1e12:0) + cover*1000 +
            (target && Number.isFinite(target.left) ? overlap(pos,target,0) : 0) + distance;
        if(score<min){min=score;best=pos}
    }
    return best;
}

function xn(n,e,t,o,i=10){let{width:r,height:s}=e,l=t.width,a=t.height,p=b=>Math.max(8,Math.min(b,l-r-8)),d=b=>Math.max(8,Math.min(b,a-s-8)),h=n.y+n.height,u=n.x+n.width,f=[{x:p(n.x),y:h+i,fits:h+i+s<=a-8},{x:p(n.x),y:n.y-i-s,fits:n.y-i-s>=8},{x:u+i,y:d(n.y),fits:u+i+r<=l-8},{x:n.x-i-r,y:d(n.y),fits:n.x-i-r>=8}],v=b=>!!o&&o.x>=b.x-4&&o.x<=b.x+r+4&&o.y>=b.y-4&&o.y<=b.y+s+4;for(let b of f)if(b.fits&&!v(b))return{x:b.x,y:b.y};let x=o?.x??l/2,E=o?.y??a/2;return{x:x>l/2?8:Math.max(8,l-r-8),y:E>a/2?8:Math.max(8,a-s-8)}}function yn(n,e,t,o){return{x:Math.max(8-t+60,Math.min(n,window.innerWidth-60)),y:Math.max(8,Math.min(e,window.innerHeight-32))}}function wn(n,e,t,o=12){let{width:i,height:r}=e,{width:s,height:l}=t,a=Math.max(8,Math.min(n.y-60,l-r-8)),p=n.x+n.width,d=x=>Math.max(8,Math.min(x,s-i-8)),h=Math.min(r,380),u=l-(n.y+n.height)-o-8,f=n.y-o-8,v=()=>u>=h?{x:d(n.x),y:n.y+n.height+o}:f>=h?{x:d(n.x),y:Math.max(8,n.y-o-Math.min(r,f))}:null;if(n.height<160){let x=v();if(x)return x}return p+o+i<=s-8?{x:p+o,y:a}:n.x-o-i>=8?{x:n.x-o-i,y:a}:v()??{x:s-i-8,y:8}}var jo=12e3,kn=n=>!xe(M(n.backgroundColor))||n.backgroundImage!=="none",Wo=n=>["Top","Right","Bottom","Left"].some(e=>parseFloat(n.getPropertyValue(`border-${e.toLowerCase()}-width`))>0&&n.getPropertyValue(`border-${e.toLowerCase()}-style`)!=="none");function Bt(n){let e=getComputedStyle(n);if(kn(e)||Wo(e))return null;let t=n.getBoundingClientRect(),o=t.width*t.height;if(!o)return null;let i=J(n);for(let r=0;i&&r<3;r++,i=J(i)){let s=getComputedStyle(i);if(!kn(s))continue;let l=i.getBoundingClientRect(),a=l.width*l.height,p=window.innerWidth*window.innerHeight,d=a<=jo;return a>0&&(o/a>=.35||d)&&a<p*.2?i:null}return null}function c(n,e={},t=[]){let o=document.createElement(n);if(e.class&&(o.className=e.class),e.text!==void 0&&(o.textContent=e.text),e.title&&(o.title=e.title),e.attrs)for(let[i,r]of Object.entries(e.attrs))o.setAttribute(i,r);if(e.style)for(let[i,r]of Object.entries(e.style))o.style.setProperty(i,r);if(e.on)for(let[i,r]of Object.entries(e.on))o.addEventListener(i,r);return Ko(o,t),o}function Ko(n,e){for(let t of e)t==null||t===!1||n.appendChild(typeof t=="string"||typeof t=="number"?document.createTextNode(String(t)):t)}function X(n){for(;n.firstChild;)n.removeChild(n.firstChild)}var Sn="http://www.w3.org/2000/svg",qo={copy:["M9 9h10v10H9z","M5 15V5h10"],close:["M6 6l12 12","M18 6L6 18"],min:["M6 12h12"],max:["M6 9h12v9H6z"],up:["M5.5 15l6.5-6.5 6.5 6.5"],down:["M5.5 9l6.5 6.5L18.5 9"],left:["M15 5.5L8.5 12l6.5 6.5"],right:["M9 5.5l6.5 6.5L9 18.5"],refresh:["M20 11a8 8 0 1 0-2.3 5.7","M20 5v6h-6"],check:["M5 12l5 5 9-10"],chevron:["M9 6l6 6-6 6"],target:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8"],plus:["M12 6v12","M6 12h12"],zoom:["M7 7h7l-7 7z","M17 17h-7l7-7z"],pencil:["M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16z","M13.5 6.5l4 4"],pipette:["M14.5 6.5l3 3","M16 4.5a2.1 2.1 0 0 1 3 3l-2 2-3-3z","M14 8l-8.5 8.5L5 19l2.5-.5L16 10"],compare:["M9 5.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13","M15 5.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13"],undo:["M9 13L4 8l5-5","M4 8h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["M15 13l5-5-5-5","M20 8H9.5a5.5 5.5 0 0 0 0 11H13"],reset:["M4 12a8 8 0 1 0 2.4-5.7","M4 4.5v4.5h4.5"],outline:["M4 8V4h4","M16 4h4v4","M20 16v4h-4","M8 20H4v-4","M11 4h2","M11 20h2","M4 11v2","M20 11v2"],layers:["M12 3.5l8.5 4.5-8.5 4.5L3.5 8z","M3.5 12l8.5 4.5 8.5-4.5","M3.5 16l8.5 4.5 8.5-4.5"],pin:["M9 3.5h6","M10 3.5v6L7 13.5h10l-3-4v-6","M12 13.5v7"],clipboard:["M9 4.5h6v3H9z","M15 6h2.5a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-11A1.5 1.5 0 0 1 6.5 6H9"]};function V(n,e=14){let t=document.createElementNS(Sn,"svg");t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("width",String(e)),t.setAttribute("height",String(e)),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width",e<=12?"2.2":"1.9"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");for(let o of qo[n]??[]){let i=document.createElementNS(Sn,"path");i.setAttribute("d",o),t.appendChild(i)}return t}function z(n,e,t,o=""){let i=c("button",{class:`ib ${o}`.trim(),title:e,attrs:{type:"button","aria-label":e}},[V(n)]);return i.addEventListener("click",r=>{r.stopPropagation(),t(r)}),i}function oe(n,e=""){let t=c("span",{class:`sw ${e}`.trim()}),o=c("span",{class:"sw-fill"});return o.style.setProperty("background",n),t.appendChild(o),t}function Qe(n,e,t,o=3){let i=c("span",{class:"name"},[c("span",{class:"t",text:n})]);e&&i.appendChild(c("span",{class:"i",text:`#${e}`}));let r=t.slice(0,o);return r.length&&i.appendChild(c("span",{class:"c",text:r.map(s=>`.${s}`).join("")})),t.length>o&&i.appendChild(c("span",{class:"muted",text:` +${t.length-o}`})),i.title=`${n}${e?`#${e}`:""}${t.map(s=>`.${s}`).join("")}`,i}function L(n){return Math.abs(n-Math.round(n))<.01?String(Math.round(n)):n.toFixed(2).replace(/0+$/,"").replace(/\.$/,"")}function Cn(n,e){if(!n.endsWith("px"))return"";let t=parseFloat(n);return!t||!e?"":` (${+(t/e).toFixed(3)}rem)`}function Fn(n,e,t){let o=c("div",{class:"v",title:t},[typeof e=="string"?c("span",{class:"tx",text:e}):e]);return[c("div",{class:"k",text:n}),o]}function Ie(n,e){return c("span",{class:"v"},[oe(n.source),c("span",{class:"tx",text:ee(n,e)})])}function F(n,e,t,o,i={}){let r=typeof e=="string"?c("span",{class:"tx",text:e||"\u2014"}):e,s=c("div",{class:`v${i.wrap?" wrap":""}`,title:i.title??(typeof e=="string"?e:void 0)},[i.lead??null,r,...i.badges??[]]),l=t!==null?z("copy",`Copy ${n}`,()=>o(t,n),"sm cp"):c("span");return c("div",{class:"row-hover"},[c("div",{class:"k",text:n,title:n}),s,l])}function ae(n,e,t){return c("span",{class:`badge ${e}`,text:n,title:t})}var En=new Map;function Z(n,e,t,o={}){let i=En.get(n)??o.open??!0,r=c("div",{class:"sec-b"},t),s=c("div",{class:`sec${i?" open":""}`}),l=c("span",{class:"chev"});l.appendChild(Xo());let a=c("div",{class:"sec-h",attrs:{role:"button",tabindex:"0","aria-expanded":String(i)}},[l,e,o.count?c("span",{class:"cnt",text:o.count}):null,c("span",{class:"sp"}),...o.actions??[]]),p=()=>{let d=!s.classList.contains("open");s.classList.toggle("open",d),a.setAttribute("aria-expanded",String(d)),En.set(n,d)};return a.addEventListener("click",p),a.addEventListener("keydown",d=>{d.target===d.currentTarget&&(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),p())}),s.append(a,r),s}function Xo(){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("width","10"),n.setAttribute("height","10"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","3");let e=document.createElementNS("http://www.w3.org/2000/svg","path");return e.setAttribute("d","M9 6l6 6-6 6"),n.appendChild(e),n}var et=class{el;shownFor=null;constructor(e){this.el=c("div",{class:"panel hover",attrs:{"aria-hidden":"true"}}),e.appendChild(this.el)}render(e,t,o,i,r=!1,s=null){this.shownFor=e.el,X(this.el);let l=e.el,{width:a,height:p}=e.box.viewport;if(this.el.appendChild(c("div",{class:"head"},[Qe(e.tag,l.id,Array.from(l.classList),2),c("span",{class:"dims",text:`${L(a)} \xD7 ${L(p)}`})])),e.inShadow&&this.el.appendChild(c("div",{class:"flag",text:"Inside an open shadow root"})),s){let x=getComputedStyle(s).backgroundColor;this.el.appendChild(c("div",{class:"flag info"},["Colour comes from parent ",c("b",{text:re(s,1)}),c("span",{class:"sw-inline"},[Ie(M(x)??M("transparent"),t)]),r?" \xB7 click or E edits it":" \xB7 press [ or E"]))}e.iframe==="same-origin"?this.el.appendChild(c("div",{class:"flag",text:"iframe: move the pointer inside to inspect its content."})):e.iframe==="cross-origin"?this.el.appendChild(c("div",{class:"flag",text:"Cross-origin iframe. Its content can only be inspected if the extension has access to that site. The <iframe> element itself is shown."})):e.closedHostHint&&this.el.appendChild(c("div",{class:"flag",text:"Custom element without an open shadow root. If it uses a closed root, its internals cannot be inspected."}));let d=c("div",{class:"rows"}),h=(x,E,b)=>d.append(...Fn(x,E,b));if(e.text&&h("Text",Ie(e.text,t)),e.bg?h("Background",Ie(e.bg,t)):h("Background",e.gradient?"gradient":"transparent"),e.gradient&&e.bg&&h("Image","gradient"),h("Font",`${e.font.size} \xB7 ${e.font.weight} \xB7 ${e.font.family}`,e.font.family),h("Line height",e.font.lineHeight),h("Padding",e.padding),h("Margin",e.margin),e.radius!=="0px"&&h("Radius",e.radius),e.border&&e.border.color){let x=c("span",{class:"v"},[Ie(e.border.color,t),c("span",{class:"tx muted",text:`${e.border.width} ${e.border.style}`})]);h("Border",x)}h("Display",e.flex?`flex \xB7 ${e.flex}`:e.grid?`grid \xB7 ${e.grid}`:e.display),e.position!=="static"&&h("Position",e.position),e.shadow&&h("Shadow","box-shadow"),e.opacity!=="1"&&h("Opacity",e.opacity);let u=e.classes.filter(x=>x.kind==="tailwind"||x.kind==="tailwind-theme").length;if(e.classes.length){let x=o?.detected?"Tailwind":"Tailwind-like";h("Classes",`${e.classes.length}${u?` \xB7 ${u} ${x}`:""}`)}this.el.appendChild(d);let f=c("div",{class:"hint"}),v=x=>c("kbd",{text:x});f.append(r?"Click ":"Click/",r?"":v("P"),r?"edit \xB7 ":" pin \xB7 ",r?"":v("E"),r?"":" edit \xB7 ",v("["),v("]")," parent/child \xB7 ",v("Esc")),this.el.appendChild(f),this.el.classList.add("on")}place(e,t,obstacles=[]){
    const size=this.el.getBoundingClientRect();
    const screen={width:window.innerWidth,height:window.innerHeight};
    const i=keepCardClear(xn(e,size,screen,t),size,screen,obstacles,t,e);
this.el.style.setProperty("left",`${i.x}px`),this.el.style.setProperty("top",`${i.y}px`)}get currentRect(){return this.el.getBoundingClientRect()}get target(){return this.shownFor}hide(){this.el.classList.remove("on"),this.shownFor=null}};var ke=(n,e,t,o,i)=>{n.style.setProperty("left",`${e}px`),n.style.setProperty("top",`${t}px`),n.style.setProperty("width",`${Math.max(0,o)}px`),n.style.setProperty("height",`${Math.max(0,i)}px`)},Rt=(n,e,t,o,i)=>{n.style.setProperty("border-width",`${Math.max(0,e)}px ${Math.max(0,t)}px ${Math.max(0,o)}px ${Math.max(0,i)}px`)},tt=class{el;margin=c("div",{class:"hl-box hl-margin"});border=c("div",{class:"hl-box hl-border"});padding=c("div",{class:"hl-box hl-padding"});content=c("div",{class:"hl-box hl-content"});outline=c("div",{class:"hl-box hl-outline"});label=c("div",{class:"hl-label"});constructor(e){this.el=c("div",{class:"hl"},[this.margin,this.border,this.padding,this.content,this.outline,this.label]),e.appendChild(this.el)}show(e,t,o,i,r=!1){let{x:s,y:l,width:a,height:p}=e.viewport,d=e.margin,h=e.border,u=e.padding;this.el.classList.add("on"),this.el.classList.toggle("simple",i),this.el.classList.toggle("bare",r);let f=Math.max(0,d.left),v=Math.max(0,d.top);ke(this.margin,s-f,l-v,a+f+Math.max(0,d.right),p+v+Math.max(0,d.bottom)),Rt(this.margin,d.top,d.right,d.bottom,d.left),ke(this.border,s,l,a,p),Rt(this.border,h.top,h.right,h.bottom,h.left),ke(this.padding,s+h.left,l+h.top,a-h.left-h.right,p-h.top-h.bottom),Rt(this.padding,u.top,u.right,u.bottom,u.left),ke(this.content,s+h.left+u.left,l+h.top+u.top,a-h.left-h.right-u.left-u.right,p-h.top-h.bottom-u.top-u.bottom),ke(this.outline,s,l,a,p),this.label.textContent="",r&&this.label.append(c("span",{class:"ed-cue"},[V("pencil",11)])),this.label.append(c("span",{class:"t",text:t}),document.createTextNode(o),c("span",{class:"d",text:`${$n(a)} \xD7 ${$n(p)}`}));let x=22,E=l-v-x-2;E<2&&(E=l+p+Math.max(0,d.bottom)+4),E+x>window.innerHeight-2&&(E=Math.max(2,l+2)),this.label.style.setProperty("top",`${E}px`),this.label.style.setProperty("left",`${Math.max(2,Math.min(s,window.innerWidth-260))}px`),this.label.style.setProperty("max-width",`${Math.max(120,window.innerWidth-8)}px`)}hide(){this.el.classList.remove("on")}},$n=n=>Math.abs(n-Math.round(n))<.01?String(Math.round(n)):n.toFixed(1),nt=class{el;constructor(e,t){this.el=c("div",{class:"pin-outline"},[c("span",{class:"pin-tag",text:`#${t}`})]),e.appendChild(this.el)}update(e,t){if(!e||e.width===0&&e.height===0){this.el.style.setProperty("display","none");return}this.el.style.removeProperty("display"),this.el.classList.toggle("detached",t),this.el.classList.toggle("low",e.y<24),ke(this.el,e.x,e.y,e.width,e.height)}remove(){this.el.remove()}};var Tn={black:"#000000",white:"#FFFFFF","slate-50":"#F8FAFC","slate-100":"#F1F5F9","slate-200":"#E2E8F0","slate-300":"#CBD5E1","slate-400":"#94A3B8","slate-500":"#64748B","slate-600":"#475569","slate-700":"#334155","slate-800":"#1E293B","slate-900":"#0F172A","slate-950":"#020617","gray-50":"#F9FAFB","gray-100":"#F3F4F6","gray-200":"#E5E7EB","gray-300":"#D1D5DB","gray-400":"#9CA3AF","gray-500":"#6B7280","gray-600":"#4B5563","gray-700":"#374151","gray-800":"#1F2937","gray-900":"#111827","gray-950":"#030712","zinc-50":"#FAFAFA","zinc-100":"#F4F4F5","zinc-200":"#E4E4E7","zinc-300":"#D4D4D8","zinc-400":"#A1A1AA","zinc-500":"#71717A","zinc-600":"#52525B","zinc-700":"#3F3F46","zinc-800":"#27272A","zinc-900":"#18181B","zinc-950":"#09090B","neutral-50":"#FAFAFA","neutral-100":"#F5F5F5","neutral-200":"#E5E5E5","neutral-300":"#D4D4D4","neutral-400":"#A3A3A3","neutral-500":"#737373","neutral-600":"#525252","neutral-700":"#404040","neutral-800":"#262626","neutral-900":"#171717","neutral-950":"#0A0A0A","stone-50":"#FAFAF9","stone-100":"#F5F5F4","stone-200":"#E7E5E4","stone-300":"#D6D3D1","stone-400":"#A8A29E","stone-500":"#78716C","stone-600":"#57534E","stone-700":"#44403C","stone-800":"#292524","stone-900":"#1C1917","stone-950":"#0C0A09","red-50":"#FEF2F2","red-100":"#FEE2E2","red-200":"#FECACA","red-300":"#FCA5A5","red-400":"#F87171","red-500":"#EF4444","red-600":"#DC2626","red-700":"#B91C1C","red-800":"#991B1B","red-900":"#7F1D1D","red-950":"#450A0A","orange-50":"#FFF7ED","orange-100":"#FFEDD5","orange-200":"#FED7AA","orange-300":"#FDBA74","orange-400":"#FB923C","orange-500":"#F97316","orange-600":"#EA580C","orange-700":"#C2410C","orange-800":"#9A3412","orange-900":"#7C2D12","orange-950":"#431407","amber-50":"#FFFBEB","amber-100":"#FEF3C7","amber-200":"#FDE68A","amber-300":"#FCD34D","amber-400":"#FBBF24","amber-500":"#F59E0B","amber-600":"#D97706","amber-700":"#B45309","amber-800":"#92400E","amber-900":"#78350F","amber-950":"#451A03","yellow-50":"#FEFCE8","yellow-100":"#FEF9C3","yellow-200":"#FEF08A","yellow-300":"#FDE047","yellow-400":"#FACC15","yellow-500":"#EAB308","yellow-600":"#CA8A04","yellow-700":"#A16207","yellow-800":"#854D0E","yellow-900":"#713F12","yellow-950":"#422006","lime-50":"#F7FEE7","lime-100":"#ECFCCB","lime-200":"#D9F99D","lime-300":"#BEF264","lime-400":"#A3E635","lime-500":"#84CC16","lime-600":"#65A30D","lime-700":"#4D7C0F","lime-800":"#3F6212","lime-900":"#365314","lime-950":"#1A2E05","green-50":"#F0FDF4","green-100":"#DCFCE7","green-200":"#BBF7D0","green-300":"#86EFAC","green-400":"#4ADE80","green-500":"#22C55E","green-600":"#16A34A","green-700":"#15803D","green-800":"#166534","green-900":"#14532D","green-950":"#052E16","emerald-50":"#ECFDF5","emerald-100":"#D1FAE5","emerald-200":"#A7F3D0","emerald-300":"#6EE7B7","emerald-400":"#34D399","emerald-500":"#10B981","emerald-600":"#059669","emerald-700":"#047857","emerald-800":"#065F46","emerald-900":"#064E3B","emerald-950":"#022C22","teal-50":"#F0FDFA","teal-100":"#CCFBF1","teal-200":"#99F6E4","teal-300":"#5EEAD4","teal-400":"#2DD4BF","teal-500":"#14B8A6","teal-600":"#0D9488","teal-700":"#0F766E","teal-800":"#115E59","teal-900":"#134E4A","teal-950":"#042F2E","cyan-50":"#ECFEFF","cyan-100":"#CFFAFE","cyan-200":"#A5F3FC","cyan-300":"#67E8F9","cyan-400":"#22D3EE","cyan-500":"#06B6D4","cyan-600":"#0891B2","cyan-700":"#0E7490","cyan-800":"#155E75","cyan-900":"#164E63","cyan-950":"#083344","sky-50":"#F0F9FF","sky-100":"#E0F2FE","sky-200":"#BAE6FD","sky-300":"#7DD3FC","sky-400":"#38BDF8","sky-500":"#0EA5E9","sky-600":"#0284C7","sky-700":"#0369A1","sky-800":"#075985","sky-900":"#0C4A6E","sky-950":"#082F49","blue-50":"#EFF6FF","blue-100":"#DBEAFE","blue-200":"#BFDBFE","blue-300":"#93C5FD","blue-400":"#60A5FA","blue-500":"#3B82F6","blue-600":"#2563EB","blue-700":"#1D4ED8","blue-800":"#1E40AF","blue-900":"#1E3A8A","blue-950":"#172554","indigo-50":"#EEF2FF","indigo-100":"#E0E7FF","indigo-200":"#C7D2FE","indigo-300":"#A5B4FC","indigo-400":"#818CF8","indigo-500":"#6366F1","indigo-600":"#4F46E5","indigo-700":"#4338CA","indigo-800":"#3730A3","indigo-900":"#312E81","indigo-950":"#1E1B4B","violet-50":"#F5F3FF","violet-100":"#EDE9FE","violet-200":"#DDD6FE","violet-300":"#C4B5FD","violet-400":"#A78BFA","violet-500":"#8B5CF6","violet-600":"#7C3AED","violet-700":"#6D28D9","violet-800":"#5B21B6","violet-900":"#4C1D95","violet-950":"#2E1065","purple-50":"#FAF5FF","purple-100":"#F3E8FF","purple-200":"#E9D5FF","purple-300":"#D8B4FE","purple-400":"#C084FC","purple-500":"#A855F7","purple-600":"#9333EA","purple-700":"#7E22CE","purple-800":"#6B21A8","purple-900":"#581C87","purple-950":"#3B0764","fuchsia-50":"#FDF4FF","fuchsia-100":"#FAE8FF","fuchsia-200":"#F5D0FE","fuchsia-300":"#F0ABFC","fuchsia-400":"#E879F9","fuchsia-500":"#D946EF","fuchsia-600":"#C026D3","fuchsia-700":"#A21CAF","fuchsia-800":"#86198F","fuchsia-900":"#701A75","fuchsia-950":"#4A044E","pink-50":"#FDF2F8","pink-100":"#FCE7F3","pink-200":"#FBCFE8","pink-300":"#F9A8D4","pink-400":"#F472B6","pink-500":"#EC4899","pink-600":"#DB2777","pink-700":"#BE185D","pink-800":"#9D174D","pink-900":"#831843","pink-950":"#500724","rose-50":"#FFF1F2","rose-100":"#FFE4E6","rose-200":"#FECDD3","rose-300":"#FDA4AF","rose-400":"#FB7185","rose-500":"#F43F5E","rose-600":"#E11D48","rose-700":"#BE123C","rose-800":"#9F1239","rose-900":"#881337","rose-950":"#4C0519"},An={black:"#000000",white:"#FFFFFF","red-50":"#FEF2F2","red-100":"#FFE2E2","red-200":"#FFC9C9","red-300":"#FFA2A2","red-400":"#FF6467","red-500":"#FB2C36","red-600":"#E7000B","red-700":"#C10007","red-800":"#9F0712","red-900":"#82181A","red-950":"#460809","orange-50":"#FFF7ED","orange-100":"#FFEDD4","orange-200":"#FFD6A7","orange-300":"#FFB86A","orange-400":"#FF8904","orange-500":"#FF6900","orange-600":"#F54900","orange-700":"#CA3500","orange-800":"#9F2D00","orange-900":"#7E2A0C","orange-950":"#441306","amber-50":"#FFFBEB","amber-100":"#FEF3C6","amber-200":"#FEE685","amber-300":"#FFD230","amber-400":"#FFB900","amber-500":"#FE9A00","amber-600":"#E17100","amber-700":"#BB4D00","amber-800":"#973C00","amber-900":"#7B3306","amber-950":"#461901","yellow-50":"#FEFCE8","yellow-100":"#FEF9C2","yellow-200":"#FFF085","yellow-300":"#FFDF20","yellow-400":"#FDC700","yellow-500":"#F0B100","yellow-600":"#D08700","yellow-700":"#A65F00","yellow-800":"#894B00","yellow-900":"#733E0A","yellow-950":"#432004","lime-50":"#F7FEE7","lime-100":"#ECFCCA","lime-200":"#D8F999","lime-300":"#BBF451","lime-400":"#9AE600","lime-500":"#7CCF00","lime-600":"#5EA500","lime-700":"#497D00","lime-800":"#3C6300","lime-900":"#35530E","lime-950":"#192E03","green-50":"#F0FDF4","green-100":"#DCFCE7","green-200":"#B9F8CF","green-300":"#7BF1A8","green-400":"#05DF72","green-500":"#00C950","green-600":"#00A63E","green-700":"#008236","green-800":"#016630","green-900":"#0D542B","green-950":"#032E15","emerald-50":"#ECFDF5","emerald-100":"#D0FAE5","emerald-200":"#A4F4CF","emerald-300":"#5EE9B5","emerald-400":"#00D492","emerald-500":"#00BC7D","emerald-600":"#009966","emerald-700":"#007A55","emerald-800":"#006045","emerald-900":"#004F3B","emerald-950":"#002C22","teal-50":"#F0FDFA","teal-100":"#CBFBF1","teal-200":"#96F7E4","teal-300":"#46ECD5","teal-400":"#00D5BE","teal-500":"#00BBA7","teal-600":"#009689","teal-700":"#00786F","teal-800":"#005F5A","teal-900":"#0B4F4A","teal-950":"#022F2E","cyan-50":"#ECFEFF","cyan-100":"#CEFAFE","cyan-200":"#A2F4FD","cyan-300":"#53EAFD","cyan-400":"#00D3F2","cyan-500":"#00B8DB","cyan-600":"#0092B8","cyan-700":"#007595","cyan-800":"#005F78","cyan-900":"#104E64","cyan-950":"#053345","sky-50":"#F0F9FF","sky-100":"#DFF2FE","sky-200":"#B8E6FE","sky-300":"#74D4FF","sky-400":"#00BCFF","sky-500":"#00A6F4","sky-600":"#0084D1","sky-700":"#0069A8","sky-800":"#00598A","sky-900":"#024A70","sky-950":"#052F4A","blue-50":"#EFF6FF","blue-100":"#DBEAFE","blue-200":"#BEDBFF","blue-300":"#8EC5FF","blue-400":"#51A2FF","blue-500":"#2B7FFF","blue-600":"#155DFC","blue-700":"#1447E6","blue-800":"#193CB8","blue-900":"#1C398E","blue-950":"#162456","indigo-50":"#EEF2FF","indigo-100":"#E0E7FF","indigo-200":"#C6D2FF","indigo-300":"#A3B3FF","indigo-400":"#7C86FF","indigo-500":"#615FFF","indigo-600":"#4F39F6","indigo-700":"#432DD7","indigo-800":"#372AAC","indigo-900":"#312C85","indigo-950":"#1E1A4D","violet-50":"#F5F3FF","violet-100":"#EDE9FE","violet-200":"#DDD6FF","violet-300":"#C4B4FF","violet-400":"#A684FF","violet-500":"#8E51FF","violet-600":"#7F22FE","violet-700":"#7008E7","violet-800":"#5D0EC0","violet-900":"#4D179A","violet-950":"#2F0D68","purple-50":"#FAF5FF","purple-100":"#F3E8FF","purple-200":"#E9D4FF","purple-300":"#DAB2FF","purple-400":"#C27AFF","purple-500":"#AD46FF","purple-600":"#9810FA","purple-700":"#8200DB","purple-800":"#6E11B0","purple-900":"#59168B","purple-950":"#3C0366","fuchsia-50":"#FDF4FF","fuchsia-100":"#FAE8FF","fuchsia-200":"#F6CFFF","fuchsia-300":"#F4A8FF","fuchsia-400":"#ED6AFF","fuchsia-500":"#E12AFB","fuchsia-600":"#C800DE","fuchsia-700":"#A800B7","fuchsia-800":"#8A0194","fuchsia-900":"#721378","fuchsia-950":"#4B004F","pink-50":"#FDF2F8","pink-100":"#FCE7F3","pink-200":"#FCCEE8","pink-300":"#FDA5D5","pink-400":"#FB64B6","pink-500":"#F6339A","pink-600":"#E60076","pink-700":"#C6005C","pink-800":"#A3004C","pink-900":"#861043","pink-950":"#510424","rose-50":"#FFF1F2","rose-100":"#FFE4E6","rose-200":"#FFCCD3","rose-300":"#FFA1AD","rose-400":"#FF637E","rose-500":"#FF2056","rose-600":"#EC003F","rose-700":"#C70036","rose-800":"#A50036","rose-900":"#8B0836","rose-950":"#4D0218","slate-50":"#F8FAFC","slate-100":"#F1F5F9","slate-200":"#E2E8F0","slate-300":"#CAD5E2","slate-400":"#90A1B9","slate-500":"#62748E","slate-600":"#45556C","slate-700":"#314158","slate-800":"#1D293D","slate-900":"#0F172B","slate-950":"#020618","gray-50":"#F9FAFB","gray-100":"#F3F4F6","gray-200":"#E5E7EB","gray-300":"#D1D5DC","gray-400":"#99A1AF","gray-500":"#6A7282","gray-600":"#4A5565","gray-700":"#364153","gray-800":"#1E2939","gray-900":"#101828","gray-950":"#030712","zinc-50":"#FAFAFA","zinc-100":"#F4F4F5","zinc-200":"#E4E4E7","zinc-300":"#D4D4D8","zinc-400":"#9F9FA9","zinc-500":"#71717B","zinc-600":"#52525C","zinc-700":"#3F3F46","zinc-800":"#27272A","zinc-900":"#18181B","zinc-950":"#09090B","neutral-50":"#FAFAFA","neutral-100":"#F5F5F5","neutral-200":"#E5E5E5","neutral-300":"#D4D4D4","neutral-400":"#A1A1A1","neutral-500":"#737373","neutral-600":"#525252","neutral-700":"#404040","neutral-800":"#262626","neutral-900":"#171717","neutral-950":"#0A0A0A","stone-50":"#FAFAF9","stone-100":"#F5F5F4","stone-200":"#E7E5E4","stone-300":"#D6D3D1","stone-400":"#A6A09B","stone-500":"#79716B","stone-600":"#57534D","stone-700":"#44403B","stone-800":"#292524","stone-900":"#1C1917","stone-950":"#0C0A09","mauve-50":"#FAFAFA","mauve-100":"#F3F1F3","mauve-200":"#E7E4E7","mauve-300":"#D7D0D7","mauve-400":"#A89EA9","mauve-500":"#79697B","mauve-600":"#594C5B","mauve-700":"#463947","mauve-800":"#2A212C","mauve-900":"#1D161E","mauve-950":"#0C090C","olive-50":"#FBFBF9","olive-100":"#F4F4F0","olive-200":"#E8E8E3","olive-300":"#D8D8D0","olive-400":"#ABAB9C","olive-500":"#7C7C67","olive-600":"#5B5B4B","olive-700":"#474739","olive-800":"#2B2B22","olive-900":"#1D1D16","olive-950":"#0C0C09","mist-50":"#F9FBFB","mist-100":"#F1F3F3","mist-200":"#E3E7E8","mist-300":"#D0D6D8","mist-400":"#9CA8AB","mist-500":"#67787C","mist-600":"#4B585B","mist-700":"#394447","mist-800":"#22292B","mist-900":"#161B1D","mist-950":"#090B0C","taupe-50":"#FBFAF9","taupe-100":"#F3F1F1","taupe-200":"#E8E4E3","taupe-300":"#D8D2D0","taupe-400":"#ABA09C","taupe-500":"#7C6D67","taupe-600":"#5B4F4B","taupe-700":"#473C39","taupe-800":"#2B2422","taupe-900":"#1D1816","taupe-950":"#0C0A09"};var Zo={v3:[[0,"rounded-none"],[2,"rounded-sm"],[4,"rounded"],[6,"rounded-md"],[8,"rounded-lg"],[12,"rounded-xl"],[16,"rounded-2xl"],[24,"rounded-3xl"],[9999,"rounded-full"]],v4:[[0,"rounded-none"],[2,"rounded-xs"],[4,"rounded-sm"],[6,"rounded-md"],[8,"rounded-lg"],[12,"rounded-xl"],[16,"rounded-2xl"],[24,"rounded-3xl"],[32,"rounded-4xl"],[9999,"rounded-full"]]},Yo=[[12,"text-xs"],[14,"text-sm"],[16,"text-base"],[18,"text-lg"],[20,"text-xl"],[24,"text-2xl"],[30,"text-3xl"],[36,"text-4xl"],[48,"text-5xl"],[60,"text-6xl"],[72,"text-7xl"]],Mn={100:"font-thin",200:"font-extralight",300:"font-light",400:"font-normal",500:"font-medium",600:"font-semibold",700:"font-bold",800:"font-extrabold",900:"font-black"},Ln={0:"-0",1:"",2:"-2",4:"-4",8:"-8"},Se=[{id:"none",label:"None",value:"none",v3:"shadow-none",v4:"shadow-none"},{id:"xs",label:"XS",value:"0 1px 2px 0 rgb(0 0 0 / 0.05)",v3:"shadow-sm",v4:"shadow-xs"},{id:"sm",label:"S",value:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",v3:"shadow",v4:"shadow-sm"},{id:"md",label:"M",value:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",v3:"shadow-md",v4:"shadow-md"},{id:"lg",label:"L",value:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",v3:"shadow-lg",v4:"shadow-lg"},{id:"xl",label:"XL",value:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",v3:"shadow-xl",v4:"shadow-xl"},{id:"2xl",label:"2XL",value:"0 25px 50px -12px rgb(0 0 0 / 0.25)",v3:"shadow-2xl",v4:"shadow-2xl"},{id:"inner",label:"Inner",value:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",v3:"shadow-inner",v4:"inset-shadow-2xs"}],le=n=>n.trim().replace(/\s+/g,"_"),it=n=>/^-?\d+(\.\d+)?px$/.test(n.trim())?parseFloat(n):null;function Jo(n){if(n>=1)return"";let e=Math.round(n*1e3)/10;return Number.isInteger(e)&&e%5===0?`/${e}`:`/[${+n.toFixed(3)}]`}function Pt(n){return n==="v4"?An:Tn}function Qo(n,e){let t=n.slice(0,7).toUpperCase();for(let[o,i]of Object.entries(Pt(e)))if(i===t)return o;return null}function Dn(n,e){let t=ye(n);if(!t)return null;let o=null;for(let[i,r]of Object.entries(Pt(e))){let s=ye(r);if(!s)continue;let l=Ze(t,s);(!o||l<o.deltaE)&&(o={name:i,deltaE:l})}return o}function ot(n,e,t,o,i){let r=M(e);if(!r){i.classes.push({cls:`${n}-[${le(e)}]`,kind:"arbitrary",from:o});return}if(r.alpha===0){i.classes.push({cls:`${n}-transparent`,kind:"theme",from:o});return}let s=r.hex.slice(0,7),l=Qo(s,t),a=Jo(r.alpha);if(l){i.classes.push({cls:`${n}-${l}${a}`,kind:"theme",from:o});return}let p=`${n}-[${s}]${a}`;i.classes.push({cls:p,kind:"arbitrary",from:o});let d=Dn(s,t);d&&i.approximate.push({cls:`${n}-${d.name}${a}`,from:o,deltaE:Math.round(d.deltaE*10)/10,replaces:p})}var ei={top:"t",right:"r",bottom:"b",left:"l"};function It(n,e){let t={classes:[],approximate:[],notes:[]},o=new Map(n),i=new Set,r=["top","right","bottom","left"];for(let s of["width","style","color"]){let a=r.map(h=>`border-${h}-${s}`).filter(h=>o.has(h));if(!a.length)continue;a.forEach(h=>i.add(h));let p=a.length===4&&a.every(h=>o.get(h)===o.get(a[0])),d=p?[["",o.get(a[0])]]:a.map(h=>[`-${ei[h.split("-")[1]]}`,o.get(h)]);for(let[h,u]of d){let f=p?`border-${s}`:`border-${s}`;if(s==="width"){let v=it(u);v!==null&&v in Ln?t.classes.push({cls:`border${h}${Ln[v]}`,kind:"theme",from:f}):t.classes.push({cls:`border${h}-[${le(u)}]`,kind:"arbitrary",from:f})}else if(s==="style")if(u==="solid"){let v="border-style: solid is Tailwind's default (set by preflight), so no class is needed.";t.notes.includes(v)||t.notes.push(v)}else h?(t.classes.push({cls:`[border${h==="-t"?"-top":h==="-r"?"-right":h==="-b"?"-bottom":"-left"}-style:${u}]`,kind:"arbitrary",from:f}),t.notes.includes("Tailwind has no per-side border-style utility; an arbitrary property is used.")||t.notes.push("Tailwind has no per-side border-style utility; an arbitrary property is used.")):t.classes.push({cls:`border-${u}`,kind:"theme",from:f});else ot(`border${h}`,u,e,f,t)}}for(let[s,l]of n)if(!i.has(s))switch(s){case"background-color":ot("bg",l,e,s,t);break;case"background-image":t.classes.push(l==="none"?{cls:"bg-none",kind:"theme",from:s}:{cls:`bg-[${le(l)}]`,kind:"arbitrary",from:s});break;case"color":ot("text",l,e,s,t);break;case"font-size":{let a=it(l),p=Yo.find(([d])=>d===a);t.classes.push(p?{cls:p[1],kind:"theme",from:s}:{cls:`text-[${le(l)}]`,kind:"arbitrary",from:s}),p&&t.notes.push(`${p[1]} also sets a line-height in the default theme.`);break}case"font-weight":t.classes.push(Mn[l]?{cls:Mn[l],kind:"theme",from:s}:{cls:`font-[${l}]`,kind:"arbitrary",from:s});break;case"border-radius":{let a=it(l),p=Zo[e].find(([d])=>d===a||d===9999&&a!==null&&a>=9999);t.classes.push(p?{cls:p[1],kind:"theme",from:s}:{cls:`rounded-[${le(l)}]`,kind:"arbitrary",from:s});break}case"opacity":{let a=Math.round(parseFloat(l)*1e3)/10,p=e==="v4"?Number.isInteger(a):Number.isInteger(a)&&a%5===0;t.classes.push(p?{cls:`opacity-${a}`,kind:"theme",from:s}:{cls:`opacity-[${l}]`,kind:"arbitrary",from:s});break}case"box-shadow":{let a=Se.find(p=>p.value===l);if(a)t.classes.push({cls:a[e],kind:"theme",from:s});else{let p=Se.find(h=>h.id!=="none"&&h.value.replace(/rgb\(0 0 0 \/ [\d.]+\)/g,"C")===l.replace(/rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}/g,"C")),d=l.match(/rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}/)?.[0];p&&d?(t.classes.push({cls:p[e],kind:"theme",from:s}),ot("shadow",d,e,s,t),t.notes.push("Tailwind shadow-{color} replaces the preset colour including its opacity; check the alpha.")):t.classes.push({cls:`shadow-[${le(l)}]`,kind:"arbitrary",from:s})}break}case"position":["static","relative","absolute","fixed","sticky"].includes(l)?t.classes.push({cls:l,kind:"theme",from:s}):t.classes.push({cls:`[position:${le(l)}]`,kind:"arbitrary",from:s});break;case"padding-top":case"padding-right":case"padding-bottom":case"padding-left":case"margin-top":case"margin-right":case"margin-bottom":case"margin-left":{let a=`${s[0]}${ti[s.split("-")[1]]}`;t.classes.push(oi(a,l,e,s));break}default:t.classes.push({cls:`[${s}:${le(l)}]`,kind:"arbitrary",from:s})}return t}var ti={top:"t",right:"r",bottom:"b",left:"l"},ni=Object.fromEntries([0,.5,1,1.5,2,2.5,3,3.5,4,5,6,7,8,9,10,11,12,14,16,20,24,28,32,36,40,44,48,52,56,60,64,72,80,96].map(n=>[n*4,String(n)]));function oi(n,e,t,o){let i=it(e);if(i===null)return{cls:`${n}-[${le(e)}]`,kind:"arbitrary",from:o};let r=i<0&&n.startsWith("m")?"-":"",s=Math.abs(i),l;return s===1?l="px":t==="v3"?l=ni[s]:Number.isInteger(s)&&(l=String(s/4)),l!==void 0?{cls:`${r}${n}-${l}`,kind:"theme",from:o}:{cls:`${r}${n}-[${s}px]`,kind:"arbitrary",from:o}}var ii=["50","100","200","300","400","500","600","700","800","900","950"];function Bn(n,e){let t=Dn(n,e);if(!t)return null;let o=t.name.split("-")[0];if(o==="black"||o==="white")return null;let i=Pt(e);return{family:o,shades:ii.filter(r=>i[`${o}-${r}`]).map(r=>({name:`${o}-${r}`,hex:i[`${o}-${r}`]}))}}var rt="recentColors";var ze=[],He=null,Rn=0;function Pn(){try{chrome.storage.local.get(rt).then(n=>{Array.isArray(n[rt])&&(ze=n[rt].slice(0,10))},()=>{})}catch{}}function In(){return ze}function Hn(n){He=n.toUpperCase(),clearTimeout(Rn),Rn=window.setTimeout(()=>{if(He){ze=[He,...ze.filter(e=>e!==He)].slice(0,10),He=null;try{chrome.storage.local.set({[rt]:ze})}catch{}}},900)}var G=["top","right","bottom","left"],zn=n=>n.split(".")[0];function ce(n){if(n.alpha>=1)return n.hex.toUpperCase();let e=M(n.hex);if(!e)return n.hex;let t=/rgb\((\d+), (\d+), (\d+)\)/.exec(e.rgb);return`rgba(${t[1]}, ${t[2]}, ${t[3]}, ${+n.alpha.toFixed(3)})`}function Ht(n,e="#000000"){let t=M(n);return t?t.alpha===0?{hex:"#FFFFFF",alpha:0}:{hex:t.hex.slice(0,7),alpha:t.alpha}:{hex:e,alpha:1}}var Ne=n=>JSON.parse(JSON.stringify(n));function ri(n){let e=n.tagName.toLowerCase(),t=Array.from(n.classList).filter(o=>o.length<60);return t.length?e+t.map(o=>`.${Fe(o)}`).join(""):e}function Nn(n){let e=Array.from(n.classList);return e.some(t=>ve(t,e))}var st=class{constructor(e,t,o,i){this.id=e;this.uniqueSelector=o;this.shadowHosts=i;this.target=t,this.matchSelector=ri(t);let r=getComputedStyle(t);this.lookBg=r.backgroundColor,this.lookColor=r.color;let s=G.map(d=>r.getPropertyValue(`border-${d}-style`)==="none"?0:parseFloat(r.getPropertyValue(`border-${d}-width`))||0),l=G.map(d=>r.getPropertyValue(`border-${d}-style`)).find(d=>d!=="none")??"solid",a=r.borderTopLeftRadius.endsWith("px")?parseFloat(r.borderTopLeftRadius):0,p=d=>Object.fromEntries(G.map(h=>[h,parseFloat(r.getPropertyValue(d(h)))||0]));this.box={border:Object.fromEntries(G.map((d,h)=>[d,s[h]])),padding:p(d=>`padding-${d}`),margin:p(d=>`margin-${d}`)},this.hasImage=r.backgroundImage!=="none",this.initialShadow=r.boxShadow,this.initialPosition=r.position,this.state={bg:{color:Ht(r.backgroundColor),clearImage:!1},text:{color:Ht(r.color),size:Math.round(parseFloat(r.fontSize)*10)/10||16,weight:r.fontWeight,nested:!0},border:{sides:{top:!0,right:!0,bottom:!0,left:!0},width:Math.max(...s),style:l,color:Ht(r.borderTopColor),keepSize:!0},radius:{value:Math.min(a,9999),full:a>=9999},shadow:{preset:r.boxShadow==="none"?"none":"current",color:{hex:"#000000",alpha:.1}},opacity:{value:parseFloat(r.opacity)}},this.initial=Ne(this.state)}target;scope="element";matchSelector;sameLook=!0;lookBg;lookColor;counts={all:0,same:0};nestedCount=0;removedClasses=new Set;appliedRemoved=new Set;box;on={bg:!1,text:!1,border:!1,radius:!1,shadow:!1,opacity:!1};touched=new Set;state;initial;hasImage;initialShadow;initialPosition;touch(e){this.touched.add(e);let t=zn(e);this.on[t]=!0,t==="border"&&e==="border.color"&&this.state.border.width===0&&!this.touched.has("border.width")&&(this.state.border.width=1,this.touched.add("border.width")),t==="border"&&this.state.border.width>0&&!this.touched.has("border.style")&&this.initial.border.width===0&&this.touched.add("border.style")}setSection(e,t){this.on[e]=t}resetSection(e){this.state[e]=Ne(this.initial[e]);for(let t of[...this.touched])zn(t)===e&&this.touched.delete(t);this.on[e]=!1}resetAll(){this.state=Ne(this.initial),this.touched.clear(),this.removedClasses.clear();for(let e of Object.keys(this.on))this.on[e]=!1}sides(){let e=G.filter(t=>this.state.border.sides[t]);return e.length?e:G}shadowValue(){let{preset:e,color:t}=this.state.shadow;if(e==="current")return this.initialShadow;let o=Se.find(i=>i.id===e);return o?!this.touched.has("shadow.color")||o.id==="none"?o.value:o.value.replace(/rgb\(0 0 0 \/ [\d.]+\)/g,ce(t)):"none"}declarations(){let e=this.state,t=this.touched,o=this.on,i=[];if(o.bg&&(t.has("bg.color")&&i.push(["background-color",ce(e.bg.color)]),t.has("bg.clearImage")&&e.bg.clearImage&&i.push(["background-image","none"])),o.text&&(t.has("text.color")&&i.push(["color",ce(e.text.color)]),t.has("text.size")&&i.push(["font-size",`${e.text.size}px`]),t.has("text.weight")&&i.push(["font-weight",e.text.weight])),o.border){for(let r of this.sides())t.has("border.width")&&i.push([`border-${r}-width`,`${e.border.width}px`]),t.has("border.style")&&i.push([`border-${r}-style`,e.border.style]),t.has("border.color")&&i.push([`border-${r}-color`,ce(e.border.color)]);if(e.border.keepSize&&t.has("border.width"))for(let r of this.sides()){let s=this.initial.border.style==="none"?0:this.box.border[r],a=(e.border.style==="none"?0:e.border.width)-s;if(!a)continue;let p=this.box.padding[r]-a;p>=0?i.push([`padding-${r}`,`${+p.toFixed(2)}px`]):(i.push([`padding-${r}`,"0px"]),i.push([`margin-${r}`,`${+(this.box.margin[r]+p).toFixed(2)}px`]))}}if(o.radius&&t.has("radius")&&i.push(["border-radius",e.radius.full?"9999px":`${e.radius.value}px`]),o.shadow&&(t.has("shadow.preset")||t.has("shadow.color"))){let r=this.shadowValue();i.push(["box-shadow",r]),this.liftsShadow(r)&&i.push(["position","relative"])}return o.opacity&&t.has("opacity")&&i.push(["opacity",String(+e.opacity.value.toFixed(3))]),i}liftsShadow(e=this.shadowValue()){return this.initialPosition==="static"&&e!=="none"&&e.split(/,(?![^(]*\))/).some(t=>!/\binset\b/.test(t))}nestedColor(){if(!this.state.text.nested)return null;let e=this.declarations().find(([t])=>t==="color");return e?e[1]:null}ruleSelector(){return this.scope==="element"?`[data-vci-edit="${this.id}"]`:this.sameLook?`[data-vci-match~="${this.id}"]`:this.matchSelector}copySelector(){return this.scope==="element"?this.uniqueSelector:this.matchSelector}hasChanges(){return this.declarations().length>0||this.removedClasses.size>0}capture(){return{state:Ne(this.state),on:{...this.on},touched:[...this.touched],scope:this.scope,matchSelector:this.matchSelector,sameLook:this.sameLook,removedClasses:[...this.removedClasses]}}restore(e){this.state=Ne(e.state),Object.assign(this.on,e.on),this.touched.clear();for(let t of e.touched)this.touched.add(t);this.scope=e.scope,this.matchSelector=e.matchSelector,this.sameLook=e.sameLook,this.removedClasses=new Set(e.removedClasses)}css(){let e=this.declarations();if(!e.length&&!this.removedClasses.size)return"";if(!e.length)return`/* Removed classes on ${this.copySelector()}: ${[...this.removedClasses].join(" ")} */`;let t=this.scope==="matching"&&this.sameLook?`/* Applies to the ${this.counts.same} of ${this.counts.all} matches whose background is ${M(this.lookBg)?.hex??this.lookBg} and text colour ${M(this.lookColor)?.hex??this.lookColor}.
   In your code, scope it with the class or attribute that sets that colour. */
`:"",o=this.removedClasses.size?`/* Removed classes: ${[...this.removedClasses].join(" ")} */
`:"",i=e.some(([a])=>a==="position")?`/* position: relative lets the shadow show over neighbouring cells and rows */
`:"",r=this.on.border&&this.state.border.keepSize&&e.some(([a])=>a.startsWith("padding-")||a.startsWith("margin-"))?`/* padding/margin adjusted so the thicker border keeps the element size */
`:"",s=`${t}${o}${i}${r}${this.copySelector()} {
${e.map(([a,p])=>`  ${a}: ${p};`).join(`
`)}
}`,l=this.nestedColor();return!l||!this.nestedCount?s:`${s}
/* ${this.nestedCount} child element${this.nestedCount===1?"":"s"} set their own text colour, so the preview recolours them too.
   Badges and buttons (anything with its own background) keep theirs. In your code,
   change those children's colour, or remove it so they inherit. */
${this.copySelector()} * {
  color: ${l};
}`}};var On=new Map;function Ve(n){let e=Number(n.min||0),t=Number(n.max||100),o=t>e?(Number(n.value)-e)/(t-e)*100:0;n.style.setProperty("--fill",`${Math.max(0,Math.min(100,o))}%`)}function si(n,e,t){let o=c("button",{class:"tg",title:e,attrs:{type:"button",role:"switch","aria-checked":String(n),"aria-label":e}},[c("span",{class:"tg-k"})]);return o.addEventListener("click",i=>{i.stopPropagation();let r=o.getAttribute("aria-checked")!=="true";o.setAttribute("aria-checked",String(r)),t(r)}),o}function at(n,e,t,o,i,r,s){let l=c("input",{class:"ed-range",attrs:{type:"range",min:String(e),max:String(t),step:String(o),"aria-label":n}}),a=c("input",{class:"ed-num mono",attrs:{type:"number",min:String(e),max:String(t*4),step:String(o),"aria-label":`${n} value`}}),p=()=>{l.value=String(i()),a.value=String(i()),Ve(l)};return l.addEventListener("input",()=>{r(Number(l.value)),a.value=l.value,Ve(l)}),a.addEventListener("input",()=>{a.value===""||Number.isNaN(Number(a.value))||(r(Number(a.value)),l.value=a.value,Ve(l))}),p(),{el:c("div",{class:"ed-row"},[c("span",{class:"ed-l",text:n}),l,a,c("span",{class:"ed-u",text:s})]),sync:p}}function Vn(n,e,t,o){let i=c("select",{class:"ed-select",attrs:{"aria-label":n}});for(let[r,s]of e){let l=c("option",{text:s,attrs:{value:r}});i.appendChild(l)}return e.some(([r])=>r===t())||i.appendChild(c("option",{text:t(),attrs:{value:t()}})),i.value=t(),i.addEventListener("change",()=>o(i.value)),c("div",{class:"ed-row"},[c("span",{class:"ed-l",text:n}),i])}function Oe(n,e,t){let o=c("input",{attrs:{type:"checkbox"}});return o.checked=e(),o.addEventListener("change",()=>t(o.checked)),c("label",{class:"ed-row ed-check"},[o,c("span",{text:n})])}function lt(n,e,t,o,section){let i=o.pageColors,r=c("span",{class:"ed-sw-fill"}),s=c("input",{class:"ed-picker",attrs:{type:"color","aria-label":`${section} colour picker`}}),l=c("label",{class:"ed-sw",title:"Pick a colour"},[r,s]),a=c("input",{class:"ed-input mono",attrs:{type:"text",spellcheck:"false","aria-label":`${section} colour value`}}),p=c("input",{class:"ed-range",attrs:{type:"range",min:"0",max:"100",step:"5","aria-label":`${section} opacity`}}),d=c("input",{class:"ed-num mono",attrs:{type:"number",min:"0",max:"100",step:"1","aria-label":`${section} opacity percent`}}),h=(y=!1)=>{let k=e();r.style.setProperty("background",ce(k)),p.style.setProperty("--sample",k.hex),s.value=k.hex.toLowerCase(),y||(a.value=ce(k),a.classList.remove("bad")),p.value=String(Math.round(k.alpha*100)),Ve(p),d.getRootNode().activeElement!==d&&(d.value=String(Math.round(k.alpha*1e3)/10)),a.classList.toggle("wide-value",a.value.length>9),T(),pe()},u=()=>{},f=(y,k=!1,C=!1)=>{t(y),h(k),Hn(y.hex),C||u()};s.addEventListener("input",()=>f({hex:s.value.toUpperCase(),alpha:e().alpha||1})),a.addEventListener("input",()=>{let y=M(a.value),k=!!y&&CSS.supports("color",a.value.trim());a.classList.toggle("bad",!k),k&&f({hex:y.hex.slice(0,7),alpha:y.alpha},!0)}),a.addEventListener("change",()=>h()),p.addEventListener("input",()=>f({hex:e().hex,alpha:Number(p.value)/100})),d.addEventListener("input",()=>{let y=Number(d.value);d.value===""||Number.isNaN(y)||(t({hex:e().hex,alpha:Math.min(100,Math.max(0,y))/100}),r.style.setProperty("background",ce(e())),p.value=String(Math.round(e().alpha*100)),Ve(p),a.value=ce(e()),a.classList.toggle("wide-value",a.value.length>9),T(),pe())});let v=[],x=window.EyeDropper;x&&v.push(z("pipette","Pick a colour from the screen",async()=>{try{let y=await new x().open(),k=M(y.sRGBHex);k&&f({hex:k.hex.slice(0,7),alpha:1})}catch{}},"sm"));let E=c("input",{class:"ed-range ed-shade",attrs:{type:"range",min:"-50",max:"50",step:"1",value:"0","aria-label":`${section} shade (darker or lighter)`}}),b=null;E.addEventListener("pointerdown",()=>b=e().hex),E.addEventListener("focus",()=>b=e().hex),E.addEventListener("input",()=>{let y=b??(b=e().hex),k=Number(E.value)/100,[C]=Ye(y,[k]);f({hex:C.toUpperCase(),alpha:e().alpha||1})}),E.addEventListener("change",()=>{E.value="0",b=null,T()});let T=()=>{let y=e(),k=b??y.hex;if(y.alpha===0){E.style.removeProperty("--shade-track");return}let[C,_]=Ye(k,[-.45,.45]);E.style.setProperty("--shade-track",`linear-gradient(90deg, ${C}, ${k}, ${_})`)},D=c("div",{class:"ed-row",title:"Drag left for darker, right for lighter (keeps the hue)"},[c("span",{class:"ed-l",text:"Shade"}),E]),ie=(y,k)=>c("span",{class:"ed-rl",text:y,title:k}),be=c("div",{class:"ed-swatches ed-shades"}),de=c("div",{class:"ed-swatches ed-page"}),ue=c("div",{class:"ed-swatches ed-ramp"}),fe=c("div",{class:"ed-swatches ed-recent"}),me=[],Y=(y,k)=>{let C=c("button",{class:"ed-chip-sw",title:k,attrs:{type:"button","aria-label":k,"aria-pressed":"false","data-hex":y.toUpperCase()}});return C.style.setProperty("background-color",y),C.addEventListener("click",()=>f({hex:y.toUpperCase(),alpha:e().alpha||1})),me.push(C),C},pe=()=>{let y=e(),k=y.alpha===0?"":y.hex.toUpperCase();for(let C of me){let _=!!k&&C.dataset.hex===k;C.classList.toggle("cur",_),C.setAttribute("aria-pressed",String(_))}},g=()=>{let y=e(),k=y.alpha===0,C=k?i[0]??"#3B82F6":y.hex,_=be.getRootNode().activeElement,te=_?.classList.contains("ed-chip-sw")?_.parentElement:null,K=te?Array.from(te.children).indexOf(_):-1;me.length=0,X(be);let U=Ye(C,[.24,.12,-.12,-.24]);if(be.append(ie("shades","Lighter and darker versions of the colour, same hue"),Y(U[0],`Much lighter ${U[0]}`),Y(U[1],`Lighter ${U[1]}`),Y(C,k?`Base ${C}`:`Current ${C}`),Y(U[2],`Darker ${U[2]}`),Y(U[3],`Much darker ${U[3]}`)),X(de),de.style.setProperty("display",i.length?"flex":"none"),i.length){de.appendChild(ie("page","Colours used on this page"));for(let A of i.slice(0,8))de.appendChild(Y(A,`Used on this page: ${A}`))}X(ue);let N=y.alpha===0?null:Bn(y.hex,o.version);if(ue.style.setProperty("display",N?"flex":"none"),N){ue.appendChild(ie(N.family,`Tailwind ${N.family} palette`));for(let A of N.shades){let B=Y(A.hex,`${o.prefix??""}${A.name} ${A.hex}`);B.classList.add("ramp"),ue.appendChild(B)}}X(fe);let $=In().filter(A=>A!==y.hex.toUpperCase());fe.style.setProperty("display",$.length?"flex":"none"),$.length&&fe.append(ie("recent","Colours you used recently"),...$.slice(0,8).map(A=>Y(A,`Recently used ${A}`))),pe(),te&&K>=0&&te.children[K]?.focus()},S=0;return u=()=>{clearTimeout(S),S=window.setTimeout(g,250)},g(),h(),c("div",{class:"ed-color"},[c("div",{class:"ed-row"},[c("span",{class:"ed-l",text:n}),l,a,...v]),c("div",{class:"ed-row"},[c("span",{class:"ed-l",text:"Opacity"}),p,c("label",{class:"percent"},[d,c("span",{attrs:{"aria-hidden":"true"},text:"%"})])]),D,ue,fe,be,de])}function ai(n,e,t){if(!n||n==="none")return!1;let o=n.split(/,(?![^(]*\))/).filter(i=>!/\binset\b/.test(i));return o.length?o.every(i=>{let r=i.replace(/(rgba?|hsla?|oklch|oklab|lab|lch|color)\([^)]*\)|#[0-9a-f]{3,8}/gi,"").match(/-?\d*\.?\d+(?=px|\b)/g)?.map(Number)??[],s=r[2]??0,l=r[3]??0,a=Math.min(e,t)+2*l;return l<0&&a<=Math.max(0,s/4)}):!1}function Gn(n){let{session:e,manager:t}=n,o=[],i=new Map,s={pageColors:n.pageColors(),version:n.twVersion(),prefix:n.twPrefix()},l=c("div",{class:"ed-summary"}),a=c("div",{class:"ed-bar"}),p=()=>{for(let[g,{card:S,sw:y}]of i)S.classList.toggle("on",e.on[g]),y.setAttribute("aria-checked",String(e.on[g]));t.schedule(),t.commitSoon(),pe(),n.onEdited()},d=g=>{e.touch(g),g.startsWith("border")&&be?.(),p()},h=(g,S)=>{let y=c("button",{class:`seg-b${e.scope===g?" on":""}`,text:S,attrs:{type:"button","aria-pressed":String(e.scope===g)}});return y.addEventListener("click",()=>{e.scope!==g&&(e.scope=g,t.rebuild(),t.commit(),n.rerender())}),y};if(o.push(c("div",{class:"ed-top"},[c("div",{class:"seg"},[h("element","This element"),h("matching","All matching")]),c("span",{class:"sp"}),zt(t)])),e.scope==="matching"){let g=c("input",{class:"ed-input mono wide",attrs:{type:"text",spellcheck:"false","aria-label":"Selector for matching elements"}});g.value=e.matchSelector;let S=c("span",{class:"ed-u ed-count"}),y=()=>{let k=t.validSelector(g.value,H(e.target));return k<0?S.textContent="invalid selector":e.sameLook?S.textContent=`${e.counts.same} of ${k}`:S.textContent=`${k} element${k===1?"":"s"}`,S.title=e.sameLook?`${e.counts.same} of the ${k} elements matching the selector look the same as this one`:"",S.classList.toggle("bad",k<0),k};g.addEventListener("input",()=>{t.validSelector(g.value,H(e.target))>=0&&(e.matchSelector=g.value,t.markMatches(e),t.rebuild(),t.commitSoon(),pe()),y()}),t.markMatches(e),y(),o.push(c("div",{class:"ed-row ed-scope"},[g,S])),o.push(c("div",{class:"ed-scope"},[Oe("Only ones that look the same (same original background and text colour)",()=>e.sameLook,k=>{e.sameLook=k,t.markMatches(e),t.rebuild(),t.commit(),y(),pe()})])),Nn(e.target)&&o.push(c("div",{class:"note warn",text:"This selector includes build-generated classes. It works for this page load, but not as a selector in your code."}))}let u=(g,S,y,k=!1)=>{let C=`${e.id}:${g}`,_=On.get(C)??(k||e.on[g]),te=si(e.on[g],`Apply ${S.toLowerCase()} changes`,B=>{e.setSection(g,B),p()}),K=z("reset",`Reset ${S.toLowerCase()} to original`,()=>{e.resetSection(g),t.commit(),p(),n.rerender()},"sm"),U=c("span",{class:"chev"},[V("chevron",12)]),N=c("div",{class:"ed-h",attrs:{role:"button",tabindex:"0","aria-expanded":String(_)}},[U,c("span",{class:"ed-t",text:S}),c("span",{class:"sp"}),K,te]),$=c("div",{class:`ed-sec${e.on[g]?" on":""}${_?" open":""}`},[N,c("div",{class:"ed-b"},y)]),A=()=>{let B=!$.classList.contains("open");$.classList.toggle("open",B),N.setAttribute("aria-expanded",String(B)),On.set(C,B)};N.addEventListener("click",A),N.addEventListener("keydown",B=>{B.target===B.currentTarget&&(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),A())}),i.set(g,{card:$,sw:te}),o.push($)},f=e.state,v=[lt("Colour",()=>f.bg.color,g=>(f.bg.color=g,d("bg.color")),s,"Background")];e.hasImage&&v.push(Oe("Remove background image / gradient",()=>f.bg.clearImage,g=>(f.bg.clearImage=g,d("bg.clearImage")))),u("bg","Background",v,!0);let x=["100","200","300","400","500","600","700","800","900"].map(g=>[g,g]);u("text","Text",[lt("Colour",()=>f.text.color,g=>(f.text.color=g,d("text.color")),s,"Text"),at("Size",8,96,1,()=>f.text.size,g=>(f.text.size=g,d("text.size")),"px").el,Vn("Weight",x,()=>f.text.weight,g=>(f.text.weight=g,d("text.weight"))),Oe("Also recolour text inside child elements (badges and buttons keep theirs)",()=>f.text.nested,g=>{f.text.nested=g,p()})]);let E=c("div",{class:"ed-row"},[c("span",{class:"ed-l",text:"Sides"})]),b=new Map,T=()=>{let g=G.every(S=>f.border.sides[S]);b.get("all").classList.toggle("on",g);for(let S of G)b.get(S).classList.toggle("on",!g&&f.border.sides[S])},D=(g,S)=>{let y=c("button",{class:"ed-pill",text:S,attrs:{type:"button"}});y.addEventListener("click",()=>{if(g==="all")for(let k of G)f.border.sides[k]=!0;else{if(G.every(C=>f.border.sides[C]))for(let C of G)f.border.sides[C]=C===g;else f.border.sides[g]=!f.border.sides[g];if(!G.some(C=>f.border.sides[C]))for(let C of G)f.border.sides[C]=!0}T(),e.touched.size&&[...e.touched].some(k=>k.startsWith("border"))&&p()}),b.set(g,y),E.appendChild(y)};D("all","All"),D("top","Top"),D("right","Right"),D("bottom","Bottom"),D("left","Left"),T();let ie=at("Width",0,16,1,()=>f.border.width,g=>(f.border.width=g,d("border.width")),"px"),be=()=>ie.sync();u("border","Border",[E,ie.el,Vn("Style",[["solid","solid"],["dashed","dashed"],["dotted","dotted"],["double","double"],["none","none"]],()=>f.border.style,g=>(f.border.style=g,d("border.style"))),lt("Colour",()=>f.border.color,g=>(f.border.color=g,d("border.color")),s,"Border"),Oe("Keep the element's size (don't push neighbours)",()=>f.border.keepSize,g=>{f.border.keepSize=g,p()})]),u("radius","Corner radius",[at("Radius",0,64,1,()=>f.radius.value,g=>(f.radius.value=g,f.radius.full=!1,d("radius")),"px").el,Oe("Fully rounded (pill / circle)",()=>f.radius.full,g=>(f.radius.full=g,d("radius")))]);let de=c("div",{class:"ed-row ed-wrap"},[c("span",{class:"ed-l",text:"Size"})]),ue=[...e.initialShadow!=="none"?[{id:"current",label:"Original"}]:[],...Se],fe=[],me=c("div",{class:"note warn",style:{display:"none"}}),Y=()=>{let g=e.target.getBoundingClientRect(),S=f.shadow.preset!=="none"&&ai(e.shadowValue(),g.width,g.height);me.style.setProperty("display",S?"block":"none"),me.textContent=S?`This preset's negative spread is larger than half of this ${Math.round(g.height)} px tall element, so the shadow collapses to (almost) nothing \u2014 the same happens in your code. Try L or XL.`:""};for(let g of ue){let S=c("button",{class:`ed-pill${f.shadow.preset===g.id?" on":""}`,text:g.label,attrs:{type:"button"}});S.addEventListener("click",()=>{f.shadow.preset=g.id,fe.forEach(y=>y.classList.toggle("on",y===S)),d("shadow.preset"),Y()}),fe.push(S),de.appendChild(S)}Y(),u("shadow","Shadow",[de,me,lt("Tint",()=>f.shadow.color,g=>(f.shadow.color=g,d("shadow.color")),s,"Shadow")]),u("opacity","Element opacity",[at("Opacity",0,100,5,()=>Math.round(f.opacity.value*100),g=>(f.opacity.value=g/100,d("opacity")),"%").el]);let pe=()=>{X(l),X(a),t.markNested(e);let g=e.declarations(),S=n.twPrefix(),y=$=>S&&!$.startsWith("[")?`${S}${$}`:$;if(!g.length){a.append(c("span",{class:"muted",text:"No changes yet"})),l.appendChild(c("div",{class:"note",text:"No changes applied. Adjust any value: its section switches on automatically. Switch a section off to see the original."}));return}let k=e.css(),_=It(g,n.twVersion()).classes.map($=>y($.cls)).join(" ");a.append(c("b",{text:`${g.length} change${g.length===1?"":"s"}`}),c("span",{class:"sp"}),c("button",{class:"btn primary",title:"Copy the CSS for your changes",attrs:{type:"button"},on:{click:()=>n.copy(e.css(),"CSS changes")}},[V("clipboard",14),"Copy CSS"]),c("button",{class:"btn",attrs:{type:"button"},title:S?`Exact values, with your project's ${S} prefix`:"Exact values",on:{click:()=>n.copy(_,"Tailwind classes")}},[V("clipboard",14),"Copy Tailwind"]),z("reset","Reset all changes on this element",()=>{e.resetAll(),t.rebuild(),t.commit(),n.onEdited(),n.rerender()})),l.append(c("div",{class:"ed-sum-h"},[c("b",{text:`${g.length} change${g.length===1?"":"s"}`}),c("span",{class:"muted",text:e.scope==="element"?" \xB7 this element":" \xB7 all matching"})]),c("pre",{class:"html-pre ed-css",text:k}));let te=n.twVersion(),K=It(g,te),U=c("div",{class:"chips"});for(let $ of K.classes){let A=y($.cls),B=c("button",{class:`chip ${$.kind==="theme"?"tw":""}`.trim(),text:A,attrs:{type:"button"}});B.title=`${$.kind==="theme"?"Default-theme utility":"Arbitrary value (exact)"} for ${$.from}. Click to copy.`,B.addEventListener("click",()=>n.copy(A,"Class")),U.appendChild(B)}let N=c("select",{class:"ed-select sm",attrs:{"aria-label":"Tailwind version"}},[c("option",{text:"v3",attrs:{value:"v3"}}),c("option",{text:"v4",attrs:{value:"v4"}})]);if(N.value=te,N.addEventListener("change",()=>{n.setTwVersion(N.value),pe()}),l.append(c("div",{class:"ed-sum-h"},[c("span",{class:"k",text:`Suggested Tailwind${S?` (your prefix ${S})`:""}, generated`}),c("span",{class:"sp"}),N]),U),K.approximate.length){let $=c("div",{class:"chips"});for(let A of K.approximate){let B=y(A.cls),gt=c("button",{class:"chip theme",text:`\u2248 ${B}`,attrs:{type:"button"}});gt.title=`Nearest default palette colour for ${A.from} (approximate, \u0394E ${A.deltaE}; under 2 is barely visible). Click to copy.`,gt.addEventListener("click",()=>n.copy(B,"Class")),$.appendChild(gt)}l.append(c("div",{class:"k",text:"Nearest palette colours (approximate)",style:{padding:"0 10px"}}),$)}for(let $ of K.notes)l.appendChild(c("div",{class:"note",text:$}));if(e.nestedColor()&&e.nestedCount&&l.appendChild(c("div",{class:"note",text:`${e.nestedCount} child element${e.nestedCount===1?" sets its":"s set their"} own text colour, so the preview recolours ${e.nestedCount===1?"it":"them"} too. In your code, change ${e.nestedCount===1?"its":"their"} colour class as well (a text colour on the parent alone will not reach ${e.nestedCount===1?"it":"them"}).`})),K.approximate.length){let $=K.classes.map(A=>A.cls).join(" ");for(let A of K.approximate)$=$.replace(A.replaces,A.cls);$=$.split(" ").map(y).join(" "),l.appendChild(c("div",{class:"btnrow"},[c("button",{class:"btn",text:"Copy with nearest palette colours",attrs:{type:"button"},title:"Arbitrary colours replaced by the nearest palette colour (approximate)",on:{click:()=>n.copy($,"Tailwind classes")}})]))}};return pe(),o.push(l),o.push(c("div",{class:"note",text:"Live preview only. Your source code is not changed, and reloading the page removes the edits. Copy CSS or Tailwind to keep them."})),o.push(a),o}function zt(n,e="Hold to compare"){let t=c("button",{class:"btn compare",title:"Press and hold to see the page without your edits",attrs:{type:"button","aria-pressed":"false"}},[V("compare",14),e]),o=()=>{t.classList.add("held"),t.setAttribute("aria-pressed","true"),n.setCompare(!0)},i=s=>{s.preventDefault(),t.setPointerCapture(s.pointerId),o()},r=()=>{t.classList.contains("held")&&(t.classList.remove("held"),t.setAttribute("aria-pressed","false"),n.setCompare(!1))};return t.addEventListener("pointerdown",i),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),t.addEventListener("keydown",s=>{s.key===" "||s.key==="Enter"?(s.preventDefault(),o()):s.key==="Escape"&&r()}),t.addEventListener("keyup",r),t.addEventListener("blur",r),t}var li=[["overview","Overview"],["css","CSS"],["tailwind","Tailwind"],["box","Box"],["html","HTML"],["edit","Edit"]],_n=10,ct=class{constructor(e,t,o,i,r,s,l="overview"){this.n=t;this.host=s;this.tab=l,this.target=o,this.snap=i,this.html=Nt(o),this.el=c("div",{class:"panel pinned",attrs:{role:"dialog","aria-label":`Pinned element ${t}`}}),this.el.style.setProperty("left",`${r.x}px`),this.el.style.setProperty("top",`${r.y}px`),this.el.style.setProperty("z-index",String(++_n)),this.el.addEventListener("pointerdown",()=>this.el.style.setProperty("z-index",String(++_n)),!0),e.appendChild(this.el),this.outline=new nt(e,t),this.render()}el;outline;target;snap;html;status=null;detached=!1;tab="overview";showDefaults=!1;minimized=!1;tall=!1;body;drag=null;editedSinceSnap=!1;classMode="copy";
    fit() {
      const style = this.el.style;
      const left = parseFloat(style.getPropertyValue("left")) || 8;
      const width = Math.min(348, window.innerWidth - 16);
      const x = Math.max(8, Math.min(left, window.innerWidth - 8 - width));
      const dock = this.el.parentNode?.querySelector(".dock.on")?.getBoundingClientRect();
      const available = dock && x + width > dock.left - 5 && x < dock.right + 5
        ? dock.top : window.innerHeight;
      const height = Math.max(40, Math.min(this.tall ? Infinity : 560, available - 16));
      const top = parseFloat(style.getPropertyValue("top")) || 8;
      const y = Math.max(8, Math.min(top, available - (this.minimized ? 36 : height) - 8));
      style.setProperty("left", x + "px");
      style.setProperty("top", y + "px");
      if (this.minimized) {
        style.removeProperty("height");
        style.removeProperty("max-height");
      } else {
        style.setProperty("height", height + "px");
        style.setProperty("max-height", height + "px");
      }
    }
update(e,t,o=null){this.target=e,this.snap=t,this.html=Nt(e),this.status=o,this.detached=!1,this.render()}retarget(e,t,o){if(this.tab!=="edit"||this.detached){this.update(e,t,o);return}this.target=e,this.snap=t,this.html=Nt(e),this.status=o}markDetached(e){this.detached=!0,this.status={text:e,ok:!1},this.render()}render(){X(this.el);let e=this.snap,t=e.element,o=(u,f,v)=>{let x=z(f,v,()=>this.host.navigate(this,u));return(this.detached||!this.host.canNavigate(this,u))&&(x.disabled=!0),x},i=z("close","Close (unpin)",()=>this.host.close(this),"tl tl-close"),r=z("min",this.minimized?"Expand":"Minimize",()=>{this.minimized=!this.minimized,this.render()},"tl tl-min"),s=window.innerHeight-16>560,l=z("zoom",this.tall?"Restore size":"Make taller (fill the window height)",()=>{this.tall=!this.tall,this.minimized&&(this.minimized=!1),this.render()},"tl tl-zoom");l.disabled=!s&&!this.tall,l.disabled&&(l.title="Already as tall as this window allows");let a=c("div",{class:"head",attrs:{title:"Drag to move"}},[c("div",{class:"winctl"},[i,r,l]),c("span",{class:"num",title:`Pin ${this.n}: matches the numbered outline on the page`},[V("pin",15),String(this.n)]),Qe(t.tag,t.id,t.classes,1),c("div",{class:"nav",attrs:{role:"group","aria-label":"Move to another element"}},[o("parent","up","Parent element ( [ )"),o("child","down","First child ( ] )"),o("prev","left","Previous sibling"),o("next","right","Next sibling")])]);this.attachDrag(a),this.el.classList.toggle("min",this.minimized),this.el.appendChild(a);let p=c("div",{class:"sub"},[V("layers",14),c("span",{class:"sel mono",text:t.selector,title:t.selector+" — "+(t.selectorUnique?"Unique CSS selector":"Selector is not unique on this page")}),t.selectorUnique?null:ae("not unique","b-gamut","This selector matches more than one element"),c("span",{class:"dims",text:`${L(e.box.viewport.width)} \xD7 ${L(e.box.viewport.height)}`}),z("clipboard","Copy selector",()=>this.host.copy(t.selector,"Selector"),"sm")]);this.el.appendChild(p),this.status&&this.el.appendChild(c("div",{class:`status${this.status.ok?" ok":""}`,text:this.status.text}));let d=c("div",{class:"tabs",attrs:{role:"tablist"}});for(let[u,f]of li){let v=c("button",{class:`tab${this.tab===u?" on":""}${u==="edit"?" edit-tab":""}`,attrs:{role:"tab",type:"button","aria-selected":String(this.tab===u)}},[u==="edit"?V("pencil",13):null,f]);v.addEventListener("click",()=>this.setTab(u)),d.appendChild(v)}this.el.appendChild(d),this.body=c("div",{class:"body",attrs:{role:"tabpanel"}}),this.el.appendChild(this.body);let h=(u,f,v)=>c("button",{class:"btn",text:u,title:v,attrs:{type:"button"},on:{click:f}});this.computedFooter=c("div",{class:"foot"},[this.tab==="edit"?c("span",{class:"lbl",text:"Computed",title:"Copy the element's computed styles. Use Copy CSS in the bottom bar for just your edits."}):c("span",{class:"lbl",text:"Copy"}),h("CSS",()=>this.host.copy(_e(e),"CSS"),"Computed CSS rule (non-default values)"),h("Inline",()=>this.host.copy(qt(e),"Inline CSS"),'As a style="" attribute value'),h("JSON",()=>this.host.copy(Xt(e),"JSON"),"Complete inspection record"),h("Tailwind",()=>this.copyTailwind(),"Tailwind classes detected on the element"),c("span",{class:"sp"}),z("refresh","Re-read styles",()=>this.host.refresh(this))]);
    this.renderBody();
    if (this.tab !== "edit" || this.detached) this.el.appendChild(this.computedFooter);
    queueMicrotask(()=>this.fit());
}copyTailwind(){let e=kt(this.snap);e?this.host.copy(e,"Tailwind classes"):this.host.copy("","No Tailwind classes on this element")}attachDrag(e){e.addEventListener("pointerdown",o=>{if(o.target.closest("button"))return;let i=this.el.getBoundingClientRect();this.drag={dx:o.clientX-i.left,dy:o.clientY-i.top,id:o.pointerId},e.setPointerCapture(o.pointerId),o.preventDefault()}),e.addEventListener("pointermove",o=>{if(!this.drag||o.pointerId!==this.drag.id)return;let i=this.el.getBoundingClientRect(),r=yn(o.clientX-this.drag.dx,o.clientY-this.drag.dy,i.width,i.height);this.el.style.setProperty("left",`${r.x}px`),this.el.style.setProperty("top",`${r.y}px`)});let t=o=>{if(this.drag&&o.pointerId===this.drag.id){this.drag=null,this.fit();try{e.releasePointerCapture(o.pointerId)}catch{}}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("lostpointercapture",()=>{this.drag=null;this.fit()})}get currentTab(){return this.tab}setTab(e){this.tab==="edit"&&e!=="edit"&&this.editedSinceSnap&&this.target.isConnected&&(this.snap=this.host.snapshot(this.target),this.editedSinceSnap=!1),this.tab=e,this.minimized&&(this.minimized=!1),this.render()}renderBody(){let e=this.body.scrollTop;X(this.body);let t=this.host.copy;switch(this.tab){case"edit":{if(this.detached){this.body.append(c("div",{class:"note warn",text:"The element is no longer on the page, so it cannot be edited."}));break}let o=this.host.editContext(this,()=>this.renderBody(),()=>{this.editedSinceSnap=!0});const rows=Gn(o);
    const actions=rows.pop();
    this.body.append(...rows,this.computedFooter);
    this.el.querySelector(".ed-bar")?.remove();
    this.el.appendChild(actions);
    this.body.scrollTop=e;break}case"overview":this.body.append(...di(this.snap,this.host.colorFormat(),this.host.detection(this.target),t));break;case"css":this.body.append(...pi(this.snap,this.host.colorFormat(),this.showDefaults,t,o=>{this.showDefaults=o,this.renderBody()},()=>this.target.isConnected?Zt(this.target,this.snap.element.selector):null));break;case"tailwind":this.body.append(...fi(this.snap,this.host.detection(this.target),t,{mode:this.classMode,setMode:o=>{this.classMode=o,this.renderBody()},isOff:o=>this.host.isClassOff(this.target,o),toggle:o=>{let i=this.host.toggleClass(this.target,o);return this.editedSinceSnap=!0,this.renderBody(),i}}));break;case"box":this.body.append(...mi(this.snap,t));break;case"html":this.body.append(...gi(this.snap,this.html,t));break}}destroy(){this.el.remove(),this.outline.remove()}};function Nt(n){try{let e=n.outerHTML;return e.length>2e4?`${e.slice(0,2e4)}
<!-- truncated: ${e.length} characters total -->`:e}catch{return""}}function ci(n,e){let t=ee(n,e);return{node:c("span",{class:"tx",text:t}),copy:t}}function Un(n,e,t,o,i=[]){let{node:r,copy:s}=ci(e,t),l=[...i];return e.outOfGamut&&l.push(ae("P3","b-gamut",`Outside sRGB. HEX/RGB are clipped; original: ${e.source}`)),F(n,r,s,o,{lead:oe(e.source),badges:l,title:e.source})}function di(n,e,t,o){let i=b=>n.styles[b]?.value??"",r=c("div",{class:"rows"}),s=b=>r.appendChild(b),l=n.box;s(F("Element",`<${n.element.tag}>${n.element.textSnippet?` "${n.element.textSnippet}"`:""}`,n.element.tag,o)),s(F("Size",`${L(l.viewport.width)} \xD7 ${L(l.viewport.height)} px`,Ue(n),o,{title:"Rendered border-box size"}));let a=n.colors.find(b=>b.property==="background-color");a?s(Un("Background",a.formats,e,o)):n.effectiveBackground?s(F("Background",c("span",{class:"tx"},["transparent ",c("span",{class:"muted",text:`\xB7 shows ${ee(n.effectiveBackground.color,e)} from ${n.effectiveBackground.from}`})]),ee(n.effectiveBackground.color,e),o,{lead:oe(n.effectiveBackground.color.source),title:"Own background is transparent; nearest ancestor background shown (approximation: ignores images and positioning)"})):s(F("Background","transparent","transparent",o));for(let b of n.gradients)s(F("Gradient",b.value,b.value,o,{lead:oe(b.value),title:b.value}));let p=n.colors.find(b=>b.property==="color");p&&s(Un("Text color",p.formats,e,o)),s(F("Font",`${i("font-size")} / ${i("line-height")} \xB7 ${i("font-weight")}`,Yt(n),o,{title:"size / line-height \xB7 weight"})),s(F("Family",i("font-family"),i("font-family"),o));let d=n.colors.find(b=>b.property.startsWith("border"));if(d){let b=q(i("border-top-width"),i("border-right-width"),i("border-bottom-width"),i("border-left-width"));s(F("Border",`${b} ${i("border-top-style")} ${ee(d.formats,e)}`,`border: ${b} ${i("border-top-style")} ${ee(d.formats,e)};`,o,{lead:oe(d.formats.source)}))}let h=q(i("border-top-left-radius"),i("border-top-right-radius"),i("border-bottom-right-radius"),i("border-bottom-left-radius"));s(F("Radius",h,`border-radius: ${h};`,o));let u=q(i("padding-top"),i("padding-right"),i("padding-bottom"),i("padding-left")),f=q(i("margin-top"),i("margin-right"),i("margin-bottom"),i("margin-left"));s(F("Padding",u,`padding: ${u};`,o)),s(F("Margin",f,`margin: ${f};`,o));let v=n.layoutContext,x=i("display");if(v.isFlex&&(x+=` \xB7 ${i("flex-direction")} \xB7 ${i("justify-content")} \xB7 ${i("align-items")}`),v.isGrid&&(x+=` \xB7 ${i("grid-template-columns")}`),s(F("Display",x,`display: ${i("display")};`,o,{wrap:!0})),v.isFlex||v.isGrid){let b=i("row-gap")===i("column-gap")?i("row-gap"):`${i("row-gap")} ${i("column-gap")}`;b!=="normal"&&s(F("Gap",b,`gap: ${b};`,o))}i("position")!=="static"&&s(F("Position",i("position"),`position: ${i("position")};`,o)),i("z-index")!=="auto"&&s(F("z-index",i("z-index"),`z-index: ${i("z-index")};`,o)),i("box-shadow")!=="none"&&s(F("Shadow",i("box-shadow"),`box-shadow: ${i("box-shadow")};`,o,{wrap:!0})),i("opacity")!=="1"&&s(F("Opacity",i("opacity"),`opacity: ${i("opacity")};`,o));let E=[r];return n.classes.length&&E.push(Z("ov-classes","Classes",[Ee(n.classes,o,t)],{count:String(n.classes.length)})),E.push(jn(t,!0)),E}function pi(n,e,t,o,i,r){let s=[],l=c("div",{class:"note"},[c("b",{text:"Computed values"}),", resolved by the browser. They are not necessarily what the source CSS declared. ",ae("inline","b-inline","")," = set in the style attribute. ",ae("= parent","b-parent","")," = inheritable and equal to the parent value."]);s.push(l);let a=c("input",{attrs:{type:"checkbox"}});a.checked=t,a.addEventListener("change",()=>i(a.checked)),s.push(c("label",{class:"toggle-line"},[a,"Show default values"]));let p=c("div",{});for(let u of n.colors)p.appendChild(hi(u,e,o));for(let u of n.gradients){let f=c("div",{class:"rows"},[F(u.property,u.value,`${u.property}: ${u.value};`,o,{lead:oe(u.value),wrap:!0})]);if(p.appendChild(f),u.stops.length){let v=c("div",{class:"rows"});u.stops.forEach((x,E)=>v.appendChild(F(`stop ${E+1}`,ee(x,e),ee(x,e),o,{lead:oe(x.source)}))),p.appendChild(v)}}let d=n.styles.opacity;d&&(t||!d.isDefault)&&p.appendChild(c("div",{class:"rows"},[F("opacity",d.value,`opacity: ${d.value};`,o)])),s.push(Z("css-colors","Colors",[p],{count:String(n.colors.length+n.gradients.length)}));for(let u of Ce){if(u.id==="colors")continue;let f=c("div",{class:"rows"}),v=[],x=0;for(let b of u.props){if(!yt(b,n))continue;let T=n.styles[b.name];if(!T||!t&&T.isDefault)continue;x++;let D=[];T.origin==="inline"&&D.push(ae("inline","b-inline",`Declared inline: ${n.inline[b.name]??T.value}`)),T.sameAsParent&&D.push(ae("= parent","b-parent","Inheritable property with the same computed value as the parent"));let ie=b.kind==="length"?Cn(T.value,n.page.rootFontSize):"";f.appendChild(F(b.name,`${T.value}${ie}`,`${b.name}: ${T.value};`,o,{badges:D,title:`${b.name}: ${T.value}`})),v.push(`${b.name}: ${T.value};`)}if(!x)continue;let E=z("copy",`Copy ${u.title}`,()=>o(v.join(`
`),u.title),"sm");s.push(Z(`css-${u.id}`,u.title,[f],{count:String(x),actions:[E]}))}let h=Object.keys(n.inline);if(h.length){let u=c("div",{class:"rows"});for(let f of h)u.appendChild(F(f,n.inline[f],`${f}: ${n.inline[f]};`,o));s.push(Z("css-inline","Declared inline (style attribute)",[u],{count:String(h.length)}))}return s.push(c("div",{class:"note"},["This tab does not yet show which stylesheet rule set each value. Rules in cross-origin stylesheets cannot be read from the page at all."])),s.push(c("div",{class:"btnrow"},[c("button",{class:"btn",text:"Copy full computed style",attrs:{type:"button"},title:"Every computed property (several hundred), not only the curated set",on:{click:()=>{let u=r();o(u??"",u?"Full computed style":"Element is no longer on the page")}}})])),s}function hi(n,e,t){let o=n.formats,i=c("div",{}),r=c("div",{class:"rows"}),s=c("div",{class:"fmt"});s.style.setProperty("display","none");let l=[["hex",o.hex],["rgb",o.rgb],["rgba",o.rgba],["hsl",o.hsl]];/^rgba?\(/.test(o.source)||l.push(["source",o.source]);for(let[h,u]of l)s.append(c("span",{class:"k",text:h}),c("span",{class:"v"},[c("span",{class:"tx",text:u})]),z("copy",`Copy ${h.toUpperCase()}`,()=>t(u,`${n.label} ${h.toUpperCase()}`),"sm"));let a=z("chevron","Show HEX / RGB / RGBA / HSL",()=>{let h=s.style.getPropertyValue("display")==="none";s.style.setProperty("display",h?"grid":"none")},"sm"),p=ee(o,e),d=[a];return o.outOfGamut&&d.unshift(ae("P3","b-gamut",`Outside sRGB; HEX/RGB clipped. Original: ${o.source}`)),r.appendChild(F(n.label,p,p,t,{lead:oe(o.source),badges:d,title:`${n.property}: ${o.source}`})),i.append(r,s),i}function Ee(n,e,t,o){let i=c("div",{class:"chips"});for(let r of n)i.appendChild(ui(r,e,t,o));return i}function ui(n,e,t,o){let i=n.kind==="tailwind"?"tw":n.kind==="tailwind-theme"?"theme":n.kind==="generated"?"gen":"",r=c("button",{class:`chip ${i}`.trim(),attrs:{type:"button"}}),s=n.kind==="generated"?[n.raw]:Le(n.raw),l=s.pop()??n.raw;s.length&&r.appendChild(c("span",{class:"var",text:`${s.join(":")}:`})),r.appendChild(document.createTextNode(l)),n.verified===!1&&n.kind!=="generated"&&r.appendChild(c("span",{class:"q",text:"?"}));let p=[{tailwind:t?.detected?"Tailwind utility":"Matches Tailwind naming (Tailwind not detected on page)","tailwind-theme":"Tailwind utility with a custom theme value",generated:`Generated class (${n.generator}); unstable across builds`,custom:n.framework?`${n.framework} utility class (not Tailwind)`:"Custom / framework class"}[n.kind]];n.category&&p.push(`Category: ${n.category}`),n.variants.length&&p.push(`Variants: ${n.variants.map(u=>`${u.name} (${u.type})`).join(", ")}`),n.arbitrary&&p.push("Arbitrary value"),n.important&&p.push("!important"),n.verified===!0&&p.push("Rule found in page stylesheets"),n.verified===!1&&p.push("No rule found in readable stylesheets (unused, or defined in a cross-origin sheet)");let d=o?.mode==="toggle",h=!!o?.isOff(n.raw);return h&&(r.classList.add("off"),p.push("Switched off on the page")),p.push(d?h?"Click to switch back on":"Click to switch off on the page":"Click to copy"),r.title=p.join(`
`),r.setAttribute("aria-pressed",String(d?!h:!1)),r.addEventListener("click",u=>{u.stopPropagation(),d&&o?o.toggle(n.raw):e(n.raw,"Class")}),r}function jn(n,e){if(!n)return c("div",{class:"note",text:"Framework detection unavailable for this document."});let t=[],o="note";n.detected?(o="note good",t.push(c("b",{text:`Tailwind detected${n.version&&n.version!=="unknown"?` (likely ${n.version})`:""}${n.prefix?`, prefix ${n.prefix}`:""}`})),n.prefix&&!e&&t.push(` Only classes starting with ${n.prefix} are counted as Tailwind.`),e||t.push(`: ${n.evidence.join("; ")}.`)):(t.push(c("b",{text:"Tailwind not detected"})," on this page."),e||t.push(" Classes that match Tailwind naming may belong to another framework.")),n.bootstrap&&t.push(" ",c("b",{text:"Bootstrap detected"}),e?".":` (${n.bootstrapEvidence.join("; ")}).`);for(let i of n.otherFrameworks)t.push(" ",c("b",{text:`${i} detected`}),e?".":": its utility classes (row, items-center, q-*) are listed separately.");return!e&&n.inaccessibleSheets&&t.push(` ${n.inaccessibleSheets} cross-origin stylesheet(s) could not be read.`),c("div",{class:o},t)}function fi(n,e,t,o){let i=[jn(e,!1)];if(n.classes.length){let d=(h,u)=>{let f=c("button",{class:`seg-b${o.mode===h?" on":""}`,text:u,attrs:{type:"button","aria-pressed":String(o.mode===h)}});return f.addEventListener("click",()=>o.setMode(h)),f};i.push(c("div",{class:"cls-mode"},["Click a class to",c("div",{class:"seg"},[d("copy","Copy it"),d("toggle","Switch it off / on")])]))}if(!n.classes.length)return i.push(c("div",{class:"note",text:"This element has no classes. Its styles come from element selectors, inherited values, inline styles or CSS-in-JS attributes. The CSS tab has them."})),i;let r=n.classes.filter(d=>d.kind==="tailwind"),s=n.classes.filter(d=>d.kind==="tailwind-theme"),l=n.classes.filter(d=>d.kind==="generated"),a=n.classes.filter(d=>d.kind==="custom"&&d.framework),p=n.classes.filter(d=>d.kind==="custom"&&!d.framework);if(r.length){let d=new Map;for(let v of r){let x=v.category??"Other";d.set(x,[...d.get(x)??[],v])}let h=[];for(let[v,x]of d)h.push(c("div",{class:"k",text:v,style:{padding:"4px 10px 0"}})),h.push(Ee(x,t,e,o));let u=e?.detected?"Tailwind utilities":"Tailwind-pattern classes";i.push(Z("tw-std",u,h,{count:String(r.length)})),new Set(r.flatMap(v=>v.variants.map(x=>x.type))).size&&i.push(c("div",{class:"note"},["Variants used: ",c("b",{text:[...new Set(r.flatMap(v=>v.variants.map(x=>x.name)))].join(", ")}),`. Responsive and state variants apply only at their breakpoint or state; the computed values reflect the current viewport (${n.page.viewport.width}px) and state.`]))}if(s.length&&i.push(Z("tw-theme","Custom theme utilities",[Ee(s,t,e,o)],{count:String(s.length)})),a.length){let d=a[0].framework;i.push(Z("tw-framework",`${d} classes`,[Ee(a,t,e,o)],{count:String(a.length)}))}return p.length&&i.push(Z("tw-custom","Custom / other classes",[Ee(p,t,e,o)],{count:String(p.length)})),l.length&&i.push(Z("tw-gen","Generated (CSS-in-JS / Modules)",[Ee(l,t,e,o)],{count:String(l.length)})),i.push(c("div",{class:"note"},["A ",c("b",{text:"?"})," on a class means no rule for it was found in the readable stylesheets. Hover a class for details; click to copy it."])),i.push(c("div",{class:"btnrow"},[c("button",{class:"btn primary",text:"Copy Tailwind classes",attrs:{type:"button"},on:{click:()=>t(kt(n),"Tailwind classes")}}),c("button",{class:"btn",text:"Copy all classes",attrs:{type:"button"},on:{click:()=>t(n.element.classes.join(" "),"All classes")}})])),i}function mi(n,e){let t=n.box,o=(p,d,h,u)=>c("div",{class:`bm-l ${p}`},[c("span",{class:"lab",text:d}),c("span",{class:"n t",text:L(h.top)}),c("span",{class:"n r",text:L(h.right)}),c("span",{class:"n b",text:L(h.bottom)}),c("span",{class:"n l",text:L(h.left)}),u]),i=c("div",{class:"bm-c",text:`${L(t.content.width)} \xD7 ${L(t.content.height)}`}),r=c("div",{class:"bm"},[o("bm-m","margin",t.margin,o("bm-b","border",t.border,o("bm-p","padding",t.padding,i)))]),s=c("div",{class:"rows"}),l=(p,d,h,u)=>s.appendChild(F(p,d,h,e,{title:u}));l("Rendered",`${L(t.viewport.width)} \xD7 ${L(t.viewport.height)}`,Ue(n),"getBoundingClientRect(): border-box, includes transforms"),t.layout&&l("Layout",`${L(t.layout.width)} \xD7 ${L(t.layout.height)}`,`${t.layout.width}px \xD7 ${t.layout.height}px`,"offsetWidth \xD7 offsetHeight: border-box, ignores transforms"),l("Content",`${L(t.content.width)} \xD7 ${L(t.content.height)}`,`${t.content.width}px \xD7 ${t.content.height}px`),l("Box sizing",t.boxSizing,`box-sizing: ${t.boxSizing};`),l("Viewport x, y",`${L(t.viewport.x)}, ${L(t.viewport.y)}`,`${t.viewport.x}, ${t.viewport.y}`,"Relative to the top-left of the visible viewport"),l("Document x, y",`${L(t.document.x)}, ${L(t.document.y)}`,`${t.document.x}, ${t.document.y}`,"Relative to the top-left of the page"),t.offset&&l("Offset",`${L(t.offset.x)}, ${L(t.offset.y)} in ${t.offset.parent}`,`${t.offset.x}, ${t.offset.y}`,"offsetLeft/Top relative to offsetParent (the nearest positioned ancestor)"),l("Viewport",`${n.page.viewport.width} \xD7 ${n.page.viewport.height} @${n.page.viewport.dpr}x`,null,"Window size in CSS px and device pixel ratio (changes with browser zoom)");let a=[r,s];return t.transformed&&a.push(c("div",{class:"note warn",text:"This element is transformed. Rendered size and position include the transform; the box-model values are pre-transform."})),a.push(c("div",{class:"btnrow"},[c("button",{class:"btn",text:"Copy dimensions",attrs:{type:"button"},on:{click:()=>e(Ue(n),"Dimensions")}}),c("button",{class:"btn",text:"Copy padding & margin",attrs:{type:"button"},on:{click:()=>e(Jt(n),"Spacing")}})])),a}function gi(n,e,t){let o=n.element,i=c("div",{class:"rows"});i.appendChild(F("Tag",o.tag,o.tag,t)),i.appendChild(F("Selector",o.selector,o.selector,t,{wrap:!0,badges:o.selectorUnique?[]:[ae("not unique","b-gamut","Matches more than one element")]})),o.shadowHosts.length&&i.appendChild(F("Shadow hosts",o.shadowHosts.join("  \u203A  "),o.shadowHosts.join(" >>> "),t,{wrap:!0,title:"The element is inside these shadow roots (outermost first)"})),(o.frameUrl!==n.page.url||window!==window.top)&&i.appendChild(F("Frame",o.frameUrl,o.frameUrl,t,{wrap:!0})),i.appendChild(F("Children",String(o.childElementCount),null,t));let r=Object.entries(o.attributes),s=[i];if(r.length){let p=c("div",{class:"rows"});for(let[d,h]of r)p.appendChild(F(d,h,h,t,{wrap:!0}));s.push(Z("html-attrs","Attributes",[p],{count:String(r.length)}))}let l=(e.match(/^<[^>]*>/)??[""])[0],a=e.length>3e3?`${e.slice(0,3e3)}
\u2026`:e;return s.push(Z("html-src","Element HTML",[c("pre",{class:"html-pre",text:a})],{count:`${e.length} chars`})),s.push(c("div",{class:"btnrow"},[c("button",{class:"btn primary",text:"Copy HTML",attrs:{type:"button"},on:{click:()=>t(e,"Element HTML")}}),c("button",{class:"btn",text:"Copy opening tag",attrs:{type:"button"},on:{click:()=>t(l,"Opening tag")}}),c("button",{class:"btn",text:"Copy selector",attrs:{type:"button"},on:{click:()=>t(o.selector,"Selector")}})])),s}var Ge="data-vci-edit",dt="data-vci-match",ge="data-vci-text",bi=400,vi=6e3,pt=class{sessions=[];sheets=new Map;nextId=1;raf=0;comparing=!1;onChange=null;onRestore=null;history=[[]];cursor=0;commitTimer=0;get(e){return this.sessions.find(t=>t.target===e)}getOrCreate(e){let t=this.get(e);if(t)return t;let o=new st(this.nextId++,e,Te(e).selector,je(e));return this.sessions.push(o),o}schedule(){this.raf||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.rebuild()}))}validSelector(e,t){if(!e.trim()||/[{}]/.test(e))return-1;try{return t.querySelectorAll(e).length}catch{return-1}}matchCount(e){return this.validSelector(e.matchSelector,H(e.target))}withoutEdits(e){let t=[...this.sheets.values()];t.forEach(o=>o.disabled=!0);try{return e()}finally{t.forEach(o=>o.disabled=this.comparing)}}unmark(e,t=dt){let o=H(e.target);for(let i of Array.from(o.querySelectorAll(`[${t}~="${e.id}"]`))){let r=(i.getAttribute(t)??"").split(" ").filter(s=>s&&s!==String(e.id));r.length?i.setAttribute(t,r.join(" ")):i.removeAttribute(t)}}nestedKeys=new WeakMap;targetsOf(e){if(e.scope==="element")return e.target.isConnected?[e.target]:[];let t=H(e.target);return this.validSelector(e.matchSelector,t)<0?[]:Array.from(t.querySelectorAll(e.sameLook?`[${dt}~="${e.id}"]`:e.matchSelector))}markNested(e,t=!1){let o=e.nestedColor(),i=`${o!==null}|${e.scope}|${e.matchSelector}|${e.sameLook}|${e.counts.same}|${e.counts.all}`;if(!t&&this.nestedKeys.get(e)===i||(this.nestedKeys.set(e,i),this.unmark(e,ge),e.nestedCount=0,o===null))return;let r=String(e.id),s=0;this.withoutEdits(()=>{let l=new Map,a=p=>{let d=l.get(p);if(d===void 0){let h=getComputedStyle(p);d=h.backgroundImage!=="none"||!/rgba\([^)]*,\s*0\)|transparent/.test(h.backgroundColor),l.set(p,d)}return d};for(let p of this.targetsOf(e)){let d=0,h=document.createTreeWalker(p,NodeFilter.SHOW_ELEMENT,{acceptNode:u=>a(u)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(let u=h.nextNode();u&&d<bi&&s<vi;u=h.nextNode()){let f=(u.getAttribute(ge)??"").split(" ").filter(Boolean);f.includes(r)||u.setAttribute(ge,[...f,r].join(" ")),d++,s++}}}),e.nestedCount=s?this.ownColourCount(e):0}ownColourCount(e){return this.withoutEdits(()=>{let t=0;for(let o of Array.from(H(e.target).querySelectorAll(`[${ge}~="${e.id}"]`))){let i=o.parentElement;i&&getComputedStyle(o).color!==getComputedStyle(i).color&&t++}return t})}markMatches(e){this.unmark(e);let t=H(e.target);if(e.scope!=="matching"||this.validSelector(e.matchSelector,t)<0){e.counts={all:0,same:0};return}let o=Array.from(t.querySelectorAll(e.matchSelector)),i=this.withoutEdits(()=>o.filter(r=>{let s=getComputedStyle(r);return s.backgroundColor===e.lookBg&&s.color===e.lookColor}));if(e.counts={all:o.length,same:i.length},!(!e.sameLook||!e.declarations().length))for(let r of i){let s=(r.getAttribute(dt)??"").split(" ").filter(Boolean);s.includes(String(e.id))||r.setAttribute(dt,[...s,String(e.id)].join(" "))}}matchTimer=0;matchKeys=new WeakMap;refreshMatchesSoon(){let e=t=>t.scope==="matching"&&t.sameLook||t.nestedColor()!==null;this.matchTimer||!this.sessions.some(e)||(this.matchTimer=window.setTimeout(()=>{this.matchTimer=0;for(let t of this.sessions)t.scope==="matching"&&t.sameLook&&this.markMatches(t),t.nestedColor()!==null&&this.markNested(t,!0)},120))}capture(){return this.sessions.map(e=>({session:e,snap:e.capture()}))}commitSoon(){clearTimeout(this.commitTimer),this.commitTimer=window.setTimeout(()=>this.commit(),350)}commit(){clearTimeout(this.commitTimer),this.commitTimer=0;let e=this.capture(),t=this.history[this.cursor];t&&JSON.stringify(t.map(o=>o.snap))===JSON.stringify(e.map(o=>o.snap))&&t.length===e.length||(this.history=this.history.slice(0,this.cursor+1),this.history.push(e),this.history.length>100&&this.history.shift(),this.cursor=this.history.length-1,this.onChange?.())}canUndo(){return this.cursor>0||!!this.commitTimer}canRedo(){return this.cursor<this.history.length-1}restoreSnap(e){let t=new Set(e.map(o=>o.session));for(let o of this.sessions)t.has(o)||(o.target.removeAttribute(Ge),this.unmark(o),this.restoreClasses(o));this.sessions=e.map(o=>o.session);for(let{session:o,snap:i}of e)o.restore(i);this.matchKeys=new WeakMap,this.rebuild(),this.onRestore?.()}undo(){return this.commitTimer&&this.commit(),this.cursor===0?!1:(this.cursor--,this.restoreSnap(this.history[this.cursor]),!0)}redo(){return this.cursor>=this.history.length-1?!1:(this.cursor++,this.restoreSnap(this.history[this.cursor]),!0)}applyClasses(e){for(let t of[...e.appliedRemoved])e.removedClasses.has(t)||(e.target.classList.add(t),e.appliedRemoved.delete(t));for(let t of e.removedClasses)e.target.classList.contains(t)&&e.target.classList.remove(t),e.appliedRemoved.add(t)}restoreClasses(e){for(let t of e.appliedRemoved)e.target.classList.add(t);e.appliedRemoved.clear()}toggleClass(e,t){let o=this.getOrCreate(e);return o.removedClasses.has(t)?o.removedClasses.delete(t):o.removedClasses.add(t),this.rebuild(),this.commit(),o.removedClasses.has(t)}isClassOff(e,t){return!!this.get(e)?.removedClasses.has(t)}rebuild(){let e=new Map;for(let t of this.sessions){this.applyClasses(t);let o=t.declarations();t.scope==="element"&&o.length?t.target.setAttribute(Ge,String(t.id)):t.target.removeAttribute(Ge);let i=`${t.scope}|${t.matchSelector}|${t.sameLook}|${o.length>0}`;if(this.matchKeys.get(t)!==i&&(this.matchKeys.set(t,i),t.scope==="matching"?this.markMatches(t):this.unmark(t)),this.markNested(t),!o.length)continue;let r=H(t.target);if(t.scope==="matching"&&this.validSelector(t.matchSelector,r)<0)continue;let s=o.map(([p,d])=>`${p}: ${d} !important;`).join(" "),l=e.get(r)??[];l.push(`${t.ruleSelector()} { ${s} }`);let a=t.nestedColor();a!==null&&l.push(`[${ge}~="${t.id}"] { color: ${a} !important; }`),e.set(r,l)}for(let[t,o]of e){let i=this.sheetFor(t);try{i.replaceSync(o.join(`
`))}catch{}i.disabled=this.comparing}for(let[t,o]of this.sheets)e.has(t)||(o.replaceSync(""),this.detach(t,o),this.sheets.delete(t));this.onChange?.()}sheetFor(e){let t=this.sheets.get(e);t||(t=new CSSStyleSheet,this.sheets.set(e,t));try{let o=e.adoptedStyleSheets;o.includes(t)||(e.adoptedStyleSheets=[...o,t])}catch{}return t}detach(e,t){try{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(o=>o!==t)}catch{}}setCompare(e){this.comparing=e;for(let t of this.sheets.values())t.disabled=e}remove(e){e.target.removeAttribute(Ge),this.unmark(e),this.unmark(e,ge),this.restoreClasses(e),this.sessions=this.sessions.filter(t=>t!==e),this.rebuild()}resetAll(){this.commitTimer&&this.commit();for(let e of this.sessions)e.target.removeAttribute(Ge),this.unmark(e),this.unmark(e,ge),this.restoreClasses(e);this.sessions=[],this.rebuild(),this.commit(),this.onRestore?.()}dispose(){this.resetAll(),this.history=[[]],this.cursor=0}reattach(){let e=!1;for(let t of this.sessions){if(t.target.isConnected)continue;let o=We(t.uniqueSelector,t.shadowHosts);o&&!this.sessions.some(i=>i!==t&&i.target===o)&&(t.target=o,t.appliedRemoved.clear(),this.nestedKeys.delete(t),e=!0)}return e&&this.rebuild(),e}activeCount(){return this.sessions.filter(e=>e.hasChanges()).length}hasSessions(){return this.sessions.length>0}};var ht=null;function Wn(n=10,e=3e3){if(ht&&performance.now()-ht.at<15e3)return ht.colors.slice(0,n);let t=document.body?document.body.getElementsByTagName("*"):document.getElementsByTagName("*"),o=t.length,i=Math.max(1,Math.floor(o/e)),r=new Map,s=a=>{if(!a||a==="rgba(0, 0, 0, 0)"||a==="transparent")return;let p=M(a);if(!p||p.alpha<1)return;let d=p.hex.slice(0,7);r.set(d,(r.get(d)??0)+1)};for(let a=0;a<o;a+=i){let p=t[a];if(p.closest("vci-inspector-root"))continue;let d=getComputedStyle(p);s(d.backgroundColor),s(d.color),d.borderTopStyle!=="none"&&parseFloat(d.borderTopWidth)>0&&s(d.borderTopColor)}let l=[];for(let[a,p]of[...r.entries()].sort((d,h)=>h[1]-d[1])){let d=ye(a);d&&(l.some(h=>Ze(h.lab,d)<3)||l.push({hex:a,count:p,lab:d}))}return ht={at:performance.now(),colors:l},l.slice(0,n)}// Liquid Glass surfaces. All maps describe the shape of a window, never page pixels.
// The browser composites the live backdrop. The foreground is outside the filter.
const glassStudio = (() => {
    const ns = 'http://www.w3.org/2000/svg';
    const maps = new Map();
    let nextFilter = 0;
    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
    const svg = (tag, attrs) => {
        const element = document.createElementNS(ns, tag);
        for (const [key,value] of Object.entries(attrs)) element.setAttribute(key,String(value));
        return element;
    };
    // Signed distance to a rounded window. RG encodes the inward sample offset,
    // B is the mixing weight of the narrow lens over the softly diffused centre.
    function paintMap(bytes,w,h,r,band) {
        const halfX=w/2, halfY=h/2;
        const flatX=halfX-r, flatY=halfY-r;
        for(let y=0;y<h;y++) {
            const dy=y+.5-halfY;
            const ny=Math.max(0,Math.abs(dy)-flatY);
            for(let x=0;x<w;x++) {
                const i=4*(y*w+x);
                bytes[i]=128; bytes[i+1]=128; bytes[i+2]=0; bytes[i+3]=255;
                if(y>=band && y<h-band && x>=r && x<w-r) continue;
                const dx=x+.5-halfX;
                const nx=Math.max(0,Math.abs(dx)-flatX);
                const distance=Math.sqrt(nx*nx+ny*ny), depth=r-distance;
                if(distance===0 || depth>=band)continue;
                const u=clamp(depth/band,0,1);
                // Match the approved edge study, with a smooth return to flat glass.
                const offset=127.5*Math.pow(1-u,2.05)/distance;
                bytes[i]=Math.round(127.5-offset*nx*Math.sign(dx));
                bytes[i+1]=Math.round(127.5-offset*ny*Math.sign(dy));
                bytes[i+2]=Math.round(255*(1-u*u)**2);
            }
        }
    }
    function getMap(w,h,r,band) {
        const key=[w,h,r,band].join('/');
        if(maps.has(key))return maps.get(key);
        const canvas=document.createElement('canvas');
        canvas.width=w; canvas.height=h;
        const context=canvas.getContext('2d');
        if(!context)throw Error('2D canvas unavailable');
        const image=context.createImageData(w,h);
        paintMap(image.data,w,h,r,band);
        context.putImageData(image,0,0);
        const uri=canvas.toDataURL('image/png');
        canvas.width=canvas.height=1;
        if(!uri.startsWith('data:image/png'))throw Error('Missing lens texture');
        if(maps.size>=12)maps.delete(maps.keys().next().value);
        maps.set(key,uri);
        return uri;
    }
    // Keep the original 0–70 range. Above 70, fade every central effect.
    function frostWeight(t) {
        return t<=.7 ? 1 : clamp((1-t)/.3,0,1);
    }
    function exposure(dark,t) {
        const lower=clamp(t/.7,0,1);
        const lift=(dark ? .23+.24*lower : .06+.31*lower)*frostWeight(t);
        return Array.from({length:17},(_,i)=>{
            const x=i/16;
            const y=dark?x-lift*Math.pow(x,1.7):x+lift*(1-x)**2;
            return clamp(y,0,1).toFixed(4);
        }).join(' ');
    }
    function makeFilter(root,el,w,h,r,band,isDock,onError) {
        const url=getMap(w,h,r,band);
        const id='vci-lens-'+(++nextFilter);
        const holder=svg('svg',{width:0,height:0,'aria-hidden':'true',focusable:'false'});
        holder.style.cssText='position:absolute;left:0;top:0;overflow:hidden;pointer-events:none';
        const defs=svg('defs',{}),filter=svg('filter',{
            id,x:'0%',y:'0%',width:'100%',height:'100%',filterUnits:'objectBoundingBox',
            primitiveUnits:'userSpaceOnUse','color-interpolation-filters':'sRGB'
        });
        holder.appendChild(defs);defs.appendChild(filter);
        const phase=(tag,attrs)=>filter.appendChild(svg(tag,attrs));
        const blur=phase('feGaussianBlur',{in:'SourceGraphic',stdDeviation:'9',edgeMode:'duplicate',result:'frost'});
        const response=phase('feComponentTransfer',{in:'frost',result:'balanced'});
        const curves=['R','G','B'].map(channel=>response.appendChild(svg('feFunc'+channel,{type:'table'})));
        const map=phase('feImage',{x:0,y:0,width:w,height:h,preserveAspectRatio:'none',result:'shape'});
        const warp=phase('feDisplacementMap',{in:'SourceGraphic',in2:'shape',scale:38,xChannelSelector:'R',yChannelSelector:'G',result:'refracted'});
        phase('feColorMatrix',{in:'shape',type:'matrix',values:'0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0',result:'rim'});
        phase('feComposite',{in:'refracted',in2:'rim',operator:'in',result:'edge'});
        const merge=phase('feMerge',{});
        const center=merge.appendChild(svg('feMergeNode',{in:'balanced'}));
        merge.appendChild(svg('feMergeNode',{in:'edge'}));
        let removed=false;
        const remove=()=>{
            if(removed)return;
            removed=true;
            el.style.removeProperty('backdrop-filter');
            el.removeAttribute('data-refractive');
            holder.remove();
        };
        // Keep the normal frosted surface if image filters are blocked.
        map.addEventListener('error',()=>{if(!removed){remove();onError()}},{once:true});
        root.appendChild(holder);
        map.setAttribute('href',url);
        const reference='url("#'+id+'")';
        el.setAttribute('data-refractive','');
        return {
            remove,
            update(dark,t){
                if(removed)return;
                const mix=exposure(dark,t);
                for(const curve of curves)curve.setAttribute('tableValues',mix);
                const weight=frostWeight(t);
                const radius=(isDock?6.6:9.6)+(.6-Math.min(t,.7))*6;
                blur.setAttribute('stdDeviation',String(+(radius*weight**1.5).toFixed(2)));
                // At maximum transparency only the narrow, optional rim is processed.
                center.setAttribute('in',t===1?'SourceGraphic':'balanced');
                const boost=t===1?'':' saturate('+Number((1+.07*weight).toFixed(5))+')';
                el.style.setProperty('backdrop-filter',reference+boost);
                warp.setAttribute('scale',String(+(2*Math.min(isDock?11:19,h*.38,w*.25)*Math.min(1,t/.48)).toFixed(2)));
            }
        };
    }
    function mount(root,container,single=false) {
        if(typeof ResizeObserver==='undefined' || typeof requestAnimationFrame!=='function' ||
           !globalThis.CSS?.supports?.('backdrop-filter','blur(1px)'))return null;
        const host=root.host;
        if(!host || typeof window.matchMedia!=='function')return null;
        const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
        const solid=window.matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)');
        const canWarp=CSS.supports('backdrop-filter','url("#vci-lens") saturate(1.07)') &&
            typeof SVGFEDisplacementMapElement!=='undefined' && typeof SVGFEImageElement!=='undefined';
        const states=new Map(), abort=new AbortController(),signal=abort.signal;
        let level=.60, enabled=true, frame=0, lastPoint=null;
        let blocked=false;
        const stopFilter=state=>{
            state.optics?.remove();
            state.optics=null;
            state.size='';
        };
        function refresh(el) {
            const state=states.get(el);
            if(!state)return;
            const dark=host.dataset.theme==='dark';
            const use=enabled && !solid.matches && level>0;
            el.toggleAttribute('data-luminous',use);
            if(!use || !canWarp || blocked){stopFilter(state);return}
            const box=el.getBoundingClientRect();
            const w=Math.round(box.width),h=Math.round(box.height);
            if(w<48||h<24||w*h>1200000){stopFilter(state);return}
            const r=Math.min(w/2,h/2,parseFloat(getComputedStyle(el).borderTopLeftRadius)||18);
            const band=Math.min(r*.72,state.dock?7:10,h/4);
            const size=[w,h,r].join(':');
            if(size!==state.size){
                stopFilter(state);
                try{
                    state.optics=makeFilter(root,el,w,h,r,band,state.dock,()=>{
                        blocked=true;
                        for(const st of states.values())stopFilter(st);
                    });
                    state.size=size;
                }catch{blocked=true;for(const st of states.values())stopFilter(st)}
            }
            state.optics?.update(dark,level);
        }
        const update=()=>{for(const el of states.keys())refresh(el)};
        const ro=new ResizeObserver(entries=>{
            for(const {target} of entries) {
                const state=states.get(target);
                if(!state)continue;
                if(!state.hover){refresh(target);continue}
                // Do not repeatedly build maps while crossing different page elements.
                clearTimeout(state.timer);
                state.timer=setTimeout(()=>refresh(target),95);
            }
        });
        function attach(el) {
            if(states.has(el))return;
            states.set(el,{size:'',optics:null,dock:el.classList.contains('dock'),hover:el.classList.contains('hover'),timer:0});
            ro.observe(el);
        }
        function detach(el) {
            const state=states.get(el);if(!state)return;
            clearTimeout(state.timer);ro.unobserve(el);stopFilter(state);states.delete(el);
        }
        function rescan() {
            if(single){attach(container);return}
            for(const el of states.keys())if(el.parentNode!==container)detach(el);
            for(const el of container.children) {
                if(el.classList.contains('panel')||el.classList.contains('dock'))attach(el);
            }
        }
        function paint() {
            frame=0;
            if(!lastPoint||reduce.matches||!enabled||level===0||solid.matches)return;
            const {x,y}=lastPoint;
            for(const [el,state] of states) {
                if(state.hover)continue;
                const b=el.getBoundingClientRect();
                if(!b.width||!b.height)continue;
                const lx=clamp(x-b.left,-100,b.width+100),ly=clamp(y-b.top,-100,b.height+100);
                const pos=lx+','+ly;
                if(state.pos===pos)continue;
                state.pos=pos;
                el.style.setProperty('--lens-x',lx+'px');el.style.setProperty('--lens-y',ly+'px');
            }
        }
        function move(e) {
            if(reduce.matches||!enabled||level===0||solid.matches)return;
            lastPoint={x:Math.round(e.clientX),y:Math.round(e.clientY)};
            if(!frame)frame=requestAnimationFrame(paint);
        }
        const tree=new MutationObserver(rescan);
        const appearance=new MutationObserver(update);
        if(!single)tree.observe(container,{childList:true});
        appearance.observe(host,{attributes:true,attributeFilter:['data-theme']});
        solid.addEventListener('change',update,{signal});
        window.addEventListener('pointermove',move,{passive:true,capture:true,signal});
        rescan();
        return {
            configure(percent,edges){
                const next=clamp(Number.isFinite(percent)?percent:60,0,100)/100;
                const on=edges!==false;
                if(next===level&&on===enabled)return;
                level=next;enabled=on;update();
            },
            dispose(){
                abort.abort();
                if(frame)cancelAnimationFrame(frame);
                tree.disconnect();appearance.disconnect();
                for(const el of states.keys())detach(el);
                ro.disconnect();
            }
        };
    }
    return {mount};
})();

var Ot=`
:host { all: initial; }
:host {
  /* Shared */
  --vci-code: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
  --vci-ui: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --vci-duration: 130ms;
  --vci-pin: #5856d6;
  --vci-disabled: #8b96a9;
  /* Light Glass */
  --vci-tint: clamp(0,calc((1 - var(--vci-transmission,.6)) * 7 / 3 / max(.7,var(--vci-transmission,.6))),1);
  --vci-filter: blur(calc((15px - 9px * var(--vci-transmission,.6)) * var(--vci-tint))) saturate(calc(1 + .06 * var(--vci-tint))) contrast(calc(1 - .49 * var(--vci-tint))) brightness(calc(1 + .32 * var(--vci-tint)));
  --vci-scheme: light;
  --vci-solid: #f5f5f6;
  --vci-glass: rgb(255 255 255 / calc(1 - var(--vci-transmission,.6)));
  --vci-sheen: linear-gradient(154deg,rgb(255 255 255 / calc(0.149020 * var(--vci-tint))) 0%,rgb(255 255 255 / calc(0.000000 * var(--vci-tint))) 32%,rgb(255 255 255 / calc(0.023529 * var(--vci-tint))) 70%,rgb(255 255 255 / calc(0.125490 * var(--vci-tint))) 100%);
  --vci-border: #ffffffdb;
  --vci-head: linear-gradient(rgb(255 255 255 / calc(0.050980 * var(--vci-tint))),transparent);
  --vci-group: rgb(255 255 255 / calc(0.109804 * var(--vci-tint)));
  --vci-raised: linear-gradient(#ffffffb5,#ffffff73);
  --vci-field: #ffffff75;
  --vci-selected: #fffffff2;
  --vci-track: #15151a14;
  --vci-track-line: #19191e14;
  --vci-hover: #ffffff9c;
  --vci-tab-hover: #ffffff57;
  --vci-row-hover: #ffffff80;
  --vci-sec-hover: #ffffff42;
  --vci-recess: rgb(255 255 255 / calc(0.109804 * var(--vci-tint)));
  --vci-recess-line: #1010141c;
  --vci-foot: rgb(255 255 255 / calc(0.160784 * var(--vci-tint)));
  --vci-bar: linear-gradient(rgb(255 255 255 / calc(0.168627 * var(--vci-tint))),rgb(255 255 255 / calc(0.274510 * var(--vci-tint))));
  --vci-text: #101013;
  --vci-body: #101013;
  --vci-muted: #232328;
  --vci-icon: #101013;
  --vci-line: #19191e14;
  --vci-sep: #1010141c;
  --vci-chip-line: #19191e14;
  --vci-field-line: #19191d30;
  --vci-field-inset: inset 0 1px 0 #ffffff45, 0 1px 3px #23376221;
  --vci-switch-off: #5a5a634f;
  --vci-switch-line: #1c1c201b;
  --vci-range: #19191d30;
  --vci-scroll: #22222a4f;
  --vci-inspect: #004ddd;
  --vci-inspect-hover: #004eba;
  --vci-inspect-soft: #e0edff;
  /* Slider fills and switch tracks (UI boundaries, 3:1 on groups). */
  --vci-accent-ui: #0056fa;
  --vci-link: #00359f;
  --vci-focus: #004eb5;
  --vci-focus-soft: #004eb54d;
  --vci-edit: #302493;
  --vci-edit-soft: #e3dcffb8;
  --vci-edit-line: #f0edffe0;
  --vci-held: #4436a9;
  --vci-tag: #47163b;
  --vci-id: #612f07;
  --vci-cls: #032860;
  --vci-selector: #202126;
  --vci-violet: #6236a8;
  --vci-tw: #00645a;
  --vci-tw-soft: #dff6f0;
  --vci-tw-line: #9fd6c7;
  --vci-theme-text: #0049a3;
  --vci-theme-soft: #f2f7ff;
  --vci-theme-line: #5e8fd6;
  --vci-off-soft: #f1f4f9;
  --vci-off-line: #9aa6b9;
  --vci-good: #0e5b43;
  --vci-good-soft: #e0f6ed;
  --vci-good-line: #b9e2cf;
  --vci-warn: #844200;
  --vci-warn-soft: #fff2dc;
  --vci-warn-line: #f0d3a5;
  --vci-gen-line: #c98d3f;
  --vci-error: #a22438;
  --vci-error-soft: #ffebef;
  --vci-error-line: #e7b3bd;
  --vci-swatch-rim: #ffffffb8;
  --vci-current: #4836de;
  --vci-label-bg: #f5f5f6;
  --vci-label-line: #b9c4d6;
  --vci-shadow: 0 0 0 .75px #11111824,0 16px 46px -9px #11111842,0 3px 9px #16161b16,inset 0 1px 1px white,inset 0 0 7px #ffffff6b;
  --vci-lift: inset 0 1px 0 #ffffffe6,0 1px 3px #0000001f,0 0 0 .5px #19191d30;
  --vci-card-shadow: inset 0 1px 0 #ffffff61;
  --vci-blue: linear-gradient(166deg,#007aff,#0050ff 52%,#003de6);
  --vci-rule: #19191d30;
  --vci-specular: #fffffffa;
  --vci-selected-edit: #fffffff2;
  --vci-ink: #101013;
  --vci-layer-mark: #004adc;
  --vci-ring: #f4f6ff;
}
/* Midnight Glass: same geometry, smoked graphite surfaces, pearl text. */
:host([data-theme="dark"]) {
  --vci-tint: clamp(0,calc((1 - var(--vci-transmission,.6)) * 7 / 3 / max(.7,var(--vci-transmission,.6))),1);
  --vci-filter: blur(calc((15px - 9px * var(--vci-transmission,.6)) * var(--vci-tint))) saturate(calc(1 + .06 * var(--vci-tint))) brightness(calc(1 - .50 * var(--vci-tint)));
  --vci-scheme: dark;
  --vci-disabled: #7d8aa0;
  --vci-solid: #242426;
  --vci-glass: rgb(22 22 24 / calc(1 - var(--vci-transmission,.6)));
  --vci-sheen: linear-gradient(154deg,rgb(255 255 255 / calc(0.047059 * var(--vci-tint))),rgb(255 255 255 / calc(0.000000 * var(--vci-tint))) 39%,rgb(0 0 0 / calc(0.031373 * var(--vci-tint))));
  --vci-border: #ffffff56;
  --vci-head: linear-gradient(rgb(255 255 255 / calc(0.050980 * var(--vci-tint))),transparent);
  --vci-group: rgb(11 11 12 / calc(0.125490 * var(--vci-tint)));
  --vci-raised: linear-gradient(#ffffff24,#ffffff15);
  --vci-field: #10101240;
  --vci-selected: linear-gradient(#ffffff43,#ffffff31);
  --vci-track: #00000029;
  --vci-track-line: #ffffff26;
  --vci-hover: #d6e2ff29;
  --vci-tab-hover: #ffffff14;
  --vci-row-hover: #d2e4ff17;
  --vci-sec-hover: #ffffff0e;
  --vci-recess: rgb(11 11 12 / calc(0.125490 * var(--vci-tint)));
  --vci-recess-line: #ffffff30;
  --vci-foot: rgb(0 0 0 / calc(0.054902 * var(--vci-tint)));
  --vci-bar: linear-gradient(rgb(0 0 0 / calc(0.043137 * var(--vci-tint))),rgb(0 0 0 / calc(0.109804 * var(--vci-tint))));
  --vci-text: #fff;
  --vci-body: #fff;
  --vci-muted: #ececef;
  --vci-icon: #fff;
  --vci-line: #ffffff26;
  --vci-sep: #ffffff30;
  --vci-chip-line: #ffffff26;
  --vci-field-line: #ffffff55;
  --vci-field-inset: 0 1px 2px #04091526,inset 0 1px 2px #00000013;
  --vci-switch-off: #ffffff5e;
  --vci-switch-line: #dde6ff14;
  --vci-range: #ffffff55;
  --vci-scroll: #ffffff60;
  --vci-inspect: #85d9ff;
  --vci-inspect-hover: #0a58c9;
  --vci-inspect-soft: #16304f;
  --vci-accent-ui: #5a99ff;
  --vci-link: #83cdff;
  --vci-focus: #94d2ff;
  --vci-focus-soft: #94d2ff59;
  --vci-edit: #e9eaff;
  --vci-edit-soft: #5b5285;
  --vci-edit-line: #d5c7ff59;
  --vci-held: #6150d0;
  --vci-tag: #ff788d;
  --vci-id: #ffcc85;
  --vci-cls: #6dcfff;
  --vci-selector: #bcb6ff;
  --vci-violet: #cdb6ff;
  --vci-tw: #83efda;
  --vci-tw-soft: #143b3f;
  --vci-tw-line: #2f6b66;
  --vci-theme-text: #9fd0ff;
  --vci-theme-soft: #15263d;
  --vci-theme-line: #4f86c9;
  --vci-off-soft: #161e2b;
  --vci-off-line: #5a6880;
  --vci-good: #96f0be;
  --vci-good-soft: #15352c;
  --vci-good-line: #2d6a52;
  --vci-warn: #ffcf84;
  --vci-warn-soft: #3a2a1a;
  --vci-warn-line: #6b5233;
  --vci-gen-line: #a17a45;
  --vci-error: #ffb8be;
  --vci-error-soft: #46232d;
  --vci-error-line: #7a3b48;
  --vci-swatch-rim: #f1f6ff77;
  --vci-current: #ffffff;
  --vci-label-bg: #242426;
  --vci-label-line: #4a586e;
  --vci-shadow: 0 0 0 .5px #0000004a,0 16px 46px -9px #10101569,0 3px 9px #0000002b,inset 0 1px 1px #ffffff45,inset 0 0 8px #ffffff13;
  --vci-lift: inset 0 1px 0 #ffffff36,0 1px 3px #00000033,0 0 0 .6px #ffffff42;
  --vci-card-shadow: inset 0 1px 0 #ffffff0c;
  --vci-blue: linear-gradient(164deg,#0070ff,#004bfa 48%,#003cdf);
  --vci-rule: #ffffff55;
  --vci-specular: #ffffffc7;
  --vci-selected-edit: linear-gradient(150deg,#928bed63,#6b60c554);
  --vci-ink: #fff;
  --vci-layer-mark: #75d4ff;
  --vci-ring: #5440eb;
}

/* root.ts resets the host inline; typography and colour scheme live on the shadow children. */
.layer, .toast {
  direction: ltr; writing-mode: horizontal-tb; color-scheme: var(--vci-scheme);
  font: 12px/17px var(--vci-ui); font-variant-numeric: tabular-nums; letter-spacing: normal;
  text-align: left; color: var(--vci-text); -webkit-font-smoothing: antialiased;
}
*, *::before, *::after { box-sizing: border-box; }
.layer { position: fixed; inset: 0; pointer-events: none; z-index: 1; }
.mono { font-family: var(--vci-code); }
.sp { flex: 1; }
.muted { color: var(--vci-muted); }
button, select, input, pre, kbd { font: inherit; color: inherit; margin: 0; }
button {
  appearance: none; padding: 0; border: 0; background: none; cursor: pointer;
  transition: background-color 120ms, color 120ms, box-shadow 120ms, border-color 120ms;
}
button:disabled { color: var(--vci-disabled); cursor: default; }
svg { display: block; flex: none; }
:focus-visible { outline: 2px solid var(--vci-focus); outline-offset: 2px; }
::selection { color: #ffffff; background: var(--vci-inspect); }

/* ---------------------------------------------------------------- page overlays
   Box geometry and label placement come from overlay.ts. Keylines are box-shadows, so measured
   geometry is unchanged. */
.hl, .hl-box, .hl-label, .pin-outline { position: fixed; pointer-events: none; }
.hl { left: 0; top: 0; display: none; }
.hl.on { display: block; }
.hl-box { border-style: solid; }
.hl-margin { border-color: #f6a04d80; }
.hl-border { border-color: #ffd65ca6; }
.hl-padding { border-color: #7fcb8f85; }
.hl-content { border: 0; background: #4f9dff59; }
.hl-outline { border: 0; outline: 1.5px solid var(--vci-inspect); box-shadow: 0 0 0 2.5px #ffffffd9; }
.hl.simple :is(.hl-margin, .hl-border, .hl-padding),
.hl.bare :is(.hl-margin, .hl-border, .hl-padding, .hl-content) { display: none; }
.hl.simple .hl-content { background: #4f9dff2e; }
.hl.bare .hl-outline {
  outline: 2px dashed var(--vci-pin); outline-offset: 2px;
  box-shadow: 0 0 0 2px #ffffffd9, 0 0 0 6px #ffffff8c;
}
/* 11/14 type + 3 px padding + 1 px rim = the 22 px label height overlay.ts reserves. */
.hl-label {
  display: flex; align-items: center; gap: 0; height: 22px;
  font: 600 11px/14px var(--vci-code); padding: 3px 8px; white-space: nowrap; overflow: hidden;
  text-overflow: ellipsis; color: var(--vci-text); background: var(--vci-label-bg); border: 1px solid var(--vci-label-line);
  border-radius: 7px; box-shadow: 0 2px 8px #0c204733;
}
.hl.bare .hl-label { border-color: var(--vci-edit-line); }
.ed-cue { display: inline-grid; place-items: center; color: var(--vci-edit); margin-right: 5px; }
.hl-label .t, .name .t { color: var(--vci-tag); }
.hl-label .d { color: var(--vci-muted); margin-left: 8px; font-weight: 500; }
.pin-outline { outline: 2px dashed var(--vci-pin); outline-offset: 1px; box-shadow: 0 0 0 3px #ffffffc7; }
.pin-outline.detached { outline-color: #8b96a9; }
.pin-tag, .num {
  display: inline-grid; place-items: center; min-width: 22px; height: 18px; padding: 0 5px;
  border-radius: 9px; background: var(--vci-pin); color: #ffffff; font: 600 11px/18px var(--vci-ui);
}
.pin-tag { position: absolute; right: -2px; top: -22px; box-shadow: 0 0 0 1.5px #ffffff, 0 1px 3px #0c204740; }
.pin-outline.low .pin-tag { top: auto; bottom: -22px; }
.detached .pin-tag { background: #6b778c; }

/* ---------------------------------------------------------------- floating windows */
.panel, .dock {
  position: fixed; color: var(--vci-text); background: var(--vci-solid);
  border: 1px solid var(--vci-border); box-shadow: var(--vci-shadow);
}
.panel { --accent: var(--vci-inspect); --wash: var(--vci-inspect-soft); border-radius: 16px; overflow: hidden; }
.pinned:has(.edit-tab.on), .layer:has(.hl.bare.on) .panel.hover { --accent: var(--vci-edit); --wash: var(--vci-edit-soft); }
.panel.hover { width: 300px; pointer-events: none; display: none; border-radius: 14px; }
.panel.hover.on { display: block; }
.panel.pinned { width: 348px; pointer-events: auto; display: flex; flex-direction: column; }
.panel.pinned.min > :not(.head) { display: none; }
/* A single surface per window. Local tints also work over a blank page. */
.panel.pinned { max-width:calc(100% - 16px); }
.panel.hover { max-width:calc(100% - 16px); }
.panel, .dock { background:var(--vci-sheen),var(--vci-solid); }
@supports (backdrop-filter:blur(1px)) {
  .panel.pinned,.panel.hover,.dock {
    background:var(--vci-sheen),var(--vci-glass);
    backdrop-filter:var(--vci-filter);
  }
}
/* Hairline light on the polished upper and lower bevel. */
.panel::before,.dock::before {
  content:""; position:absolute; z-index:3; inset:0; pointer-events:none; border-radius:inherit;
  background:
    radial-gradient(ellipse 21% 3px at 7% 0%,var(--vci-specular),transparent),
    radial-gradient(ellipse 18% 2px at 65% 0%,var(--vci-specular),transparent),
    radial-gradient(ellipse 14% 3px at 91% 100%,var(--vci-specular),transparent),
    radial-gradient(ellipse 18% 2px at 23% 100%,var(--vci-specular),transparent);
}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more) {
  .panel.pinned,.panel.hover,.dock { background:var(--vci-solid); backdrop-filter:none; }
  .panel::before,.dock::before { display:none; }
}

.panel > :not(.body) { flex: none; }

.head, .sub, .tabs, .foot, .btnrow, .hint, .ed-top, .ed-bar, .ed-sum-h, .cls-mode,
.sec-h, .ed-h, .toggle-line, .ed-row, .winctl, .nav { display: flex; align-items: center; }

.head {
  gap:5px; min-height:35px; padding:5px 10px 5px 12px;
  background:var(--vci-head); border-bottom:1px solid var(--vci-sep);
}
.pinned .head { cursor:grab; user-select:none; touch-action:none; }
.pinned .head:active { cursor:grabbing; }
.pinned.min .head { border-bottom:0; }
.name,.sel,.k,.tx { min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
.name { flex:1; font:600 13px/18px var(--vci-code); letter-spacing:-.26px; color:var(--vci-text); }
.pinned .head .name { text-align:center; }
.name .i { color:var(--vci-id); }
.name .c { color:var(--vci-cls); }
:host([data-theme="light"]) .pinned .name :is(.t,.c) { color:var(--vci-ink); }
.name .muted { font:500 10px/16px var(--vci-ui); }
.winctl { gap:10px; padding-right:5px; }
.head .num {
  display:flex; align-items:center; gap:1px; padding:0; font:600 10px/14px var(--vci-ui);
  background:none; color:var(--vci-icon); min-width:26px;
}
.head .num svg { transform:rotate(17deg); width:17px; height:17px; }

/* Mac traffic lights with glyphs on hover.
   An invisible ::after extends each hit area to 22 \xD7 22 px. */
.ib.tl {
  position: relative; width: 11px; height: 11px; padding: 0; border-radius: 50%;
  background: #ff5f57; box-shadow: inset 0 0 0 .5px #e0443e;
}
.ib.tl::after { content: ""; position: absolute; inset: -6px -5px; border-radius: 6px; }
.ib.tl-min { background: #febc2e; box-shadow: inset 0 0 0 .5px #dea123; }
.ib.tl-zoom { background: #28c840; box-shadow: inset 0 0 0 .5px #1aab29; }
.ib.tl:disabled { background: #cdd3dc; box-shadow: inset 0 0 0 .5px #b3bac6; }
.ib.tl svg { width: 8px; height: 8px; stroke-width: 3.4; opacity: 0; transition: opacity 100ms; }
.ib.tl-close svg { color: #4d0000; }
.ib.tl-min svg { color: #5a3a00; }
.ib.tl-zoom svg { color: #0a4a12; fill: currentColor; stroke-width: 2; }
.winctl:is(:hover, :focus-within) .ib.tl:enabled svg { opacity: 1; }
.ib.tl:hover:enabled { color: inherit; }
.ib.tl-close:hover:enabled { background: #ff5f57; }
.ib.tl-min:hover:enabled { background: #febc2e; }
.ib.tl-zoom:hover:enabled { background: #28c840; }
.ib.tl:active:enabled { filter: brightness(.88); }
.ib.tl:focus-visible { outline: 2px solid var(--vci-focus); outline-offset: 2px; }
.num { flex: none; }
.ib {
  display: inline-grid; place-items: center; width: 24px; height: 24px; flex: none;
  border-radius: 6px; color: var(--vci-icon);
}
.ib svg { width: 15px; height: 15px; }
.ib.sm { width: 22px; height: 22px; }
.ib.sm svg { width: 14px; height: 14px; }
.ib:hover:enabled { background: var(--vci-hover); color: var(--vci-text); }
.nav {
  gap:0; padding:1px; border-radius:9px; background:var(--vci-raised); box-shadow:var(--vci-lift);
}
.nav .ib { width:22px; height:22px; position:relative; }
.nav .ib svg { width:15px; height:15px; }
.nav .ib:disabled { color:var(--vci-muted); opacity:.49; }
.nav .ib+.ib::before,.tab+.tab:not(.on)::before {
  content:""; position:absolute; top:6px; bottom:6px; left:0; width:1px; background:var(--vci-rule);
}
.nav .ib:nth-child(3)::before { top:3px; bottom:3px; }
.sub { gap:7px; padding:3px 11px 4px 13px; min-height:29px; color:var(--vci-muted); }
.sub > svg { width:16px; height:16px; color:var(--vci-layer-mark); }
.sub .sel { flex:1; font:500 11.5px/16px var(--vci-code); letter-spacing:-.28px; color:var(--vci-selector); }
.dims { font:500 11.5px/16px var(--vci-code); white-space:nowrap; color:var(--vci-text); }
.status { margin:0 11px 5px; }
.tabs {
  margin:0 12px 2px; padding:2px; gap:0; border-radius:10px;
  background:var(--vci-track); box-shadow:inset 0 0 0 1px var(--vci-track-line),0 1px 3px #0810321a;
}
.tab {
  position:relative; display:inline-flex; align-items:center; justify-content:center; gap:4px;
  flex:1 0 auto; height:26px; padding:0 5px; border-radius:8px; font-size:11.5px;
  letter-spacing:-.15px; font-weight:500; color:var(--vci-text);
}
.tab.on+.tab:not(.on)::before { display:none; }
.tab:hover:not(.on) { background:var(--vci-tab-hover); }
.tab.on { background:var(--vci-selected); box-shadow:var(--vci-lift); font-weight:600; z-index:1; }
.tab.edit-tab { color:var(--vci-edit); }
.tab.edit-tab.on { background:var(--vci-selected-edit); }
.tab.edit-tab svg { width:15px; height:15px; }
.tab:focus-visible { outline-offset:0; z-index:2; }
.body {
  flex:1; min-height:0; overflow:auto; overscroll-behavior:contain; padding:5px 12px 9px;
  scroll-padding:8px 0 14px;
}
.body,.html-pre { scrollbar-width:thin; scrollbar-color:var(--vci-scroll) transparent; }
.body::-webkit-scrollbar,.html-pre::-webkit-scrollbar { width:5px; height:5px; }
.body::-webkit-scrollbar-thumb,.html-pre::-webkit-scrollbar-thumb {
  border-radius:3px; background:var(--vci-scroll); border:1px solid transparent; background-clip:padding-box;
}
.body:focus-visible { outline-offset:-2px; }

/* ---------------------------------------------------------------- read-only tabs */
.rows, .sec {
  background: var(--vci-group); border: 1px solid var(--vci-line); border-radius: 10px; box-shadow:var(--vci-card-shadow);
}
.rows, .fmt {
  display: grid; grid-template-columns: 96px minmax(0, 1fr) 22px; align-items: center; column-gap: 6px;
}
.rows { padding: 4px 6px 4px 10px; margin: 4px 0 8px; }
.sec .rows { border: 0; border-radius: 0; margin: 0; background: none; padding-block: 2px; }
.rows > .row-hover, .color-row { display: contents; }
.color-row { cursor: pointer; }
.k { font: 400 12px/17px var(--vci-ui); color: var(--vci-muted); }
.v { display: flex; align-items: center; gap: 6px; min-width: 0; font: 12px/17px var(--vci-code); color: var(--vci-text); }
.row-hover > .k, .row-hover > .v { padding: 4px 0; }
.row-hover > .k { padding-left: 4px; margin-left: -4px; border-radius: 6px 0 0 6px; }
.row-hover > :last-child { align-self: stretch; display: grid; place-items: center; border-radius: 0 6px 6px 0; }
/* One continuous band across the three cells (the 6 px column gaps are filled by shadows). */
.row-hover:is(:hover, :focus-within) > * { background: var(--vci-row-hover); }
.row-hover:is(:hover, :focus-within) > :not(:last-child) { box-shadow: 6px 0 var(--vci-row-hover); }
.v.wrap .tx, .fmt .tx { white-space: normal; overflow-wrap: anywhere; }
.v:has(.badge) { flex-wrap: wrap; row-gap: 2px; }
.cp { opacity: 0; }
.row-hover:hover .cp, .cp:focus-visible { opacity: 1; color: var(--vci-inspect); }
.fmt {
  grid-template-columns: 52px minmax(0, 1fr) 22px; margin: 2px 0 6px; padding: 5px 2px 5px 10px;
  background: var(--vci-recess); border-radius: 8px; box-shadow: inset 0 0 0 1px var(--vci-sep);
}
.rows .fmt { grid-column: 1 / -1; }
.fmt .k, .badge { font: 600 10px/14px var(--vci-ui); letter-spacing: .3px; text-transform: uppercase; }
.rows:has(+ .fmt[style*="grid"]) .v .ib svg { transform: rotate(90deg); }
.badge { display: inline-block; padding: 1px 5px; white-space: nowrap; border-radius: 5px; }
.b-inline { color: var(--vci-link); background: var(--vci-inspect-soft); }
.b-parent { color: var(--vci-muted); background: var(--vci-track); }
.b-gamut { color: var(--vci-warn); background: var(--vci-warn-soft); }
.sw, .ed-sw {
  display: inline-block; flex: none; position: relative; overflow: hidden; border-radius: 50%;
  width: 14px; height: 14px;
  background: repeating-conic-gradient(#ffffff 0deg 90deg, #c9d1dd 90deg 180deg) 0 0 / 8px 8px;
}
.sw::after, .ed-sw::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  box-shadow: inset 0 0 0 1px var(--vci-swatch-rim);
}
.sw-fill, .ed-sw-fill { position: absolute; inset: 0; }
.sw.lg { width: 28px; height: 28px; }

.sec { margin: 4px 0 8px; overflow: hidden; }
.sec-h, .ed-h { cursor: pointer; user-select: none; gap: 6px; }
.sec-h { min-height: 32px; padding: 5px 8px 5px 8px; font-size: 12.5px; font-weight: 600; }
.sec.open > .sec-h { border-bottom: 1px solid var(--vci-sep); }
.sec-h:hover, .ed-h:hover { background: var(--vci-sec-hover); }
.sec-h:focus-visible, .ed-h:focus-visible { outline-offset: -2px; border-radius: 10px; }
.chev { display: grid; place-items: center; width: 16px; height: 16px; color: var(--vci-muted); transition: transform 120ms; }
.chev svg { width: 12px; height: 12px; }
.sec.open > .sec-h .chev, .ed-sec.open > .ed-h .chev { transform: rotate(90deg); }
.sec-h .cnt { color: var(--vci-muted); font: 400 11.5px/16px var(--vci-ui); }
.sec:not(.open) > .sec-b { display: none; }
.sec-b { padding: 2px 0 4px; }

.note, .flag, .status {
  font: 400 12px/17px var(--vci-ui); color: var(--vci-body); background: var(--vci-recess);
  padding: 7px 10px; border-radius: 9px; overflow-wrap: anywhere;
}
.note { margin: 6px 0; }
.sec .note { margin: 6px 8px; }
.note.warn, .flag, .status { color: var(--vci-warn); background: var(--vci-warn-soft); box-shadow: inset 0 0 0 1px var(--vci-warn-line); }
.note.good, .status.ok { color: var(--vci-good); background: var(--vci-good-soft); box-shadow: inset 0 0 0 1px var(--vci-good-line); }
.note b { font-weight: 600; }
.toggle-line, .ed-check { gap: 8px; cursor: pointer; font-size: 12px; color: var(--vci-text); }
.toggle-line { min-height: 30px; padding: 0 2px; }
input[type="checkbox"] { flex: none; width: 15px; height: 15px; margin: 0; accent-color: var(--vci-inspect); cursor: pointer; }
.chips, .btnrow { display: flex; flex-wrap: wrap; gap: 5px; padding: 6px 8px 8px; }
.chip {
  display: inline-block; min-width: 0; min-height: 22px; padding: 2px 7px; border-radius: 6px;
  font: 500 11.5px/16px var(--vci-code); text-align: left; overflow-wrap: anywhere;
  color: var(--vci-text); background: var(--vci-raised); border: 1px solid var(--vci-chip-line);
}
.chip.tw { color: var(--vci-tw); background: var(--vci-tw-soft); border-color: var(--vci-tw-line); }
.chip.theme { color: var(--vci-theme-text); background: var(--vci-theme-soft); border: 1px dashed var(--vci-theme-line); }
.chip.gen { color: var(--vci-warn); background: var(--vci-warn-soft); border: 1px dashed var(--vci-gen-line); }
.chip .var { color: var(--vci-violet); }
.chip .q { color: var(--vci-warn); font-weight: 700; margin-left: 4px; }
.chip.off { text-decoration: line-through; color: var(--vci-muted); background: var(--vci-off-soft); border: 1px dashed var(--vci-off-line); }
.chip:hover { border-color: currentColor; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 28px; padding: 4px 10px; border-radius: 8px; white-space: nowrap;
  font: 500 12px/16px var(--vci-ui); color: var(--vci-text); background: var(--vci-raised); box-shadow: var(--vci-lift);
}
.btn svg { width: 15px; height: 15px; }
.btn:hover:enabled { background: var(--vci-hover); }
.btn:active:enabled { background: var(--vci-tab-hover); }
.btn.primary { color: #ffffff; background: var(--vci-blue); box-shadow: 0 2px 5px #003dd041, inset 0 1px 0 #ffffff3d; font-weight: 600; }
.btn.primary:hover:enabled { background: var(--vci-blue); filter:brightness(1.1); }
.btn.held, .ed-top .btn:active, .dock .btn.held {
  color: #ffffff; background: var(--vci-held); box-shadow: inset 0 1px 3px #0c204759;
}
.foot {
  gap: 4px; padding: 6px 8px 7px 12px; background: var(--vci-foot); border-top: 1px solid var(--vci-sep);
}
.foot .lbl { color: var(--vci-muted); margin-right: 3px; font-size: 12px; }
.foot .btn { min-height: 24px; padding: 2px 8px; font-size: 11.5px; }
.html-pre {
  margin: 6px 0; padding: 9px 10px; max-height: 220px; overflow: auto;
  font: 11.5px/17px var(--vci-code); white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2;
  color: var(--vci-text); background: var(--vci-recess); border: 1px solid var(--vci-recess-line); border-radius: 8px;
}
.sec .html-pre { margin: 6px 8px; }

/* ---------------------------------------------------------------- hover panel + hint */
.hover .head { gap: 8px; min-height: 0; padding: 9px 12px 8px; }
.hover .dims { color: var(--accent); font-weight: 600; }
.hover .rows { grid-template-columns: 84px minmax(0, 1fr); row-gap: 2px; padding: 8px 12px; margin: 0; border: 0; border-radius: 0; background: none; }
.hover .v { font-size: 11.5px; }
.hover > .flag { margin: 8px 10px 0; }
.flag.info {
  display: flex; align-items: center; flex-wrap: wrap; column-gap: 4px; row-gap: 2px;
  color: var(--accent); background: var(--wash); box-shadow: none;
}
.flag.info b { color: var(--vci-text); font-family: var(--vci-code); font-weight: 600; }
.flag .sw-inline .v { font-size: 11px; }
.hint {
  display: block; padding: 7px 12px; font-size: 11.5px; line-height: 20px;
  color: var(--vci-muted); background: var(--vci-foot); border-top: 1px solid var(--vci-sep);
}
kbd, .hint kbd {
  display: inline-block; min-width: 17px; padding: 0 4px; border-radius: 5px; text-align: center;
  font: 500 10.5px/15px var(--vci-ui); color: var(--vci-text); background: var(--vci-raised);
  box-shadow: 0 0 0 1px var(--vci-chip-line), 0 1px 0 var(--vci-chip-line);
}
.hint kbd + kbd { margin-left: 3px; }

/* ---------------------------------------------------------------- box model (DevTools colours) */
.bm { margin: 4px 0 8px; font: 11px/14px var(--vci-code); color: #1d2433; text-align: center; }
.bm-l { position: relative; padding: 19px 32px; border: 1px dashed #6b7790; }
.bm-l > .lab { position: absolute; top: 2px; left: 7px; font: 600 10px/14px var(--vci-ui); }
.bm-l > .n { position: absolute; font-size: 10.5px; }
.bm-l > .n.t, .bm-l > .n.b { inset-inline: 0; }
.bm-l > .n.t { top: 2px; }
.bm-l > .n.b { bottom: 2px; }
.bm-l > .n.l, .bm-l > .n.r { margin-block: auto; inset-block: 0; width: 32px; height: fit-content; overflow-wrap: anywhere; }
.bm-l > .n.l { left: 0; }
.bm-l > .n.r { right: 0; }
.bm-m { background: #fbd3ac; border-radius: 10px; }
.bm-b { background: #fde6a3; border-style: solid; border-color: #8c7a45; }
.bm-p { background: #c3e8c8; }
.bm-c { background: #b4dafc; font-weight: 600; padding: 9px 2px; border: 1px solid #5a7496; overflow-wrap: anywhere; }

/* ---------------------------------------------------------------- edit tab */
.ed-top, .cls-mode { gap: 6px; justify-content: space-between; flex-wrap: wrap; }
.ed-top { padding: 4px 0 9px; }
.ed-top .sp { display: none; }
.cls-mode { padding: 4px 2px 8px; color: var(--vci-text); font-size: 12px; }
.seg {
  display: inline-flex; gap: 2px; padding: 2px; border-radius: 9px; background: var(--vci-track);
  box-shadow: inset 0 0 0 1px var(--vci-track-line);
}
.seg-b { min-height: 23px; padding: 3px 6px; border-radius: 7px; font: 500 11.5px/16px var(--vci-ui); color: var(--vci-text); }
.seg-b:hover:not(.on) { background: var(--vci-tab-hover); }
.seg-b.on { background: var(--vci-selected); box-shadow: var(--vci-lift); font-weight: 600; }
.seg-b:focus-visible { outline-offset: 0; }
.ed-top .btn.compare { min-height:25px; padding: 2px 7px; gap: 5px; font-size:11.5px; border-radius:8px; }
.ed-top .seg { flex:1; max-width:183px; padding:1px; }
.ed-top .seg-b { flex:1; white-space:nowrap; }
.btn.compare svg { color:inherit; width:18px; height:18px; }
.btn.compare.held svg { color: inherit; }
.ed-scope { gap: 8px; }
.ed-row.ed-scope { padding-top: 0; }
.ed-scope .ed-count {
  padding: 3px 8px; border-radius: 9px; white-space: nowrap; font: 600 11.5px/16px var(--vci-ui);
  color: var(--vci-edit); background: var(--vci-edit-soft);
}
.ed-scope .ed-check { align-items: flex-start; min-height: 0; padding: 4px 2px 8px; line-height: 17px; }
.ed-scope .ed-check input { margin-top: 1px; }

/* Continuous group with inset row separators. */
.ed-sec { position:relative; background:var(--vci-group); border:solid var(--vci-line); border-width:0 1px; }
:not(.ed-sec)+.ed-sec { margin-top:2px; border-top-width:1px; border-radius:10px 10px 0 0; }
.ed-sec+.ed-sec::before { content:""; position:absolute; top:0; left:8px; right:8px; height:1px; background:var(--vci-sep); }
.ed-sec:not(:has(+.ed-sec)) { border-bottom-width:1px; border-radius:0 0 10px 10px; margin-bottom:8px; }
:not(.ed-sec)+.ed-sec:not(:has(+.ed-sec)) { border-radius:10px; }
.ed-h { min-height:31px; gap:7px; padding:3px 9px 3px 8px; border-radius:inherit; }
.ed-h .chev { color:var(--vci-text); }
.ed-h .chev svg { width:14px; height:14px; }
.ed-t { font-size:13px; font-weight:600; letter-spacing:-.19px; color:var(--vci-ink); }
.ed-h .ib { color:var(--vci-icon); }
.ed-h .ib svg { width:16px; height:16px; }
.ed-h .ib:hover { color:var(--vci-text); background:var(--vci-hover); }
.ed-sec:not(.on):not(.open) .ed-h:not(:hover,:focus-within) .ib { opacity:0; }
.ed-b { display:none; padding:1px 8px 7px 11px; }
.ed-sec.open .ed-b { display:block; }
.tg { width:32px; height:24px; position:relative; flex:none; border-radius:13px; }
.tg::before {
  content:""; position:absolute; left:0; top:3px; width:32px; height:18px; border-radius:10px;
  background:var(--vci-switch-off); box-shadow:inset 0 1px 2px var(--vci-switch-line);
}
.tg-k {
  position:absolute; left:2px; top:5px; width:14px; height:14px; border-radius:9px;
  background:linear-gradient(148deg,#fff 20%,#edf1fc);
  box-shadow:0 1px 3px #0918365e,0 0 0 .5px #1a284526; transition:transform 130ms;
}
.tg[aria-checked="true"]::before { background:var(--vci-blue); box-shadow:inset 0 1px 0 #ffffff35; }
.tg[aria-checked="true"] .tg-k { transform:translateX(14px); background:white; }
.tg:focus-visible { outline-offset:0; }

.ed-row { gap: 8px; min-height: 34px; padding: 3px 0; }
.ed-row.ed-wrap, .ed-row:has(.ed-pill) { flex-wrap: wrap; gap: 5px; row-gap: 6px; }
.ed-l, .ed-rl { flex: none; width: 56px; font: 400 12px/16px var(--vci-ui); color: var(--vci-text); }
.ed-row:has(.ed-pill) .ed-l { margin-right: 3px; }
.ed-u { flex: none; min-width: 16px; font: 400 12px/16px var(--vci-ui); color: var(--vci-muted); }
.ed-end { text-align: right; }
.ed-input, .ed-num, .ed-select {
  min-width: 0; height: 28px; padding: 4px 8px; border-radius: 7px; font: 12px/18px var(--vci-code);
  color: var(--vci-text); background: var(--vci-field); border: 1px solid var(--vci-field-line);
  box-shadow: var(--vci-field-inset);
}
.ed-input { flex: 1; }
.ed-num { width: 64px; padding-inline: 8px 4px; }
.ed-select { width: 112px; padding-inline: 8px 4px; cursor: pointer; font-size: 12px; }
.ed-select.sm { width: auto; height: 26px; padding: 2px 6px; }
:is(.ed-input, .ed-num, .ed-select):focus { border-color: var(--vci-focus); }
:is(.ed-input, .ed-num, .ed-select):focus-visible { outline: 2px solid var(--vci-focus-soft); outline-offset: 0; }
.ed-u.bad, .ed-input.bad, .ed-scope .ed-count.bad {
  color: var(--vci-error); background: var(--vci-error-soft); border-color: var(--vci-error);
}

/* Track fill and sample colour follow the live edit. */
.ed-range {
  appearance: none; flex: 1; min-width: 60px; height: 22px; padding: 0; margin: 0;
  background: transparent; cursor: pointer;
}
.ed-range::-webkit-slider-runnable-track {
  height: 5px; border-radius: 3px;
  background: linear-gradient(90deg, var(--slider,var(--vci-accent-ui)) var(--fill, 50%), var(--vci-range) var(--fill, 50%));
  box-shadow: inset 0 0 0 .5px #0c204726;
}
.ed-range::-webkit-slider-thumb {
  appearance: none; width: 15px; height: 15px; margin-top: -5px; border-radius: 10px; background: linear-gradient(150deg,white 28%,#ebefff);
  box-shadow: 0 1px 3px #0c20475c, 0 0 0 .5px #0c204740;
}
.ed-range:focus-visible { outline: none; }
.ed-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 2px var(--vci-solid), 0 0 0 4px var(--vci-focus); }
.ed-shade::-webkit-slider-runnable-track {
  height: 6px; background: var(--shade-track, linear-gradient(90deg, #1e2533, #8f9bb0, #f5f7fb));
  box-shadow: inset 0 0 0 .5px #0c204733;
}
.ed-shade::-webkit-slider-thumb { margin-top: -4.5px; }

.ed-check { min-height: 30px; line-height: 16px; }
.ed-pill {
  min-height: 26px; min-width: 26px; padding: 3px 9px; border-radius: 7px; font: 500 12px/16px var(--vci-ui);
  color: var(--vci-text); background: var(--vci-raised); box-shadow: var(--vci-lift);
}
.ed-pill:hover:not(.on) { background: var(--vci-hover); }
.ed-pill.on { color: #ffffff; background: var(--vci-blue); box-shadow: 0 2px 5px #003dd041; font-weight: 600; }

/* Keep the picked value, swatch and page palette true to the inspected element. */
.ed-color .ed-row { min-height:28px; padding:1px 0; gap:8px; }
.ed-color .ed-l { width:55px; }
.ed-sw { width:26px; height:26px; cursor:pointer; }
.ed-sw::after { box-shadow:inset 0 0 0 .7px var(--vci-swatch-rim); }
.ed-sw:has(:focus-visible) { outline:2px solid var(--vci-focus); outline-offset:2px; }
.ed-picker { position:absolute; inset:0; opacity:0; cursor:pointer; border:0; padding:0; width:100%; height:100%; }
.ed-color .ed-input {
  max-width:153px; width:86px; flex:0 1 var(--value-width,86px); height:23px; border-radius:6px;
  font:600 12px/16px var(--vci-ui); padding:2px 7px;
}
.ed-color .ed-input:focus,.ed-color .ed-input.wide-value { flex-basis:151px; }
.ed-color .ed-row > .ib { width:26px; height:26px; margin-left:4px; }
.ed-color .ed-row > .ib svg { width:18px; height:18px; }
.percent {
  flex:none; display:flex; align-items:center; width:65px; height:23px; padding:0 4px 0 2px;
  color:var(--vci-text); font:500 12px/16px var(--vci-ui); border-radius:6px;
  background:var(--vci-field); border:1px solid var(--vci-field-line); box-shadow:var(--vci-field-inset);
}
.percent .ed-num { flex:1; width:42px; height:100%; padding:0; text-align:center; font:inherit; border:none; background:none; box-shadow:none; }
.percent .ed-num::-webkit-inner-spin-button { opacity:1; }
.percent span { pointer-events:none; font-size:11px; }
.percent:focus-within { outline:2px solid var(--vci-focus); }
.percent .ed-num:focus-visible { outline:none; }
:host([data-theme="dark"]) .ed-color .ed-range { --slider:color-mix(in srgb,var(--sample,#6454ff) 76%,#8582ff); }
.ed-color .ed-shade { margin-right:8px; }
.ed-select option { background-color:var(--vci-solid); color:var(--vci-text); }
.ed-swatches { display:flex; align-items:center; flex-wrap:wrap; min-height:29px; padding:2px 0; }
.ed-swatches.ed-ramp { margin-top:1px; }
.ed-rl {
  width:60px; text-transform:capitalize; overflow:hidden; text-overflow:ellipsis;
  white-space:nowrap; font-weight:500;
}
.ed-chip-sw {
  display:block; position:relative; flex:none; width:25px; height:24px; padding:3px 3.5px;
  border-radius:50%; background-clip:content-box !important;
}
.ed-ramp .ed-chip-sw { width:22px; height:22px; padding:2px; }
.ed-ramp .ed-rl { width:clamp(48px, calc(100% - 242px), 60px); }
.ed-chip-sw::after {
  content:""; position:absolute; inset:3px 3.5px; border-radius:50%; pointer-events:none;
  box-shadow:inset 0 0 0 .6px var(--vci-swatch-rim),0 2px 3px #111d4229;
}
.ed-ramp .ed-chip-sw::after { inset:2px; }
.ed-chip-sw:hover::after { box-shadow:inset 0 0 0 1px var(--vci-current),0 0 0 1px var(--vci-ring); }
.ed-chip-sw.cur::after {
  box-shadow:0 0 0 1.25px var(--vci-ring),0 0 0 2.65px var(--vci-current),0 0 6px 2px #635dff80;
}
.ed-chip-sw:focus-visible { z-index:1; outline:2px solid var(--vci-focus); outline-offset:0; }

/* Summary and live changes. The panel owns this bar, so the scroller cannot cover the buttons. */
.ed-summary { margin-top:2px; }
.ed-sum-h { gap:5px; padding:6px 2px 4px; flex-wrap:wrap; }
.ed-sum-h b { font-weight:600; }
.ed-sum-h .k { white-space:normal; }
.ed-summary > .k { padding:2px 2px 0 !important; }
.ed-summary .chips,.ed-summary .btnrow { padding:4px 0 6px; }
.ed-css { max-height:150px; }
.ed-bar {
  gap:7px; min-height:45px; padding:8px 10px 9px 14px; flex-wrap:wrap;
  background:var(--vci-bar); border-top:1px solid var(--vci-sep);
}
.ed-bar > b,.ed-bar > .muted { font-size:11.5px; font-weight:400; color:var(--vci-body); white-space:nowrap; }
.ed-bar .btn { min-height:26px; padding:3px 9px; gap:6px; font-size:11.5px; }
.ed-bar .btn.primary { padding-inline:12px; font-weight:500; }
.ed-bar .btn svg { width:15px; height:15px; }
.ed-bar .ib { width:26px; height:26px; }
.ed-bar .ib svg { width:17px; height:17px; }
.foot { flex-wrap:wrap; }
.body .foot { padding:6px; border:1px solid var(--vci-line); border-radius:9px; }
.body .foot .btn { padding-inline:6px; }
.body .foot .lbl { font-size:11px; margin:0; }

/* ---------------------------------------------------------------- dock and toast */
/* The centred toolbar stays clear of the pinned actions. */
.dock {
  left:0; right:0; margin-inline:auto; bottom:16px; width:max-content; max-width:calc(100% - 16px);
  z-index:2147483000; pointer-events:auto; display:none; align-items:center; justify-content:center;
  gap:2px; padding:4px 10px; border-radius:24px; flex-wrap:wrap;
}
.dock.on { display:flex; }
.dock .cnt { display:inline-flex; align-items:center; gap:8px; padding:0 9px; font-size:12px; font-weight:500; white-space:nowrap; }
.dock .dot { width:9px; height:9px; border-radius:50%; background:#8492ae; }
.dock.has-edits .dot { background:linear-gradient(130deg,#9371ff,#4935ee); box-shadow:0 0 6px #7068ff7a,inset 0 1px 0 #ffffff4d; }
.dock .sep { width:1px; height:17px; margin:0 4px; background:var(--vci-rule); }
.dock .btn { min-height:30px; padding:0 10px; gap:7px; border-radius:15px; font-size:12px; background:none; box-shadow:none; }
.dock .btn svg { width:17px; height:17px; }
.dock .btn:hover:enabled { background:var(--vci-hover); }
.dock .btn:disabled { color:var(--vci-muted); opacity:.57; }
.dock .btn.toggled { color:var(--vci-edit); background:var(--vci-edit-soft); box-shadow:inset 0 0 0 1px var(--vci-edit-line); }
.dock .btn.compare svg { color:inherit; }
.dock .btn.held { color:#fff; background:var(--vci-held); }

.toast {
  position: fixed; z-index: 2147483001; inset-inline: 8px; bottom: 20px; width: fit-content; max-width: 440px;
  margin-inline: auto; pointer-events: none; display: flex; align-items: center; gap: 8px; padding: 9px 14px 9px 11px;
  font-weight: 500; color: var(--vci-text); background: var(--vci-label-bg); border: 1px solid var(--vci-border); border-radius: 12px;
  box-shadow: var(--vci-shadow); overflow-wrap: anywhere;
  opacity: 0; transform: translateY(6px); transition: opacity 130ms, transform 130ms;
}
.toast svg {
  width: 18px; height: 18px; padding: 3px; border-radius: 9px; color: #ffffff; background: #1e8a5a; stroke-width: 3;
}
.toast.on { opacity: 1; transform: none; }
.toast.err { color: var(--vci-error); background: var(--vci-error-soft); border-color: var(--vci-error-line); }
.toast.err svg { background: var(--vci-error); }
.layer:has(.dock.on) ~ .toast { bottom:68px; }
@media (max-width:620px) {
  .dock { bottom:8px; border-radius:18px; padding:3px 6px; }
  .dock .sep { display:none; }
  .dock .btn { padding:0 6px; gap:5px; }
  .layer:has(.dock.on) ~ .toast { bottom:110px; }
}
@media (max-width:363px) {
  .ed-ramp .ed-rl { flex-basis:100%; }
  .ed-bar { padding:6px; gap:4px; }
  .ed-bar .btn,.ed-bar .btn.primary { padding-inline:6px; gap:4px; }
  .ed-top .seg { flex:none; }
  .ed-top .btn.compare { margin-left:auto; }
  .head { padding-inline:8px; }
  .tabs { margin-inline:6px; overflow-x:auto; }
  .tab { padding-inline:3px; }
  .body { padding-inline:8px; }
}
@media (max-width:320px) {
  .ed-bar .btn svg { display:none; }
  .ed-bar .sp { display:none; }
  .ed-bar { justify-content:space-around; }
  .dock .btn { padding:0 4px; font-size:11px; }
}
@media (max-height:330px) {
  .panel.pinned:not(.min) { overflow:auto; }
  .panel.pinned .body { flex:none; overflow:visible; }
}

@media (prefers-reduced-motion: reduce) {
  :host { --vci-duration: 0ms; }
  *, *::before, *::after { transition: none !important; animation: none !important; }
  .toast { transform: none; }
}
@media (forced-colors: active) {
  .panel.pinned, .panel.hover, .dock, .ed-sec, .rows, .sec, .ed-bar, .foot { background: Canvas; backdrop-filter: none; }
  .panel::before,.dock::before { display:none; }
  .panel, .dock, .toast { border-color: CanvasText; box-shadow: none; }
  .tab.on, .seg-b.on, .ed-pill.on, .tg[aria-checked="true"], .btn.toggled, .btn.held, .ed-chip-sw.cur {
    outline: 2px solid Highlight; outline-offset: -2px;
  }
  .sw, .ed-sw, .ed-chip-sw, .bm, .hl-box, .pin-outline, .tl, .tg-k, .tg::before, .dot { forced-color-adjust: none; }
  .ed-range, .ed-shade { appearance: auto; }
  :focus-visible { outline: 2px solid CanvasText !important; }
}

/* Only the perimeter receives reflected light. Keep controls above the backdrop. */
.panel.pinned { border-radius:19px; }
.panel.hover { border-radius:16px; }
.panel::before,.dock::before { content:none; }
[data-luminous]::before,[data-luminous]::after {
  content:""; position:absolute; inset:0; z-index:6; border-radius:inherit; pointer-events:none;
}
[data-luminous]::before {
  background:radial-gradient(140px 140px at var(--lens-x,21%) var(--lens-y,1%),#ffffff7d,transparent 92%);
  padding:7px; opacity:.77;
  box-shadow:inset 0 0 4px 2.5px #161c2833,inset 0 1px 1px #fff;
}
:host([data-theme="dark"]) [data-luminous]::before {
  box-shadow:inset 0 0 4px 2.5px #02041044,inset 0 1px 1px #ffffffba;
}
[data-luminous]::after {
  padding:1.5px;
  background:radial-gradient(110px 110px at var(--lens-x,21%) var(--lens-y,1%),#fff,transparent),
    linear-gradient(143deg,#fffffff5 1%,#ffffff3d 17%,#13141a19 37%,#ffffff33 52%,#1414210f 66%,#ffffffcc 92%,#ffffff7d);
}
[data-luminous]::before,[data-luminous]::after {
  -webkit-mask:linear-gradient(white 0 0) content-box,linear-gradient(white 0 0);
  -webkit-mask-composite:xor;
  mask-composite:exclude;
}
@media (forced-colors:none) {
  .actions .primary:not(.edit):not(.stop):enabled,.btn.primary:enabled {
    color:#fff;
    background:linear-gradient(171deg,#077cf8fa,#0061edf9 63%,#0055daf7);
    box-shadow:inset 0 1px 0 #ffffff87,inset 0 0 0 .75px #80c2ff85,0 2px 5px #00389930;
  }
}
@media (prefers-reduced-motion:no-preference) {
  .primary,.btn,.ib,.seg button,#vci-appearance label span,#dismiss {
    transition:transform 180ms cubic-bezier(.22,.8,.3,1.35),filter 120ms,background-color 120ms,box-shadow 120ms,color 120ms;
  }
  .primary:enabled:active,.btn:enabled:active,.ib:enabled:active,.seg button:active,#vci-appearance label:active span {
    transform:scale(.958); transition-duration:80ms;
  }
}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more),(forced-colors:active) {
  [data-luminous]::before,[data-luminous]::after { display:none; }
  main,.panel.pinned,.panel.hover,.dock { backdrop-filter:none !important; }
}

/* This also covers disabled refraction, failed filters and CSS-only rendering. */
:host([data-vci-clarity="clear"]) :is(main,.panel,.dock):not([data-refractive]) {
  backdrop-filter:none;
}
/* At high transmission, provide contrast only under the UI foreground.
   The main lens and content groups keep their original transparent fills. */
@media (forced-colors:none) and (prefers-contrast:no-preference) and (prefers-reduced-transparency:no-preference) {
  :host { --vci-paper:250 250 252; --vci-rail:211 212 217; }
  :host([data-theme="dark"]) { --vci-paper:24 24 28; --vci-rail:50 51 56; }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) {
    --vci-ink-alpha:clamp(0,calc((1 - var(--vci-tint)) * .93),.93);
    --vci-label:rgb(var(--vci-paper) / var(--vci-ink-alpha));
    --vci-control:rgb(var(--vci-rail) / clamp(.62,calc(var(--vci-ink-alpha) + .2),.96));
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) :is(
    main .title,main .ver,main h2,main .lab,main .slide,main #more-keys,main #edit-shortcut,
    main #page-block .line > span,main .keys li > span:last-child,main footer,
    .panel .name,.panel .dims,.panel .sel,.panel .num,.panel .hint,.panel .k,
    .panel .tx,.panel .ed-l,.panel .ed-rl,.panel .ed-t,.panel .ed-u,.panel .lbl,
    .panel .sec-h,.panel .toggle-line,.panel .note,.panel .html-pre,.panel .ed-bar > .muted,
    .panel .ed-count:not(.bad),.panel .ed-check,.panel .ed-sum-h b,.panel .ed-pill:not(.on),
    .panel .ed-bar > span:not(.sp),.panel .flag.info,.dock .cnt-t
  ) {
    background-color:var(--vci-label); border-radius:5px;
    box-shadow:0 0 0 1px var(--vci-label); text-shadow:none;
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) :is(
    main #vci-appearance,main .seg,main #dismiss,.panel .tabs,.panel .nav,.panel .seg,
    .panel .btn:not(.primary):not(.held),.panel input:not([type="range"]):not([type="checkbox"]):not([type="color"]),
    .dock .btn:not(.toggled):not(.held)
  ) { background-color:var(--vci-control); }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) :is(main .edit,main .stop,main kbd,.panel kbd,.panel .hint kbd) {
    background-color:var(--vci-label);
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main :is(h2,footer) { width:fit-content; }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main footer { justify-self:center; padding:2px 6px; margin-block:3px; }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main .title { flex:0 1 auto; margin-right:auto; }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) .panel .k { justify-self:start; }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) .panel .row-hover > .k {
    box-shadow:0 0 0 2px var(--vci-label); border-radius:5px; padding-block:1px; margin-block:3px;
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) .panel.hover .k,
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) .panel.hover .tx { box-shadow:0 0 0 1px var(--vci-label); }

  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main :is(.lab,.keys li > span:last-child,.card:not(.settings) .line > span,.ver,h2) {
    padding-inline:4px; margin-inline:-4px; border-radius:7px;
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main header .title { padding-inline:4px; margin-left:-4px; margin-right:auto; }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main header .ver { margin-inline:0; }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main #page-block .val {
    justify-content:center; min-width:20px;
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) main .slide {
    padding-inline:5px; border-radius:12px;
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) .panel :is(.sub,.foot,.ed-bar,.ed-h) > .ib:not(.tl),
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) .panel .ed-h > .chev {
    background-color:var(--vci-label); border-radius:50%;
  }
  :host(:is([data-vci-clarity="high"],[data-vci-clarity="clear"])) .panel .row-hover:is(:hover,:focus-within) .cp {
    background-color:var(--vci-label);
  }
}
`;var xi=[["all","initial"],["position","fixed"],["inset","0"],["width","auto"],["height","auto"],["margin","0"],["padding","0"],["border","0"],["background","transparent"],["overflow","visible"],["pointer-events","none"],["z-index","2147483647"],["display","block"],["contain","none"],["transform","none"],["filter","none"]],ut=class{host;shadow;layer;toastEl;toastTimer=0;guard=null;modal=null;constructor(){this.host=document.createElement("vci-inspector-root");for(let[e,t]of xi)this.host.style.setProperty(e,t,"important");this.host.setAttribute("data-vci",""),this.shadow=this.host.attachShadow({mode:"closed"}),this.applyStyles(),this.layer=c("div",{class:"layer"}),this.toastEl=c("div",{class:"toast",attrs:{role:"status","aria-live":"polite"}}),this.shadow.append(this.layer,this.toastEl);this.lenses=glassStudio.mount(this.shadow,this.layer);for(let e of["click","dblclick","auxclick","mousedown","mouseup","pointerdown","pointerup","keydown","keyup","keypress","wheel","contextmenu","focusin","focusout","input","change"])this.host.addEventListener(e,t=>t.stopPropagation(),{passive:!0})}applyStyles(){try{let t=new CSSStyleSheet;t.replaceSync(Ot),this.shadow.adoptedStyleSheets=[t];return}catch{}let e=document.createElement("style");e.textContent=Ot,this.shadow.appendChild(e)}mount(){let e=this.mountPoint();this.host.parentNode!==e&&e.appendChild(this.host),this.promote(),this.guard||(this.guard=new MutationObserver(()=>{this.host.isConnected||((document.documentElement||document.body)?.appendChild(this.host),this.promote())}),this.guard.observe(document.documentElement,{childList:!0}))}mountPoint(){let e=null;try{let t=document.querySelectorAll("dialog:modal");e=t.length?t[t.length-1]:null}catch{e=null}return e&&e!==this.modal&&(this.modal=e,e.addEventListener("close",()=>{this.modal===e&&(this.modal=null),this.host.isConnected&&this.mount()},{once:!0})),e||(this.modal=null),e??document.documentElement??document.body}promote(){let e=this.host;if(typeof e.showPopover=="function")try{e.hasAttribute("popover")||e.setAttribute("popover","manual"),e.matches(":popover-open")&&e.hidePopover(),e.showPopover()}catch{}}owns(e){return e===this.host}toast(e,t=!1){this.toastEl.textContent="",this.toastEl.append(V(t?"close":"check",13),document.createTextNode(e)),this.toastEl.classList.toggle("err",t),this.toastEl.classList.add("on"),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove("on"),1400)}unmount(){this.lenses?.dispose();this.guard?.disconnect(),this.guard=null;try{this.host.hidePopover?.()}catch{}this.host.remove()}};var ft=class{el;count=c("span",{class:"cnt-t",title:"Each editing session counts once, even when it applies to several matching elements."});undoBtn;redoBtn;outlineBtn;constructor(e,t,o){let i=(s,l,a,p)=>{let d=c("button",{class:"btn",title:l,attrs:{type:"button"}},[p?V(p,15):null,s]);return d.addEventListener("click",h=>{h.stopPropagation(),a()}),d};this.undoBtn=i("Undo","Undo (Ctrl+Z)",()=>o.undo(),"undo"),this.redoBtn=i("Redo","Redo (Ctrl+Shift+Z)",()=>o.redo(),"redo"),this.outlineBtn=i("Outlines","Outline every element to see the layout (O)",()=>o.toggleOutlines(),"outline"),this.outlineBtn.setAttribute("aria-pressed","false");let r=i("Reset all","Remove every edit on this page (can be undone)",()=>o.resetAll(),"reset");this.el=c("div",{class:"dock",attrs:{role:"toolbar","aria-label":"Page edits"}},[c("span",{class:"cnt",attrs:{role:"status"}},[c("span",{class:"dot",attrs:{"aria-hidden":"true"}}),this.count]),c("span",{class:"sep"}),this.undoBtn,this.redoBtn,c("span",{class:"sep"}),zt(t,"Compare"),this.outlineBtn,c("span",{class:"sep"}),r]),e.appendChild(this.el)}update(e){this.el.classList.toggle("on",e.visible),this.count.textContent=e.edits?`${e.edits} edit${e.edits===1?"":"s"}`:"No edits",this.undoBtn.disabled=!e.canUndo,this.redoBtn.disabled=!e.canRedo,this.outlineBtn.classList.toggle("toggled",e.outlines),this.outlineBtn.setAttribute("aria-pressed",String(e.outlines)),this.el.classList.toggle("has-edits",e.edits>0)}};var Kn=8,yi=8,wi=["pointerdown","pointerup","mousedown","mouseup","click","dblclick","auxclick"];function qn(n){return n instanceof Element?n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement?!0:n.isContentEditable===!0:!1}var mt=class{active=!1;mode="inspect";editor=new pt;twVersion=null;dock=null;outlineSheet=null;ui=null;highlight=null;hover=null;hovered=null;quick=null;pending=null;pointer={x:-1,y:-1};downInUi=!1;navLock=null;suppressHoverFor=null;pins=[];pinCounter=0;settings={...Pe};inspectAc=null;trackAc=null;raf=0;dirty={hover:!1,content:!1,positions:!1};ro=null;mo=null;moTimer=0;driftTimer=0;stopSettings=null;appearance=null;onUserExit=null;constructor(){this.editor.onChange=()=>{this.editor.hasSessions()&&this.startMutationWatch(),this.updateDock()},this.editor.onRestore=()=>{for(let e of this.pins)(e.currentTab==="edit"||e.currentTab==="tailwind")&&e.render();this.setTestAttr("edits",String(this.editor.activeCount())),this.updateDock()},Pn(),gn().then(e=>this.applySettings(e)),this.stopSettings=bn(e=>this.applySettings({...this.settings,...e}))}setActive(e,t="inspect"){e?(this.mode=t,this.activate(),this.setTestAttr("mode",t),this.hovered&&this.markDirty("content")):this.deactivate(!1)}ensureUi(){return this.ui||(this.ui=new ut,this.previewGlass(this.settings.glassTransparency),this.appearance=mn(this.ui.host,this.settings.appearance),this.highlight=new tt(this.ui.layer),this.hover=new et(this.ui.layer),this.dock=new ft(this.ui.layer,this.editor,{undo:()=>this.undo(),redo:()=>this.redo(),resetAll:()=>this.resetEdits(),toggleOutlines:()=>this.toggleOutlines()})),this.ui.mount(),this.updateDock(),this.ui}activate(){if(this.active)return;this.active=!0,this.ensureUi();let e=new AbortController;this.inspectAc=e;let t={capture:!0,signal:e.signal};window.addEventListener("pointerdown",i=>this.downInUi=this.fromUi(i),{...t,passive:!0}),window.addEventListener("pointermove",i=>this.onPointerMove(i),{...t,passive:!0}),window.addEventListener("mouseout",i=>this.onMouseOut(i),{...t,passive:!0});for(let i of wi)window.addEventListener(i,r=>this.onIntercept(r),t);window.addEventListener("keydown",i=>this.onKey(i),t),window.addEventListener("transitionend",i=>this.onStyleSettled(i),{...t,passive:!0}),window.addEventListener("animationend",i=>this.onStyleSettled(i),{...t,passive:!0}),this.startTracking(),this.setTestAttr("active","1");let o=()=>{try{se(document),Dt(document)}catch{}};"requestIdleCallback"in window?requestIdleCallback(o,{timeout:500}):setTimeout(o,50)}deactivate(e){this.active&&(this.active=!1,this.inspectAc?.abort(),this.inspectAc=null,this.setHovered(null),this.navLock=null,this.setTestAttr("active","0"),this.pins.length||this.teardown(),e&&this.onUserExit?.())}teardown(){this.stopTracking(),this.editor.hasSessions()&&this.startMutationWatch(),this.appearance?.dispose(),this.appearance=null,this.ui?.unmount(),this.ui=null,this.highlight=null,this.hover=null,this.dock=null,this.outlineSheet&&this.toggleOutlines(!1)}destroy(){this.deactivate(!1);for(let e of[...this.pins])e.destroy();this.pins=[],this.teardown(),this.editor.dispose(),this.stopMutationWatch(),this.stopSettings?.()}
    previewGlass(value,edges=this.settings.edgeRefraction) {
        const alpha=Number.isFinite(value)?Math.max(0,Math.min(100,value))/100:.6;
        this.ui?.host.style.setProperty("--vci-transmission",String(alpha),"important");
        if(this.ui)this.ui.host.dataset.vciClarity=alpha===1?'clear':alpha>.7?'high':'normal';
        this.ui?.lenses?.configure(value,edges);
    }
    applySettings(e){let t=this.settings;if(this.settings=e,(t.glassTransparency!==e.glassTransparency||t.edgeRefraction!==e.edgeRefraction)&&this.previewGlass(e.glassTransparency,e.edgeRefraction),t.appearance!==e.appearance&&this.appearance?.update(e.appearance),!(t.colorFormat===e.colorFormat&&t.boxModelOverlay===e.boxModelOverlay)&&(this.hovered&&this.markDirty("content"),t.colorFormat!==e.colorFormat))for(let o of this.pins)o.render()}startTracking(){if(this.trackAc)return;let e=new AbortController;this.trackAc=e;let t={capture:!0,passive:!0,signal:e.signal};window.addEventListener("scroll",()=>this.markDirty("positions"),t),window.addEventListener("resize",()=>{this.markDirty("positions");for(let o of this.pins)o.fit()},t),this.ro=new ResizeObserver(o=>{if(o.some(entry=>entry.target===this.dock?.el))for(const pin of this.pins)pin.fit();this.hovered&&o.some(i=>i.target===this.hovered)&&this.markDirty("content"),this.markDirty("positions")});if(this.dock) this.ro.observe(this.dock.el);for(let o of this.pins)this.ro.observe(o.target);this.driftTimer=window.setInterval(()=>this.markDirty("positions"),400)}stopTracking(){this.trackAc?.abort(),this.trackAc=null,this.ro?.disconnect(),this.ro=null,clearInterval(this.driftTimer),this.stopMutationWatch(),this.raf&&cancelAnimationFrame(this.raf),this.raf=0}startMutationWatch(){this.mo||(this.mo=new MutationObserver(()=>{this.editor.hasSessions()&&(this.editor.reattach(),this.editor.refreshMatchesSoon()),this.active&&this.hovered&&!this.hovered.isConnected&&!this.navLock&&(this.pending=this.hitTest(),this.markDirty("hover")),!this.moTimer&&(this.moTimer=window.setTimeout(()=>{this.moTimer=0,this.checkPins()},250))}),this.mo.observe(document.documentElement,{childList:!0,subtree:!0}))}stopMutationWatch(){this.mo?.disconnect(),this.mo=null,clearTimeout(this.moTimer),this.moTimer=0}checkPins(){this.editor.reattach();for(let e of this.pins){if(e.target.isConnected)continue;let t=We(e.snap.element.selector,e.snap.element.shadowHosts);t&&!this.pins.some(o=>o!==e&&o.target===t)?(e.retarget(t,this.snapshot(t),{text:"The element was re-rendered. Re-attached to the matching element by selector.",ok:!0}),this.ro?.observe(t)):e.detached||e.markDetached("The element was removed from the page. Showing the last captured values.")}this.markDirty("positions")}markDirty(e){this.dirty[e]=!0,this.raf||(this.raf=requestAnimationFrame(()=>this.flush()))}flush(){this.raf=0;let e=this.dirty;this.dirty={hover:!1,content:!1,positions:!1};try{e.hover?this.setHovered(this.pending):e.content&&this.hovered?this.setHovered(this.hovered,!0):e.positions&&this.reposition(),e.positions&&(e.hover||e.content)&&this.repositionPins()}catch{}}setHovered(e,t=!1){if(e===this.hovered&&!t)return;let o=this.hovered;if(o&&o!==e&&!this.pins.some(a=>a.target===o)&&this.ro?.unobserve(o),this.hovered=e,!e||!e.isConnected||!this.ui){this.hovered=null,this.quick=null,this.highlight?.hide(),this.hover?.hide();return}let i=performance.now();this.ro?.observe(e);let r=un(e,this.detectionFor(e));this.quick=r;let s=e.id?`#${e.id}`:"",l=Array.from(e.classList).slice(0,2).map(a=>`.${a}`).join("");if(this.highlight.show(r.box,r.tag,`${s}${l}`,!this.settings.boxModelOverlay,this.mode==="edit"),this.suppressHoverFor===e)this.hover.hide();else{this.suppressHoverFor=null;let a=Bt(e);this.hover.render(r,this.settings.colorFormat,this.detectionFor(e),!!this.navLock,this.mode==="edit",a),this.hover.place(r.box.viewport,this.navLock?null:this.pointer,this.cardRects())}}reposition(){if(this.hovered)if(!this.hovered.isConnected)this.setHovered(null);else{let e=Je(this.hovered,getComputedStyle(this.hovered));this.quick&&(this.quick.box=e);let t=this.hovered.id?`#${this.hovered.id}`:"",o=Array.from(this.hovered.classList).slice(0,2).map(i=>`.${i}`).join("");this.highlight?.show(e,this.hovered.tagName.toLowerCase(),`${t}${o}`,!this.settings.boxModelOverlay,this.mode==="edit"),this.hover?.target===this.hovered&&this.hover.place(e.viewport,this.navLock?null:this.pointer,this.cardRects())}this.repositionPins()}
    cardRects(){
        const boxes=this.pins.map(pin=>pin.el.getBoundingClientRect());
        if(this.dock?.el.classList.contains('on'))boxes.push(this.dock.el.getBoundingClientRect());
        return boxes;
    }
    repositionPins(){for(let e of this.pins)e.outline.update(e.target.isConnected?e.target.getBoundingClientRect():null,e.detached)}fromUi(e){
        const menu=globalThis.__vciSurfaceMenu__;
        return !!menu?.host?.isConnected && e.composedPath().includes(menu.host)
            || !!this.ui && e.composedPath().includes(this.ui.host);
    }hitTest(){let{x:e,y:t}=this.pointer;if(e<0||t<0)return null;let o=document.elementFromPoint(e,t);if(!o||this.ui&&o===this.ui.host)return null;for(let i=0;i<20&&o?.shadowRoot;i++){let r=o.shadowRoot.elementFromPoint(e,t);if(!r||r===o)break;o=r}return o}liveHovered(){if(this.hovered?.isConnected)return this.hovered;let e=this.hitTest();return e&&this.setHovered(e),e}deepTarget(e){for(let t of e.composedPath())if(t instanceof Element)return t;return null}onPointerMove(e){if(globalThis.__vciSurfaceMenu__?.host?.isConnected)return;if(this.fromUi(e)){this.pointer={x:e.clientX,y:e.clientY},this.hovered&&!this.navLock&&(this.pending=null,this.markDirty("hover"));return}if(this.pointer={x:e.clientX,y:e.clientY},this.navLock){if(Math.hypot(e.clientX-this.navLock.x,e.clientY-this.navLock.y)<yi)return;this.navLock=null}let t=this.deepTarget(e);t===this.hovered&&!this.dirty.hover||(this.pending=t,this.markDirty("hover"))}onMouseOut(e){if(globalThis.__vciSurfaceMenu__?.host?.isConnected)return;if(this.navLock)return;let t=e.relatedTarget;if(t===null)this.pending=null,this.markDirty("hover");else if(t instanceof HTMLIFrameElement||t instanceof HTMLFrameElement){let o=!1;try{o=!!t.contentDocument?.querySelector("vci-inspector-root")}catch{o=!1}this.pending=o?null:t,this.markDirty("hover")}}onIntercept(e){if(!this.fromUi(e)&&e.isTrusted){if(e.type==="pointerdown")globalThis.__vciSurfaceMenu__?.dismiss(e);if(e.preventDefault(),e.stopImmediatePropagation(),e.type==="click"&&this.downInUi){this.downInUi=!1;return}if(e.type==="click"&&e.button===0){let t=this.navLock?this.liveHovered():this.deepTarget(e)??this.liveHovered();t&&this.pin(t,this.mode==="edit"?"edit":"overview")}}}onStyleSettled(e){this.hovered&&e.composedPath()[0]===this.hovered&&this.markDirty("content")}onKey(e){if(globalThis.__vciSurfaceMenu__?.host?.isConnected)return;let t=this.fromUi(e),o=t?this.ui?.shadow.activeElement:null;if(o&&qn(o)){e.key==="Escape"&&(e.preventDefault(),o.blur(),this.active&&this.ui?.toast("Left the field. Press Esc again to stop inspecting."));return}if(e.key==="Escape"){e.preventDefault(),e.stopImmediatePropagation(),this.deactivate(!0);return}if(!t&&qn(this.deepTarget(e)))return;if((e.ctrlKey||e.metaKey)&&!e.altKey){let s=e.key.toLowerCase(),l=s==="z"&&e.shiftKey||s==="y";(s==="z"||s==="y")&&(this.editor.canUndo()||this.editor.canRedo())&&(e.preventDefault(),e.stopImmediatePropagation(),l?this.redo():this.undo());return}let i=e.key,r=!0;if((i==="p"||i==="P")&&!e.altKey)this.pinCurrent();else if((i==="e"||i==="E")&&!e.altKey){let s=this.liveHovered();s&&this.pin(s,"edit")}else(i==="c"||i==="C")&&!e.altKey?this.copyCurrentCss():(i==="o"||i==="O")&&!e.altKey?this.toggleOutlines():i==="["||e.altKey&&i==="ArrowUp"?this.navigateHover("parent"):i==="]"||e.altKey&&i==="ArrowDown"?this.navigateHover("child"):e.altKey&&i==="ArrowLeft"?this.navigateHover("prev"):e.altKey&&i==="ArrowRight"?this.navigateHover("next"):r=!1;r&&(e.preventDefault(),e.stopImmediatePropagation())}next(e,t){switch(t){case"parent":{let o=J(e);return o&&o!==document.documentElement.parentElement?o:null}case"child":return _t(e);case"prev":return vt(e,-1);case"next":return vt(e,1)}}pinUnderPointer(){let{x:e,y:t}=this.pointer;for(let o=this.pins.length-1;o>=0;o--){let i=this.pins[o].el.getBoundingClientRect();if(e>=i.left&&e<=i.right&&t>=i.top&&t<=i.bottom)return this.pins[o]}return null}navigateHover(e){let t=this.hovered;if(!t){let i=this.pinUnderPointer();i&&!i.detached&&(this.next(i.target,e)?this.navigatePin(i,e):this.ui?.toast("No element in that direction",!0));return}let o=this.next(t,e);if(!o){this.ui?.toast(e==="parent"?"Already at the top":e==="child"?"No child elements":"No sibling in that direction",!0);return}this.navLock={...this.pointer},this.suppressHoverFor=null,this.pending=o,this.markDirty("hover")}pinCurrent(){let e=this.liveHovered();e&&this.pin(e)}snapshot(e){return Mt(e,{detection:this.detectionFor(e),verifyClasses:!0})}pin(e,t="overview"){let o=this.ensureUi();if(t==="edit"){let a=e.isConnected?Bt(e):null;a&&!this.pins.some(p=>p.target===e)&&(o.toast(`Editing ${re(a,1)}, which draws this colour. Use \u2193 in the panel for the inner element.`),e=a)}let i=this.pins.find(a=>a.target===e);if(i){t!=="overview"?i.setTab(t):o.toast(`Already pinned as #${i.n}`);return}if(this.pins.length>=Kn){o.toast(`Up to ${Kn} pins. Close one first.`,!0);return}if(!e.isConnected){o.toast("That element was just replaced by the page. Try again.",!0);return}let r;try{r=this.snapshot(e)}catch{o.toast("This element could not be inspected",!0);return}
    const size={width:Math.min(348,innerWidth-16),height:Math.min(560,innerHeight-16)};
    const screen={width:innerWidth,height:innerHeight};
    const s=keepCardClear(wn(r.box.viewport,size,screen),size,screen,this.cardRects(),null,r.box.viewport);
    let l=new ct(o.layer,++this.pinCounter,e,r,s,{copy:(a,p)=>void this.copy(a,p),close:a=>this.unpin(a),navigate:(a,p)=>this.navigatePin(a,p),refresh:a=>this.refreshPin(a),colorFormat:()=>this.settings.colorFormat,detection:a=>this.detectionFor(a),canNavigate:(a,p)=>!!this.next(a.target,p),snapshot:a=>this.snapshot(a),toggleClass:(a,p)=>{let d=this.editor.toggleClass(a,p);return this.setTestAttr("edits",String(this.editor.activeCount())),d},isClassOff:(a,p)=>this.editor.isClassOff(a,p),editContext:(a,p,d)=>({session:this.editor.getOrCreate(a.target),manager:this.editor,copy:(h,u)=>void this.copy(h,u),twVersion:()=>this.twVersion??(this.detectionFor(a.target)?.version==="v4"?"v4":"v3"),setTwVersion:h=>{this.twVersion=h},twPrefix:()=>this.detectionFor(a.target)?.prefix??null,pageColors:()=>{try{return Wn(10).map(h=>h.hex)}catch{return[]}},rerender:p,onEdited:()=>{d(),this.setTestAttr("edits",String(this.editor.activeCount()))}})},t);this.pins.push(l),this.suppressHoverFor=e,this.hover?.hide(),this.startTracking(),this.ro?.observe(e),this.startMutationWatch(),o.promote(),this.repositionPins(),this.setTestAttr("pins",String(this.pins.length))}unpin(e){e.destroy(),this.pins=this.pins.filter(o=>o!==e),e.target!==this.hovered&&this.ro?.unobserve(e.target),this.setTestAttr("pins",String(this.pins.length));let t=this.editor.get(e.target);t&&!t.hasChanges()&&!this.pins.some(o=>o.target===e.target)?this.editor.remove(t):t&&this.ui?.toast("Edits stay on the page. Use Reset all in the dock to remove them."),this.pins.length||(this.editor.hasSessions()||this.stopMutationWatch(),this.active||this.teardown())}closeAllPins(){for(let e of[...this.pins])this.unpin(e)}navigatePin(e,t){let o=this.next(e.target,t);o&&(this.ro?.unobserve(e.target),e.update(o,this.snapshot(o)),this.ro?.observe(o),this.repositionPins())}refreshPin(e){if(!e.target.isConnected&&(this.checkPins(),!e.target.isConnected)){this.ui?.toast("Element is no longer on the page",!0);return}e.update(e.target,this.snapshot(e.target),{text:`Re-read at ${new Date().toLocaleTimeString()}`,ok:!0}),this.repositionPins()}copyCurrentCss(){let e=this.liveHovered();if(e)try{let t=Mt(e,{detection:this.detectionFor(e),verifyClasses:!1});this.copy(_e(t),"CSS")}catch{this.ui?.toast("Could not read this element",!0)}}async copy(e,t){let o=this.ui;if(!o)return;if(!e){o.toast(t,!0);return}let i=await vn(e,o.shadow);o.toast(i?`Copied ${t}`:"Copy blocked by this page",!i)}detectionFor(e){try{return Dt(e?H(e):document)}catch{return null}}resetEdits(){let e=this.editor.activeCount();this.editor.resetAll(),this.setTestAttr("edits","0"),e&&this.ui?.toast(`Reset ${e} edit${e===1?"":"s"}. Ctrl+Z brings them back.`)}undo(){this.editor.undo()?this.ui?.toast("Undone"):this.ui?.toast("Nothing to undo",!0)}redo(){this.editor.redo()?this.ui?.toast("Redone"):this.ui?.toast("Nothing to redo",!0)}toggleOutlines(e){let t=e??!this.outlineSheet;try{if(t&&!this.outlineSheet){let o=new CSSStyleSheet;o.replaceSync("*:not(vci-inspector-root) { outline: 1px solid rgba(239, 68, 68, 0.45) !important; outline-offset: -1px !important; }"),document.adoptedStyleSheets=[...document.adoptedStyleSheets,o],this.outlineSheet=o}else if(!t&&this.outlineSheet){let o=this.outlineSheet;document.adoptedStyleSheets=document.adoptedStyleSheets.filter(i=>i!==o),this.outlineSheet=null}}catch{}this.setTestAttr("outlines",this.outlineSheet?"1":"0"),this.updateDock()}updateDock(){if(!this.dock)return;let e=this.editor.activeCount();this.dock.update({edits:e,canUndo:this.editor.canUndo(),canRedo:this.editor.canRedo(),outlines:!!this.outlineSheet,visible:e>0||this.editor.canUndo()||this.editor.canRedo()||!!this.outlineSheet})}pageInfo(){return{url:location.href,title:document.title,active:this.active,mode:this.mode,edits:this.editor.activeCount(),pins:this.pins.length,detection:this.detectionFor(null),viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio}}}setTestAttr(e,t){}};var Xn="__visualCssInspector__",Zn=globalThis;function ki(){try{return!!chrome.runtime?.id}catch{return!1}}function Vt(n){if(ki())try{chrome.runtime.sendMessage(n).catch(()=>{})}catch{}}var Gt=Zn[Xn];if(!Gt||Gt.build!=="0.7.4-liquid"){try{Gt?.destroy()}catch{}let n=new mt;n.onUserExit=()=>Vt({type:"content:stateChanged",active:!1});let e=(r,s,l)=>{try{switch(r?.type){case"vci:setActive":n.setActive(r.active,r.mode),l({ok:!0,active:n.active,mode:n.mode});break;case"vci:getPageInfo":l(n.pageInfo());break;case"vci:closePins":n.closeAllPins(),l({ok:!0});break;case"vci:resetEdits":n.resetEdits(),l({ok:!0});break;case"vci:ping":l({ok:!0,active:n.active,mode:n.mode});break;default:return!1}}catch(a){l({ok:!1,error:String(a)})}return!1};chrome.runtime.onMessage.addListener(e);let t=window===window.top,o=()=>{t&&Vt({type:"content:pageHide"})},i=r=>{t&&r.persisted&&Vt({type:"content:pageShow",active:n.active,mode:n.mode})};window.addEventListener("pagehide",o),window.addEventListener("pageshow",i),Zn[Xn]={build:"0.7.4-liquid",
    pauseHover(){n.pending=null;n.navLock=null;n.setHovered(null)},
    previewGlass(value,edges){n.previewGlass(value,edges)},
    mountLens(root,pane){return glassStudio.mount(root,pane,true)},
    destroy(){globalThis.__vciSurfaceMenu__?.dismiss();try{chrome.runtime.onMessage.removeListener(e)}catch{}window.removeEventListener("pagehide",o),window.removeEventListener("pageshow",i),n.destroy()}}}})();
