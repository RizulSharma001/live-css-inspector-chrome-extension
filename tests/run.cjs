'use strict';
const {execFileSync}=require('node:child_process');
const {join}=require('node:path');
const {readFileSync,existsSync}=require('node:fs');
const assert=require('node:assert/strict');
process.chdir(join(__dirname,'..'));
const m=JSON.parse(readFileSync('manifest.json','utf8'));
assert.equal(m.manifest_version,3);
assert.deepEqual(m.permissions,['activeTab','scripting','storage']);
for(const name of Object.values(m.icons))assert(existsSync(name));
for(const name of ['background.js','content.js','menu.js','popup.js'])execFileSync(process.execPath,['--check',name]);
for (const name of ['inspector','menu','worker','placement','optics']){
  execFileSync(process.execPath,[join('tests',name+'.cjs')],{stdio:'inherit'});
}
console.log('All checks passed for '+m.name+' '+m.version);
