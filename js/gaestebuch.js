// Gästebuch: speichert vorerst nur im Browser der Person (localStorage).
// Für ein echtes, gemeinsames Gästebuch braucht es ein eigenes Backend mit Freigabe.
const $=(s,r=document)=>r.querySelector(s);
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3800)};
let list=[];
try{list=JSON.parse(localStorage.getItem('gb-local'))||[]}catch(e){}
function draw(){const box=$('#notes');box.textContent='';
 if(!list.length){const d=document.createElement('div');d.className='empty mono';d.textContent='Noch leer. Der erste Eintrag gehört dir.';box.append(d);return}
 list.forEach((x,i)=>{const d=document.createElement('div');d.className='note c'+(i%3);d.style.transform=`rotate(${((i*37)%7-3)}deg)`;
  const p=document.createElement('p');p.textContent=x.msg;const s=document.createElement('small');s.textContent=x.name+' · '+x.role+(x.org?' · '+x.org:'');d.append(p,s);box.append(d)})}
draw();
$('#gf').addEventListener('submit',e=>{e.preventDefault();if($('#gh').value)return;
 const x={name:$('#gn').value.trim(),role:$('#gr').value,org:$('#go').value.trim(),msg:$('#gm').value.trim(),ts:Date.now()};
 list=[x,...list].slice(0,30);try{localStorage.setItem('gb-local',JSON.stringify(list))}catch(_){}
 draw();e.target.reset();toast('Eingetragen, vorerst nur in diesem Browser.')});
