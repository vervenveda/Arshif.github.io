// Isolated actual landing markup/styles, canonical chrome and local accessory placement.
// No live translation providers, archive data, user records, or external links contacted.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
const root=new URL('../',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,root),'utf8');
const html=read('index.html');
const shared=['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-language.js','vnv-external-landing.css','vnv-core-toolbar-pilot.css'];
const assets=new Map(shared.map(n=>['/vnv/'+n,read('vnv-reference/assets/'+n)]));
for(const n of ['arshif-core.css','arshif-landing-shell-v1.css','arshif-core.js'])assets.set('/assets/'+n,read('assets/'+n));
const styles=[...html.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)].map(m=>m[0]).join('\n');
const links=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m=>'<link rel="stylesheet" href="'+m[1].replace('https://vervenveda.com/assets/','/vnv/').replace(/^\.\//,'/')+'">').join('');
// Preserve actual head order for local cascade; append actual late ticker/visibility blocks.
const head=html.slice(html.indexOf('<head>')+6,html.indexOf('</head>')).replace(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*>/gi,'').replace(/https:\/\/vervenveda\.com\/assets\/([^"]+\.css)/g,'/vnv/$1').replace(/href="\.\/assets\//g,'href="/assets/').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
assert.ok(head.includes('arshif-landing-shell-v1.css'));
const body=html.match(/<body\b[^>]*>/)[0];
const crumb=html.match(/<nav class="ac-crumb"[\s\S]*?<\/nav>/)[0];
const hero=html.match(/<section class="hero arshif-canonical-hero"[\s\S]*?<\/section>/)[0];
const about=html.match(/<section class="section arshif-about"[\s\S]*?<\/section>/)[0];
const dialog=html.match(/<dialog class="ac-dialog" id="acFeatureDialog"[\s\S]*?<\/dialog>/)[0];
const tickerStyle=html.match(/<style id="arshif-canonical-dual-ticker-stack">[\s\S]*?<\/style>/)[0];
const auto=html.match(/<script>VNV_TICKER\.autoPopulate[\s\S]*?<\/script>/)[0];
const mount=html.match(/<script>VNV333Ticker\.mount[\s\S]*?<\/script>/)[0];
const fullMain=html.slice(html.indexOf('<main id="main-content">'),html.indexOf('</main>')+7);
const footer=html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)[0];
const widths=[1280,768,390];
const fixture='<!doctype html><html lang="en"><head>'+head+'</head>'+body+crumb+fullMain+footer+tickerStyle+
'<script>window.VNV_TRANSLATION_OFFLINE_ONLY=true;window.fetch=()=>Promise.reject(Error("fixture network blocked"));<\/script>'+
'<script src="/vnv/vnv-header-autopopulate.js"><\/script><script src="/vnv/vnv-333-ticker.js"><\/script><script src="/vnv/vnv-ticker-autopopulate.js"><\/script>'+auto+mount+
'<script src="/vnv/vnv-language.js" defer><\/script><script src="/assets/arshif-core.js"><\/script>'+
'<script>'+String.raw`
window.addEventListener('load',async()=>{
 const id=s=>document.getElementById(s),rect=e=>e.getBoundingClientRect(),eq=(a,b)=>Math.abs(a-b)<2;
 const checks={};let metrics={};
 try{
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const t=id('vnv333NetworkTicker'),a=id('vnvTickerAutoPopulate'),h=id('vnvHeaderAutoPopulate'),l=id('vnv-language-switch'),slot=h.querySelector('[data-vnv-language-slot]'),crumb=document.querySelector('.ac-crumb');
  const hr=rect(h),tr=rect(t),ar=rect(a),lr=rect(l),cr=rect(crumb);
  checks.order=t.nextElementSibling===a&&a.nextElementSibling===h&&h.nextElementSibling===crumb;
  checks.contiguous=eq(tr.bottom,ar.top)&&eq(ar.bottom,hr.top);
  checks.translator=slot.contains(l)&&document.querySelectorAll('#vnv-language-switch').length===1&&lr.top>=hr.top-1&&lr.bottom<=hr.bottom+1;
  checks.brand=h.querySelector('.vnv-header-title').textContent==='Verve N Veda'&&h.querySelector('.vnv-header-home').href==='https://vervenveda.com/'&&document.querySelector('.arshif-academy-label').textContent==='Verve N Veda';
  checks.breadcrumb=eq(cr.top,hr.bottom);
  const links=[...document.querySelectorAll('.arshif-access-actions > a')];
  const colors=links.map(e=>{const s=getComputedStyle(e);return {text:s.webkitTextFillColor,bg:s.backgroundColor,opacity:s.opacity,w:rect(e).width,h:rect(e).height}});
  checks.access=links.length===3&&colors.every(c=>c.text==='rgb(36, 48, 56)'&&c.bg==='rgb(255, 254, 250)'&&c.opacity==='1'&&eq(c.w,colors[0].w)&&eq(c.h,colors[0].h));
  const about=getComputedStyle(document.querySelector('.arshif-about .section-copy'));
  checks.reading=about.fontSize==='18px'&&about.textAlign==='left'&&about.color==='rgb(36, 48, 56)';
  checks.palette=getComputedStyle(document.body).backgroundColor==='rgb(244, 240, 231)'&&getComputedStyle(document.querySelector('.arshif-canonical-hero')).backgroundColor==='rgb(36, 48, 56)'&&getComputedStyle(document.querySelector('.arshif-about')).backgroundColor==='rgb(255, 254, 250)';

  const registry=id('ad-complete-registry');registry.open=true;
  const halls=id('arshifHallsDisclosure');halls.open=true;
  const cardMarkup='<h3>Fixture resource</h3><p class="hall-description">Representative archive description for reading comfort.</p><div class="card-actions"><a class="enter-link" href="#fixture">Open</a><button class="details-button">Research Scope</button></div>';
  const grid=id('hallGrid');
  for(let i=0;i<3;i++){const card=document.createElement('article');card.className='hall-card';card.innerHTML=cardMarkup;grid.append(card)}
  const cards=[...grid.children],cardStyle=getComputedStyle(cards[0]),desc=getComputedStyle(cards[0].querySelector('.hall-description'));
  checks.bodyCards=cardStyle.backgroundColor==='rgb(255, 254, 250)'&&desc.color==='rgb(36, 48, 56)'&&desc.fontSize==='18px'&&desc.textAlign==='left';
  const actions=[...cards[0].querySelectorAll('.card-actions > *')].map(rect);
  checks.actionSymmetry=eq(actions[0].width,actions[1].width)&&eq(actions[0].height,actions[1].height);
  const gr=rect(grid),last=rect(cards[2]);checks.oddCentered=eq(last.left+last.width/2,gr.left+gr.width/2);
  cards[1].hidden=true;checks.filteredHidden=getComputedStyle(cards[1]).display==='none';
  cards[1].hidden=false;
  const summary=getComputedStyle(halls.querySelector('summary'));
  checks.accordionContrast=summary.backgroundColor==='rgb(36, 48, 56)'&&summary.color==='rgb(255, 254, 250)';
  const foot=getComputedStyle(document.querySelector('.site-footer'));checks.footer=foot.backgroundColor==='rgb(36, 48, 56)'&&getComputedStyle(document.querySelector('.footer-copy')).color==='rgb(255, 254, 250)';
  registry.open=false;
  checks.noOverflow=document.documentElement.scrollWidth<=innerWidth+2;
  h.querySelector('.vnv-header-menu-button').click();
  const overlay=id('vnvEnrichedMenuOverlay');
  checks.menu=overlay.dataset.open==='true'&&Number(getComputedStyle(overlay).zIndex)>Math.max(Number(getComputedStyle(t).zIndex),Number(getComputedStyle(a).zIndex));
  overlay.querySelector('.vnv-menu-close').click();
  checks.close=overlay.dataset.open==='false';
  document.querySelector('[data-ac-feature]').click();checks.feature=id('acFeatureDialog').open;id('acFeatureDialog').querySelector('[data-ac-close]').click();
  metrics={cardReading:{bg:cardStyle.backgroundColor,color:desc.color,fontSize:desc.fontSize,textAlign:desc.textAlign},tickerGap:ar.top-tr.bottom,headerGap:hr.top-ar.bottom,translator:{top:lr.top,bottom:lr.bottom},header:{top:hr.top,bottom:hr.bottom},colors,bodyWidth:document.documentElement.scrollWidth};
 }catch(e){checks.exception=false;metrics.error=String(e)}
 const xhr=new XMLHttpRequest();xhr.open('POST','/receipt');xhr.setRequestHeader('Content-Type','application/json');xhr.send(JSON.stringify({width:innerWidth,checks,metrics,pass:Object.values(checks).every(Boolean)}));
});
`+'</script></body></html>';
let resolveAll;const receipts=[];
const server=http.createServer((req,res)=>{
 if(req.method==='POST'&&req.url==='/receipt'){let d='';req.on('data',c=>{d+=c;if(d.length>16000)req.destroy()});req.on('end',()=>{try{receipts.push(JSON.parse(d));res.writeHead(204);res.end();if(receipts.length===widths.length)resolveAll?.(receipts)}catch{res.writeHead(400);res.end()}});return}
 if(assets.has(req.url)){res.setHeader('Content-Type',req.url.endsWith('.css')?'text/css':'application/javascript');return res.end(assets.get(req.url))}
 if(req.url.startsWith('/fixture?')){res.setHeader('Content-Security-Policy',"default-src 'none';script-src 'self' 'unsafe-inline';style-src 'self' 'unsafe-inline';connect-src 'self';img-src 'self' data:");res.setHeader('Content-Type','text/html');return res.end(fixture)}
 if(req.url==='/'){res.setHeader('Content-Type','text/html');return res.end('<!doctype html><html><body style="margin:0">'+widths.map(w=>'<iframe title="'+w+'" style="display:block;width:'+w+'px;height:800px;border:0" src="/fixture?'+w+'"></iframe>').join('')+'</body></html>')}
 res.writeHead(404);res.end();
});
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);assert.ok(chrome,'Chrome required');
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'arshif-shell-'));let child,timer,stderr='';
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 const rows=await new Promise((resolve,reject)=>{resolveAll=resolve;child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--window-size=1400,1000','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/'],{stdio:['ignore','ignore','pipe']});child.stderr.on('data',c=>{stderr=(stderr+c).slice(-2000)});child.once('error',reject);child.once('exit',code=>reject(Error('browser exit '+code)));timer=setTimeout(()=>reject(Error('receipt timeout '+stderr)),35000)});
 for(const row of rows)console.log('ARSHIF_SHELL01A_BROWSER',JSON.stringify(row));
 assert.deepEqual(rows.map(r=>r.width).sort((a,b)=>a-b),widths.slice().sort((a,b)=>a-b));assert.ok(rows.every(r=>r.pass),'landing shell fixture failed');
}finally{clearTimeout(timer);if(child&&child.exitCode===null&&child.signalCode===null){const stop=new Promise(r=>child.once('exit',r));child.kill('SIGKILL');await stop}server.close();try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}}
