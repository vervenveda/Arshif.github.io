import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const [kind,file] of [['world','halls/literacy-world-classics/index.html'],['poetry','halls/literacy-poetry-9th-university/index.html']]){
 test(kind+' canonical shell, safe study boundary and preserved controls',()=>{
 const s=read(file);
 for(const asset of ['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-language.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js'])assert.equal(s.split(asset).length-1,1,asset);
 assert.match(s,/VNV333Ticker\.mount\(\);VNV_HEADER\.mount/);
 assert.match(s,/replaceLegacy:false,actions:\[\]/);
 assert.match(s,/data-i18n-public data-i18n-domain="research">Verve N Veda</);
 assert.match(s,kind==='world'?/<main class="main" id="main" data-i18n-ignore data-i18n-no-online>/:/<div class="aph-grid-layout" data-i18n-ignore data-i18n-no-online>/);
 assert.match(s,kind==='world'?/id="dossier" data-i18n-ignore data-i18n-no-online/:/id="dossierBackdrop" data-i18n-ignore data-i18n-no-online/);
 assert.ok(!s.includes('arshif-global-standard-v1.js'));
 assert.match(s,/localStorage/);
 assert.match(s,/data-vnv-core-toolbar-pilot="v1"/);
 });
}
