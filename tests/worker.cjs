const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
let click,command,badge,unavailable=false,listener,injects=[],popups=[],events=[],state={active:false,mode:'inspect'},deny=false;
const chrome={
 runtime:{onInstalled:{addListener(){}},onMessage:{addListener:f=>listener=f}},
 action:{onClicked:{addListener:f=>click=f},setPopup:async p=>popups.push(p),openPopup:async p=>popups.push(p),setBadgeText:async p=>{badge=p.text},setBadgeBackgroundColor:async()=>{}},
 commands:{onCommand:{addListener:f=>command=f},getAll:async()=>[{name:'toggle-edit'}]},
 scripting:{executeScript:async p=>{injects.push(p);if(deny)throw new Error('blocked');return [{result:{handled:true}}]}},
 tabs:{get:async id=>({url:'https://sample.test'}),onUpdated:{addListener(){}},sendMessage:async(id,msg)=>{events.push([id,msg]);if(unavailable)throw Error();if(msg.type==='vci:setActive')state=msg;return state}}
};
vm.runInNewContext(fs.readFileSync('background.js','utf8'),{chrome,console});
const ordinary={id:20,windowId:2,url:'http://localhost:8080'},protected={...ordinary,url:'chrome://settings/'};
const send=(msg,tab=ordinary,frameId=0)=>new Promise(resolve=>listener(msg,{tab,frameId},resolve));
const tick=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 click(ordinary);await tick();
 assert.equal(injects[0].files.join(','),'content.js,menu.js');assert.equal(injects[0].target.frameIds.join(','),'0');
 assert.equal(popups.length,0);
 const context=await send({type:'menu:context'});assert.equal(context.tabId,20);
 const r=await send({type:'popup:toggle',mode:'edit',tabId:73});
 assert.ok(r.ok&&r.active);assert.ok(events.every(([id])=>id===20));assert.ok(injects.at(-1).target.allFrames);
 assert.equal((await send({type:'popup:toggle',mode:'edit'})).active,false);
 assert.equal((await send({type:'popup:toggle',mode:'edit'},ordinary,2)).ok,false);
 command('toggle-inspect',ordinary);await tick();assert.equal(badge,'ON');
 command('toggle-edit',ordinary);await tick();assert.equal(badge,'EDIT');
 await send({type:'content:pageHide'});assert.equal(badge,'');
 await send({type:'content:pageShow',active:true,mode:'edit'});assert.equal(badge,'EDIT');
 command('toggle-edit',ordinary);await tick();assert.equal(badge,'');
 unavailable=true;
 for(const type of ['popup:closePins','popup:resetEdits'])assert.equal((await send({type})).ok,false);
 unavailable=false;
 click(protected);await tick();assert.equal(popups[0].popup,'popup.html');assert.equal(popups[1].windowId,2);assert.equal(popups[2].popup,'');
 deny=true;click(ordinary);await tick();assert.equal(popups[3].popup,'popup.html');
 console.log('Worker routes toolbar, target tab, explicit activation, protected URLs, and denied access passed.');
})();
