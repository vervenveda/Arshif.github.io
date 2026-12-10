import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('CORE02: one reference to each canonical component; explicit pilot opt-in',()=>{
 for(const asset of ['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js','vnv-core-toolbar-pilot.css']){
  assert.equal((html.match(new RegExp('<(?:script|link)\\b[^>]*(?:src|href)="[^"]*'+asset.replaceAll('.','\\.')+'(?:\\?[^"]*)?"','g'))||[]).length,1,asset);
 }
 assert.match(html,/data-vnv-core-toolbar-pilot="v1"/);
 assert.match(html,/z-index:2147483000!important/);
 assert.match(html,/transition:opacity (?:180ms|\.18s) ease,visibility (?:180ms|\.18s) ease/);
 assert.match(html,/KhaemenesClassToolsConfigV1=Object\.freeze/);
});
test('CORE02: preserve local index and language ownership',()=>{
 assert.match(html,/document\.addEventListener\("vnv:arshif-open-index", openMenu\)/);
 assert.match(html,/document\.dispatchEvent\(new Event\("vnv:arshif-open-index"\)\)/);
 assert.match(html,/id="siteMenu" aria-hidden="true"/);
 assert.match(html,/href="https:\/\/vervenveda\.com\/Khaemenes_Academy\.github\.io\/student\/">Learner Profile/);
 assert.match(html,/vnv-language\.js\?v=/);
});
