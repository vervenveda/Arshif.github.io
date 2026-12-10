import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('index.html'),core=read('assets/arshif-core.css'),js=read('assets/arshif-core.js'),css=read('assets/arshif-landing-shell-v1.css');
test('VNV identity and canonical ticker offsets',()=>{
 assert.match(html,/<p class="arshif-academy-label">Verve N Veda<\/p>/);
 assert.match(html,/VNV333Ticker\.mount\(\);VNV_HEADER\.mount\(\{"title":"Verve N Veda","subtitle":"","icon":"V","home":"https:\/\/vervenveda\.com\/","actions":\[\]\}\)/);
 assert.match(html,/#vnvTickerAutoPopulate\{top:var\(--vnv-333-ticker-height,33px\)!important\}/);
 assert.match(html,/#vnvHeaderAutoPopulate\{top:var\(--vnv-header-top,66px\)!important\}/);
 assert.ok(!html.includes('top:var(--ticker-height,33px)'));
});
test('landing no longer competes with canonical embedded translator',()=>{
 assert.match(html,/data-arshif-landing-shell="v1"/);
 assert.match(js,/function position\(\)\{if\(document.body\?\.hasAttribute\("data-arshif-landing-shell"\)\)return;/);
 assert.equal((core.match(/body\[data-arshif-core\]:not\(\[data-arshif-landing-shell\]\) #vnvHeaderAutoPopulate/g)||[]).length,5);
 assert.ok(!css.includes('grid-template-columns:minmax(0,1fr) 44px'));
});
test('palette, readable controls, and existing translation markers',()=>{
 for(const color of ['#f4f0e7','#fffefa','#243038'])assert.ok(css.includes(color));
 assert.match(css,/-webkit-text-fill-color:var\(--arshif-shell-charcoal\)!important/);
 assert.match(css,/font:400 18px\/1\.7/);
 assert.equal((html.match(/data-i18n-public data-i18n-domain="research"/g)||[]).length,38);
 assert.match(html,/<form id="ad-search-form" data-i18n-ignore data-i18n-no-online>/);
});

test('approved cream and catalogue presentation preserve live and withheld resources',()=>{
 assert.match(css,/--arshif-shell-cream:#fffefa;/);
 assert.match(css,/nth-last-child\(1 of :not\(\[hidden\]\)\)/);
 assert.match(css,/\[hidden\]\{display:none!important\}/);
 for(const id of ['hallGrid','matrixGrid','researchGrid','networkGrid','futureGrid','ad-directory','ad-complete-registry'])assert.ok(html.includes('id="'+id+'"'));
 assert.match(css, /font:400 18px\/1\.7/);
});
