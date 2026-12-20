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
 if(home){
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
    const match=(group==='All'||card.dataset.type===group)&&card.textContent.toLowerCase().includes(term);
    if(match)total++;
    card.hidden=!match||(browse&&!expanded&&extras.includes(card));
   });
   one('#count').textContent=browse&&!expanded?'8 of 18 projects':total?total+(total===1?' project':' projects'):'No matches. Try another keyword.';
   more.hidden=!browse;more.textContent=expanded?'Show fewer projects':'More projects (10)';more.setAttribute('aria-expanded',String(expanded));
  }
  more.onclick=()=>{expanded=!expanded;filter();(expanded?extras[0]:more).scrollIntoView({block:'center'})};
  chips.forEach(b=>b.onclick=()=>{group=b.textContent;chips.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()});
  search.oninput=filter;filter();
 }
 function reveal(){
  const target=document.getElementById(location.hash.slice(1));if(!target)return;
  const card=target.closest('article');if(!card)return;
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
