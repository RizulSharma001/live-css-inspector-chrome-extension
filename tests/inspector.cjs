const vm=require('node:vm'),fs=require('node:fs');
const read=path=>fs.readFileSync(path,'utf8');
const code=read('content.js').split('var Xn="__visualCssInspector__"')[0];
const dom=read('tests/dom.cjs');
const cases=read('tests/fixtures.txt');
vm.runInNewContext(dom+code+cases,{require,console,URL,performance,AbortController,setTimeout,clearTimeout,queueMicrotask});
