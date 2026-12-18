const fs=require('fs'),assert=require('node:assert/strict');
const htmlEnc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
class Node{
  constructor(tag,text=''){
   this.tag=tag;this.text=text;this.children=[];this.attrs={};this.css={};this.events={};this.dataset={};this.scrollTop=0;
   this.style={setProperty:(p,v,i)=>this.css[p]=v+(i?' !'+i:''),removeProperty:p=>delete this.css[p],getPropertyValue:p=>this.css[p]||''};
   const names=()=>new Set(this.className.split(' ').filter(Boolean));
   this.classList={add:(...cls)=>this.className=[...new Set([...names(),...cls])].join(' '),remove:c=>this.className=[...names()].filter(x=>x!==c).join(' '),contains:c=>names().has(c),toggle:(c,v)=>{let state=v??!names().has(c); if(state)this.classList.add(c);else this.classList.remove(c);return state},[Symbol.iterator]:()=>names().values()};
  }
  set className(v){this.attrs.class=v}get className(){return this.attrs.class||''}
  set id(v){this.attrs.id=v}get id(){return this.attrs.id||''}
  set title(v){this.attrs.title=v}get title(){return this.attrs.title||''}
  setAttribute(k,v){this.attrs[k]=String(v);if (k.startsWith("data-"))this.dataset[k.slice(5)]=String(v);if(["value","min","max","type","step"].includes(k))this[k]=String(v)}
  getAttribute(k){return this.attrs[k]??null}
  set textContent(v){this.children=[];this.text=String(v)}
  get textContent(){return this.text+this.children.map(x=>x.textContent).join('')}
  appendChild(n){if(!(n instanceof Node))n=new Node(null,String(n));n.parentNode=this;this.children.push(n);return n}
  append(...nodes){for(const n of nodes)this.appendChild(n)}
  get firstChild(){return this.children[0]}
  removeChild(n){this.children=this.children.filter(x=>x!==n)}
  remove(){this.parentNode?.removeChild(this)}
  attachShadow(){this.shadowRoot=new Node('root');return this.shadowRoot}
  addEventListener(event,fn){(this.events[event]??=[]).push(fn)}
  trigger(e,opts={}){for(const fn of this.events[e]??[])fn({stopPropagation(){},preventDefault(){},target:this,...opts})}
  click(){this.trigger('click')}
  setPointerCapture(){}
  get parentElement(){return this.parentNode}
  focus(){this.getRootNode().activeElement=this}
  getBoundingClientRect(){return this.tag==="div"&&this.classList.contains("dock")?{left:300,top:window.innerHeight-56,right:858,bottom:window.innerHeight-16}:{width:191.65,height:24,left:10,top:10}}
  getRootNode(){return this.parentNode?this.parentNode.getRootNode():this}
  get outerHTML(){
   if(!this.tag)return htmlEnc(this.text);
   const attrs={...this.attrs};for (const k of ['checked','disabled','hidden'])if(this[k])attrs[k]=k;
   if(this.value!==undefined&&this.tag==='input')attrs.value=this.value;
   if(this.tag==='option'&&this.parentNode.value===this.attrs.value)attrs.selected='selected';
   const style=Object.entries(this.css).map(([k,v])=>k+': '+v+';').join(' ');
   if(style)attrs.style=style;
   return '<'+this.tag+Object.entries(attrs).map(([k,v])=>' '+k+'="'+htmlEnc(v)+'"').join('')+'>'+(['input','img'].includes(this.tag)?'':htmlEnc(this.text)+this.children.map(n=>n.outerHTML).join('')+'</'+this.tag+'>');
  }
  all(){return [this,...this.children.flatMap(n=>n.all())]}
  querySelectorAll(s){if(s==='dialog:modal')return [];return this.all().filter(n=>s.split('.').slice(1).every(c=>n.classList.contains(c)))}
  querySelector(s){return this.querySelectorAll(s)[0]}
}
const window={top:null,innerHeight:690,innerWidth:1486,setTimeout(){return 0},EyeDropper:class{}};
window.top=window;
const MutationObserver=class {observe(){}},CSSStyleSheet=class {replaceSync(s){this.source=s}};
const document={documentElement:new Node('html'),body:new Node('body'),createElement:t=>new Node(t),createElementNS:(_,t)=>new Node(t),createTextNode:s=>new Node(null,s),querySelectorAll:()=>[]};
const CSS={supports:(p,v)=>/^#|^rgb/.test(v)},getComputedStyle=()=>({backgroundColor:'#7047D8'});

const ShadowRoot=class{},Element=Node;Node.prototype.getAttributeNames=function(){return Object.keys(this.attrs)};const innerHeight=690,innerWidth=1486;document.body.ownerDocument=document;
const media={matches:false,addEventListener(name,cb){this.onchange=cb},removeEventListener(){delete this.onchange}};
window.matchMedia=()=>media;
