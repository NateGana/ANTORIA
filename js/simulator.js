// Side view: grass above y=160, soil below. Nest/queen sit at (400,260).
const NEST={x:400,y:260},COST={worker:5,soldier:10,scout:8};
const Sim={cv:null,ctx:null,units:[],foods:[],enemies:[],eggs:[],queenHp:100,paused:false,t:0,layEgg:0,
init(){this.cv=document.getElementById('cv');this.ctx=this.cv.getContext('2d');
 const a=Store.state.ants;this.units=[];['worker','soldier','scout'].forEach(k=>{for(let i=0;i<a[k];i++)this.addUnit(k)});
 for(let i=0;i<6;i++)this.spawnFood();
 document.getElementById('bW').onclick=()=>this.hatch('worker');document.getElementById('bS').onclick=()=>this.hatch('soldier');
 document.getElementById('bC').onclick=()=>this.hatch('scout');document.getElementById('bP').onclick=()=>this.paused=!this.paused;
 addEventListener('keydown',e=>{if(e.key==='Escape')this.paused=!this.paused});
 setInterval(()=>this.spawnEnemy(),12000);requestAnimationFrame(()=>this.loop());},
addUnit(type){this.units.push({type,x:NEST.x,y:NEST.y,carry:0})},
spawnFood(){this.foods.push({x:40+Math.random()*720,y:60+Math.random()*80,amt:4})},
spawnEnemy(){if(this.paused)return;this.enemies.push({x:Math.random()<.5?0:800,y:140,hp:12})},
hatch(type){const s=Store.state;if(s.food<COST[type])return;s.food-=COST[type];this.eggs.push({type,t:240});Store.save()},
update(){const s=Store.state,sp=has('swift')?1.4:1;
 // Queen lays a worker egg on her own when the colony has food to spare.
 if(++this.layEgg>(has('fertile')?600:1200)&&s.food>=10){this.layEgg=0;s.food-=5;this.eggs.push({type:'worker',t:240})}
 this.eggs.forEach(e=>e.t--);this.eggs=this.eggs.filter(e=>{if(e.t>0)return true;s.ants[e.type]++;this.addUnit(e.type);Store.save();return false});
 this.units.forEach(u=>{
  if(u.type==='soldier'){const en=this.enemies[0];if(en){this.step(u,en.x,en.y,1.2);if(Math.hypot(u.x-en.x,u.y-en.y)<14)en.hp-=has('mandibles')?.16:.08}else this.step(u,NEST.x+Math.sin(this.t/60+u.x)*40,150,.5);return}
  if(u.carry){this.step(u,NEST.x,150,1.5*sp);if(Math.hypot(u.x-NEST.x,u.y-150)<8){s.food+=u.carry;s.collected+=u.carry;s.points+=u.carry;u.carry=0;Store.save()}return}
  const f=this.foods.slice().sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0];
  if(!f){this.step(u,NEST.x,150,.5);return}this.step(u,f.x,f.y,(u.type==='scout'?2:1.5)*sp);
  if(Math.hypot(u.x-f.x,u.y-f.y)<6){const n=Math.min(f.amt,has('forager')?2:1);f.amt-=n;u.carry=n;if(f.amt<=0)this.foods.splice(this.foods.indexOf(f),1)}});
 if(this.foods.length<6&&this.t%120===0)this.spawnFood();
 this.enemies.forEach(en=>{this.step(en,NEST.x,150,.5);if(Math.hypot(en.x-NEST.x,en.y-150)<10)this.queenHp-=.05});
 this.enemies=this.enemies.filter(en=>{if(en.hp>0)return true;s.kills++;s.points+=5;Store.save();return false});
 if(this.queenHp<=0){this.paused=true;alert('The queen has fallen! Your colony restarts.');Store.reset();location.reload()}
 this.queenHp=Math.min(100,this.queenHp+.005);},
step(o,x,y,v){const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy)||1;if(d>v){o.x+=dx/d*v;o.y+=dy/d*v}},
draw(){const c=this.ctx;c.fillStyle='#2d4a2a';c.fillRect(0,0,800,160);c.fillStyle='#4a3322';c.fillRect(0,160,800,290);
 c.fillStyle='#2a1c12';c.fillRect(380,160,40,100);c.beginPath();c.ellipse(NEST.x,NEST.y+10,80,40,0,0,7);c.fill();
 c.fillStyle='#8fe388';this.foods.forEach(f=>{c.beginPath();c.arc(f.x,f.y,3+f.amt,0,7);c.fill()});
 c.font='22px serif';c.fillText('👑',NEST.x-11,NEST.y+8);
 this.eggs.forEach((e,i)=>{c.fillStyle='#f5ecd0';c.beginPath();c.ellipse(340+i*8,NEST.y+30,3,4,0,0,7);c.fill()});
 const col={worker:'#e0a050',soldier:'#d33',scout:'#6cf'};
 this.units.forEach(u=>{c.fillStyle=col[u.type];c.beginPath();c.arc(u.x,u.y,u.type==='soldier'?5:4,0,7);c.fill();if(u.carry){c.fillStyle='#8fe388';c.fillRect(u.x-2,u.y-9,4,4)}});
 this.enemies.forEach(en=>{c.fillStyle='#333';c.beginPath();c.arc(en.x,en.y,9,0,7);c.fill();c.fillStyle='#f55';c.fillRect(en.x-9,en.y-15,en.hp/12*18,3)});
 c.fillStyle='#e33';c.fillRect(10,10,this.queenHp*1.2,8);if(this.paused){c.fillStyle='#fff';c.font='28px serif';c.fillText('PAUSED',350,80)}},
loop(){if(!this.paused){this.t++;this.update()}this.draw();const s=Store.state,a=s.ants;
 document.getElementById('hud').textContent=`Food ${s.food} | Workers ${a.worker} | Soldiers ${a.soldier} | Scouts ${a.scout} | Eggs ${this.eggs.length} | Queen HP ${Math.round(this.queenHp)}`;
 requestAnimationFrame(()=>this.loop())}};
