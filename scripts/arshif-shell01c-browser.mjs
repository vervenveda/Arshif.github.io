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
assets.set('/assets/arshif-halls-shell-v1.css',read('assets/arshif-halls-shell-v1.css'));
const script=String.raw`
window.addEventListener('load',async()=>{
 const checks={},metrics={};try{
 const deadline=performance.now()+8000;
 const ready=()=>document.querySelector('#hallGrid .hall,#bookGrid .book')&&
  (document.body.dataset.arshifHallsShell!=='directory'||(document.getElementById('vnv-language-switch')&&document.getElementById('vnvClassToolsToggle')&&document.getElementById('vnvEcosystemDockToggle')));
 while(!ready()){if(performance.now()>deadline)throw Error('component readiness timeout');await new Promise(r=>setTimeout(r,25))}
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const dir=document.body.dataset.arshifHallsShell==='directory',id=x=>document.getElementById(x),rect=e=>e.getBoundingClientRect(),eq=(a,b)=>Math.abs(a-b)<2;
 const grid=id(dir?'hallGrid':'bookGrid'),selector=dir?'.hall':'.book';
 const cards=[...grid.querySelectorAll(selector)],visible=()=>[...grid.querySelectorAll(selector)].filter(e=>!e.hidden&&getComputedStyle(e).display!=='none');
 checks.realCards=cards.length>0;
 const c=getComputedStyle(cards[0]),p=getComputedStyle(cards[0].querySelector(dir?'p':'.note'));
 checks.palette=c.backgroundColor==='rgb(255, 254, 250)'&&getComputedStyle(document.body).backgroundColor==='rgb(244, 240, 231)'&&getComputedStyle(document.querySelector('.hero')).backgroundColor==='rgb(36, 48, 56)';
 checks.reading=p.fontSize==='18px'&&p.color==='rgb(36, 48, 56)'&&p.textAlign==='left';
 metrics.cardBackground=c.backgroundColor;metrics.font=p.fontSize;
 checks.viewport=innerWidth===Number(new URLSearchParams(location.search).get('width'));
 const before=visible().length;
 const search=id('search');search.value='zzzz-no-match-fixture';search.dispatchEvent(new Event('input',{bubbles:true}));checks.search=visible().length===0;
 search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));checks.restore=visible().length===before;
 const filter=[...id(dir?'filters':'search').parentElement.querySelectorAll(dir?'[data-category]':'[data-filter]')][1]||document.querySelectorAll('[data-filter]')[1];
 if(filter){filter.click();checks.filter=visible().length>0&&visible().length<before;document.querySelector(dir?'[data-category]':'[data-filter="all"]').click()}else checks.filter=false;
 checks.noOverflow=document.documentElement.scrollWidth<=innerWidth+2;
 if(dir){
 const t=id('vnv333NetworkTicker'),a=id('vnvTickerAutoPopulate'),h=id('vnvHeaderAutoPopulate'),l=id('vnv-language-switch');
 checks.stack=t.nextElementSibling===a&&a.nextElementSibling===h&&eq(rect(t).bottom,rect(a).top)&&eq(rect(a).bottom,rect(h).top);
 checks.translator=h.querySelector('[data-vnv-language-slot]').contains(l)&&document.querySelectorAll('#vnv-language-switch').length===1;
 checks.tools=!!id('vnvClassToolsToggle')&&!!id('vnvEcosystemDockToggle');
 checks.legacy=getComputedStyle(document.querySelector('.site-header')).display==='none';
 h.querySelector('.vnv-header-menu-button').click();const overlay=id('vnvEnrichedMenuOverlay');checks.menu=overlay.dataset.open==='true'&&Number(getComputedStyle(overlay).zIndex)>Number(getComputedStyle(t).zIndex);overlay.querySelector('.vnv-menu-close').click();
 const actions=[...document.querySelectorAll('.hero-actions>.btn')].map(rect);checks.symmetry=actions.every(x=>eq(x.width,actions[0].width)&&eq(x.height,actions[0].height));
 checks.privateSearch=search.closest('[data-i18n-no-online]')!==null;
 }else checks.offline=!id('vnvHeaderAutoPopulate')&&!id('vnv-language-switch');
 metrics.cards=before;metrics.width=innerWidth;
 }catch(e){checks.exception=false;metrics.error=String(e)}
 parent.postMessage({type:'arshif-shell01c',kind:document.body.dataset.arshifHallsShell,width:innerWidth,checks,metrics,pass:Object.values(checks).every(Boolean)},location.origin);
});
`;
function fixture(kind){
 let html=read(kind==='directory'?'halls/index.html':'halls/Reading_room_index.html');
 // Local test only: remap shared engine URLs; omit optional sovereign loaders.
 if(kind==='directory'){
 html=html.replace(/<script[^>]*src="[^"]*(?:khaemenes-campus-phrases|khaemenes-interlingual-core|khaemenes-translator-loader)[^"]*"[^>]*><\/script>/g,'');
 html=html.replace(/https:\/\/vervenveda\.com\/assets\/([^"?]+)(?:\?[^"]*)?/g,'/vnv/$1');
 html=html.replace('</head>','<script>window.VNV_TRANSLATION_OFFLINE_ONLY=true;window.fetch=()=>Promise.reject(Error("fixture offline"));<\/script></head>');
 }else{
 // Do not rewrite the production CSP or enable the historically blocked remote toolbar.
 html=html.replace(/<script src="https:\/\/vervenveda\.com\/assets\/vnv-ecosystem-toolbar\.js"><\/script>/,'');
 }
 return html.replace('href="../assets/','href="/assets/').replace('</body>','<script>'+script+'<\/script></body>');
}

// One real-width iframe at a time. The offline Reading Room sends its result by
// same-origin postMessage, not a network request; its CSP remains unchanged.
const cases=['directory','reading-room'].flatMap(kind=>[1280,768,390].map(width=>({kind,width})));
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
 if(busy||e.origin!==location.origin||!frame||e.source!==frame.contentWindow||e.data?.type!=='arshif-shell01c')return;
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
 if(url.pathname==='/directory'||url.pathname==='/reading-room'){
  res.setHeader('Content-Security-Policy',"default-src 'self';script-src 'self' 'unsafe-inline';style-src 'self' 'unsafe-inline';connect-src 'none';img-src 'self' data:;object-src 'none'");
  res.setHeader('Content-Type','text/html');return res.end(fixture(url.pathname.slice(1)));
 }
 if(url.pathname==='/'){res.setHeader('Content-Type','text/html');return res.end(runner)}
 res.writeHead(404);res.end();
});
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);assert.ok(chrome);
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'arshif-shell01c-'));let child,timer,stderr='';
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 const rows=await new Promise((resolve,reject)=>{
  resolveAll=resolve;
  child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--hide-scrollbars','--window-size=1400,1000','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/'],{stdio:['ignore','ignore','pipe']});
  child.stderr.on('data',c=>{stderr=(stderr+c).slice(-2000)});
  child.once('error',reject);child.once('exit',code=>reject(Error('browser exit '+code)));
  timer=setTimeout(()=>reject(Error('receipt timeout '+JSON.stringify(receipts)+' '+stderr)),60000);
 });
 for(const row of rows)console.log('ARSHIF_SHELL01C',JSON.stringify(row));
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
