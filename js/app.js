// Page switching, encyclopedia, trivia, quiz and profile all live here.
Store.load();
const show=id=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));document.getElementById('side').classList.remove('open');
 if(id==='dash')renderDash();if(id==='evo')renderEvo();if(id==='prof'){pn.value=Store.state.player;cn.value=Store.state.colony}};
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>show(b.dataset.p));
menuBtn.onclick=()=>side.classList.toggle('open');
function renderDash(){const s=Store.state,a=s.ants,tot=a.worker+a.soldier+a.scout+1;
 stats.innerHTML=[['Colony',s.colony],['Population (incl. queen)',tot],['Workers',a.worker],['Soldiers',a.soldier],['Food',s.food],['Predators defeated',s.kills],['Upgrades',s.upgrades.length]]
 .map(([k,v])=>`<div class="card"><small>${k}</small><h3>${v}</h3></div>`).join('')}
function renderSpecies(){const t=q.value.toLowerCase();species.innerHTML=SPECIES.filter(x=>(x.name+x.sci).toLowerCase().includes(t))
 .map(x=>`<div class="card"><b>${x.name}</b><br><i>${x.sci}</i><p>Habitat: ${x.habitat}<br>Diet: ${x.diet}</p><p>${x.fact}</p></div>`).join('')}
q.oninput=renderSpecies;
let fi=0;const showFact=()=>{const f=TRIVIA[fi];fact.innerHTML=`<b>${f[0]}</b><p>${f[1]}</p>`;favs.textContent=Store.state.favs.join(', ')||'none'};
rnd.onclick=()=>{fi=Math.floor(Math.random()*TRIVIA.length);showFact()};
fav.onclick=()=>{const n=TRIVIA[fi][0],f=Store.state.favs;if(!f.includes(n))f.push(n);Store.save();showFact()};
let qi=0,score=0;
function renderQ(){const Q=QUESTIONS[qi];if(!Q){Store.state.best=Math.max(Store.state.best,score);Store.save();
 qbox.innerHTML=`<h3>Score: ${score}/${QUESTIONS.length}</h3><p>Best: ${Store.state.best}</p><button id="rt">Retry</button>`;rt.onclick=()=>{qi=0;score=0;renderQ()};return}
 qbox.innerHTML=`<b>${qi+1}. ${Q.q}</b>`+Q.o.map((o,i)=>`<label><br><input type="radio" name="o" value="${i}"> ${o}</label>`).join('')+'<br><button id="sb">Submit</button><p id="fb"></p>';
 sb.onclick=()=>{const c=document.querySelector('input[name=o]:checked');if(!c)return;const ok=+c.value===Q.a;if(ok)score++;
  fb.textContent=(ok?'Correct! ':'Not quite. ')+Q.e;sb.textContent='Next';sb.onclick=()=>{qi++;renderQ()}}}
sv.onclick=()=>{Store.state.player=pn.value||'Player';Store.state.colony=cn.value||'My Colony';Store.save()};
rs.onclick=()=>{if(confirm('Reset all progress?')){Store.reset();location.reload()}};
renderSpecies();showFact();renderQ();Sim.init();show('dash');
