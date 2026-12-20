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
const search=document.querySelector('#search');
if(search){
 const chips=document.querySelectorAll('.filters button'),cards=document.querySelectorAll('article');
 let group='All';
 function filter(){
  let total=0;
  cards.forEach(item=>{
   item.hidden=(group!=='All'&&group!==item.dataset.type)||!item.textContent.toLowerCase().includes(search.value.toLowerCase().trim());
   if(!item.hidden)total++;
  });
  document.querySelector('#count').textContent=total?total+(total===1?' project':' projects'):'No matches. Try another keyword or choose All.';
 }
 chips.forEach(b=>b.onclick=()=>{group=b.textContent;chips.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()});
 search.oninput=filter;filter();
}