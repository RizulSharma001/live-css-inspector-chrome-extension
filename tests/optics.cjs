'use strict';
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const code=fs.readFileSync('content.js','utf8');
const src=code.slice(code.indexOf('const glassStudio ='),code.indexOf('var Ot=`'));
assert.ok(src.includes('function paintMap'));
assert(fs.readFileSync('content.js','utf8').includes(src));
const observers=[], resize=[], raf=new Map();
let id=0, support=true, canvasAvailable=true, mapCount=0;
const solid=new EventTarget(),reduce=new EventTarget();
solid.matches=reduce.matches=false;
const window=new EventTarget();
window.matchMedia=q=>q.includes('motion')?reduce:solid;
class Observer{
 constructor(fn){this.cb=fn;this.items=new Set();observers.push(this)}
 observe(el){this.items.add(el)}
 unobserve(el){this.items.delete(el)}
 disconnect(){this.items.clear()}
 fire(target){if(this.items.has(target))this.cb([{target}])}
}
class Resize extends Observer { constructor(fn){super(fn);resize.push(this)} }
class E extends EventTarget{
 constructor(tag='div',classes=[],w=332,h=570,r=21){
   super();this.tag=tag;this.dataset={};this.attrs={};
   this.classList={contains:c=>classes.includes(c)};
   this.children=[];this.parentNode=null;this.css={};
   this.style={setProperty:(k,v)=>this.css[k]=v,removeProperty:k=>delete this.css[k]};
   this.box={width:w,height:h,left:300,top:14};this.r=r;
 }
 getBoundingClientRect(){return this.box}
 setAttribute(k,v){this.attrs[k]=String(v)}
 removeAttribute(k){delete this.attrs[k]}
 toggleAttribute(k,v){if(v)this.setAttribute(k,'');else this.removeAttribute(k)}
 appendChild(el){this.children.push(el);el.parentNode=this;return el}
 remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(n=>n!==this);this.parentNode=null}
 all(){return [this,...this.children.flatMap(e=>e.all())]}
 get(tag){return this.all().find(e=>e.tag===tag)}
}
const document={
 createElementNS(ns,tag){assert.equal(ns,'http://www.w3.org/2000/svg');return new E(tag)},
 createElement(tag){
  assert.equal(tag,'canvas');
  return {getContext(){if(!canvasAvailable)return null;return {
    createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},putImageData(){mapCount++}
  }},toDataURL(){return 'data:image/png;base64,AA=='}};
 }
};
const env={window,document,SVGFEImageElement:E,SVGFEDisplacementMapElement:E,AbortController,MutationObserver:Observer,ResizeObserver:Resize,
 CSS:{supports:(k,v)=>v.includes('blur')||support},getComputedStyle:e=>({borderTopLeftRadius:e.r+'px'}),
 requestAnimationFrame(fn){raf.set(++id,fn);return id},cancelAnimationFrame(id){raf.delete(id)},setTimeout,clearTimeout};
vm.runInNewContext(src.replace('return {mount};','return {mount,paintMap,exposure};')+';globalThis.api=glassStudio;',env);
const {paintMap,exposure,mount}=env.api;
const w=332,h=570,r=21,bytes=new Uint8ClampedArray(w*h*4);
paintMap(bytes,w,h,r,10);
const px=(x,y)=>bytes.slice((y*w+x)*4,(y*w+x)*4+4);
const sample=(x,y,axis)=>38*(px(x,y)[axis]/255-.5);
assert.deepEqual(Array.from(px(100,100)),[128,128,0,255]);
assert.equal(px(10,130)[2],0);
assert.equal(px(9,130)[2],2);
for(let n=0;n<10;n++){
  const approved=19*(1-(n+.5)/10)**2.05;
  for(const offset of [sample(n,100,0),sample(100,n,1),-sample(w-1-n,100,0),-sample(100,h-1-n,1)]){
    assert(Math.abs(offset-approved)<.076,'curved rim within 0.076 CSS px');
  }
  assert(Math.abs(px(n,200)[2]/255-(1-((n+.5)/10)**2)**2)<.002);
}
assert(sample(7,7,0)>5&&Math.abs(sample(7,7,0)-sample(7,7,1))<.01);
assert(sample(w-8,h-8,0)<-5&&sample(w-8,h-8,1)<-5);
const lum=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4;
let worst=Infinity;
for(const dark of [false,true]){
 let prev=dark?24/255:1;
 for(let percent=0;percent<=100;percent+=5){
  const t=percent/100,values=exposure(dark,t).split(' ').map(Number);
  assert(values.every((value,n)=>value>=0&&value<=1&&(!n||value>values[n-1])));
  const grey=dark ? values[16]*t+(24/255)*(1-t) : values[0]*t+(1-t);
  if(t)assert(dark ? grey>prev:grey<prev);
  const contrast=dark ? 1.05/(.05+lum(grey)):(.05+lum(grey))/(.05+lum(19/255));
  if(percent<=70){
    // The original frosted range still needs contrast protection.
    worst=Math.min(worst,contrast);assert(contrast>=4.5);
    const lift=dark?.23+.24*(t/.7):.06+.31*(t/.7);
    const previous=values.map((_,i)=>{const x=i/16;return +(dark?x-lift*x**1.7:x+lift*(1-x)**2).toFixed(4)});
    assert.deepEqual(values,previous);
  }else{
    // Above 70% the actual page, including similar-tone content, must be visible.
    const original=dark?1:0;
    assert(Math.abs(grey-original)<Math.abs(prev-original));
    if(percent===100){
      assert.equal(grey,original);
      for(let i=0;i<=16;i++)assert.equal(values[i],i/16);
    }
  }
  prev=grey;
 }
}
console.log('Rim displacement on all sides agrees with the optical study. Both themes have monotonic response at every slider stop. Lowest modeled primary contrast through 70%',worst.toFixed(2));
function init(single=true){
 const root=new E('root');root.host=new E('host');root.host.dataset.theme='light';
 const el=root.appendChild(new E(single?'main':'layer'));
 const studio=mount(root,el,single);
 return {root,el,studio};
}
const fire=e=>{for(const ob of observers)ob.fire(e)};
const mouse=(x,y)=>window.dispatchEvent(Object.assign(new Event('pointermove'),{clientX:x,clientY:y}));
const flush=()=>{for(const fn of raf.values())fn();raf.clear()};
const {root,el,studio}=init();
fire(el);
assert.equal(root.get('feDisplacementMap').attrs.scale,'38');
assert.equal(root.get('feGaussianBlur').attrs.stdDeviation,'9.6');
assert.equal(root.get('feImage').attrs.width,'332');
assert.equal(root.get('feMerge').children.length,2);
assert.equal(el.css['backdrop-filter'],'url("#'+root.get('filter').attrs.id+'") saturate(1.07)');
assert.equal(root.get('feFuncR').attrs.tableValues,exposure(false,.6));
root.host.dataset.theme='dark';fire(root.host);
assert.equal(root.get('feFuncG').attrs.tableValues,exposure(true,.6));
mouse(308,190);mouse(315,40);assert.equal(raf.size,1);flush();
assert.equal(el.css['--lens-x'],'15px');assert.equal(el.css['--lens-y'],'26px');
reduce.matches=true;mouse(600,70);assert.equal(raf.size,0);reduce.matches=false;
studio.configure(40,true);assert.equal(root.get('feGaussianBlur').attrs.stdDeviation,'10.8');
assert.equal(mapCount,1);
studio.configure(0,true);assert(!root.get('svg')&&!('data-luminous' in el.attrs));
studio.configure(70,false);assert(!root.get('svg')&&!el.css['backdrop-filter']);
studio.configure(70,true);assert(root.get('svg'));assert.equal(mapCount,1);
const baseline=root.get('feMerge').children[0];
const lens=root.get('filter').attrs.id;
const std=()=>Number(root.get('feGaussianBlur').attrs.stdDeviation);
assert.equal(std(),9);
for(const [percent,sigma] of [[75,6.85],[80,4.9],[85,3.18],[90,1.73],[95,.61],[100,0]]){
    studio.configure(percent,true);
    assert.equal(std(),sigma);
    assert.equal(baseline.attrs.in,percent===100?'SourceGraphic':'balanced');
    assert.equal(root.get('feMerge').children[1].attrs.in,'edge');
}
assert.equal(el.css['backdrop-filter'],'url("#'+lens+'")');
studio.configure(70,true);
assert.equal(std(),9);assert.equal(baseline.attrs.in,'balanced');
assert(el.css['backdrop-filter'].includes('saturate(1.07)'));
studio.configure(100,true);
assert.equal(std(),0);
assert.equal(root.get('feFuncG').attrs.tableValues,exposure(true,1));
studio.configure(100,false);assert(!root.get('svg')&&!el.css['backdrop-filter']);
studio.configure(100,true);assert(root.get('svg'));
solid.matches=true;solid.dispatchEvent(new Event('change'));assert(!root.get('svg'));
solid.matches=false;solid.dispatchEvent(new Event('change'));assert(root.get('svg'));
el.box.width=319;fire(el);assert.equal(root.get('feImage').attrs.width,'319');assert.equal(mapCount,2);
assert.equal(root.all().filter(e=>e.tag==='filter').length,1);
root.get('feImage').dispatchEvent(new Event('error'));
assert(!el.css['backdrop-filter']&&!root.get('svg'));fire(el);assert(!root.get('svg'));
studio.dispose();mouse(400,45);assert.equal(raf.size,0);
support=false;
const plain=init();fire(plain.el);assert(!plain.root.get('svg'));plain.studio.dispose();support=true;
canvasAvailable=false;
const failed=init();failed.el.box.width=290;fire(failed.el);assert(!failed.root.get('svg'));failed.studio.dispose();canvasAvailable=true;
const inspector=init(false);
const dock=inspector.el.appendChild(new E('div',['dock'],460,46,24));
const pin=inspector.el.appendChild(new E('div',['panel','pinned'],348,440,19));
fire(inspector.el);fire(dock);fire(pin);
assert.equal(inspector.root.all().filter(e=>e.tag==='filter').length,2);
assert.notEqual(dock.css['backdrop-filter'],pin.css['backdrop-filter']);
assert.equal(inspector.root.get('feDisplacementMap').attrs.scale,'22');
inspector.studio.configure(100,true);
assert.deepEqual(inspector.root.all().filter(e=>e.tag==='feGaussianBlur').map(e=>e.attrs.stdDeviation),['0','0']);
inspector.studio.configure(35,false);
assert(!dock.css['backdrop-filter']&&!pin.css['backdrop-filter']);
inspector.studio.configure(35,true);
pin.remove();fire(inspector.el);
assert(!pin.css['backdrop-filter']);assert(dock.css['backdrop-filter']);
inspector.studio.dispose();
assert(!inspector.root.get('svg'));assert(observers.every(o=>o.items.size===0));
console.log('Lens activation, sizing, caching, pointer updates, motion and contrast preferences, unsupported CSS, blocked canvas, blocked image and removal checks passed.');
