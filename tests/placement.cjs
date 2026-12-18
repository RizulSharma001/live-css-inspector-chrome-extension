'use strict';
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const code=fs.readFileSync('content.js','utf8');
const start=code.indexOf('function keepCardClear('), end=code.indexOf('function yn(',start);
assert(start>=0 && end>start);
const {keepCardClear:place,xn:anchor}=vm.runInNewContext(code.slice(start,end)+';({keepCardClear,xn})');
function box(x,y,width,height){return {x,y,left:x,top:y,width,height,right:x+width,bottom:y+height}}
const screen={width:1363,height:936}, pinned=box(41,135,348,560), head=box(0,0,1363,66), size={width:300,height:220}, point={x:30,y:10};
const pref=anchor(head,size,screen,point);
const clear=place(pref,size,screen,[pinned],point,head);
const hits=(a,b)=>a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;
const card=(p,s=size)=>box(p.x,p.y,s.width,s.height);
assert(hits(card(pref),pinned),'reproduced hover covering a pin');
assert(!hits(card(clear),pinned),'hover moved clear');
assert(!hits(card(clear),head),'hover leaves the target visible');
assert.deepEqual({...place(pref,size,screen,[],point,head)},{...pref});
const second=place(pinned,pinned,screen,[pinned]);
assert(!hits(card(second,pinned),pinned),'two pinned panels');
const third=place(pinned,pinned,screen,[pinned,card(second,pinned)]);
assert(![pinned,card(second,pinned)].some(b=>hits(card(third,pinned),b)),'three pins');
const dock=box(406,880,551,40);
assert(!hits(card(place({x:460,y:704},size,screen,[dock])),dock),'avoid toolbar');
let cases=0;
for(const width of [320,375,640,800,1280,1363,1920])for(const height of [350,460,600,768,936])for(const x of [8,41,256,800])for(const y of [8,75,225,700]) {
 const s={width,height}, block=box(Math.min(width-80,x),Math.min(height-80,y),Math.min(width-16,348),Math.min(height-16,560));
 const p=place({x,y},size,s,[block,dock],point);
 assert(p.x>=8&&p.x+size.width<=width-8&&p.y>=8&&p.y+size.height<=height-8);
 cases++;
}
console.log('Placement regressions passed, including '+cases+' viewport and anchor combinations.');
