// Fictional colony upgrades. Each one changes a number the simulator actually reads.
const UPGRADES=[
{id:'forager',name:'Efficient Foragers',cost:10,desc:'Workers carry 2 food per trip.',req:null},
{id:'swift',name:'Faster Workers',cost:15,desc:'Workers move 40% faster.',req:'forager'},
{id:'mandibles',name:'Larger Mandibles',cost:12,desc:'Soldiers deal double damage.',req:null},
{id:'fertile',name:'Queen Productivity',cost:20,desc:'Queen lays eggs twice as often.',req:null}];
const has=id=>Store.state.upgrades.includes(id);
function buyUpgrade(id){const u=UPGRADES.find(x=>x.id===id),s=Store.state;
 if(has(id)||s.points<u.cost||(u.req&&!has(u.req)))return;s.points-=u.cost;s.upgrades.push(id);Store.save();renderEvo();}
function renderEvo(){const s=Store.state;document.getElementById('pts').textContent=s.points;
 document.getElementById('tree').innerHTML='';
 UPGRADES.forEach(u=>{const locked=u.req&&!has(u.req),d=document.createElement('div');d.className='card'+(locked?' lock':'');
  d.innerHTML=`<b>${u.name}</b><p>${u.desc}</p><small>${u.req?'Requires: '+UPGRADES.find(x=>x.id===u.req).name+'<br>':''}Cost: ${u.cost} pts</small><br>`;
  const b=document.createElement('button');b.textContent=has(u.id)?'Unlocked ✓':'Unlock';b.disabled=has(u.id)||locked||s.points<u.cost;b.onclick=()=>buyUpgrade(u.id);d.appendChild(b);
  document.getElementById('tree').appendChild(d);});}
