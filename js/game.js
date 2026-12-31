
let x=document.getElementById('c').getContext('2d');const C=x.canvas,W=800,H=450;x.scale(1.6,1.6);
const HERO=[{n:'Rin',hair:'#5ee7ff',hair2:'#8a6bff',coat:'#ff5fa2',eye:'#7a2cff',long:1},{n:'Kael',hair:'#f4f2ff',hair2:'#ff4d5e',coat:'#2b6cff',eye:'#ff9d00',long:0}];
let st='menu',pick=0,p,shots,rocks,fx=[],score,time=0,gems,bombs,boss,cool,spawn,keys={},drag,last=0,best=0;
try{best=+localStorage.novaBest||0}catch(e){}
const stars=Array.from({length:130},(_,i)=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*.9,s:1+Math.random()*2}));
const STAGE=[[8,0],[12,1],[16,2],[20,3],[1,4]];
function start(){st='play';score=0;time=0;gems=0;bombs=0;boss=null;cool=0;spawn=0;fx=[];shots=[];rocks=[];p={x:400,y:380,tx:400,ty:380,r:22,hp:5,inv:0,tilt:0};lv=0;kills=0;en=0;banner=2.5;document.getElementById('load').className='done'}
function bomb(){if(en<100||st!='play')return;en=0;sfx(80,.4,.15,'sawtooth',40);for(let i=0;i<24;i++)fx.push({x:p.x,y:p.y,vx:Math.cos(i/24*6.28)*8,vy:Math.sin(i/24*6.28)*8,t:.6,c:'#6ff3ff',ring:.5});rocks.forEach(r=>{r.hp-=3;score+=5});}
function hero(h,x,y,s,t){const long=h.long;x.save();x.translate(x,y);x.scale(s,s);x.fillStyle=h.coat;x.beginPath();x.ellipse(0,8,18,22,0,0,7);x.fill();
x.fillStyle=h.hair;x.beginPath();x.ellipse(0,-18,16,14,0,0,7);x.fill();
if(long){x.beginPath();x.moveTo(-14,-12);x.quadraticCurveTo(-28,10,-18,28);x.quadraticCurveTo(-8,18,-10,0);x.fill();x.beginPath();x.moveTo(14,-12);x.quadraticCurveTo(28,10,18,28);x.quadraticCurveTo(8,18,10,0);x.fill()}
x.fillStyle=h.hair2;x.beginPath();x.ellipse(-6,-22,6,5,0,0,7);x.fill();x.beginPath();x.ellipse(6,-22,6,5,0,0,7);x.fill();
x.fillStyle='#ffe8d6';x.beginPath();x.ellipse(0,-12,11,12,0,0,7);x.fill();
x.fillStyle=h.eye;x.beginPath();x.arc(-4,-12,2.2,0,7);x.arc(4,-12,2.2,0,7);x.fill();
x.fillStyle='#fff';x.beginPath();x.arc(-3.2,-12.5,0.8,0,7);x.arc(4.8,-12.5,0.8,0,7);x.fill();
x.restore()}
function paint(o){const {k,x:px,y:py,r,ph,hit,hp,max}=o;x.save();x.translate(px,py);x.rotate(ph);const col=['#ff5fa2','#5ee7ff','#ffd24a','#a78bfa','#34d399'][k%5];x.fillStyle=hit?'#fff':col;x.beginPath();x.moveTo(0,-r);for(let i=0;i<6;i++){const a=i*Math.PI/3,rr=i%2?r*.55:r;x.lineTo(Math.sin(a)*rr,-Math.cos(a)*rr)}x.closePath();x.fill();
if(max>1){x.fillStyle='#0b0628';x.fillRect(-r*.6,-r*.15,r*1.2,r*.3);x.fillStyle='#ffd24a';x.fillRect(-r*.6,-r*.15,r*1.2*(hp/max),r*.3)}x.restore()}
function txt(s,x,y,sz=20,c='#fff',a='center'){x.fillStyle=c;x.font=`800 ${sz}px "Trebuchet MS",sans-serif`;x.textAlign=a;x.textBaseline='middle';x.fillText(s,x,y)}
function dot(x,y,r,c){x.fillStyle=c;x.beginPath();x.arc(x,y,r,0,7);x.fill()}
let lv=0,kills=0,en=0,banner=0;
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;
if(st=='play'){
  p.x+=(p.tx-p.x)*12*dt;p.y+=(p.ty-p.y)*12*dt;p.tx=Math.max(40,Math.min(W-40,p.tx));p.ty=Math.max(60,Math.min(H-40,p.ty));
  p.tilt+=( (p.tx-p.x)*.02 - p.tilt)*8*dt;if(p.inv>0)p.inv-=dt;
  cool-=dt;if(cool<=0){cool=.12;const a=Math.atan2(keys['ArrowUp']||-keys['ArrowDown']||0,keys['ArrowRight']||-keys['ArrowLeft']||0);const dx=keys['d']||-keys['a']||0,dy=keys['s']||-keys['w']||0;
  shots.push({x:p.x,y:p.y-20,vx:0,vy:-14,r:4,c:'#fff'});sfx(880,.05,.04)}
  shots.forEach(s=>{s.x+=s.vx;s.y+=s.vy});shots=shots.filter(s=>s.y>-20&&s.x>-20&&s.x<W+20);
  spawn-=dt;if(spawn<=0&&!boss){const [need,kind]=STAGE[lv];if(kills<need){const side=Math.random()<.5?0:1;rocks.push({x:side? -30:W+30,y:40+Math.random()*200,vx:(side?1:-1)*(1.5+Math.random()*2),vy:.5+Math.random(),r:18+Math.random()*14,hp:1+Math.floor(lv/2),max:1+Math.floor(lv/2),k:kind||Math.floor(Math.random()*4),ph:0});spawn=.6+Math.random()*.5}else if(lv<4){lv++;kills=0;banner=2.5;sfx(220,.3,.1)}else if(!boss){boss={x:400,y:80,vx:2,hp:40,max:40,ph:0,t:0};banner=2.5;sfx(55,.5,.2,'sawtooth')}}
  rocks.forEach(r=>{r.x+=r.vx;r.y+=r.vy;r.ph+=dt*2;if(r.x< -40||r.x>W+40)r.vx*=-1});
  if(boss){boss.t+=dt;boss.x+=boss.vx;if(boss.x<80||boss.x>W-80)boss.vx*=-1;boss.ph+=dt;if(boss.t>1.2){boss.t=0;for(let i=-2;i<=2;i++)rocks.push({x:boss.x,y:boss.y+30,vx:i*1.5,vy:2.5,r:14,hp:2,max:2,k:4,ph:0})}}
  shots.forEach(s=>rocks.forEach(r=>{if(Math.hypot(s.x-r.x,s.y-r.y)<s.r+r.r){r.hp--;s.y=-999;score+=10;fx.push({x:r.x,y:r.y,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,t:.4,c:'#ffd24a'});if(r.hp<=0){kills++;sfx(150,.1,.08);if(Math.random()<.15)gems++}}}));
  if(boss)shots.forEach(s=>{if(Math.hypot(s.x-boss.x,s.y-boss.y)<s.r+40){boss.hp--;s.y=-999;score+=20;fx.push({x:s.x,y:s.y,t:.3,c:'#a78bfa'});if(boss.hp<=0){st='win';try{localStorage.novaBest=Math.max(best,score)}catch(e){};sfx(80,.6,.2)}}});
  rocks=rocks.filter(r=>r.hp>0&&r.y<H+40);
  rocks.forEach(r=>{if(p.inv<=0&&Math.hypot(p.x-r.x,p.y-r.y)<p.r+r.r){p.hp--;p.inv=1.2;sfx(100,.2,.12,'sawtooth');fx.push({x:p.x,y:p.y,t:.5,c:'#ff5fa2',say:'-1'});if(p.hp<=0){st='lose';try{localStorage.novaBest=Math.max(best,score)}catch(e){}}}});
  if(boss&&p.inv<=0&&Math.hypot(p.x-boss.x,p.y-boss.y)<p.r+45){p.hp--;p.inv=1.2;sfx(100,.2,.12,'sawtooth')}
  en=Math.min(100,en+dt*8);banner=Math.max(0,banner-dt);
  fx.forEach(f=>{f.t-=dt;f.x+=f.vx||0;f.y+=f.vy||0});fx=fx.filter(f=>f.t>0);
}
x.clearRect(0,0,W,H);
x.fillStyle='#0b0628';x.fillRect(0,0,W,H);
stars.forEach(s=>{s.y+=s.z*30*dt;if(s.y>H){s.y=0;s.x=Math.random()*W}x.globalAlpha=.3+s.z*.5;dot(s.x,s.y,s.s,'#fff')});x.globalAlpha=1;
if(st=='menu'){
  txt('NOVA BREAKOUT',400,90,48,'#ffd24a');txt('Pilih hero',400,150,22);
  [[200,260,0],[600,260,1]].forEach(([hx,hy,i])=>{const on=pick===i;x.fillStyle=on?'#1a1040':'#120a3a';x.fillRect(hx-90,hy-100,180,200);x.strokeStyle=on?'#ffd24a':'#3a2a6a';x.lineWidth=on?4:2;x.strokeRect(hx-90,hy-100,180,200);hero(HERO[i],hx,hy-20,1.4,time);txt(HERO[i].n,hx,hy+70,20,on?'#ffd24a':'#aaa')});
  txt('Ketuk hero lalu MAIN',400,390,18,'#aaa');x.fillStyle='#ff5fa2';x.beginPath();x.roundRect(300,410,200,40,12);x.fill();txt('MAIN',400,430,22,'#fff');
  txt('Terbaik: '+best,400,30,16,'#6ff3ff');
}else{
  x.save();x.globalCompositeOperation='lighter';
  shots.forEach(s=>dot(s.x,s.y,s.r,s.c));
  rocks.forEach(r=>paint({...r,hit:0}));
  if(boss){x.save();x.translate(boss.x,boss.y);x.rotate(Math.sin(boss.ph)*0.1);x.fillStyle='#2a1050';x.beginPath();x.ellipse(0,0,55,40,0,0,7);x.fill();x.fillStyle='#a78bfa';x.beginPath();x.ellipse(0,-10,30,22,0,0,7);x.fill();x.fillStyle='#ff5fa2';x.beginPath();x.arc(-12,-12,5,0,7);x.arc(12,-12,5,0,7);x.fill();x.restore();
  x.fillStyle='#0b0628';x.fillRect(boss.x-50,boss.y-55,100,8);x.fillStyle='#ff5fa2';x.fillRect(boss.x-50,boss.y-55,100*(boss.hp/boss.max),8)}
  fx.forEach(f=>{x.globalAlpha=Math.min(1,f.t*2.5);if(f.ring){x.strokeStyle=f.c;x.lineWidth=f.t*9;x.beginPath();x.arc(f.x,f.y,f.ring*(1-f.t/.45),0,7);x.stroke()}else dot(f.x,f.y,1+f.t*5,f.c)});
  x.globalCompositeOperation='source-over';x.globalAlpha=1;fx.forEach(f=>f.say&&txt(f.say,f.x,f.y,18,f.c));
  if(p.hp>0&&(p.inv<=0||ult>0||Math.sin(t*30)>0)){x.save();x.translate(p.x,p.y);x.rotate(p.tilt);hero(HERO[pick],0,0,1,t);x.restore()}
  x.restore();
  txt('♥'.repeat(Math.max(0,p.hp)),62,37,22,'#ff8fc0','left');txt('II',30,36,24);
  txt('Poin '+score,785,28,22,'#ffd24a','right');txt(lv<4?`Tahap ${lv+1}/5   ${kills}/${STAGE[lv][0]}`:'Tahap 5/5   Kaisar Void',785,50,15,'#fff','right');
  dot(735,385,42,en<100?'#332b5c':'#19b8e8');x.strokeStyle='#6ff3ff';x.lineWidth=en<100?6:8+Math.sin(t*10)*3;x.beginPath();x.arc(735,385,46,-1.57,-1.57+en*.0628);x.stroke();txt('Ultimate',735,383,15);txt(en<100?en+'%':'Siap!',735,404,15);
  if(banner>0&&st=='play'){x.globalAlpha=Math.min(1,banner);txt(lv<4?'Tahap '+(lv+1):'Kaisar Void datang!',400,200,44,'#ffd24a');txt(['Pemanasan','Kawanan membesar','Awas peluru musuh','Badai monster','Kalahkan sang kaisar'][lv],400,235,18);x.globalAlpha=1}
  if(st!='play'){x.fillStyle='#0b0628cc';x.fillRect(0,0,W,H);txt(st=='win'?'Kamu menamatkan game!':st=='pause'?'Jeda':'Kamu kalah',400,200,40);txt(`Poin ${score} | Terbaik ${best}`,400,245,20,'#ffd24a');txt(st=='pause'?'Ketuk untuk lanjut':'Ketuk untuk main lagi',400,295,18)}}
 requestAnimationFrame(loop)}
const pos=e=>{const r=C.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
onpointerdown=e=>{const[a,b]=pos(e);
 if(st=='menu'){if(b>370&&Math.abs(a-400)<100)start();else if(b>140&&b<360)pick=a<400?0:1}
 else if(st=='pause')st='play';else if(st!='play')st='menu';
 else if(a<70&&b<60)st='pause';else if(Math.hypot(a-735,b-385)<50)bomb();else drag={id:e.pointerId,a,b}};
onpointermove=e=>{if(drag&&e.pointerId==drag.id&&st=='play'){const[a,b]=pos(e);p.tx+=(a-drag.a)*1.3;p.ty+=(b-drag.b)*1.3;drag.a=a;drag.b=b}};
onpointerup=onpointercancel=e=>{if(drag?.id==e.pointerId)drag=null};
onkeydown=e=>{keys[e.key]=1;if(e.key==' ')bomb();if(e.key=='Enter'){if(st=='menu')start();else if(st!='play')st=st=='pause'?'play':'menu'}};
onkeyup=e=>keys[e.key]=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st=='play')st='pause'});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
bake();document.getElementById('load').className='done';requestAnimationFrame(loop);
