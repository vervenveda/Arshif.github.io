import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const kind of ['indigenous','travelogues']){
 test(kind+' canonical shell and private study boundaries',()=>{
 const s=read(kind==='indigenous'?'halls/literacy-indiginous-oral-traditions/index.html':'halls/exploration-travelogues/index.html');
 for(const asset of ['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-language.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js'])assert.equal(s.split(asset).length-1,1,asset);
 assert.match(s,/VNV333Ticker\.mount\(\);VNV_HEADER\.mount/);
 assert.match(s,/data-i18n-public data-i18n-domain="research">Verve N Veda</);
 assert.match(s,/<main id="main" data-i18n-ignore data-i18n-no-online>/);
 assert.match(s,/id="overlay" data-i18n-ignore data-i18n-no-online/);
 assert.match(s,/data-vnv-core-toolbar-pilot="v1"/);
 assert.ok(!s.includes('arshif-global-standard-v1.js'));
 assert.match(s,/localStorage/);
 if(kind==='indigenous'){assert.match(s,/<div class="covenant" data-i18n-ignore data-i18n-no-online>/);assert.match(s,/Community-specific authority comes before a generic classroom rule/)}
 });
}
