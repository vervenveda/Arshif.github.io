import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const h=read('halls/index.html'),r=read('halls/Reading_room_index.html'),css=read('assets/arshif-halls-shell-v1.css');
test('Hall directory uses canonical components and excludes search and dynamic results',()=>{
 for(const name of ['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-language.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js'])assert.equal(h.split(name).length-1,1,name);
 assert.match(h,/VNV333Ticker\.mount\(\);VNV_HEADER\.mount/);
 assert.match(h,/class="controls reveal" data-i18n-ignore data-i18n-no-online/);
 assert.match(h,/id="hallGrid" aria-live="polite" data-i18n-ignore data-i18n-no-online/);
 assert.match(h,/id="randomHall"/);
 assert.match(h,/data-arshif-halls-shell="directory"/);
});
test('offline reading room preserves strict security and real resources',()=>{
 assert.match(r,/script-src 'self' 'unsafe-inline'/);
 assert.match(r,/connect-src 'none'/);
 assert.ok(!r.includes('vnv-header-autopopulate.js'));
 assert.match(r,/id="bookGrid"/);
 assert.match(r,/card.hidden = !visible/);
 assert.match(css,/#FFFEFA/);
 assert.match(css,/#F4F0E7/);
 assert.match(css,/#243038/);
});
