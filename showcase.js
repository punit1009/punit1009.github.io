(()=>{
const examples=[
['en','When is my electricity bill due?','Your payment is due on <b>18 January 2027</b>.','Electricity bill · Page 1','Electricity statement<br>Amount due: ₹1,240<br><mark>Payment due: 18 January 2027</mark>'],
['hi','मैंने कितनी फीस भरी थी?','आपने <b>₹12,500</b> फीस भरी थी।','फीस की रसीद · पृष्ठ 1','शैक्षणिक सत्र 2026–27<br>रसीद क्रमांक: 0824<br><mark>प्राप्त राशि: ₹12,500</mark>'],
['mr','माझ्या लॅपटॉपची वॉरंटी कधी संपते?','वॉरंटी <b>१५ मार्च २०२७</b> रोजी संपते.','वॉरंटी कार्ड · पान २','लॅपटॉप · वॉरंटी प्रमाणपत्र<br>खरेदी दिनांक: १५ मार्च २०२५<br><mark>वॉरंटीची अंतिम तारीख: १५ मार्च २०२७</mark>']
];
const one=s=>document.querySelector(s),many=s=>Array.from(document.querySelectorAll(s));
function select(buttons,n){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))}
const langs=many('#sutra .choices button');
langs.forEach((b,i)=>b.onclick=()=>{
 select(langs,i);
 const [lang,q,a,src,quote]=examples[i];
 one('.exchange').lang=lang;
 one('.question').textContent=q;one('.answer').innerHTML=a;
 one('.exchange summary').textContent=src;one('.paper').innerHTML=quote;
});
const shots=[
 ['editor','Group chat beside the shared code editor','Discuss changes in group chat right beside the code.'],
 ['board','A hand-drawn array beside the active users list','Sketch an algorithm with everyone in the room.'],
 ['copilot','Code generation prompt beside an array sketch','Use Copilot to generate a code suggestion beside the sketch.']
];
const tabs=many('#workspace .choices button'),modal=one('#workspace dialog');
let index=0;
function show(n){
 index=(n+shots.length)%shots.length;select(tabs,index);
 const [file,alt,caption]=shots[index];
 many('#workspace img').forEach(img=>{img.src='workspace-'+file+'.png';img.alt=alt});
 one('.caption').textContent=caption;one('#workspace dialog b').textContent=tabs[index].textContent;
}
tabs.forEach((b,i)=>b.onclick=()=>show(i));
one('.zoomshot').onclick=()=>{show(index);modal.showModal()};
one('.prev').onclick=()=>show(index-1);
one('.next').onclick=()=>show(index+1);
one('.dismiss').onclick=()=>modal.close();
modal.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)};
})();
