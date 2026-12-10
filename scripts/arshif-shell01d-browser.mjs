// Full Hall directory and Reading Room HTML with real local filtering engines.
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
const script=String.raw`
window.addEventListener('load',async()=>{
 const checks={},metrics={};const id=x=>document.getElementById(x),rect=e=>e.getBoundingClientRect(),eq=(a,b)=>Math.abs(a-b)<2;
 const world=document.body.dataset.arshifAdvancedShell==='world';
 try{
 const deadline=performance.now()+8000;
 while(!id('vnv-language-switch')||!id('vnvClassToolsToggle')||!id('vnvEcosystemDockToggle')){if(performance.now()>deadline)throw Error('component timeout');await new Promise(r=>setTimeout(r,25))}
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const t=id('vnv333NetworkTicker'),a=id('vnvTickerAutoPopulate'),h=id('vnvHeaderAutoPopulate');
 checks.viewport=innerWidth===Number(new URLSearchParams(location.search).get('width'));
 checks.stack=t.nextElementSibling===a&&a.nextElementSibling===h&&eq(rect(t).bottom,rect(a).top)&&eq(rect(a).bottom,rect(h).top);
 checks.translator=h.querySelector('[data-vnv-language-slot]').contains(id('vnv-language-switch'))&&document.querySelectorAll('#vnv-language-switch').length===1;
 checks.brand=document.querySelector(world?'.hero .eyebrow':'.aph-kicker').textContent==='Verve N Veda';
 checks.tickerLabels=new Set([...a.querySelectorAll('.vnv-ticker-set:first-child a')].map(x=>x.textContent)).size===7;
 checks.noThirdRibbon=!world||getComputedStyle(document.querySelector('body>.ribbon')).display==='none';
 checks.tools=!!id('vnvClassToolsToggle')&&!!id('vnvEcosystemDockToggle');
 h.querySelector('.vnv-header-menu-button').click();const overlay=id('vnvEnrichedMenuOverlay');checks.menu=overlay.dataset.open==='true'&&Number(getComputedStyle(overlay).zIndex)>Number(getComputedStyle(a).zIndex);overlay.querySelector('.vnv-menu-close').click();
 const hero=[...document.querySelectorAll(world?'.hero .hero-actions>.btn':'.aph-hero-actions>.aph-btn')].map(rect);checks.symmetry=hero.every(x=>eq(x.width,hero[0].width)&&eq(x.height,hero[0].height));
 const initial=document.querySelectorAll(world?'#pathGrid .path-card':'#aphCourseGrid .aph-course-card');checks.curriculum=initial.length===(world?6:18);
 const reading=getComputedStyle(initial[0].querySelector(world?'p':'li'));checks.reading=reading.fontSize==='18px'&&reading.textAlign==='left';
 const tab=world?'[data-tab="library"]':'[data-view="archive"]';document.querySelector(tab).click();
 checks.tab=document.querySelector(world?'#library':'#view-archive').classList.contains('active');
 const grid=id(world?'workGrid':'aphCards'),card=world?'.work-card':'.aph-card',count=()=>[...grid.querySelectorAll(card)].filter(e=>!e.hidden&&getComputedStyle(e).display!=='none').length;
 const before=count();metrics.cards=before;checks.archive=world?before===80:before>0;
 const search=id(world?'search':'aphSearch');search.value='zzzz-no-match-fixture';search.dispatchEvent(new Event('input',{bubbles:true}));checks.search=count()===0&&(!world||id('visibleCount').textContent==='0');
 search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));checks.restore=count()===before&&(!world||Number(id('visibleCount').textContent)===before);
 grid.querySelector('[data-open]').click();
 const d=id('dossier');checks.dossier=world?d.classList.contains('open'):id('dossierBackdrop').classList.contains('show');
 checks.dossierLayer=Number(getComputedStyle(world?d:id('dossierBackdrop')).zIndex)>Number(getComputedStyle(a).zIndex);
 checks.private=d.closest('[data-i18n-no-online]')!==null&&search.closest('[data-i18n-no-online]')!==null;
 const note=id(world?'notes':'noteArea'),sample='isolated synthetic note fixture';note.value=sample;
 if(world){note.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,300))}else id('saveNote').click();
 id('closeDossier').click();grid.querySelector('[data-open]').click();
 checks.notePersistence=id(world?'notes':'noteArea').value===sample;
 if(world){note.value='';id('clearNotes').click()}else{id('noteArea').value='';id('saveNote').click()}
 id('closeDossier').click();
 document.querySelector(world?'[data-tab="curriculum"]':'[data-view="course"]').click();
 checks.modules=document.querySelectorAll(world?'#moduleGrid .module':'#aphModules .aph-module').length===(world?33:40);
 document.querySelector(world?'[data-tab="portfolio"]':'[data-view="progress"]').click();
 checks.progress=document.querySelector(world?'#portfolio':'#view-progress').classList.contains('active');
 checks.noOverflow=document.documentElement.scrollWidth<=innerWidth+2;
 metrics.width=innerWidth;
 }catch(e){checks.exception=false;metrics.error=String(e)}
 parent.postMessage({type:'arshif-shell01d',kind:document.body.dataset.arshifAdvancedShell,width:innerWidth,checks,metrics,pass:Object.values(checks).every(Boolean)},location.origin);
});
`;
function fixture(kind){
 let html=read(kind==='world'?'halls/literacy-world-classics/index.html':'halls/literacy-poetry-9th-university/index.html');
 html=html.replace(/<script[^>]*src="[^"]*(?:khaemenes-campus-phrases|khaemenes-interlingual-core|khaemenes-translator-loader)[^"]*"[^>]*><\/script>/g,'');
 html=html.replace(/https:\/\/vervenveda\.com\/assets\/([^"?]+)(?:\?[^"]*)?/g,'/vnv/$1');
 html=html.replace('</head>','<script>window.VNV_TRANSLATION_OFFLINE_ONLY=true;window.fetch=()=>Promise.reject(Error("fixture offline"));<\/script></head>');
 return html.replace('href="../../assets/','href="/assets/').replace('</body>','<script>'+script+'<\/script></body>');
}
// One real-width iframe at a time. The offline Reading Room sends its result by
// same-origin postMessage, not a network request; its CSP remains unchanged.
const cases=['world','poetry'].flatMap(kind=>[1280,768,390].map(width=>({kind,width})));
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
 if(busy||e.origin!==location.origin||!frame||e.source!==frame.contentWindow||e.data?.type!=='arshif-shell01d')return;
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
 if(url.pathname==='/world'||url.pathname==='/poetry'){
  res.setHeader('Content-Security-Policy',"default-src 'self';script-src 'self' 'unsafe-inline';style-src 'self' 'unsafe-inline';connect-src 'none';img-src 'self' data:;object-src 'none'");
  res.setHeader('Content-Type','text/html');return res.end(fixture(url.pathname.slice(1)));
 }
 if(url.pathname==='/'){res.setHeader('Content-Type','text/html');return res.end(runner)}
 res.writeHead(404);res.end();
});
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);assert.ok(chrome);
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'arshif-shell01d-'));let child,timer,stderr='';
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 const rows=await new Promise((resolve,reject)=>{
  resolveAll=resolve;
  child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--hide-scrollbars','--window-size=1400,1000','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/'],{stdio:['ignore','ignore','pipe']});
  child.stderr.on('data',c=>{stderr=(stderr+c).slice(-2000)});
  child.once('error',reject);child.once('exit',code=>reject(Error('browser exit '+code)));
  timer=setTimeout(()=>reject(Error('receipt timeout '+JSON.stringify(receipts)+' '+stderr)),60000);
 });
 for(const row of rows)console.log('ARSHIF_SHELL01D',JSON.stringify(row));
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
