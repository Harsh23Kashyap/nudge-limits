const $=id=>document.getElementById(id);
let rows=[],current=null,timer=0,phase=2;
const labels={unmodified:'Original gradient',clipped:'Pointwise clipping',rescaled:'Uniform rescaling',zero:'No intervention'};
const fmt=x=>Number(x).toFixed(4);
const status=text=>{$('status').textContent=text;};
function stop(){clearInterval(timer);timer=0;$('play').textContent='Play finite-step explanation';}
function line(points,sx,sy){return points.map(([x,y],i)=>`${i?'L':'M'}${sx(x).toFixed(2)},${sy(y).toFixed(2)}`).join(' ');}
function chart(series,xmax,ylabel){
 const values=series.flatMap(s=>s.points.map(p=>p[1])),lo=Math.min(0,...values),hi=Math.max(0,...values),pad=Math.max((hi-lo)*.15,.02), ymin=lo-pad,ymax=hi+pad;
 const sx=x=>55+x/xmax*420,sy=y=>225-(y-ymin)/(ymax-ymin)*195;
 return `<svg viewBox="0 0 500 280" role="img" aria-label="${ylabel}"><path class="axis" d="M55 30V225H475 M55 ${sy(0)}H475"/>${[ymin,0,ymax].map(v=>`<text x="48" y="${sy(v)+5}" text-anchor="end">${v.toFixed(2)}</text>`).join('')}<text x="55" y="254">0</text><text x="475" y="254" text-anchor="end">${xmax===Math.PI?'π':'1.0'}</text>${series.map(s=>`<path class="${s.css}" d="${line(s.points,sx,sy)}"/>`).join('')}</svg>`;
}
function show(){
 const s=+$('sum').value,r=+$('cap').value;
 const available=rows.filter(z=>z.sum===s&&z.cap_ratio===r);
 $('a').min=Math.min(...available.map(z=>z.a));$('a').max=Math.max(...available.map(z=>z.a));
 current=available.find(z=>z.a===+$('a').value)||available[0];$('a').value=current.a;
 const {a,b,cap:c}=current;$('a-label').textContent=`${a}`;
 $('population').textContent=`${current.id} · g(x) = ${a} cos(x) + (${b}) cos(2x) · a + b = ${s} · E[ZY] = ${fmt(s/6)}`;
 const x=Array.from({length:161},(_,i)=>Math.PI*i/160),base=x.map(v=>-4*s/5*Math.sin(v)-2*s/5*Math.sin(2*v));
 $('directions').innerHTML=chart([{css:'envelope',points:x.map(v=>[v,c*Math.sin(v)])},{css:'envelope',points:x.map(v=>[v,-c*Math.sin(v)])},{css:'raw',points:x.map((v,i)=>[v,base[i]])},{css:'clip',points:x.map((v,i)=>[v,Math.max(-c*Math.sin(v),Math.min(c*Math.sin(v),base[i]))])},{css:'scale',points:x.map((v,i)=>[v,r*base[i]])}],Math.PI,'Direction as a function of baseline treatment. Exact derivative and feasibility values are in the following table.');
 $('gains').innerHTML=chart(['unmodified','clipped','rescaled'].map(m=>({css:{unmodified:'raw',clipped:'clip',rescaled:'scale'}[m],points:[[0,0],...current.methods[m].finite.map(f=>[f.t,f.gain])]})),1,'Average structural outcome change for the saved finite steps. Exact values are available in the saved steps table.');
 $('table').innerHTML=Object.entries(current.methods).map(([m,z])=>`<tr><th scope="row">${labels[m]}</th><td class="${z.derivative< -1e-9?'negative':z.derivative>1e-9?'positive':''}">${fmt(z.derivative)}</td><td>${z.speed_violations?'No':'Yes'}</td></tr>`).join('');
 $('steps').innerHTML=`<table><caption>All finite-step gains for ${current.id}</caption><thead><tr><th scope="col">ε × c</th>${['clipped','rescaled','unmodified'].map(m=>`<th scope="col">${labels[m]}</th>`).join('')}</tr></thead><tbody>${current.methods.clipped.finite.map((f,i)=>`<tr><th scope="row">${f.t}</th>${['clipped','rescaled','unmodified'].map(m=>`<td>${fmt(current.methods[m].finite[i].gain)}${current.methods[m].finite[i].domain_violations?' (outside domain)':''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 showStep();status(`Saved evidence: ${rows.length} response/cap pairs. Current selection ${current.id}.`);
}
function showStep(){phase=+$('step').value;const clip=current.methods.clipped.finite[phase],scale=current.methods.rescaled.finite[phase],raw=current.methods.unmodified.finite[phase];$('step-label').textContent=clip.t;$('finite').textContent=`At ε × c = ${clip.t}, clipping changes the mean outcome by ${fmt(clip.gain)}; uniform rescaling by ${fmt(scale.gain)}. ${raw.domain_violations?'The original move leaves the treatment domain at some quadrature points.':'The original move stays within the treatment domain at the checked quadrature points.'}`;}
function select(z){stop();$('sum').value=z.sum;$('cap').value=z.cap_ratio;$('a').min=-8;$('a').max=8;$('a').value=z.a;show();}
async function load(){stop();$('work').hidden=true;$('retry').hidden=true;status('Loading checked evidence…');try{const response=await fetch('records.json');if(!response.ok)throw Error(`HTTP ${response.status}`);const bytes=await response.arrayBuffer();const expectedResponse=await fetch('records.sha256');if(!expectedResponse.ok)throw Error('Evidence hash unavailable');const expected=(await expectedResponse.text()).trim();const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');if(hash!==expected)throw Error('Evidence hash mismatch');rows=JSON.parse(new TextDecoder().decode(bytes));if(rows.length!==850)throw Error('Incomplete census');$('work').hidden=false;show();}catch(e){status(`Evidence unavailable: ${e.message}. Results remain hidden.`);$('retry').hidden=false;}}
$('retry').addEventListener('click',load);
for(const id of ['sum','a','cap'])$(id).addEventListener('input',()=>{stop();show();});
$('step').addEventListener('input',()=>{stop();showStep();});
$('paper').addEventListener('click',()=>select(rows.find(z=>z.sum===2&&z.a===3&&z.cap_ratio===.25)));
$('harm').addEventListener('click',()=>select(rows.find(z=>z.methods.clipped.derivative < -1e-9)));
$('reset').addEventListener('click',()=>{$('step').value=2;$('paper').click();});
$('next').addEventListener('click',()=>{stop();$('step').value=(phase+1)%7;showStep();$('motion').textContent='One saved step forward.';});
$('play').addEventListener('click',()=>{if(timer){stop();$('motion').textContent='Explanation paused.';return;}if(matchMedia('(prefers-reduced-motion: reduce)').matches){$('motion').textContent='Reduced motion is enabled. Use Next saved step to inspect each value.';return;}$('step').value=0;showStep();$('play').textContent='Pause explanation';$('motion').textContent='Advancing through seven saved steps.';timer=setInterval(()=>{if(phase===6){stop();$('motion').textContent='Seven saved steps complete.';return;}$('step').value=phase+1;showStep();},350);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop();}).observe($('desk'));
const key='nudge-limits-review-v1';
$('save').addEventListener('click',()=>{try{localStorage.setItem(key,JSON.stringify({note:$('note').value,id:current.id}));$('note-status').textContent='Note and case saved on this browser.';}catch{$('note-status').textContent='Local storage unavailable. Export a review instead.';}});
$('restore').addEventListener('click',()=>{try{const z=JSON.parse(localStorage.getItem(key));if(!z){$('note-status').textContent='No saved note.';return;}const row=rows.find(r=>r.id===z.id);if(!row)throw Error('Unknown saved case');select(row);$('note').value=String(z.note||'');$('note-status').textContent='Saved note and case restored.';}catch{$('note-status').textContent='Saved note could not be read.';}});
$('clear').addEventListener('click',()=>{$('note').value='';$('note-status').textContent='Draft cleared. The saved note remains until you save again.';});
$('export').addEventListener('click',()=>{const data={study:'Nudge Limits',origin:'saved synthetic population',case:current,selected_step:phase,note:$('note').value,limitations:'Finite authored census; no clinical or general policy guarantee.'};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='nudge-limits-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('note-status').textContent='Review export requested.';});
load();
