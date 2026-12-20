const c=document.querySelector('canvas'),ctx=c.getContext('2d'),button=document.querySelector('figcaption button'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!motion.matches,x=0,y=0,rx=0,ry=0,time=0,last=0,frame;
c.width=c.height=1100;ctx.scale(2,2);ctx.translate(275,275);
const glow=ctx.createRadialGradient(0,0,5,0,0,270);
glow.addColorStop(0,'#12394e');glow.addColorStop(.72,'#12304577');glow.addColorStop(1,'#080e1600');
const tau=2*Math.PI;
function paint(now){
time+=Math.min(50,now-last)*.00042;last=now;rx+=(x-rx)*.07;ry+=(y-ry)*.07;
ctx.clearRect(-275,-275,550,550);ctx.fillStyle=glow;ctx.fillRect(-275,-275,550,550);
ctx.save();ctx.rotate(-.32+rx*.24);
for(let j=0;j<52;j++){
const u=j/51*Math.PI,s=Math.sin(u),a=.48+ry*.7+.23*Math.sin(time);
for(let k=0;k<104;k++){
const v=k/104*tau+time+j*.013,r=190+13*Math.sin(v*4+u*5+time*2)+7*Math.cos(8*u-time*3+2*v);
const X=r*s*Math.cos(v),Y=r*Math.cos(u),Z=r*s*Math.sin(v),h=Y*Math.cos(a)-Z*Math.sin(a),d=(Z*Math.cos(a)+Y*Math.sin(a)+220)/440;
ctx.globalAlpha=.12+.87*d;ctx.fillStyle=j<20?'#97ffe6':j<33?'#50e5f9':'#888cff';
const w=(.42+1.65*d*d)*Math.min(1,s*5);ctx.beginPath();ctx.arc(X,h,w,0,tau);ctx.fill()
}}
ctx.globalAlpha=1;ctx.restore();
if(playing)frame=requestAnimationFrame(paint)
}
function update(){cancelAnimationFrame(frame);button.textContent=playing?'Pause':'Play';paint(performance.now())}
button.onclick=()=>{playing=!playing;update()};
motion.onchange=()=>{playing=!motion.matches;update()};
c.onpointermove=e=>{x=e.offsetX/c.clientWidth*2-1;y=e.offsetY/c.clientHeight*2-1};c.onpointerleave=()=>x=y=0;update()
