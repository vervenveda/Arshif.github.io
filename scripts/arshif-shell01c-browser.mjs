// Full Hall directory and Reading Room HTML with real local filtering engines.
import http from 'node:http';
import fs from 'node:fs';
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
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const dir=document.body.dataset.arshifHallsShell==='directory',id=x=>document.getElementById(x),rect=e=>e.getBoundingClientRect(),eq=(a,b)=>Math.abs(a-b)<2;
 const grid=id(dir?'hallGrid':'bookGrid'),selector=dir?'.hall':'.book';
 const cards=[...grid.querySelectorAll(selector)],visible=()=>[...grid.querySelectorAll(selector)].filter(e=>!e.hidden&&getComputedStyle(e).display!=='none');
 checks.realCards=cards.length>0;
 const c=getComputedStyle(cards[0]),p=getComputedStyle(cards[0].querySelector(dir?'p':'.note'));
 checks.palette=c.backgroundColor==='rgb(255, 254, 250)'&&getComputedStyle(document.body).backgroundColor==='rgb(244, 240, 231)'&&getComputedStyle(document.querySelector('.hero')).backgroundColor==='rgb(36, 48, 56)';
 checks.reading=p.fontSize==='18px'&&p.color==='rgb(36, 48, 56)'&&p.textAlign==='left';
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
 metrics.cards=before;metrics.width=innerWidth;metrics.cardBackground=c.backgroundColor;metrics.font=p.fontSize;
 }catch(e){checks.exception=false;metrics.error=String(e)}
 document.body.dataset.details=JSON.stringify({checks,metrics});document.body.dataset.acceptance=Object.values(checks).every(Boolean)?'PASS':'FAIL';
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
const server=http.createServer((req,res)=>{
 if(assets.has(req.url)){res.setHeader('Content-Type',req.url.endsWith('.css')?'text/css':'application/javascript');return res.end(assets.get(req.url))}
 if(req.url==='/directory'||req.url==='/reading-room'){res.setHeader('Content-Security-Policy',"default-src 'self';script-src 'self' 'unsafe-inline';style-src 'self' 'unsafe-inline';connect-src 'none';img-src 'self' data:;object-src 'none'");res.setHeader('Content-Type','text/html');return res.end(fixture(req.url.slice(1)))}
 res.writeHead(404);res.end();
});
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);assert.ok(chrome);
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 for(const kind of ['directory','reading-room'])for(const w of [1280,390]){
 const result=await new Promise((resolve,reject)=>{let out='',err='';const child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--hide-scrollbars','--window-size='+w+',900','--virtual-time-budget=5000','--dump-dom','http://127.0.0.1:'+server.address().port+'/'+kind]);const timer=setTimeout(()=>child.kill('SIGKILL'),25000);child.stdout.on('data',x=>out+=x);child.stderr.on('data',x=>err+=x);child.on('error',e=>{clearTimeout(timer);reject(e)});child.on('close',status=>{clearTimeout(timer);resolve({status,out,err})})});
 const receipt=result.out.match(/data-details="([^"]+)"/)?.[1];console.log('ARSHIF_SHELL01C',kind,w,receipt);
 assert.ok(result.status===0&&result.out.includes('data-acceptance="PASS"'),kind+' '+w+' '+receipt+' '+result.err.slice(-500));
 }
}finally{server.close()}
