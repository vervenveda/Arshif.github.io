// Vault and Bible & History: real local study engines, blocked network, exact viewport receipts.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,root),'utf8');
const shared=['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-language.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js','vnv-core-toolbar-pilot.css'];
const assets=new Map(shared.map(n=>['/vnv/'+n,read('vnv-reference/assets/'+n)]));
assets.set('/assets/arshif-advanced-hall-shell-v1.css',read('assets/arshif-advanced-hall-shell-v1.css'));
assets.set('/assets/arshif-vault-history-profile-v1.css',read('assets/arshif-vault-history-profile-v1.css'));
const script=String.raw`
window.addEventListener('load',async()=>{
 const checks={},metrics={};const id=x=>document.getElementById(x),rect=e=>e.getBoundingClientRect(),eq=(a,b)=>Math.abs(a-b)<2;
 const vault=document.body.dataset.arshifAdvancedShell==='vault';
 try{
 const deadline=performance.now()+8000;
 while(!id('vnv-language-switch')||!id('vnvClassToolsToggle')||!id('vnvEcosystemDockToggle')){if(performance.now()>deadline)throw Error('component timeout');await new Promise(r=>setTimeout(r,25))}
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const t=id('vnv333NetworkTicker'),a=id('vnvTickerAutoPopulate'),h=id('vnvHeaderAutoPopulate');
 checks.viewport=innerWidth===Number(new URLSearchParams(location.search).get('width'));
 checks.stack=t.nextElementSibling===a&&a.nextElementSibling===h&&eq(rect(t).bottom,rect(a).top)&&eq(rect(a).bottom,rect(h).top);
 checks.translator=h.querySelector('[data-vnv-language-slot]').contains(id('vnv-language-switch'))&&document.querySelectorAll('#vnv-language-switch').length===1;
 checks.brand=document.querySelector('.hero .eyebrow').textContent==='Verve N Veda';
 checks.tickerLabels=new Set([...a.querySelectorAll('.vnv-ticker-set:first-child a')].map(x=>x.textContent)).size===7;
 checks.tools=!!id('vnvClassToolsToggle')&&!!id('vnvEcosystemDockToggle');
 const lt=rect(id('vnvClassToolsToggle')),rt=rect(id('vnvEcosystemDockToggle'));checks.toolbarSymmetry=eq(lt.width,rt.width)&&eq(lt.height,rt.height);
 h.querySelector('.vnv-header-menu-button').click();const menu=id('vnvEnrichedMenuOverlay');checks.menu=menu.dataset.open==='true'&&Number(getComputedStyle(menu).zIndex)>Number(getComputedStyle(a).zIndex);menu.querySelector('.vnv-menu-close').click();
 const hero=[...document.querySelectorAll('.hero :is(.hero-actions,.actions)>.btn')].map(rect);checks.symmetry=hero.length===4&&hero.every(x=>eq(x.width,hero[0].width)&&eq(x.height,hero[0].height));
 const initial=document.querySelectorAll('#courseGrid .course');checks.curriculum=initial.length===18;
 const reading=getComputedStyle(initial[0].querySelector('li'));checks.reading=reading.fontSize==='18px'&&reading.textAlign==='left';
 if(vault){
 document.querySelector('[data-view="register"]').click();checks.tab=id('view-register').classList.contains('active');
 const grid=id('cards'),count=()=>grid.querySelectorAll('.card').length,before=count();metrics.cards=before;checks.archive=before===10;
 const search=id('search');search.value='zzzz-no-match-fixture';search.dispatchEvent(new Event('input',{bubbles:true}));checks.search=count()===0;
 search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));checks.restore=count()===before;
 grid.querySelector('[data-open]').click();const d=id('overlay');checks.dossier=d.classList.contains('show');
 checks.dossierLayer=Number(getComputedStyle(d).zIndex)>Number(getComputedStyle(a).zIndex);
 checks.private=d.closest('[data-i18n-no-online]')!==null&&search.closest('[data-i18n-no-online]')!==null;
 const note=()=>d.querySelector('.dossier-note'),save=()=>d.querySelector('.save-note').click(),sample='isolated synthetic research note';
 note().value=sample;save();id('closeDossier').click();grid.querySelector('[data-open]').click();checks.notePersistence=note().value===sample;note().value='';save();id('closeDossier').click();
 checks.memory=document.querySelector('.memory-line').textContent.includes('not to turn absence into certainty');
 document.querySelector('[data-view="journal"]').click();const j=id('journal');j.value='synthetic journal';j.dispatchEvent(new Event('input',{bubbles:true}));checks.journal=localStorage.getItem('arshifPalimpsestVault.v2.journal').includes(j.value);j.value='';j.dispatchEvent(new Event('input',{bubbles:true}));
 }else{
 checks.posture=document.querySelector('.posture').textContent.includes('what external evidence directly attests')&&document.querySelector('.posture').hasAttribute('data-i18n-no-online');
 document.querySelector('[data-view="core"]').click();checks.tab=id('view-core').classList.contains('active');
 const weeks=[...id('weekGrid').querySelectorAll('[data-week]')];checks.weeks=weeks.length===12;metrics.weeks=weeks.length;
 let questions=0;for(const week of weeks){const n=week.dataset.week;id('weekGrid').querySelector('[data-week="'+n+'"]').click();questions+=id('corePanel').querySelectorAll('.quiz .q').length}checks.questions=questions===60;metrics.questions=questions;
 id('weekGrid').querySelector('[data-week="1"]').click();const note=id('noteObserve'),sample='isolated synthetic observation';note.value=sample;note.dispatchEvent(new Event('input',{bubbles:true}));
 id('weekGrid').querySelector('[data-week="2"]').click();id('weekGrid').querySelector('[data-week="1"]').click();checks.notePersistence=id('noteObserve').value===sample;id('noteObserve').value='';id('noteObserve').dispatchEvent(new Event('input',{bubbles:true}));
 const first=id('corePanel').querySelector('input[data-answer]');first.click();id('corePanel').querySelector('[data-grade-quiz]').click();checks.quiz=id('coreScore').textContent!=='Auto-score: —';
 id('corePanel').querySelector('[data-timer-start]').click();await new Promise(r=>setTimeout(r,1250));id('corePanel').querySelector('[data-timer-pause]').click();checks.timer=id('timerDisplay').textContent!=='00:00';id('corePanel').querySelector('[data-timer-reset]').click();checks.timerReset=id('timerDisplay').textContent==='00:00';
 checks.private=id('corePanel').closest('[data-i18n-no-online]')!==null;
 document.querySelector('[data-view="notebook"]').click();const j=id('researchNotebook');j.value='synthetic notebook';j.dispatchEvent(new Event('input',{bubbles:true}));checks.journal=JSON.parse(localStorage.getItem('khaemenes_bible_history_portal_v1')).researchNotebook===j.value;j.value='';j.dispatchEvent(new Event('input',{bubbles:true}));
 }
 document.querySelector('[data-view="modules"]').click();checks.modules=document.querySelectorAll('#modules .module').length===33;
 document.querySelector('[data-view="progress"]').click();checks.progress=id('view-progress').classList.contains('active');
 checks.noOverflow=document.documentElement.scrollWidth<=innerWidth+2;
 metrics.width=innerWidth;
 }catch(e){checks.exception=false;metrics.error=String(e)}
 parent.postMessage({type:'arshif-shell01g',kind:document.body.dataset.arshifAdvancedShell,width:innerWidth,checks,metrics,pass:Object.values(checks).every(Boolean)},location.origin);
});
`;
function fixture(kind){
 let html=read(kind==='vault'?'halls/literacy-lost-books/index.html':'halls/historical-biblical-parallels/index.html');
 html=html.replace(/<script[^>]*src="[^"]*(?:khaemenes-campus-phrases|khaemenes-interlingual-core|khaemenes-translator-loader)[^"]*"[^>]*><\/script>/g,'');
 html=html.replace(/https:\/\/vervenveda\.com\/assets\/([^"?]+)(?:\?[^"]*)?/g,'/vnv/$1');
 html=html.replace('</head>','<script>window.VNV_TRANSLATION_OFFLINE_ONLY=true;window.fetch=()=>Promise.reject(Error("fixture offline"));<\/script></head>');
 return html.replaceAll('href="../../assets/','href="/assets/').replace('</body>','<script>'+script+'<\/script></body>');
}
// One real-width iframe at a time. The offline Reading Room sends its result by
// same-origin postMessage, not a network request; its CSP remains unchanged.
const cases=['vault','bible-history'].flatMap(kind=>[1280,768,390].map(width=>({kind,width})));
const runner='<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><script>'+
'const cases='+JSON.stringify(cases)+';'+String.raw`
let i=0,frame=null,busy=false;
function next(){
 if(frame)frame.remove();
 if(i===cases.length)return;
 const c=cases[i];
 frame=document.createElement('iframe');
 frame.title=c.kind+' '+c.width;
 frame.style.cssText='display:block;border:0;width:'+c.width+'px;height:900px';
 frame.src='/'+c.kind+'?width='+c.width;
 document.body.append(frame);
}
window.addEventListener('message',async e=>{
 if(busy||e.origin!==location.origin||!frame||e.source!==frame.contentWindow||e.data?.type!=='arshif-shell01g')return;
 busy=true;
 const c=cases[i],row={...e.data,expected:c};
 const response=await fetch('/receipt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row)});
 if(!response.ok)throw Error('receipt rejected');
 i++;busy=false;next();
});
next();
`+'</script></body></html>';
let resolveAll;const receipts=[];
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(req.method==='POST'&&url.pathname==='/receipt'){
  let d='';req.on('data',c=>{d+=c;if(d.length>16000)req.destroy()});
  req.on('end',()=>{try{
   const row=JSON.parse(d);receipts.push(row);res.writeHead(204);res.end();
   if(receipts.length===cases.length)resolveAll?.(receipts);
  }catch{res.writeHead(400);res.end()}});return;
 }
 if(assets.has(url.pathname)){res.setHeader('Content-Type',url.pathname.endsWith('.css')?'text/css':'application/javascript');return res.end(assets.get(url.pathname))}
 if(url.pathname==='/vault'||url.pathname==='/bible-history'){
  res.setHeader('Content-Security-Policy',"default-src 'self';script-src 'self' 'unsafe-inline';style-src 'self' 'unsafe-inline';connect-src 'none';img-src 'self' data:;object-src 'none'");
  res.setHeader('Content-Type','text/html');return res.end(fixture(url.pathname.slice(1)));
 }
 if(url.pathname==='/'){res.setHeader('Content-Type','text/html');return res.end(runner)}
 res.writeHead(404);res.end();
});
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);assert.ok(chrome);
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'arshif-shell01g-'));let child,timer,stderr='';
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 const rows=await new Promise((resolve,reject)=>{
  resolveAll=resolve;
  child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--hide-scrollbars','--window-size=1400,1000','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/'],{stdio:['ignore','ignore','pipe']});
  child.stderr.on('data',c=>{stderr=(stderr+c).slice(-2000)});
  child.once('error',reject);child.once('exit',code=>reject(Error('browser exit '+code)));
  timer=setTimeout(()=>reject(Error('receipt timeout '+JSON.stringify(receipts)+' '+stderr)),60000);
 });
 for(const row of rows)console.log('ARSHIF_SHELL01G',JSON.stringify(row));
 assert.equal(rows.length,cases.length);
 for(const [i,row] of rows.entries()){
  assert.equal(row.kind,cases[i].kind);
  assert.equal(row.width,cases[i].width);
  assert.ok(row.pass,JSON.stringify(row));
 }
}finally{
 clearTimeout(timer);
 if(child&&child.exitCode===null&&child.signalCode===null){const stop=new Promise(r=>child.once('exit',r));child.kill('SIGKILL');await stop}
 server.close();try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}
}
