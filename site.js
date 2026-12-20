(()=>{
const menu=document.querySelector('.menu'),pages=document.querySelector('#pages'),compact=matchMedia('(max-width:820px)');
function toggle(open){
 menu.hidden=!compact.matches;
 menu.setAttribute('aria-expanded',String(open));
 menu.textContent=open?'Close':'Menu';
 pages.hidden=compact.matches&&!open;
}
toggle(false);
menu.onclick=()=>toggle(pages.hidden);
compact.onchange=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&compact.matches&&!pages.hidden){toggle(false);menu.focus()}});
// Enhance the static pages without recreating the interactive widgets.
const main=document.querySelector('main');
const one=(s,root=main)=>root.querySelector(s);
const all=(s,root=main)=>Array.from(root.querySelectorAll(s));
const node=(tag,cls='',html='')=>{const el=document.createElement(tag);el.className=cls;el.innerHTML=html;return el};
const home=one('.hero'),search=one('#search');
const footerLink=label=>Array.from(document.querySelectorAll('footer a')).find(a=>a.textContent.trim()===label).cloneNode(true);
const skills=[
 ['Languages','Java, Go, Python, TypeScript, JavaScript, SQL, C++','limiter','Go middleware'],
 ['Backend','Spring Boot, WebFlux, FastAPI, Node.js, REST APIs','events','Notification engine'],
 ['Real-time & distributed systems','Kafka, Redis, Socket.IO','auction','Live auction'],
 ['Databases','PostgreSQL, MongoDB','events','Event storage'],
 ['Applied AI','LangGraph, OpenAI, Gemini, retrieval-augmented generation, vector databases','reporting','Reporting workflow'],
 ['Infrastructure','Docker, AWS EC2, Jenkins, Linux','bhuvan','Service deployment'],
 ['Testing & delivery','JUnit, Mockito, JMeter, Git, CI/CD','events','API testing'],
 ['Frontend','React, TypeScript, collaborative editing','workspace','Coding workspace']
];
function section(title,url,label){return node('div','section-line','<h2>'+title+'</h2><a href="'+url+'">'+label+' ↗</a>')}
if(home){
 one('h1').innerHTML='Punit Kawadkar<em>Backend &amp; AI Engineer</em>';
 one('.lead').textContent='I build backend systems and AI agents with Java, Go and Python. I shipped six APIs for a temple management platform and built the bidding backend for a live auction with 100+ participants.';
 one('.actions').append(footerLink('GitHub'),footerLink('LinkedIn'));
 one('main > h2').replaceWith(section('Selected work','projects.html','All 18 projects'));
 one('main > a.btn')?.remove();
}

// Short engineering notes sit beside, not inside, the runnable examples.
const notes={
 voice:['Voice control under test','Vosk → scripted plan → browser dispatch',
 'I tested local speech recognition with synthesized English and a closed vocabulary across five concurrent headless Chromium pages on Windows.',
 'The full pipeline completed 27 of 30 sequences. Dispatch took 541 ms at the median and 572 ms at p95, including a 500 ms mock delay. These timings cover dispatch, not a real network call or desktop completion.',
 'A footer intercepted clicks during three scroll-and-find trials. The follow-up test added scroll clearance. A valid target position alone cannot rule out an overlay.'],
 events:['Two consumers, one event','POST /events → Kafka → notification + recommendation consumers',
 'The WebFlux endpoint validates each event and publishes it to user-events. Separate consumers handle delivery and recommendations, so the request need not wait for both.',
 'PostgreSQL stores recommendations. Reads check Redis first and recompute on a miss. The 10-minute cache lifetime reduces repeated work but can leave a recommendation temporarily out of date.',
 'Kafka retries failed processing. Exhausted retries send the event to user-events-dlt for investigation. I used JMeter for concurrent requests and JUnit and Mockito for tests. The demo illustrates behavior, not throughput.'],
 reporting:['From question to report','Question → plan → fetch → aggregate → report',
 'I used LangGraph to coordinate reporting tools behind a FastAPI service on AWS EC2. Separating the query plan from calculation makes it easier to check the numbers.',
 'In the browser example, the regional query groups nine sample rows by region, sums sales and ranks totals. West leads with ₹1,47,000. Open the input table or download the report to check the arithmetic.',
 'The walkthrough uses local calculations and preset questions. It does not send data to an AI service.'],
 workspace:['Inside a shared room','Room → Socket.IO events → connected editors',
 'I combined a React and TypeScript interface with Node.js and Socket.IO so a room can bring editing, chat and a whiteboard together.',
 'A shared connection distributes updates, but delivery alone cannot reconcile overlapping edits. A useful stress test is to reconnect two editors after simultaneous changes and compare both documents. The screenshots show the interface, not a conflict-resolution guarantee.'],
 limiter:['A shared token bucket','Go middleware → atomic Redis update → allow or HTTP 429',
 'Each server needs the same view of a client’s budget. With independent counters, moving between servers can bypass a limit. I used Redis to keep the token count consistent across instances.',
 'An atomic update prevents two requests from spending the last token. The trade-off is a Redis round trip. In the local simulation, reset and send a burst of eight to see five accepted and three limited. This demonstrates the policy, not Redis performance.'],
 auction:['Keeping bids consistent','Bid → budget check → allocation → Socket.IO update',
 'Our five-person team ran a live auction for 100+ participants. I built the bid, budget and allocation APIs and modeled players, squads and bid history in MongoDB.',
 'A stale client can show the wrong balance. The server must validate a bid before announcing it. A concurrency test should submit two final bids together and verify one owner and one debit. The playable version uses fictional players and simulated rivals.'],
 bhuvan:['Donation tracking and bookings','Client dashboard → REST API → donation and receipt records',
 'I shipped six APIs for tracking donations and handling 80G and 10BD receipts. I also automated calendar bookings and WhatsApp and SMS reminders.',
 'Docker health checks help identify an unhealthy service. They cannot confirm whether a reminder reached its recipient. This overview describes my responsibilities without exposing client data.'],
 sutra:['On-device retrieval design','Android files → text extraction → local index → cited passage',
 'The proposed MVP retrieves passages and extracts answers in English, Hindi and Marathi. It can show the source or decline to answer when evidence is weak.',
 'The design considers quantized multilingual-e5-small embeddings with ONNX Runtime Mobile. Device compatibility, memory use and inference speed still need testing. The demo uses sample documents and does not run a trained model.']
};
function engineering(card){
 const [title,flow,...paragraphs]=notes[card.id];
 const details=node('details','study');details.append(node('summary','','Engineering notes'),node('h3','',title),node('div','route',flow));
 paragraphs.forEach(text=>details.append(node('p','',text)));
 card.append(details);
}
function sampleReport(card){
 const rows=all('.inputdata tbody tr',card).map(tr=>Array.from(tr.cells,c=>c.textContent));
 if(!rows.length)return;
 const totals=new Map();
 for(const [,region,sales] of rows)totals.set(region,(totals.get(region)||0)+Number(sales));
 const sorted=[...totals].sort((a,b)=>b[1]-a[1]);
 const money=n=>'₹'+n.toLocaleString('en-IN');
 const table=(headers,data)=>'<table><thead><tr>'+headers.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+data.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Q1 revenue by region · Punit Kawadkar</title><style>body{max-width:680px;margin:5% auto;padding:16px;color:#14283d;font:16px/1.5 system-ui}small{color:#126956}table{width:100%;border-collapse:collapse}td,th{padding:7px;border-bottom:1px solid #cedce2;text-align:left}th{background:#e4f7f3}h1{line-height:1.12}</style><body><small>PUNIT KAWADKAR · AI REPORTING AGENT · SAMPLE DATA</small><h1>Q1 revenue by region</h1><p>'+sorted[0][0]+' led with '+money(sorted[0][1])+', ahead of '+sorted[1][0]+' by '+money(sorted[0][1]-sorted[1][1])+'.</p>'+table(['Region','Q1 sales'],sorted.map(([k,v])=>[k,money(v)]))+'<h2>Source data</h2><p>Sum January through March sales for each region and sort by total. This example uses local calculations on synthetic data.</p>'+table(['Month','Region','Sales (INR)','Orders'],rows)+'</body></html>';
 const a=node('a','','Download sample report (HTML)');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='Punit-Kawadkar-Q1-sample-report.html';one('.preview',card).before(a);
}

function mini(card){
 const demo=one('.preview',card);
 const open=node('button','mini '+card.id+'-mini');open.type='button';
 open.setAttribute('aria-label',one('summary',demo).textContent);
 if(card.id==='workspace')open.innerHTML='<img src="workspace-editor.png" alt="" loading="lazy"><span>Open editor gallery ↗</span>';
 else if(card.id==='voice'){
  const wave=node('span','sound');wave.setAttribute('aria-hidden','true');
  for(let i=0;i<55;i++){const bar=node('i');bar.style.height=(6+37*Math.abs(Math.sin(i*.24)*Math.cos(i*.95)))+'px';wave.append(bar)}
  open.append(wave,node('span','','▶ Recorded demo · 5 browser pages'));
 }else if(card.id==='events')open.innerHTML='<span class="minirow"><b>API</b>→<b>Kafka</b>→<b>Consumers</b></span><span>Run event simulation →</span>';
 else open.innerHTML='<span class="minirow"><b>Plan</b>→<b>Fetch</b>→<b>Analyze</b>→<b>Report</b></span><span>Trace a sample query →</span>';
 open.onclick=()=>{demo.open=true;one('summary',demo).focus({preventScroll:true});demo.scrollIntoView({block:'nearest'})};
 one('h2',card).after(open);
}
const stacks={bhuvan:'REST APIs / Docker',auction:'Socket.IO / MongoDB',sutra:'Android / ONNX Runtime (design)',events:'Java / Spring Boot / WebFlux / Kafka / Redis / PostgreSQL',voice:'Vosk / Chromium / Windows'};
function tagsFor(card){
 const stack=stacks[card.id]||one(':scope > .meta',card)?.textContent||'';
 const items=stack.split('/').map(s=>s.trim()).filter(Boolean);
 const tags=node('div','tech-tags');
 for(const text of items){
  const term=text.replace(' (design)','');
  const a=node('a');a.textContent=text;a.href='projects.html?q='+encodeURIComponent(term);a.setAttribute('aria-label','Find projects using '+term);
  if(search)a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();search.value=term;one('.filters button').click();search.oninput();search.focus();one('.catalog').scrollIntoView({block:'center'})};
  tags.append(a);
 }
 const meta=one(':scope > .meta',card);
 if(meta&&['bhuvan','auction'].includes(card.id))meta.after(tags);
 else if(meta)meta.replaceWith(tags);else one('h2',card).after(tags);
}
const synonyms={'golang':'go','js':'javascript','ts':'typescript','nodejs':'node.js','postgres':'postgresql','socketio':'socket.io','cpp':'c++','springboot':'spring boot','aws':'aws ec2','mongo':'mongodb','webflux':'webflux'};
function normalizeTerm(s){return s.trim().toLowerCase().replace(/\s+/g,' ')}
function matches(card,term){
 if(!term)return true;
 const q=synonyms[term]||term;
 const tech=all('.tech-tags a',card).map(a=>normalizeTerm(a.textContent).replace(' (design)',''));
 if(tech.includes(q))return true;
 const content=[card.dataset.type,one('h2',card).textContent,one('small',card)?.textContent,...tech,...all(':scope > p,:scope > .meta',card).map(v=>v.textContent)].join(' ');
 const tokens=normalizeTerm(content).split(/[^a-z0-9+#]+/).filter(Boolean);
 const wanted=q.split(/[^a-z0-9+#]+/).filter(Boolean);
 return wanted.length>0&&wanted.every(token=>tokens.includes(token));
}

const grid=one('.cards');
if(grid){
 const cards=all('article',grid);
 const ids=['voice','events','sutra','workspace','reporting','bhuvan','auction','limiter'];
 const labels=['Watch recorded demo','Run event simulation','Try sample questions','Explore workspace screenshots','Run sample report','See product','Play auction','Try rate limiter'];
 const summaries=[
 'A voice-control prototype for Chromium using local speech recognition. The recording uses synthesized speech and scripted decisions. Windows desktop control is experimental.',
 'I built non-blocking notification APIs, streamed events through Kafka and cached frequent reads in Redis. I tested concurrency with JMeter and API behavior with JUnit and Mockito.',
 'An Android assistant design for answering questions about local files and showing the source passage. The preview uses sample documents.',
 'I built shared rooms for editing code, discussing bugs and sketching solutions on a whiteboard.',
 'I coordinated reporting tools with LangGraph behind a FastAPI service on EC2. The walkthrough runs locally with three sample questions.',
 'I shipped six REST APIs for donations and tax receipts, automated bookings and reminders, and added Docker health checks.',
 'I built bid, budget and player allocation APIs for a live auction with 100+ participants. Socket.IO broadcast updates and MongoDB stored rosters and bids.',
 'I built Go middleware that limits requests across service instances using atomic Redis updates to keep token counts consistent.'
 ];
 const order=home?[3,0,1,4]:[5,3,0,1,4,6,7,2];
 const ranked=order.map(i=>cards[i]);
 const extras=cards.slice(8);
 cards.slice(0,8).forEach((card,i)=>{
  card.id=ids[i];
  const paragraphs=all(':scope > p',card);
  const summary=paragraphs.pop();summary.textContent=summaries[i];
  const title=one('h2',card),meta=one(':scope > .meta',card);
  if(meta)title.after(meta);
  (meta||title).after(summary);
  const links=all(':scope > a',card);
  for(const link of links){
   if(link.protocol==='mailto:'){link.href=link.href.split('?')[0]+'?subject='+encodeURIComponent('Question about '+title.textContent);link.textContent='Ask about this project'}
  }
  if(i===5){card.append(one('.temple',card));return}
  const demo=node('details','preview','<summary>'+labels[i]+'</summary>');
  if(i===0 && !home){
   one('svg',card)?.remove();
   demo.append(node('div','','<video controls playsinline preload="none" aria-label="Voice agent recording" src="voice-demo.mp4"></video>'));
   links.find(a=>a.textContent.includes('Watch demo'))?.remove();
  }
  const media=one(':scope > video,:scope > .lab,:scope > .asklab,:scope > .studio,:scope > .reportbox,:scope > .pitch',card);
  demo.append(...paragraphs);if(media)demo.append(media);
  if(i===2)demo.append(one('.design',card));
  demo.addEventListener('toggle',()=>{if(!demo.open)one('video',demo)?.pause()});
  card.append(demo);
 });
 cards.forEach(card=>{
  tagsFor(card);
  if(!notes[card.id])return;
  if(card.id==='voice'){
   one(':scope > p',card).textContent='I tested local voice control in Chromium. The pipeline completed 27 of 30 sequences with 572 ms p95 dispatch in a controlled test using synthesized speech and a 500 ms mock delay. Windows desktop control is experimental.';
  }
  if(card.id==='reporting')document.addEventListener('DOMContentLoaded',()=>sampleReport(card),{once:true});
  if(home&&ranked.includes(card))mini(card);
  engineering(card);
 });
 if(home){
  one('.hero small').innerHTML='<i></i> OPEN TO WORK · INDIA · REMOTE · INTERNATIONAL';
  const other=node('details','other-demos','<summary>More demos · Sutra, 3BHUVAN and IPL auction</summary>');
  const rest=node('div','cards');rest.append(cards[2],cards[5],cards[6]);other.append(rest);
  grid.append(...ranked);
  const proof=node('div','proof');
  proof.innerHTML='<section><h2>AgroZone Technology</h2><p>Software Developer Intern · Jan–Jun 2026</p><p>Six REST APIs for donation tracking and tax receipts, plus automated bookings and reminders.</p><a href="projects.html#bhuvan">View 3BHUVAN ↗</a></section><section><h2>MIT AOE E-Cell</h2><p>Backend Developer Intern · Jun–Jul 2024</p><p>Real-time bidding, player allocation and budget checks for 100+ auction participants.</p><a href="projects.html#auction">Play auction ↗</a></section>';
  const contact=node('div','actions');contact.append(footerLink('Email'),footerLink('LinkedIn'),footerLink('Résumé'));
  grid.after(other,section('Experience','experience.html','Internship details'),proof,section('Technical skills','skills.html','All skills'),node('p','','Java · Go · Python · Spring WebFlux · FastAPI · Kafka · Redis · PostgreSQL · LangGraph · Docker'),section('Let’s talk','contact.html','Contact'),contact);
 }else if(search){
  grid.append(...ranked,...extras);
  const more=node('button','more-work');grid.after(more);
  const chips=all('.filters button');let group='All',expanded=false;
  const query=new URLSearchParams(location.search).get('q');if(query)search.value=query;
  function filter(){
   let total=0;const term=search.value.trim().toLowerCase(),browse=!term&&group==='All';
   cards.forEach(card=>{
    const match=(group==='All'||card.dataset.type===group)&&matches(card,term);
    if(match)total++;
    card.hidden=!match||(browse&&!expanded&&extras.includes(card));
   });
   one('#count').textContent=browse&&!expanded?'8 of 18 projects':total?total+(total===1?' project':' projects'):'No matches. Try another keyword.';
   more.hidden=!browse;more.textContent=expanded?'Show fewer projects':'More projects (10)';more.setAttribute('aria-expanded',String(expanded));
  }
  more.onclick=()=>{expanded=!expanded;filter();(expanded?extras[0]:more).scrollIntoView({block:'center'})};
  chips.forEach(b=>b.onclick=()=>{group=b.textContent;chips.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()});
  search.oninput=()=>{filter();const url=new URL(location.href);url.hash='';if(search.value.trim())url.searchParams.set('q',search.value.trim());else url.searchParams.delete('q');history.replaceState(null,'',url)};filter();
 }
 function reveal(){
  const target=document.getElementById(location.hash.slice(1));if(!target)return;
  const card=target.closest('article');if(!card)return;
  if(card.hidden&&search){search.value='';one('.filters button').click();search.oninput()}
  const parent=card.closest('details.other-demos');if(parent)parent.open=true;
  const demo=one('.preview',card);if(demo)demo.open=true;
  requestAnimationFrame(()=>card.scrollIntoView({block:'start'}));
 }
 window.addEventListener('hashchange',reveal);window.addEventListener('load',reveal);
}

if(one('.job')){
 const jobs=[[
 'Software Developer Intern','AgroZone Technology · Jan–Jun 2026','3BHUVAN · Temple management SaaS',
 ['Shipped six REST APIs for donation tracking and 80G/10BD tax receipts across client dashboards.','Automated calendar bookings and WhatsApp/SMS reminders.','Containerized services with Docker and added health checks for service recovery.'],
 'REST APIs · Docker · Automation'],[
 'Backend Developer Intern','MIT AOE E-Cell · Jun–Jul 2024','Live IPL Auction Simulator',
 ['Worked on a five-person team that ran a live auction for 100+ participants.','Built APIs for bids, player allocation and budget checks.','Broadcast bid updates with Socket.IO and designed MongoDB models for players, rosters and auction history.'],
 'Socket.IO · MongoDB · REST APIs']];
 all('.job').forEach((job,i)=>{
  const [role,company,name,points,stack]=jobs[i];
  const link=one('.temple,a',job);
  job.replaceChildren(node('small','',company),node('h2','',role),node('div','meta',name),node('ul','',points.map(s=>'<li>'+s+'</li>').join('')),node('p','meta',stack),link);
 });
}
if(location.pathname.endsWith('skills.html')){
 const list=node('div','skill-list');
 for(const [title,stack,id,label] of skills){
  const row=node('section','','<h2>'+title+'</h2><p>'+stack+'</p><a href="projects.html#'+id+'">'+label+' ↗</a>');list.append(row);
 }
 all('.panel').forEach(x=>x.remove());main.append(list);
}
if(location.pathname.endsWith('about.html')){
 const panels=all('.panel');
 panels[0].append(node('p','','I’m interested in reliable event delivery, low-latency voice control and running AI on personal devices.'),node('a','','Explore my projects ↗'));
 panels[0].lastChild.href='projects.html';
 panels[2].innerHTML='<small>Certification &amp; achievements</small><h2>AWS Certified Cloud Practitioner</h2><ul><li>First place · DataSprint 2024</li><li>Qualified · GATE Computer Science 2025</li><li>500+ programming problems solved</li></ul><a href="https://github.com/punit1009/algos">Algorithm practice on GitHub ↗</a>';
}
if(one('#copy')){
 one('.lead').textContent='Based in Pune, India. I’m open to backend, AI and real-time engineering roles in India, on remote teams and abroad.';
 const cv=footerLink('Résumé');cv.className='btn';cv.download='Punit-Kawadkar.pdf';cv.textContent='Download résumé';all('.actions')[1].prepend(cv);
}
})();
