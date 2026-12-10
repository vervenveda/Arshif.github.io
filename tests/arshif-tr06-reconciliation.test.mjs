import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('38 public research markers and canonical RC12 reference',()=>{
 const tags=[...html.matchAll(/<([a-z][a-z0-9]*)\b([^>]*\bdata-i18n-public\b[^>]*)>/gi)];
 assert.equal(tags.length,38);
 for(const t of tags){assert.ok(['p','h2','span','button','a'].includes(t[1]));assert.match(t[2],/data-i18n-domain="research"/)}
 assert.equal((html.match(/vnv-language\.js\?v=20261203-universal-rc12/g)||[]).length,1);
 assert.match(html,/<form id="ad-search-form" data-i18n-ignore data-i18n-no-online>/);
 assert.ok(!/<(?:input|textarea|form)\b[^>]*data-i18n-public/.test(html));
});
test('CORE02 gateway ownership and contextual tools preserved',()=>{
 for(const name of ['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js','vnv-core-toolbar-pilot.css'])assert.equal(html.split(name).length-1,1,name);
 assert.match(html,/data-vnv-core-toolbar-pilot="v1"/);
 assert.match(html,/vnv:arshif-open-index/);
 assert.match(html,/#siteMenu\.is-open\{z-index:2147483000!important/);
 for(const name of ['Learner Profile','Parent Profile','Enrollment'])assert.ok(html.includes('>'+name+'<'));
});
