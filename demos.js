const css=document.createElement('style');
css.textContent=`
.lab{background:radial-gradient(ellipse at 50% 0%,#162b43,#080f1c 85%);border:1px solid #30445c;border-radius:14px;padding:16px;margin-bottom:24px;container-type:inline-size}
.lab header,.lab .tools{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.lab header{font:12px/1.5 Consolas,monospace;letter-spacing:.08em;color:#aabfd9}
.lab header span{color:#85ecd4}
.lab svg{display:block;width:100%;max-height:240px;margin:12px auto}
.lab path{fill:none;stroke:#465776;stroke-width:2}
.lab g rect{fill:#152238;stroke:#405572}
.lab text{fill:#d6e5fa;font:500 15px "Segoe UI",sans-serif;text-anchor:middle}
.lab g.on rect{stroke:#70ffdc;fill:#123d41;stroke-width:2}
.lab g.on text{fill:#91ffdf}
.lab .on path{stroke:#67efd4;stroke-dasharray:6 4;animation:travel .8s linear infinite}
.lab .bad rect{fill:#411e31;stroke:#ff99b4}
.lab .bad text,.lab .denied{fill:#ffafbf;color:#ffafbf}
.lab output{display:block;color:#c5d6ed;font-size:.94rem;line-height:1.45;min-height:3em;margin:8px 0 12px}
.lab button{padding:8px 12px;font:600 .91rem "Segoe UI",sans-serif;color:#bcd5e5;border-color:#465878}
.lab button:first-child{background:#77ffda;color:#09202c;border-color:transparent}
.lab button:disabled{opacity:.6;cursor:wait}
.tokens{display:flex;gap:7px;margin:25px 0 18px}
.tokens span{height:38px;flex:1;border-radius:6px;background:#142438;border:1px solid #334965}
.tokens .full{background:linear-gradient(130deg,#66fbd4,#62afff);border-color:#9feeff}
.lab .meter{color:#8feacf;font:14px/1.6 Consolas,monospace}
@keyframes travel{to{stroke-dashoffset:-20}}
@media(prefers-reduced-motion:reduce){.lab .on path{animation:none}}
@container(max-width:340px){.lab text{font-size:18px}.lab button{padding:8px;font-size:.83rem}.lab header{font-size:11px}}
`;
document.head.append(css);
const flow=document.querySelector('#event-demo');
const nodes=[['POST /events',95,22],['Kafka',305,22],['Notifications',95,99],['Recommendations',305,99],['PostgreSQL',95,183],['Redis · 10 min',305,183]];
const boxes=nodes.map(([label,x,y],i)=>`<g id="stage${i}"><rect x="${x-92}" y="${y-20}" width="184" height="40" rx="9"/><text x="${x}" y="${y+5}">${label}</text></g>`).join('');
flow.innerHTML=`<header>EVENT PIPELINE <span>SIMULATION</span></header>
<svg viewBox="0 0 400 206" role="img" aria-label="POST events publishes to Kafka. Two consumers process notifications and recommendations. PostgreSQL persists data and Redis caches recommendations.">
<g id="publish"><path d="M187 22H213"/></g>
<g id="consume"><path d="M305 42V60H95V79 M305 60V79"/></g>
<g id="store"><path d="M95 119V163 M305 119V163 M305 119V141H95V163"/></g>
${boxes}</svg>
<output aria-live="polite">Send a sample product view to follow it through the system.</output>
<div class="tools"><button>Send event</button><button>Simulate failure</button></div>`;
const buttons=flow.querySelectorAll('button'),statusLine=flow.querySelector('output');
function highlight(ids,message,bad=false){
 flow.querySelectorAll('g').forEach(g=>g.setAttribute('class',ids.includes(g.id)?'on'+(bad?' bad':''):''));
 statusLine.textContent=message;
}
function run(failure){
 buttons.forEach(b=>b.disabled=true);
 flow.querySelector('#stage5 text').textContent='Redis · 10 min';
 const steps=[
 [['stage0'],'The API validates a PRODUCT_VIEW for user 101 and product 567.'],
 [['stage1','publish'],'Kafka receives the event on the user-events topic.'],
 [['stage2','stage3','consume'],'Two consumers read the same event independently.']
 ];
 if(failure) steps.push([['stage3'],'Recommendation processing failed. Kafka retries the event.',true],
 [['stage3','stage1'],'Retries exhausted. The failed event goes to user-events-dlt for inspection.',true]);
 else steps.push([['stage4','stage5','store'],'PostgreSQL saves the results. Redis caches recommendations for 10 minutes.'],
 [['stage5'],'GET /recommendations/101 now returns the cached result.']);
 let i=0;
 function next(){
  highlight(...steps[i++]);
  if(i<steps.length)setTimeout(next,1300);
  else buttons.forEach(b=>b.disabled=false);
 }
 next();
}
buttons[0].onclick=()=>run(false);buttons[1].onclick=()=>run(true);
const bucket=document.querySelector('#bucket-demo');
if(bucket){
 bucket.innerHTML=`<header>TOKEN BUCKET <span>SIMULATION</span></header><div class="tokens" aria-hidden="true">${'<span></span>'.repeat(5)}</div><div class="meter"></div><output aria-live="polite">Each request costs one token. The bucket gains one token every two seconds.</output><div class="tools"><button>Send request</button><button>Burst of 8</button><button>Reset</button></div>`;
 let left=5,timer;
 const meter=bucket.querySelector('.meter'),result=bucket.querySelector('output'),initial=result.textContent;
 function draw(){
  bucket.querySelectorAll('.tokens span').forEach((s,i)=>s.classList.toggle('full',i<left));
  meter.textContent=left+' / 5 tokens available';
  if(left===5){clearInterval(timer);timer=null}
 }
 function send(n){
  const ok=Math.min(n,left);left-=ok;
  result.className=ok<n?'denied':'';
  result.textContent=ok+' accepted · '+(n-ok)+' limited'+(n>ok?' (HTTP 429).':'.')+' Refilling one token every two seconds.';
  if(!timer)timer=setInterval(()=>{left++;draw()},2000);
  draw();
 }
 const [single,burst,reset]=bucket.querySelectorAll('button');
 single.onclick=()=>send(1);burst.onclick=()=>send(8);reset.onclick=()=>{left=5;result.textContent=initial;result.className='';draw()};draw();
}
