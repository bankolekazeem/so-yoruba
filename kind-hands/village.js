// Kind hands, part 4: the village, the dressing up mirror, the evening party and bedtime
const GAMES3=3; // how many friends need help before the party
const ICON={bath:()=>{rr(-24,-12,48,30,10,'#ffcf3f');for(const[x,y]of[[-10,-2],[6,6],[12,-4]])ci(x,y,3.5,'#e0a21c');for(const[x,y,r]of[[-16,-22,8],[2,-26,11],[18,-20,7]])bubblePic(x,y,r),c.stroke()},drum:()=>at2(0,-18,()=>drumPic(0),0,.38),food:()=>at2(-2,10,()=>slice('melon',38,-PI*.85,-PI*.15)),tower:()=>{rr(-27,0,25,25,6,COL[1]);rr(2,0,25,25,6,COL[2]);rr(-13,-28,26,26,6,COL[0])},care:()=>at2(0,0,()=>plaster(0,0,1,COL[5]),-.5),sky:()=>balloonPic(0,-8,24),party:()=>at2(0,26,()=>gift(0),0,.42),dress:()=>at2(0,26,()=>WEAR[WEARS[world.hats-1]][0]=='hat'?WEAR[WEARS[world.hats-1]][1]():WEAR.fila[1](),0,.52)};
const plaster=(x,y,s=1,f='#ffb86b')=>at2(x,y,()=>{rr(-34,-12,68,24,12,f);rr(-13,-12,26,24,3,lt(f,.5));for(const a of[-5,5])for(const b of[-4,4])ci(a,b,1.9,dk(f,.25));heart(-24,1,.17,'#fff');heart(24,1,.17,'#fff')},0,s);
function balloonPic(x,y,R){at2(x,y,()=>{for(const s of[-1,1])ln([[s*R*.55,R*.8],[s*R*.26,R*1.55]],'#8a5a36',Math.max(2,R*.03));c.save();c.beginPath();c.moveTo(-R*.3,R*1.2);c.bezierCurveTo(-R*.5,R*.9,-R,R*.5,-R,0);c.arc(0,0,R,PI,0);c.bezierCurveTo(R,R*.5,R*.5,R*.9,R*.3,R*1.2);c.closePath();c.fillStyle=COL[0];c.fill();c.clip();[[.86,COL[2]],[.6,COL[3]],[.32,COL[1]]].forEach(([k,f])=>el(0,R*.1,R*k,R*1.25,f));for(let i=-3;i<=3;i++)heart(i*R*.34,R*.12+Math.abs(i)*-R*.02,R*.0055,'#fff');el(-R*.4,-R*.45,R*.16,R*.3,'#ffffff55',.5);c.restore()})}
const STOPS=[{k:'school',x:815,who:'teacher'},{k:'drum',x:1230,who:'ijapa'},{k:'food',x:2150,who:'mama'},{k:'tower',x:2620,who:'ada'},{k:'care',x:3060,who:'dog'},{k:'sky',x:3480,who:'tobi'},{k:'bath',x:4060,who:'goat'}],TREE=1700,WW=4320;
let day={done:[],t:.25,hx:330};
const bubbleAt=(x,y,k,s=1)=>{at2(x,y+sin(now*3+x)*5,()=>{fp('M-10 30L0 54L14 28Z','#fff');c.shadowColor='#1b0f3a40';c.shadowBlur=12;ci(0,0,44,'#fff');c.shadowColor='transparent';at2(0,2,ICON[k],0,.9)},0,s*(1+.05*sin(now*3+x)))};
PLACES.title=()=>{const g=()=>H*.78,cast=[new Actor({kind:'goat',f:1,party:null}),new Actor({kind:'ada'}),hero({s:1}),new Actor({kind:'ijapa',f:-1}),new Actor({kind:'mama'})];let up=0;
 return{title:1,parents:1,song:'',wait:1.5,
 layout(){const w=Math.min(W,900);cast.forEach((a,i)=>{a.x=W/2+[-.4,-.2,0,.22,.4][i]*w;a.y=g()+[16,0,26,34,0][i];a.s=[.95,.95,1.3,.95,.98][i]*Math.min(1.1,BIG)})},
 start(){this.layout();cast.forEach((a,i)=>after(.2+i*.12,()=>a.hop(380)));tw(day,{t:.3},.1)},
 update(d){up=Math.min(1,up+d);cast.forEach((a,i)=>{a.update(d);a.pose(i==2?150+sin(now*8)*18:12,12);if(Math.random()<d*.16)a.hop(330);a.see({x:W/2,y:H*.45})})},
 draw(){meadow(W,H,g()-26,now,.5);const r=Math.min(104,H*.13);sunPic(W/2,H*.44+(1-EASE.back(up))*300,r,now,'laugh');cloudPic(W*.14+sin(now*.2)*20,H*.24,1,'#fff','calm',now);cloudPic(W*.87-sin(now*.25)*20,H*.31,.85);bunting(-20,W+20,TOP*.35,26,now);cast.forEach(a=>a.draw());
  at2(W/2,H*.915,()=>{c.shadowColor='#1b0f3a55';c.shadowBlur=14;c.shadowOffsetY=5;rr(-64,-42,128,84,42,'#ff4f7b');c.shadowColor='transparent';fp('M-14 -23L26 0L-14 23Z','#fff');sp('M-14 -23L26 0L-14 23Z','#fff',9)},0,1+.05*sin(now*4))},
 hint:()=>({k:'tap',a:{x:W/2,y:H*.915}}),
 down(p){FX.rooster();spark(p.x,p.y,'star',8);day={done:[],t:.25,hx:330};lesson={done:[]};cast.forEach(a=>a.hop(450));go('village',{},p.x,p.y)}}};
PLACES.village=arg=>{
 const z=()=>clamp(H/790,1,1.55),gy=()=>H*.77,left=()=>GAMES3-day.done.length,party=()=>left()<=0;
 const h=hero({x:arg.from?STOPS.find(s=>s.k==arg.from).x-95:day.hx,y:30}),stops=STOPS.map(s=>({...s,a:new Actor({kind:s.who,x:s.x,y:0,f:-1,mood:'sad',dirty:s.k=='bath'})}));
 const train=[];for(const k of day.done){const s=stops.find(q=>q.k==k);s.a.mood='happy';if(k!=arg.from)train.push(s.a)}
 const hen=new Actor({kind:'hen',x:560,y:64,s:.8}),chicks=Array.from({length:Math.min(6,1+world.day)},(_,i)=>new Actor({kind:'chick',x:520-i*30,y:70+i%2*8,s:.9})),eggs=[],fruit=[],trail=[];
 const trees=[{x:470,s:.95,sh:0},{x:TREE,s:1.7,sh:0},{x:2390,s:.9,sh:0},{x:3290,s:.95,sh:0}],homes=[{x:230,wall:'#ff9f68',roof:'#b5473c',door:'#2b9aa0',me:1},{x:3860,wall:'#5cc2c7',roof:'#8c4a63',door:'#ffb52e'},{x:1950,wall:'#ffd166',roof:'#4f6fb5',door:'#e0486a'},{x:2860,wall:'#c89bf0',roof:'#b5473c',door:'#2f9d5f'}].map(q=>({...q,o:0,n:0})),PEEK=['frog','hen','tobi','cat'];
 const wash=[0,0,0,0].map(()=>({r:0})),sky1=[{x:.2,y:.2,s:1,r:0},{x:.62,y:.13,s:.8,r:0},{x:.95,y:.25,s:1.1,r:0}],van={x:-400,go:0},pond={j:0},sun={cool:0,m:'happy'};let cam=0,rain=0,bow=0,goal=null,tx=h.x,busy=0,bloom=arg.from?0:1,stepT=0,edge=[];const view=()=>W/z(),old=world.flowers-(arg.from?5:0);
 const scr=(x,y)=>({x:(x-cam)*z(),y:gy()+y*z()}),un=p=>({x:p.x/z()+cam,y:(p.y-gy())/z()}),target=()=>party()?{x:TREE,k:'party'}:null,open=()=>party()?[]:stops.filter(s=>!day.done.includes(s.k));
 const camTo=()=>clamp(h.x-view()/2,0,WW-view());
 const arrive=()=>{const g=goal;goal=null;if(!g)return;h.hop(380);FX.chime(3);day.hx=h.x;busy=1;after(.45,()=>{const p=scr(g.x,-90);go(g.k=='school'?lesson.been?'hall':'bye':g.k,{},p.x,p.y);if(g.k=='school')lesson.been=1})};
 const walk=(x,g)=>{tx=clamp(x,60,WW-60);goal=g||null};
 const ring=p=>{const q=scr(p.x,p.y||0);return q};
 function peek(H1){return o=>{at2(0,0,()=>{const k=H1.n%4;if(k==0){el(0,-16,20,17,'#57b947');for(const s of[-1,1]){ci(s*10,-32,9,'#57b947');ci(s*10,-33,6,'#fff');ci(s*10,-33,3.4,INK)}qd([-9,-14],[0,-7],[9,-14],INK,3)}else at2(-4,6,()=>{const a=new Actor({kind:['','hen','ada','ijapa'][k],t:now,bl:1,mood:'laugh',noShadow:1,s:1});a.draw()},0,k==2?.52:.5)},0,1,1)}}
 const S1={parents:1,song:party()?'night':'day',wait:4,leave:null,
 start(){cam=camTo();const want=[.3,1.1,2.1,3.55][Math.min(3,day.done.length)];if(!party())music('day');
  if(arg.from){const s=stops.find(q=>q.k==arg.from);busy=1;h.pose(150);s.a.mood='laugh';h.mood='laugh';s.a.hop();after(.35,async()=>{FX.chime(6);tw({get b(){return bloom},set b(v){bloom=v}},{b:1},1.4,'back');for(let i=0;i<5;i++)after(i*.16,()=>{const q=flowerAt(old+i),p=scr(q.x,q.y);spark(p.x,p.y,'star',5,{v:110})});s.a.hop(480);await nap(1.3);h.pose(12);h.mood=s.a.mood='happy';train.unshift(s.a);busy=0;await tw(day,{t:want},2.2);if(party()){say('party');FX.bird();walk(TREE-130);const p=scr(TREE,-200);spark(p.x,p.y,'star',16,{v:260})}})}else{tw(day,{t:want},.1);if(!party())after(.6,()=>say('who'))}},
 layout(){cam=camTo()},
 update(d){const held=pressing();if(held&&held.walk&&now-held.t>.25&&!busy){tx=clamp(un(held).x,60,WW-60)}
  const dx=tx-h.x;h.walk=Math.abs(dx)>6;if(h.walk){const v=Math.min(Math.abs(dx)*5,goal?520:390)*Math.sign(dx);h.x+=v*d;h.f=Math.sign(dx);h.pose(30+sin(h.t*11)*26,30-sin(h.t*11)*26);if((stepT-=d)<0){stepT=.27;FX.step();const q=scr(h.x,h.y);spark(q.x,q.y,'puff',1,{f:'#fff6dc80',v:30,vy:-10,g:0,d:.5,s:.6})}trail.push(h.x);if(trail.length>400)trail.shift()}else{if(!busy)h.pose(12);if(goal&&!busy)arrive()}
  train.forEach((a,i)=>{const w=h.x-h.f*(78+i*88),e=w-a.x;a.y=22-i*9;a.walk=Math.abs(e)>8;if(a.walk){a.x+=clamp(e*4,-460,460)*d;a.f=Math.sign(e)}else a.f=h.f});
  cam+=(camTo()-cam)*Math.min(1,d*5);h.update(d);
  for(const s of stops){s.a.update(d);if(!day.done.includes(s.k)&&!party()){s.a.see({x:h.x,y:-120});s.a.f=h.x<s.x?-1:1;const close=Math.abs(h.x-s.x)<330;s.a.mood=close?(s.k=='drum'||s.k=='food'||s.k=='sky'||s.k=='school'?'happy':'sad'):s.k=='care'||s.k=='bath'?'sad':'happy';if(['ada','mama','tobi','teacher'].includes(s.a.kind))s.a.pose(close?145+sin(now*9)*20:12,12);if(s.k=='drum'&&Math.random()<d*1.4){s.a.squash(3)}if(s.k!='care'&&close&&Math.random()<d*.5)s.a.hop(300)}}
  hen.update(d);chicks.forEach(a=>a.update(d));if(!hen.go&&Math.random()<d*.25)hen.go=clamp(hen.x+rnd(-170,170),400,700);if(hen.go){const e=hen.go-hen.x;hen.walk=1;hen.f=Math.sign(e);hen.x+=hen.f*60*d;if(Math.abs(e)<4){hen.go=0;hen.walk=0}}chicks.forEach((a,i)=>{const e=hen.x-hen.f*(44+i*25)-a.x;a.walk=Math.abs(e)>7;if(a.walk){a.f=Math.sign(e);a.x+=clamp(e*2.4,-130,130)*d}});
  for(const f of fruit){if(f.y<f.g){f.vy+=900*d;f.y+=f.vy*d;if(f.y>=f.g){f.y=f.g;if(f.vy>150){f.vy*=-.35;f.y-=1}else f.vy=0}}}
  for(const q of homes)if(q.hold&&(q.hold-=d)<=0)tw(q,{o:0},.3);for(const t of trees)t.sh*=.92;for(const w of wash)w.r*=.97;if(van.go){van.x+=van.v*d;if(van.x>cam+view()+300){van.go=0}}if(rain>0){rain-=d;if(rain<=0)tw({get b(){return bow},set b(v){bow=v}},{b:1},1).then(()=>{nameIt('rainbow');after(9,()=>tw({get b(){return bow},set b(v){bow=v}},{b:0},1))})}if(pond.j>0)pond.j=Math.max(0,pond.j-d);if(!van.go&&Math.random()<d*.03){van.go=1;van.v=170;van.x=cam-280}
  if(party()&&Math.random()<d*2)spark(rnd(0,W),gy()-rnd(20,260),'dot',1,{f:'#ffe98a',v:25,vy:-10,g:-8,d:2.4,s:.6})},
 draw(){const t=day.t,nt=night(t),tint=f=>blend(f,'#2a2566',nt*.6),Z=z();sky(t,W,H);starry(W,H,nt,now);
  const sy=H*(t<3?.17:.17+(t-3)*.9);if(t<3.5)sunPic(W*.8,Math.max(sy,TOP+20),44,now,sun.m,sun.cool>now);if(nt>.1)moonPic(W*.2,mix(H*.5,Math.max(H*.15,TOP+30),nt),40,now);
  if(bow>.01){c.globalAlpha=bow*.75;COL.slice(0,5).forEach((f,i)=>{c.strokeStyle=f;c.lineWidth=15;c.beginPath();c.arc(W*.42,gy(),Math.min(W*.62,H*.5)-i*15,PI,TAU);c.stroke()});c.globalAlpha=1}
  hills(W,gy()-60*Z,58,tint('#b5e3b0'),cam*.25,1);hills(W,gy()-34*Z,38,tint('#93d58a'),cam*.45+500,3);
  for(const q of sky1){const x=((q.x*W*1.3+now*7-cam*.12)%(W*1.3)+W*1.3)%(W*1.3)-W*.15;q.sx=x;q.sy=Math.max(q.y*H,TOP+10);cloudPic(x,q.sy,q.s,blend(q.r>now?'#9db4cc':'#ffffff','#3a3478',nt*.6),q.r>now?'wow':'calm',now);if(q.r>now&&Math.random()<.5)bits.push({x:x+rnd(-45,45),y:q.sy+20,vx:0,vy:420,g:300,k:'drop',s:.9,r:0,vr:0,f:'#8fd6ff',t:0,d:(gy()-q.sy)/620})}
  c.save();c.translate(-cam*Z,gy());c.scale(Z,Z);const on=(x,m=260)=>x>cam-m&&x<cam+view()+m;
  c.fillStyle=lg(-26,0,tint('#8ed673'),tint('#7ccb60'));c.fillRect(cam-5,-26,view()+10,30);
  for(let x=120;x<WW;x+=620)if(on(x))palm(x,-16,.95,now+x,tint('#2f9d5f'));
  c.fillStyle=tint('#8b7fa0');c.fillRect(cam-5,-18,view()+10,0);
  if(van.go)danfo(van.x,-22,.72,now,1);
  for(const q of homes)if(on(q.x)){house(q.x,0,190,150,tint(q.wall),tint(q.roof),tint(q.door),q.o,nt>.3,peek(q));if(q.me)at2(q.x,-132,()=>heart(0,0,.5))}
  if(on(985,300))schoolHouse(985,0,1,tint);
  for(const q of trees)if(on(q.x,330)){bigTree(q.x,4,q.s,now+q.x,tint('#3aa35c'),sin(now*30)*q.sh);if(q.s<1.5)for(let i=0;i<3;i++)mango(q.x-50+i*48,-205+(i%2)*26,.8,sin(now*2+i)*.1)}
  c.fillStyle=lg(0,H/Z*.25,tint('#86d468'),tint('#5fb54c'));c.fillRect(cam-5,0,view()+10,H/Z*.3);
  // washing line, pond and market stall
  if(on(1430,300)){ln([[1330,0],[1330,-118]],tint('#8a5a36'),8);ln([[1560,0],[1560,-118]],tint('#8a5a36'),8);qd([1330,-112],[1445,-96],[1560,-112],'#fff',3);wash.forEach((w,i)=>at2(1366+i*52,-104+Math.sin(i*1.05+.5)*4,()=>{const f=tint(COL[(i+1)%6]);i%2?fp('M-20 0H20L16 52H3L0 22L-3 52H-16Z',f):fp('M-14 0H14L27 12L18 24L14 20V46H-14V20L-18 24L-27 12Z',f)},sin(now*1.6+i)*.08+sin(now*16)*w.r))}
  if(on(790,300)){el(690,58,92,20,tint('#4cb6e8'));el(676,54,52,9,tint('#8fd8f5'));if(pond.j>0){const k=1-pond.j/.9;at2(650+k*80,56-sin(k*PI)*95,()=>{el(0,0,18,10,COL[5]);fp('M-14 0L-30 -10V10Z',COL[5]);ci(9,-2,2.6,INK)},-1+k*2.2)}}
  if(on(2150,300)){for(const x of[2040,2260])ln([[x,0],[x,-182]],tint('#8a5a36'),9);for(let i=0;i<8;i++)rr(2022+i*32,-212,32,46,[0,0,16,16],tint(i%2?'#fff':COL[0]))}
  for(let i=0;i<14;i++){const x=Math.ceil(cam/170)*170+i*60-120;tuft(x,14+(x*7%50+50)%50,tint('#58ad47'))}
  for(let i=0;i<world.flowers;i++){const q=flowerAt(i);if(on(q.x,20)){const k=i>=old?clamp(bloom*1.3-(i-old)*.06,0,1.2):1;if(k>.02){ln([[q.x,q.y],[q.x,q.y-15*k]],tint('#3f9a45'),3);flower(q.x,q.y-19*k,k*.95,tint(COL[i%6]))}}}
  for(const s of stops)if(on(s.x)){if(s.k=='drum'&&!day.done.includes('drum')&&!party())at2(s.x+76,-54,()=>drumPic(1,0),0,.5);if(s.k=='tower'&&!day.done.includes(s.k))for(let i=0;i<4;i++)rr(s.x+56+[0,38,18,-30][i],-32-(i==2?34:0)+6,32,32,7,tint(COL[i]));if(s.k=='sky')at2(s.x+120,0,()=>{balloonPic(0,-190+sin(now)*4,58);rr(-22,-44,44,40,8,tint('#a8663a'));},0);if(s.k=='care'){rr(s.x-80,-26,160,14,6,tint('#b57a48'));for(const q of[-60,60])rr(s.x+q-6,-16,12,20,3,tint('#8a5a36'))}}
  const walkers=[...stops.map(s=>s.a),...train.filter(a=>!stops.some(s=>s.a==a)),h,hen,...chicks].filter(a=>on(a.x)).sort((a,b)=>a.y-b.y);
  for(const a of walkers){const s=stops.find(q=>q.a==a);a.draw();if(s&&s.k=='bath'&&!day.done.includes('bath'))for(const[x,y,r]of[[-30,-60,12],[4,-78,10],[20,-50,13],[-14,-44,9],[58,-130,7]])el(a.x+x*a.f,a.y+y,r,r*.8,'#7a4e2c');if(s&&s.k=='care'&&!day.done.includes('care'))at2(a.x+30*a.f,a.y-24,()=>plaster(0,0,.42,'#fff'),.3)}
  for(const e of eggs)el(e.x,e.y,9,11,'#fff6e6');for(const f of fruit)mango(f.x,f.y-14,.8,f.r);
  if(party()){bunting(TREE-420,TREE-20,-250,30,now,1);bunting(TREE+20,TREE+420,-250,30,now,1)}
  c.restore();if(nt>0){c.fillStyle=`rgba(30,20,90,${nt*.16})`;c.fillRect(0,0,W,H)}
  edge=[];let shown=[];const P=(x,k)=>{const q=scr(x,party()?-330:k=='mama'||k=='school'?-250:-235);if(q.x<50||q.x>W-50){const s=q.x<50?0:1;edge.push({x:x,s,k,d:Math.abs(x-h.x)})}else shown.push(q.x),bubbleAt(q.x,Math.max(q.y,TOP+50),k,.95)};
  if(party())P(TREE,'party');else for(const s of open())P(s.x,s.k);if(h.x<760&&!party())P(330,'dress');
  for(const s of[0,1]){const e=edge.filter(q=>q.s==s&&q.k!='dress').sort((a,b)=>a.d-b.d)[0];if(e&&!shown.some(x=>Math.abs(x-(s?W-50:50))<110)){const x=s?W-50:50,y=gy()-190*Z;e.px=x;e.py=y;e.show=1;at2(x,y,()=>{fp(s?'M24 -24L52 0L24 24Z':'M-24 -24L-52 0L-24 24Z','#fff');ci(0,0,38,'#fff');at2(0,2,ICON[e.k],0,.74)},0,1+.06*sin(now*4))}}
  hearts(day.done.length,GAMES3)},
 hint(){if(busy)return;const k=target()||open().sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0];if(!k)return;const e=edge.find(q=>q.show&&q.x==k.x);if(e)return{k:'tap',a:{x:e.px,y:e.py}};return{k:'tap',a:scr(k.x,-70)}},
 down(p){if(busy)return;const e=edge.find(q=>q.show&&Math.hypot(p.x-q.px,p.y-q.py)<62);if(e){FX.tap();return walk(e.x-(e.x<h.x?-95:95)*(e.k=='party'?1.3:1),party()?{x:TREE,k:'party'}:stops.find(s=>s.x==e.x))}
  const u=un(p),hit=(x,y,r)=>Math.hypot(u.x-x,u.y-y)<r;
  if(party()&&Math.abs(u.x-TREE)<190&&u.y>-420)return FX.tap(),walk(TREE-120,{x:TREE,k:'party'});
  if(h.x<760&&!party()&&(Math.hypot(p.x-scr(330,0).x,p.y-Math.max(scr(0,-235).y,TOP+50))<54)||hit(230,-60,90)&&homes[0].o>.5){day.hx=h.x;busy=1;FX.chime(2);return go('dress',{},p.x,p.y)}
  for(const s of open())if(Math.abs(u.x-s.x)<80&&u.y>-300&&u.y<60||s.k=='sky'&&hit(s.x+120,-170,90)){FX.tap();s.a.squash(4);return walk(s.x-(s.x<h.x?-95:95),s)}
  // the village itself is a toy
  if(hit(h.x,-90,70)){FX.giggle();h.hop(520);h.mood='laugh';after(.8,()=>h.mood='happy');const q=scr(h.x,-170);return spark(q.x,q.y,'heart',5)}
  for(const a of train)if(hit(a.x,-60,60)){talkTo(a);const q=scr(a.x,-130);return spark(q.x,q.y,'heart',4)}
  if(day.t<3.3&&Math.hypot(p.x-W*.8,p.y-Math.max(H*.17,TOP+20))<70){sun.cool=now+5;nameIt('sun');FX.giggle();return spark(p.x,p.y,'star',8)}
  for(const q of sky1)if(Math.hypot(p.x-q.sx,p.y-q.sy)<70*q.s){q.r=now+2.6;rain=2.8;nameIt('rain');FX.water();return}
  if(hit(hen.x,-28,55)){hen.flap=1;nameIt('hen');hen.hop(430);FX.hen();after(.7,()=>hen.flap=0);if(eggs.length<5)eggs.push({x:hen.x-hen.f*26,y:hen.y-8});const q=scr(hen.x,-40);return spark(q.x,q.y,'leaf',6,{f:'#fff',g:120})}
  for(const a of chicks)if(hit(a.x,a.y-20,26)){a.hop(300);nameIt('chick');return FX.chick()}
  for(const e of eggs)if(hit(e.x,e.y,26)){eggs.splice(eggs.indexOf(e),1);FX.pop();FX.chick();nameIt('chick');const a=new Actor({kind:'chick',x:e.x,y:e.y+6,s:.8});a.hop(330);if(chicks.length<9)chicks.push(a);return}
  if(hit(690,50,85)){pond.j=.9;nameIt('fish');FX.splash();return spark(p.x,p.y,'drop',12,{f:'#8fd6ff',v:200,vy:-200})}
  for(const f of fruit)if(hit(f.x,f.y-14,32)){fruit.splice(fruit.indexOf(f),1);FX.munch();nameIt('mango');h.mood='chew';after(1,()=>h.mood='happy');return spark(p.x,p.y,'dot',8,{f:'#ffb02e'})}
  for(const q of homes)if(hit(q.x,-46,56)){if(q.o<.1){q.n++;tw(q,{o:1},.35,'back');q.hold=2.6;nameIt(['frog','hen','hello','ijapa'][q.n%4]);FX.zip();FX.giggle()}else tw(q,{o:0},.2);return}
  for(const q of trees)if(hit(q.x,-170*q.s,110*q.s)||hit(q.x,-60,28)){q.sh=.07;nameIt('tree');FX.rub();const v=scr(q.x,-210*q.s);spark(v.x,v.y,'leaf',8,{f:'#4fb868',sp:80,g:90,vy:0});if(q.s<1.5&&fruit.length<8)fruit.push({x:q.x+rnd(-70,70),y:-170,vy:0,g:rnd(14,60),r:rnd(-1,1)});return}
  for(let i=0;i<4;i++)if(hit(1366+i*52,-80,32)){wash[i].r=.5;nameIt(i%2?'pants':'shirt');return FX.whoosh()}
  if(van.go&&hit(van.x,-60,100)){FX.honk();nameIt('bus');van.v=560;return spark(p.x,p.y,'note',4)}
  FX.tap();p.walk=1;spark(p.x,p.y,'dot',3,{f:'#fff',v:70,g:0,vy:0,d:.5});walk(u.x)}};
 return S1};
const flowerAt=i=>({x:90+((i*.6180339+.13)%1)*(WW-180),y:22+((i*.7548776)%1)*62});
const talkTo=a=>{a.hop(440);a.mood='laugh';nameOf(a);after(.9,()=>a.mood='happy');(FX[a.kind]||FX.giggle)()};
const won=async k=>{if(!day.done.includes(k)){day.done.push(k);world.flowers=Math.min(60,world.flowers+5);saveWorld()}cheer(50);FX.chime(6);await say('kare',name?' '+name:'');await nap(.9);go('village',{from:k})};
// ---------- dressing up ----------
const WNAME={fila:'hat',flowers:'flower',shades:'shades',phones:'phones',straw:'hat',stars:'glasses',crown:'crown',chef:'hat',cape:'cape'};
PLACES.dress=()=>{const h=hero({}),g=()=>H*(W>H?.86:.6),items=()=>WEARS.slice(0,world.hats),land=()=>W>H;let cells=[],ctl=[];const sc=()=>Math.min(1.9,g()*.9/230);
 const S1={leave:1,song:'day',layout(){h.x=land()?W*.27:W/2;h.y=g();h.s=sc();const x0=land()?W*.5:30,x1=W-30,n=3,w=(x1-x0)/n,y0=land()?TOP+84:g()+92;cells=WEARS.map((k,i)=>({k,lock:i>=world.hats,x:x0+w*(i%n+.5),y:y0+(i/n|0)*Math.min(150,(H-y0)/3),r:Math.min(62,w*.42,(H-y0)/3*.44)}));const cx=land()?W*.05+30:54;ctl=['hair','shirt','skin'].map((k,i)=>({k,x:cx,y:g()-h.s*(165-i*58)}));},
 start(){this.layout();after(.3,()=>{h.hop();FX.chime(3)})},update(d){h.update(d);h.pose(18+sin(now*2)*6);const p=pressing();if(p)h.see(p)},
 draw(){c.fillStyle='#ffdca8';c.fillRect(0,0,W,H);for(let y=0;y<H/70;y++)for(let x=0;x<W/70+1;x++)heart(x*70+(y%2)*35,y*70+20,.26,'#ffcd8c');c.fillStyle='#c77d4a';c.fillRect(0,g()-14,W,H);c.fillStyle='#b56d3e';for(let i=0;i<8;i++)c.fillRect(0,g()-14+i*58,W,4);
  const s=h.s;c.fillStyle='#8a4b8f';c.beginPath();c.ellipse(h.x,h.y-118*s,112*s,142*s,0,0,TAU);c.fill();c.fillStyle=lg(h.y-250*s,h.y,'#e9fbff','#b6e4f2');c.beginPath();c.ellipse(h.x,h.y-118*s,99*s,129*s,0,0,TAU);c.fill();ln([[h.x-52*s,h.y-190*s],[h.x-26*s,h.y-215*s]],'#fff',9);el(h.x,h.y+2,120*s,15*s,'#e0486a');h.draw();
  for(const q of cells){if(q.lock){ci(q.x,q.y,q.r,'#fff8ea80');at2(q.x,q.y+q.r*.45,()=>gift(0,'#c9a2d8'),0,q.r/130);continue}const on=Object.values(world.wear).includes(q.k);ci(q.x,q.y,q.r,on?'#ffe27a':'#fff8ea');if(on){c.strokeStyle='#ff4f7b';c.lineWidth=6;c.stroke()}const e=WEAR[q.k][0];if(q.k=='cape')at2(q.x,q.y,()=>fp('M-16 -30H16Q34 0 30 32Q0 42 -30 32Q-34 0 -16 -30Z','#e23358'));else at2(q.x,q.y+(e=='hat'?q.r*.62:4),WEAR[q.k][1],0,q.r/82)}
  for(const q of ctl){ci(q.x,q.y,37,'#fff8ea');at2(q.x,q.y,()=>{if(q.k=='hair'){ci(0,4,22,SHADE[world.skin]);fp('M-23 4Q-26 -24 0 -24T23 4Q14 -8 0 -8T-23 4Z','#22142c')}if(q.k=='shirt')fp('M-14 -20H14L28 -6L19 6L14 2V22H-14V2L-19 6L-28 -6Z',COL[world.shirt]);if(q.k=='skin')SHADE.forEach((f,i)=>{c.fillStyle=f;c.beginPath();c.moveTo(0,0);c.arc(0,0,25,i*PI/2,(i+1)*PI/2);c.fill()})})}},
 hint:()=>({k:'tap',a:cells[world.hats-1]}),
 down(p){for(const q of ctl)if(near(p,q,44)){if(q.k=='hair')world.hair=(world.hair+1)%4;if(q.k=='shirt')world.shirt=world.shirt%5+1;if(q.k=='skin')world.skin=(world.skin+1)%4;h.style=hero({}).style;saveWorld();if(q.k!='skin')nameIt(q.k);h.squash(7);FX.boing();return spark(h.x,h.y-110*h.s,'star',10,{v:260})}
  for(const q of cells)if(near(p,q,q.r+8)){if(q.lock){FX.no();return spark(q.x,q.y,'star',3)}const e=WEAR[q.k][0];world.wear[e]=world.wear[e]==q.k?null:q.k;saveWorld();nameIt(WNAME[q.k]);h.squash(7);h.mood=world.wear[e]?'laugh':'happy';after(.9,()=>h.mood='happy');FX.snap();return spark(h.x,h.head.y-20,'star',10,{v:230})}
  if(near(p,{x:h.x,y:h.y-110*h.s},110*h.s)){h.hop(480);h.mood='silly';after(1,()=>h.mood='happy');FX.giggle()}}};return S1};
// ---------- the evening party: open a present, then dance. It ends by itself and everyone gets sleepy ----------
PLACES.party=()=>{const g=()=>H*.74,kinds=['ada','mama','tobi','dog','goat','ijapa','hen'],gang=kinds.map((k,i)=>new Actor({kind:k,party:i,move:i%4})),h=hero({}),box={x:0,y:0,hits:0,s:0,open:0,k:null},rockets=[];let phase='in',t0=0,beat=0;
 const layout=()=>{const k=Math.min(1,W/900),two=W<760;gang.forEach((a,i)=>{const back=i%2==0,n=two?4:7,row=two?(i<4?0:1):0,j=two?(i<4?i:i-4):i;a.x=two?W*(row?[.2,.5,.8][j]:[.14,.38,.62,.87][j]):W*(.08+.14*i);a.y=g()+(two?(row?6:-130):(back?-70:0));a.s=(two?.86:.95)*Math.min(1.2,BIG)*(row?1:.9);a.f=a.x>W/2?-1:1});h.x=W*(two?.27:.32);h.y=g()+H*.19;h.s=1.15*Math.min(1.3,BIG);box.x=W*.62;box.y=g()+H*.19};
 const fire=(x,y)=>{FX.zip();rockets.push({x,y:H*.7,ty:y,t:0,f:any(COL)})};
 return{song:'dance',wait:2.5,layout,start(){layout();gang.forEach((a,i)=>after(.1*i,()=>a.hop()));after(.5,()=>{phase='gift';say('open')})},
 update(d){beat+=d*118/60*PI;const dance=phase=='dance';[h,...gang].forEach((a,i)=>{a.update(d);if(phase=='sleepy'){a.pose(12);return}const k=dance?1:.35;groove(a,(a.move??0)+(i%2),beat,k)});if(phase!='dance')h.pose(phase=='gift'?40:12);
  for(const r of rockets){r.t+=d;r.y+=(r.ty-r.y)*d*4;spark(r.x,r.y,'dot',1,{f:'#ffe9a6',v:20,d:.4,s:.6});if(r.y-r.ty<14){r.x0=1;FX.boom();spark(r.x,r.y,'star',16,{v:330,g:120,f:r.f,d:1.3});spark(r.x,r.y,'dot',14,{v:240,g:120,d:1.2})}}for(let i=rockets.length;i--;)if(rockets[i].x0)rockets.splice(i,1);
  if(dance){t0-=d;if(Math.random()<d*.5)fire(rnd(W*.1,W*.9),H*rnd(.14,.34));if(Math.random()<d*3){const a=any(gang);spark(a.x,a.head.y-40,'note',1)}if(t0<=0){phase='sleepy';music('night');after(.6,()=>say('sleepy'));[h,...gang].forEach((a,i)=>{after(i*.15,()=>{a.mood='ahh'});after(1.3+i*.15,()=>a.mood='calm')});FX.yawn();after(1,FX.yawn);after(3.2,()=>go('bed'))}}},
 draw(){sky(3.9,W,H);starry(W,H,1,now);moonPic(W*.84,Math.max(H*.15,TOP+50),42,now,'happy');hills(W,g()-40,60,'#3b3a86',0,1);at2(W*.5,g()-20,()=>bigTree(0,0,2.1*Math.min(1.2,BIG),now,'#2c7a63'));c.fillStyle=lg(g()-60,H,'#4f8f6a','#2f5f63');c.beginPath();c.moveTo(0,g()-50);c.quadraticCurveTo(W/2,g()-80,W,g()-50);c.lineTo(W,H);c.lineTo(0,H);c.fill();bunting(-20,W/2,TOP+30,46,now,1);bunting(W/2,W+20,TOP+30,46,now,1);for(const x of[.18,.5,.82]){ci(W*x,g()+40,W*.24,rg(W*x,g()+40,W*.24,'#ffe98a2e','#ffe98a00'))}
  [...gang].sort((a,b)=>a.y-b.y).forEach(a=>a.draw());h.draw();
  if(phase!='in'&&!box.open||box.open<1&&phase=='gift')at2(box.x,box.y,()=>gift(box.s+Math.abs(sin(now*6))*.12),sin(now*9)*.04*(1+box.hits),1.15*(1-box.open*.9));
  if(box.k&&box.show){at2(box.ix,box.iy,()=>{c.globalAlpha=.8;for(let i=0;i<10;i++)at2(0,0,()=>fp('M-9 0L0 -120L9 0Z','#ffe98a66'),i*TAU/10+now*.5);c.globalAlpha=1;box.k=='cape'?fp('M-16 -40H16Q44 0 40 42Q0 56 -40 42Q-44 0 -16 -40Z','#e23358'):at2(0,WEAR[box.k][0]=='hat'?40:4,WEAR[box.k][1])},0,box.is)}},
 hint(){if(phase=='gift'&&!box.open)return{k:'tap',a:{x:box.x,y:box.y-50}};if(phase=='dance')return{k:'tap',a:{x:gang[2].x,y:gang[2].y-60}}},
 down(p){if(phase=='gift'&&!box.open&&near(p,{x:box.x,y:box.y-60},110)){box.hits++;FX.drum(1);box.s=.9;tw(box,{s:0},.3);spark(box.x,box.y-100,'star',6);if(box.hits>=3){box.open=.01;const k=WEARS[Math.min(world.hats,WEARS.length-1)];box.k=k;if(world.hats<WEARS.length)world.hats++;box.show=1;box.ix=box.x;box.iy=box.y-70;box.is=.2;FX.boom();cheer(40);spark(box.x,box.y-80,'conf',30,{v:420,g:300});tw(box,{open:1},.4);(async()=>{FX.wow();h.mood='wow';await tw(box,{iy:H*.42,ix:W/2,is:1.7},.7,'back');FX.chime(6);nameIt(WNAME[k]);await nap(1.1);await tw(box,{ix:h.head.x,iy:h.head.y,is:h.s},.5,'in');box.show=0;world.wear[WEAR[k][0]]=k;saveWorld();h.mood='laugh';h.hop(560);FX.snap();spark(h.x,h.head.y,'star',16);await nap(.8);
   phase='dance';t0=22;const q=pick(lang+'_song');if(!q){t0=26;sing(['s3a','s3b','s3c','s3d'],'dance')}if(q){music('');t0=40;const me=ticket;play(clips[q],26000).then(()=>{if(me==ticket&&phase=='dance')t0=Math.min(t0,.8)})}})()}return}
  const a=[h,...gang].find(a=>near(p,{x:a.x,y:a.y-70*a.s},75*a.s));if(a){talkTo(a);a.spin=1;tw(a,{rot:a.rot+TAU},.6).then(()=>a.rot=0);return spark(a.x,a.head.y,'heart',5)}if(phase=='dance'||phase=='gift')fire(p.x,Math.min(p.y,H*.45))}}};
// dance moves, each with its own feel
const groove=(a,m,b,k=1)=>{const s=sin(b),q=sin(b/2);m%=4;if(m==0){a.pose(100+s*50*k,100-s*50*k);a.legs=[Math.max(0,s)*18*k,Math.max(0,-s)*18*k]}if(m==1){a.pose(150*k+20*s,150*k-20*s);a.sq=-Math.abs(s)*.07*k;a.legs=[0,0]}if(m==2){a.pose(60+q*60*k,60-q*60*k);a.legs=[Math.max(0,q)*26*k,Math.max(0,-q)*26*k]}if(m==3){a.pose(90+s*30*k,20+40*k);a.sq=s*.06*k;a.legs=[0,Math.max(0,s)*24*k]}if(!a.spin||a.rot==0)a.rot=s*.06*k;a.nod=s*.14*k;if(k>.9&&a.mood!='laugh')a.mood='laugh'};
// ---------- bedtime: a calm, clear end ----------
PLACES.bed=()=>{const B={cover:0,lamp:1,shut:0},d0={x:0,y:0};let phase='cover';const fx=()=>W/2,fy=()=>H*.66,bs=()=>Math.min(1.35,W/480,H/620);
 const h=hero({wear:null,noShadow:1}),goat=new Actor({kind:'ijapa',mood:'happy'});const end=async()=>{phase='sleep';h.mood='sleep';goat.mood='sleep';world.day++;saveWorld();day={done:[],t:.25,hx:330};await nap(2.2);say('night',name?' '+name:'').then(()=>{capT=8});await nap(9);phase='done'};
 return{song:'night',wait:2,parents:1,real:'Now try it for real: soft hands, a slow breath, and a good night hug.',
 layout(){d0.x=fx()+40*bs();d0.y=fy()+(B.cover?-4:92)*bs();goat.x=fx()+232*bs()>W-50?W-62:fx()+232*bs();goat.y=fy()+150*bs();goat.s=.72*bs()},start(){this.layout();h.mood='happy';after(.5,()=>say('blanket'))},
 update(d){h.update(d);goat.update(d);goat.f=-1;const p=pressing();if(p&&phase!='sleep')h.look={x:clamp((p.x-fx())/200,-1,1),y:clamp((p.y-fy())/200,-1,1)};if((phase=='sleep'||phase=='done')&&Math.random()<d*.8)spark(fx()-95*bs(),fy()-70*bs(),'z',1,{v:20,vy:-45,vx:18,g:-4,d:2.6});if(phase=='lamp'&&h.mood=='happy'&&Math.random()<d*.5)h.mood='calm'},
 draw(){const s=bs(),on=B.lamp;c.fillStyle=blend('#3a2f7a','#f2b27a',on*.72);c.fillRect(0,0,W,H);for(let y=0;y<H*.8/80;y++)for(let x=0;x<W/80+1;x++)star(x*80+(y%2)*40,y*80+20,.2,blend('#4a3f92','#f7c391',on*.72));c.fillStyle=blend('#2a2260','#b5713f',on*.7);c.fillRect(0,fy()+100*s,W,H);
  const wy=Math.max(TOP+150*s*.7,fy()-300*s);at2(fx()+(W<700?-60:-170)*s,wy,()=>{rr(-94,-104,188,208,[94,94,14,14],'#7a4a86');c.save();c.beginPath();c.roundRect(-80,-90,160,180,[80,80,8,8]);c.clip();c.fillStyle=lg(-90,90,'#1c1a52','#4a3a8c');c.fillRect(-90,-100,190,200);STARS.slice(0,24).forEach((q,i)=>ci(q.x*170-85,q.y*190-95,q.r*(1+.4*sin(now*2+i)),'#fff6d0'));moonPic(18,-16,34,now,'calm');c.restore();rr(-102,86,204,18,8,'#9a63a6')},0,s);
  at2(fx()+150*s,fy()-70*s,()=>{rr(-7,-12,14,172,6,'#7a4a86');fp('M-44 -10L-26 -74H26L44 -10Z',blend('#6a5aa8','#ffd866',on));if(on>.1)ci(0,-30,170,rg(0,-30,170,'#ffe98a66','#ffe98a00'));ln([[24,-10],[24,26]],'#fff3c4',3);ci(24,30,7,'#ff4f7b')},0,s);
  at2(fx(),fy(),()=>{rr(-205,-112,30,232,14,'#8a4b2a');rr(-195,8,390,92,20,'#8a4b2a');rr(175,-28,26,148,12,'#8a4b2a');rr(-186,-22,366,76,26,'#fff8ea');el(-112,-36,74,30,'#fff',-.1);el(-112,-32,62,20,'#eef0fb',-.1);at2(46,-8,()=>{h.noHead=1;person(h);h.noHead=0},-PI/2+.04,1.05);at2(-112,-58,()=>{personHead(h,{...LOOKS.me,...h.style},LOOKS.me)},-.3+sin(now*1.6)*.015,1.12);
   const top=mix(70,-52,B.cover);c.save();c.beginPath();c.roundRect(-52+(1-B.cover)*70,top,246-(1-B.cover)*70,Math.max(20,104-top),26);c.fillStyle='#ef5f86';c.fill();c.clip();for(let y=0;y<4;y++)for(let x=0;x<7;x++)heart(-30+x*42+(y%2)*20,top+34+y*38,.34,y%2?'#ffd23e':'#ffb3c7');c.restore();rr(-54+(1-B.cover)*70,top-4,250-(1-B.cover)*70,20,10,'#fff')},0,s);goat.draw();
  if(on<.95){c.fillStyle=`rgba(20,14,70,${(1-on)*.3})`;c.fillRect(0,0,W,H)}
  if(phase=='done')sunPic(W*.84,H*.9,40,now,'calm')},
 hint(){const s=bs();if(phase=='cover')return{k:'drag',a:{x:fx()+70*s,y:fy()+84*s},b:{x:fx()+40*s,y:fy()-60*s}};if(phase=='lamp')return{k:'tap',a:{x:fx()+150*s,y:fy()-90*s}}},
 down(p){const s=bs();if(phase=='lamp'&&near(p,{x:fx()+155*s,y:fy()-80*s},90*s)){tw(B,{lamp:0},.9);FX.tap();return end()}if(phase=='done'&&near(p,{x:W*.84,y:H*.9},80)){FX.rooster();return go('title')}if(near(p,goat,90))talkTo(goat);else if(phase=='cover'&&near(p,{x:fx()-120*s,y:fy()-20*s},60*s)){FX.giggle();h.mood='laugh';after(.8,()=>h.mood='happy')}},
 move(p){if(phase=='cover'&&Math.abs(p.x-fx())<230*bs()){B.cover=clamp(B.cover-p.dy/(110*bs()));if(Math.random()<.2)FX.rub();if(B.cover>=.97){phase='lamp';B.cover=1;FX.aww();say('lamp');h.mood='calm';after(.1,()=>FX.yawn());spark(fx(),fy()-20,'heart',8)}}}}};
