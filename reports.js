(()=>{
const photo=document.querySelector('.official');
if(photo){
 photo.onload=()=>{photo.hidden=false;document.querySelector('.templeart').hidden=true};
 photo.referrerPolicy='no-referrer';photo.src=photo.dataset.src;
}
const box=document.querySelector('.reportbox');if(!box)return;
const find=s=>box.querySelector(s),query=find('.query'),run=find('.generate'),trace=find('.trace'),result=find('.result'),steps=box.querySelectorAll('.graph span');
const rows=[['Jan','West',42000,87],['Jan','North',35000,99],['Jan','South',29000,75],['Feb','West',49000,98],['Feb','North',41000,115],['Feb','South',38000,84],['Mar','West',56000,105],['Mar','North',47000,123],['Mar','South',51000,97]];
find('.inputdata').innerHTML='<table><thead><tr><th>Month</th><th>Region</th><th>Sales (₹)</th><th>Orders</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
function reset(){result.hidden=true;steps.forEach(s=>s.className='');trace.textContent='Ready to trace this question.';run.textContent='Run query'}
query.onchange=reset;
run.onclick=()=>{
 reset();run.disabled=query.disabled=true;run.textContent='Running…';
 const id=query.selectedIndex,key=id===1?0:1,metric=id===2?3:2;
 const fmt=v=>id===2?v+' orders':'₹'+v.toLocaleString('en-IN');
 const group=key?'region':'month',field=id===2?'orders':'revenue';
 let data,totals={},entries,headline;
 const jobs=[
 ()=> 'Plan · Sum '+field+' by '+group+' for January through March.',
 ()=>{data=rows.slice();return 'Fetch · Loaded '+data.length+' sample rows for three regions.'},
 ()=>{for(const r of data)totals[r[key]]=(totals[r[key]]||0)+r[metric];
 entries=Object.entries(totals);if(key)entries.sort((a,b)=>b[1]-a[1]);
 return 'Analyze · '+entries.map(([k,v])=>k+' '+fmt(v)).join(' · ')},
 ()=>{const peak=Math.max(...Object.values(totals));
 headline=key?entries[0][0]+' led with '+fmt(peak):'Revenue rose '+((totals.Mar/totals.Jan-1)*100).toFixed(1)+'% from January to March';
 result.innerHTML='<h3>'+headline+'</h3><div class="bars">'+entries.map(([k,v])=>'<div>'+k+'<b>'+fmt(v)+'</b></div><span style="width:'+v/peak*100+'%"></span>').join('')+'</div><button class="csv">Download CSV</button>';
 result.hidden=false;
 find('.csv').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([[[group,field+(metric===2?'_INR':'')],...entries].map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}));a.download='sample-'+field+'-by-'+group+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
 return 'Report · Q1 '+field+' by '+group+' · Sample data'}
 ];
 let n=0;
 function tick(){steps.forEach((el,i)=>el.className=i<n?'done':i===n?'active':'');trace.textContent=jobs[n++]();if(n<4)setTimeout(tick,1050);else{run.disabled=query.disabled=false;run.textContent='Run again'}}
 tick();
};
})();
