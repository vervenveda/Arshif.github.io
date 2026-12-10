// Isolated translation acceptance using pinned canonical RC12; no live provider traffic.
import http from 'node:http';
import fs from 'node:fs';
import {spawn,spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const source=fs.readFileSync(new URL('../vnv-reference/assets/vnv-language.js',import.meta.url),'utf8');
const release=source.match(/const RELEASE="([^"]+)"/)?.[1];
assert.ok(release&&html.includes('vnv-language.js?v='+release));
const phrases=['A living archive built for careful study.','Discover twelve planned collection pathways, with their existing status and descriptions preserved.'];
const pairs=['Contrôle de lecture fictif','Contrôle de collection fictif'];
const selected=phrases.map(p=>{const matches=[...html.matchAll(/<([a-z][a-z0-9]*)\b([^>]*data-i18n-public[^>]*)>([^<]+)<\/\1>/gi)].filter(m=>m[3].trim()===p);assert.equal(matches.length,1,p);return matches[0][0]});
const fixture=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'"></head><body>
<header id="vnvHeaderAutoPopulate"><div data-vnv-language-slot data-vnv-compact-translation data-i18n-ignore></div></header>
<main><section id="public">${selected.join('')}</section>
<form id="ad-search-form" data-i18n-ignore data-i18n-no-online><input id="query" value="synthetic private query"><span id="private" data-i18n-public data-i18n-domain="research">A living archive built for careful study.</span></form>
<p id="unmarked">Discover twelve planned collection pathways, with their existing status and descriptions preserved.</p></main>
<script>
window.VNV_TRANSLATION_OFFLINE_ONLY=true;
Object.defineProperty(window,'Translator',{value:undefined,configurable:true});
let calls=0;window.fetch=()=>{calls++;return Promise.reject(Error('blocked'))};
const texts=${JSON.stringify(phrases)},translations=${JSON.stringify(pairs)};
localStorage.setItem('vnv_translated_phrases_v2',JSON.stringify(Object.fromEntries(texts.map((x,i)=>['fr|'+x,translations[i]]))));
</script><script src="/engine.js" defer></script>
<script>
window.addEventListener('load',async()=>{
 const checks={};
 try{
  const api=window.VNVLanguage,els=[...document.querySelectorAll('#public [data-i18n-public]')],query=document.getElementById('query'),legacy=localStorage.getItem('vnv_translated_phrases_v2');
  api.setLanguage('en');api.setLanguage('fr');
  checks.publicTranslation=els.every((e,i)=>e.textContent.trim()===translations[i]);
  checks.privateExcluded=document.getElementById('private').textContent===texts[0]&&query.value==='synthetic private query';
  checks.unmarkedExcluded=document.getElementById('unmarked').textContent===texts[1];
  checks.headerMount=document.querySelectorAll('#vnvHeaderAutoPopulate [data-vnv-language-slot] #vnv-language-switch').length===1;
  api.setLanguage('ar');checks.rtl=document.documentElement.dir==='rtl';
  api.setLanguage('en');checks.restore=els.every((e,i)=>e.textContent.trim()===texts[i])&&document.documentElement.dir==='ltr';
  await Promise.resolve();
  checks.legacyUnchanged=legacy===localStorage.getItem('vnv_translated_phrases_v2');
  checks.noSyntheticRetention=!JSON.stringify(JSON.parse(localStorage.getItem('vnv_page_dictionary_candidates_v1')||'{}')).includes(translations[0])&&!JSON.stringify(JSON.parse(localStorage.getItem('vnv_page_dictionary_candidates_v1')||'{}')).includes(translations[1]);
  checks.noNetwork=calls===0;
 }catch(e){checks.exception=false;document.body.dataset.error=String(e)}
 document.body.dataset.details=JSON.stringify(checks);
 document.body.dataset.acceptance=Object.values(checks).every(Boolean)?'PASS':'FAIL';
});
</script></body></html>`;
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);
assert.ok(chrome,'Chrome required');
const server=http.createServer((req,res)=>{if(req.url==='/engine.js'){res.setHeader('Content-Type','text/javascript');res.end(source)}else if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end(fixture)}else{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 const result=await new Promise((resolve,reject)=>{let out='',err='';const child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--virtual-time-budget=5000','--dump-dom','http://127.0.0.1:'+server.address().port+'/']);const timer=setTimeout(()=>child.kill('SIGKILL'),25000);child.stdout.on('data',x=>out+=x);child.stderr.on('data',x=>err+=x);child.on('error',e=>{clearTimeout(timer);reject(e)});child.on('close',status=>{clearTimeout(timer);resolve({status,out,err})})});
 console.log('ARSHIF_TR06_BROWSER',release,result.out.match(/data-details="([^"]+)"/)?.[1]);
 if(result.status!==0||!result.out.includes('data-acceptance="PASS"')){console.error(result.out.slice(-3000),result.err.slice(-1000));process.exitCode=1}
}finally{server.close()}
