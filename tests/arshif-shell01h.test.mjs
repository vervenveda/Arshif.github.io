import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const [kind,path] of [['literacy','halls/literacy-childrens-classics/index.html'],['culinary','halls/culinary/index.html']]){
 test(kind+' canonical shell and study boundaries',()=>{
 const s=read(path);
 for(const asset of ['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-language.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js'])assert.equal(s.split(asset).length-1,1,asset);
 assert.match(s,/VNV333Ticker\.mount\(\);VNV_HEADER\.mount/);
 assert.match(s,/data-i18n-public data-i18n-domain="research">Verve N Veda</);
 assert.match(s,/<main[^>]*data-i18n-ignore data-i18n-no-online>/);
 assert.match(s,/data-vnv-core-toolbar-pilot="v1"/);
 assert.ok(!s.includes('arshif-global-standard-v1.js'));
 if(kind==='literacy'){
 assert.match(s,/window\.VNV_TRANSLATION_OFFLINE_ONLY=true/);
 assert.ok(!s.includes('khaemenes-translator-loader.js'));
 assert.match(s,/id="ccModal" data-i18n-ignore data-i18n-no-online/);
 assert.match(s,/arshifChildrensClassicsHall\.v1/);
 }else{
 assert.match(s,/id="dossier" data-i18n-ignore data-i18n-no-online/);
 assert.match(s,/Safety & cultural-respect covenant/);
 assert.match(s,/culinaryHallV3Attempts/);
 }
 });
}
