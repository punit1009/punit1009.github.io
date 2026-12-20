(()=>{
const root=document.querySelector('#auction');
if(!root)return;
const $=s=>root.querySelector(s);
const pool=[
 ['Aarav Kesari','Opening batter',17,4,6],['Kabir Pawar','Fast bowler',91,6,9],
 ['Neil Dandekar','Wicketkeeper',12,3,5],['Rohan Vyas','All-rounder',44,7,11],
 ['Adil Mir','Leg spinner',27,3,4],['Vikram Rao','Finisher',63,5,9],
 ['Ishan Naik','Fast bowler',38,4,6],['Samar Ali','All-rounder',88,6,8],
 ['Dev Sethi','Top-order batter',24,3,5],['Tejas Das','Wicketkeeper',55,2,3]
];
const clubs=['Harbour XI','Hill City','River Kings'];
const cash=n=>'₹'+(n/2).toFixed(1)+' Cr';
let purse,team,index,price,held,phase,timer,limit;
const bid=$('.bid'),pass=$('.pass'),note=$('.call'),player=$('.player'),fast=$('.jump');
function balance(){
 $('.funds').textContent=cash(purse-held);
 $('.reserve').textContent=held?cash(held)+' held for this bid':cash(40-purse)+' spent';
 $('.fill').style.width=(purse-held)*2.5+'%';
 $('.count').textContent=team.length+' / 5';
 $('.squad').replaceChildren();
 team.forEach(([name,role,number,cost])=>{
 const row=document.createElement('div');
 row.innerHTML='<b>'+name+'</b><span>'+role+'</span><strong>'+cash(cost)+'</strong>';
 $('.squad').append(row);
 });
 if(!team.length)$('.squad').textContent='Players you win will appear here.';
}
function offer(message){
 phase='open';held=0;balance();
 const next=price||pool[index][3]-1;
 $('.price').textContent=cash(price||pool[index][3]);
 $('.leader').textContent=price?clubs[index%3]+' leads':'Base price';
 bid.textContent='Bid '+cash(next+1);fast.textContent='Bid '+cash(next+2);
 bid.disabled=next+1>purse;fast.disabled=next+2>purse;
 pass.disabled=false;pass.textContent='Pass';
 note.textContent=bid.disabled?'Over budget. Pass to see the next player.':message;
}
function load(){
 price=0;
 const [name,role,num,base,cap]=pool[index];
 limit=cap+(index?Math.floor(Math.random()*3)-1:0);
 $('.lot').textContent='PLAYER '+(index+1)+' / '+pool.length;
 $('.name').textContent=name;$('.role').textContent=role;
 $('.number').textContent=num;
 $('.jersey').style.setProperty('--shirt',['#adf16c','#85d4ff','#ffb578','#daa8ff'][index%4]);
 offer('Open the bidding or pass. Rivals raise by ₹0.5 Cr.');
}
function finish(message){
 phase='closed';balance();
 const end=team.length===5||index===pool.length-1||purse<2;
 bid.disabled=fast.disabled=true;pass.disabled=false;pass.textContent=end?'Play again':'Next player';
 if(end){
 phase='end';$('.lot').textContent='AUCTION COMPLETE';
 $('.name').textContent=team.length===5?'Five signed!':'Time to regroup';
 $('.role').textContent=team.length+' signed · '+cash(purse)+' left';
 $('.leader').textContent='Total spent';$('.price').textContent=cash(40-purse);
 $('.number').textContent=team.length;
 }
 note.textContent=message;
}
function submit(jump){
 if(phase!=='open')return;
 const amount=(price||pool[index][3]-1)+jump;
 if(amount>purse)return;
 phase='leading';held=price=amount;balance();
 bid.disabled=fast.disabled=pass.disabled=true;
 $('.leader').textContent='You lead';$('.price').textContent=cash(price);
 note.textContent='Your bid is in. Waiting for rival bids…';
 timer=setTimeout(()=>{
 if(price<limit){
 price++;
 offer(clubs[index%3]+' bid '+cash(price)+'. Your hold was released.');
 }else{
 const [name,role,num]=pool[index];
 purse-=held;held=0;team.push([name,role,num,price]);
 $('.leader').textContent='Sold to you';
 finish('You signed '+name+' for '+cash(price)+'.');
 }
 },1250);
}
function reset(){clearTimeout(timer);team=[];purse=40;index=held=0;load()}
bid.onclick=()=>submit(1);fast.onclick=()=>submit(2);
pass.onclick=()=>{
 if(phase==='end')return reset();
 if(phase==='leading')return;
 if(index===pool.length-1)return finish('Final player passed. Your purse is unchanged.');
 index++;load();
};
$('.restart').onclick=reset;
reset();
})();
