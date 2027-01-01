// ---------- three games: fruit feast, splash and zoom. Each makes a scene with update, draw and touch. ----------
const near=(a,p,r,dy=0)=>Math.hypot(a.x-p.x,a.y+dy-p.y)<r,closest=(l,p,r,dy=0)=>l.map(a=>[Math.hypot(a.x-p.x,a.y+dy-p.y),a]).filter(a=>a[0]<r).sort((a,b)=>a[0]-b[0])[0]?.[1];
const finish=(name,s=1.5)=>later(s,()=>go('egg',name));
const count=(n,x,y,id='n'+n)=>{pop(n,x,y);sfx.count(n-1);say(id)};
// ---------- fruit feast: pick just enough, then feed a hungry friend ----------
MAKE.fruit=()=>{
 const V=tall(),G=H*(V?.79:.76),P=V?{tx:W*.47,ty:H*.3,tw:292,th:H*.32,bx:W*.29,by:H*.885,px:W*.76,py:H*.945,s:1.12}:{tx:Math.min(W*.27,210),ty:H*.33,tw:Math.min(310,W*.48),th:190,bx:W*.53,by:H*.86,px:W*.82,py:H*.93,s:1.12};
 const mouthAt=()=>({x:P.px-4,y:P.py-70*P.s}),slot=i=>({x:P.bx+[-28,0,28,-14,14][i],y:P.by+(i<3?-34:-58)});
 const bg=bake(()=>{daySky('#5bbcf7','#d8f5ff');sun(W*.86,H*.13,26);hill(G-46,12,90,140,1,['#b9ec9a','#86d47f']);hill(G-12,8,120,200,3,['#92dd78','#4fb35c']);meadow(G+4,H-6,22);shadow(P.tx,G+34,110,.2);trunk(P.tx,P.ty,G+34,24);crown(P.tx,P.ty,P.tw,P.th)});
 const pals=mix(WELCOME.filter(k=>k!='monkey')).slice(0,3),kinds=['orange',...mix(['mango','apple','banana'])];
 const nums=most==5?[2,4,5]:[1,2,3];let round=-1,phase='wait',n=0,got=0,ate=0,fruits=[],held=null,worm=null,monk=null;
 const g={who:pals[0],x:W+80,y:P.py,sq:0,belly:0,mood:'smile',la:12,ra:12,walk:0},bsk={sq:0},bub={s:0};
 const next=async()=>{round++;if(round>2){return}phase='wait';n=nums[round];got=ate=0;const kind=kinds[round];Object.assign(g,{who:pals[round],x:W+80,belly:0,mood:'happy',la:12,ra:12,walk:0});
  const places=mix([[-.3,.12],[.02,-.2],[.3,.1],[-.1,.24],[.17,.3],[-.2,-.16],[.24,-.18]]);fruits=[];for(let i=0;i<n+2;i++)fruits.push({k:kind,x:P.tx+places[i][0]*P.tw,y:P.ty+places[i][1]*P.th,hx:P.tx+places[i][0]*P.tw,hy:P.ty+places[i][1]*P.th,s:0,rot:0,on:'tree',sq:0,ph:i*1.7,worm:round==1&&i==1});
  fruits.forEach((f,i)=>{to(f,{s:1.3},.45,'back',.2+i*.1);later(.3+i*.1,()=>sfx.plop())});to(g,{x:P.px,walk:4},1.1,'out').then(()=>{g.walk=0;g.mood='yum';to(g,{ra:150},.3);chat(g.who,3);to(bub,{s:1},.4,'back');phase='pick';later(1.2,()=>to(g,{ra:12},.3))})};
 const put=f=>{f.on='fly';const i=got++,q=slot(i);sfx.pluck();burst('leaf',f.x,f.y-10,4,{col:'#63c463',v:90});const k=i+1;if(k==n)phase='wait';to(f,{x:q.x},.42,'lin');to(f,{y:Math.min(f.y,q.y)-46},.2,'out').then(()=>to(f,{y:q.y},.22,'in')).then(()=>{f.on='basket';f.i=i;knock(f,5);knock(bsk,-5);sfx.thud(1.5);count(k,q.x,q.y-34,kinds[round]=='orange'?'o'+k:'n'+k);if(f.worm)wormOut(f);if(k==n)full()})};
 const wormOut=f=>{worm={x:f.x,y:f.y-12,h:0,t:0};sfx.squeak();to(worm,{h:1},.4,'back').then(()=>{sfx.giggle(1.9);g.mood='wow';return sleep(1)}).then(()=>to(worm,{x:-60},1.8,'in')).then(()=>{worm=null;g.mood='yum'});f.worm=false};
 const full=async()=>{phase='wait';await sleep(.8);g.mood='laugh';knock(g,5);sfx.fan();await sleep(.7);if(round==2)await cheeky();g.mood='yum';to(g,{la:80,ra:80},.3);phase='feed';S.hintAt=S.t-3};
 // the monkey borrows one. Tap it and it gives the fruit back; if nobody does, it is sorry and gives it back anyway
 const cheeky=()=>new Promise(done=>{const f=fruits.filter(f=>f.on=='basket').at(-1),h=slot(f.i);monk={x:P.bx-10,y:-80,mood:'laugh',sq:0,f,back:null};sfx.slide(900,300,.5);to(monk,{y:P.by-150},.7,'bounce').then(()=>{f.on='monk';sfx.giggle(1.3);g.mood='sad';chat(g.who,2);phase='monkey';S.hintAt=S.t-3;const give=()=>{if(phase!='monkey')return;phase='wait';monk.mood='happy';knock(monk,7);sfx.boing(1.3);f.on='fly';f.x=monk.x+26;f.y=monk.y-20;to(f,h,.5,'in').then(()=>{f.on='basket';knock(bsk,-5);sfx.thud(1.5);burst('heart',h.x,h.y-20,5,{col:'#ff6f9c',g:-30,v:90});g.mood='happy';to(monk,{y:-110},.7,'in').then(()=>{monk=null});later(.9,done)})};monk.back=give;later(7,give)})});
 const eat=f=>{f.on='fly';const m=mouthAt();g.mood='wow';to(f,{x:m.x,y:m.y,s:.75},.42,'io').then(()=>{f.on='gone';const k=++ate;sfx.munch();g.mood='chew';to(g,{belly:k/n*.95},.4,'back');knock(g,5);burst('dot',m.x,m.y+8,7,{r:3,v:110,col:['#ffb347','#ffe08a']});count(k,m.x-54,m.y-50);later(.75,()=>{if(ate==k)g.mood=k==n?'happy':'yum'});if(k==n)done()})};
 const done=async()=>{phase='wait';to(bub,{s:0},.25);to(g,{la:12,ra:12},.3);await sleep(1);g.mood='wow';sfx.burp();knock(g,-7);burst('bubble',P.px,P.py-90,6,{g:-60,v:60});await sleep(.55);g.mood='laugh';sfx.giggle(VOICE[g.who]);to(g,{la:150,ra:150},.25);const last=earn(P.px,P.py-90);for(const f of fruits)if(f.on=='tree')to(f,{s:0},.4,'in');await sleep(1.5);if(last)return finish('fruit',.2);g.mood='happy';g.walk=0;await to(g,{x:W+90,walk:4},.9,'in');next()};
 return{music:'play',g,get n(){return n},get phase(){return phase},get fruits(){return fruits},get monk(){return monk},P,mouthAt,start(){goal(3);next()},
 update(dt){spring(g,dt);spring(bsk,dt);if(monk)spring(monk,dt);for(const f of fruits){spring(f,dt);if(f.on=='tree')f.rot=Math.sin(S.t*1.8+f.ph)*.1}if(worm)worm.t+=dt;if(held&&phase=='feed')g.mood=near(mouthAt(),held,110)?'wow':'yum'},
 draw(){stamp(bg);cloud((S.t*6)%(W+160)-80,H*.1,.7,.9);
  for(const f of fruits)if(f.on=='tree')thing(f.k,f.x,f.y,f.s,f.rot,f.sq);
  pal(g.who,g.x,g.y,{s:P.s,mood:g.mood,belly:g.belly,sq:g.sq,la:g.la,ra:g.ra,walk:g.walk,look:held||S.look});
  if(bub.s>0)at(g.x-(V?8:0),P.py-(V?172:176)*P.s,()=>{const w=n*30+22;oval(6,38,6,5,'#fff');oval(3,29,8,6,'#fff');box(-w/2,-24,w,48,24,'#ffffff');for(let i=0;i<n;i++){const x=(i-(n-1)/2)*30,on=phase=='feed'||ate?i<ate:i<got;c.save();if(!on)c.globalAlpha=.38;thing(kinds[round],x,1,.62);c.restore();if(on)line(`M${x+3} 12l4 5l8 -10`,'#1fa04f',4)}},bub.s);
  shadow(P.bx,P.by+37,56,.25);for(const f of fruits)if(f.on=='basket')thing(f.k,f.x,f.y,1.05,f.i*.4-.3,f.sq);if(worm)at(worm.x,worm.y,()=>{for(let i=4;i>=0;i--)ball(Math.sin(worm.t*9+i)*3-i*4*(worm.x<P.bx-60?-1:0),-worm.h*16*(1-i/5),6,6,i%2?'#a6e35a':'#86c940');eyeball(-3,-worm.h*16-2,2.6,{});eyeball(4,-worm.h*16-2,2.6,{})});
  at(P.bx,P.by,basketPic,1-bsk.sq*.4,0,1+bsk.sq);
  if(monk){line(`M${monk.x} -10V${monk.y-90}`,'#3f8f3c',5);pal('monkey',monk.x,monk.y,{s:.85,mood:monk.mood,air:1,la:170,ra:100,sq:monk.sq,tilt:Math.sin(S.t*4)*.12});if(monk.f.on=='monk')thing(monk.f.k,monk.x+32,monk.y-46,1)}
  for(const f of fruits)if(f.on=='fly'||f.on=='drag')thing(f.k,f.x,f.y,f.s*(f.on=='drag'?1.15:1),f.rot,f.sq)},
 hint(){if(phase=='pick'){const f=fruits.find(f=>f.on=='tree');return f&&[[f.x,f.y],[P.bx,P.by-30]]}if(phase=='feed'){const f=fruits.find(f=>f.on=='basket'),m=mouthAt();return f&&[[f.x,f.y],[m.x,m.y]]}if(phase=='monkey')return[[monk.x,monk.y-40]]},
 down(p){if(phase=='monkey'&&monk&&near(monk,p,95,-45))return monk.back();const f=phase=='pick'?closest(fruits.filter(f=>f.on=='tree'),p,58):phase=='feed'?closest(fruits.filter(f=>f.on=='basket'),p,64):null;
  if(f){held=f;f.ox=f.x;f.oy=f.y;f.on='drag';f.was=phase;knock(f,4);sfx.tap();return}
  if(Math.hypot(p.x-g.x,p.y-(g.y-60))<75){knock(g,6);chat(g.who,2);if(phase=='wait'&&!ate)return;burst('heart',g.x,g.y-120,3,{col:'#ff6f9c',g:-30,v:70})}else if(Math.hypot((p.x-P.tx)/P.tw,(p.y-P.ty)/P.th)<.5){burst('leaf',p.x,p.y,5,{col:['#63c463','#a5e37d'],v:110});noise(.12,{f:3200,v:.1});for(const f of fruits)if(f.on=='tree')knock(f,2)}},
 move(p){if(held){held.x=p.x;held.y=p.y-12}},
 up(p){const f=held;held=null;if(!f)return;const pick=f.was=='pick',home=()=>{f.on=pick?'tree':'basket';to(f,{x:f.ox,y:f.oy},.35,'back')};if(phase!=f.was)return home();if(p.far<16||(pick?p.y>P.ty+P.th*.45||near({x:P.bx,y:P.by},p,120):near(mouthAt(),p,120)||Math.abs(p.x-P.px)<90&&p.y>P.py-190)){pick?put(f):eat(f);return}home();sfx.boing(1.4)}}};
// ---------- splash: real water to play with, and things that float or sink ----------
const FLOATS=['leaf','log','ball','feather','boat','apple','orange'],SINKS=['stone','spoon','key','coin','shell','marble'];
MAKE.splash=()=>{
 const V=tall(),Y0=H*(V?.47:.46),YB=H-26,SH=V?H*.245:H*.3,N=72,h=new Float32Array(N),v=new Float32Array(N),col=x=>clamp(Math.round(x/W*(N-1)),0,N-1),top=x=>Y0+h[col(x)]+Math.sin(x*.03+S.t*1.6)*2.2;
 const hit=(x,p,w=3)=>{const i=col(x);for(let j=-w;j<=w;j++)if(v[i+j]!=null)v[i+j]+=p*(1-Math.abs(j)/(w+1))};
 const list=mix([...mix(FLOATS).slice(0,3),...mix(SINKS).slice(0,2)]),gap=Math.min(74,(W-40)/5);
 const obs=list.map((k,i)=>({k,x:W/2+(i-2)*gap,y:SH-20,vx:0,vy:0,fl:FLOATS.includes(k),on:'shelf',rot:0,sq:0,known:false,wet:false,ph:i}));
 const duckling={x:W*.17,sq:0,mood:'smile',vx:0},crab={x:W*.8,sq:0,mood:'smile'},fish=[0,1,2].map(i=>({x:rnd(40,W-40),y:mixn(Y0+70,YB-50,(i+.5)/3),vx:rnd(18,34)*(i%2?1:-1),col:['#ff8f3a','#b46bea','#ffd34d'][i],fast:0}));
 let held=null,guess=null,known=0,el=null,phase='play',glass=[];
 const bg=bake(()=>{daySky('#58b9f6','#d9f5ff');sun(W*.5,H*.1,20);hill(Y0-20,10,80,130,2,['#b7ec9a','#7ecb7c']);
  c.fillStyle=down(Y0-4,H,'#6fdcff','#1a74d1','#123f9a');c.fillRect(0,Y0+8,W,H);c.save();c.globalAlpha=.13;for(let i=0;i<5;i++)fill2b(W*(i*.22+.02));c.restore();
  c.beginPath();c.moveTo(0,H);for(let i=0;i<=30;i++)c.lineTo(W*i/30,YB-4+Math.sin(i*.9)*5);c.lineTo(W,H);c.fillStyle=down(YB-10,H,'#ffe7ae','#d9ad62');c.fill();
  for(let i=0;i<9;i++){const x=W*((i*.37+.06)%1);for(const k of[-6,0,6])line(`M${x+k} ${YB}q${k*.6+6} -14 ${k} -${26+i%3*9}`,i%2?'#37b98a':'#2a9d8f',4)}});
 function fill2b(x){c.beginPath();c.moveTo(x,Y0);c.lineTo(x+46,Y0);c.lineTo(x+120,H);c.lineTo(x+10,H);c.fillStyle='#fff';c.fill()}
 const splash=(x,p)=>{hit(x,p*520,2+Math.round(p*3));sfx.splash(clamp(p,0,1));burst('drop',x,Y0-6,Math.round(6+p*22),{v:160+p*300,g:700,r:6,end:Y0+14,col:['#8fe3ff','#ffffff','#55b9f5']});burst('bubble',x,Y0+30,Math.round(3+p*8),{g:-160,v:50,r:5,life:1.2})};
 const learn=o=>{o.known=true;known++;say(o.fl?'float':'sink',1.1);const a=o.fl?duckling:crab;a.mood='laugh';knock(a,8);o.fl?sfx.squeak():[0,.14,.28].forEach(t=>later(t,()=>sfx.clunk()));later(1.6,()=>a.mood='smile');if(guess==(o.fl?'float':'sink'))burst('heart',a.x,(o.fl?Y0:YB)-60,8,{col:'#ff6f9c',g:-40,v:110});guess=null;if(earn(o.x,o.fl?Y0-50:YB-50))later(2,big)};
 // the last surprise: an elephant on the diving board
 const big=()=>{phase='board';el={x:W+70,y:SH,walk:0,mood:'happy',sq:0,trunk:0,rot:0,air:0};to(el,{x:W*.55,walk:5},1.5,'out').then(()=>{el.walk=0;el.ready=1;chat('elephant',3);to(el,{trunk:1},.3);S.hintAt=S.t-4});later(12,()=>el&&!el.gone&&jump())};
 const jump=()=>{if(!el?.ready||el.gone)return;el.gone=1;el.mood='wow';knock(el,-8);sfx.boing(.6);later(.25,()=>{sfx.wee();to(el,{rot:TAU*(calm()?0:1)},.95,'lin');to(el,{y:H*.02+110},.42,'out').then(()=>to(el,{y:Y0+30},.5,'in')).then(()=>{splash(el.x,1);splash(el.x-50,1);splash(el.x+50,1);sfx.thud(.6);S.shake=7;later(.5,()=>S.shake=0);for(const o of obs)if(o.fl){o.vy=-rnd(200,420);o.vx=rnd(-90,90)}el.rot=0;el.in=1;to(el,{y:Y0+118},.5,'out').then(()=>{el.mood='laugh';sfx.giggle(.6);to(el,{y:Y0+62},.7,'back')});for(let i=0;i<13;i++)later(.1+i*.03,()=>glass.push({x:rnd(24,W-24),y:rnd(H*.12,H*.9),r:rnd(22,40),t:0,v:rnd(3,9)}));later(1.2,()=>{phase='wipe';S.hintAt=S.t-4});later(9,()=>{if(phase=='wipe'){glass=[];over()}})})})};
 const over=()=>{if(phase=='over')return;phase='over';sfx.fan();confetti(40);finish('splash',1.4)};
 const wipe=p=>{const n=glass.length;glass=glass.filter(g=>Math.hypot(g.x-p.x,g.y-p.y)>g.r+24);if(glass.length<n){sfx.squeak();burst('drop',p.x,p.y,5,{col:'#bfeeff',v:140,g:500});if(!glass.length&&phase=='wipe')over()}};
 return{music:'water',obs,get phase(){return phase},get el(){return el},get glass(){return glass},Y0,YB,start(){goal(5);later(.6,()=>chat('cat',0))},
 update(dt){for(let i=0;i<N;i++){const l=h[i-1]??h[i],r=h[i+1]??h[i];v[i]+=((l+r-2*h[i])*420-h[i]*16)*dt;v[i]*=1-1.5*dt}for(let i=0;i<N;i++)h[i]=clamp(h[i]+v[i]*dt,-90,90);
  spring(duckling,dt);spring(crab,dt);if(el)spring(el,dt);duckling.x=clamp(duckling.x+Math.sin(S.t*.4)*dt*6,40,W-40);
  for(const f of fish){f.fast=Math.max(0,f.fast-dt);f.x+=f.vx*dt*(f.fast>0?6:1);if(f.x<26)f.vx=Math.abs(f.vx);if(f.x>W-26)f.vx=-Math.abs(f.vx)}
  for(const o of obs){spring(o,dt);if(o.on!='free')continue;const s=top(o.x),in_=o.y>s-6;if(in_&&!o.wet){o.wet=true;splash(o.x,clamp(Math.abs(o.vy)/900*(o.k=='feather'||o.k=='leaf'?.25:1),.08,.8));o.vy*=.35;o.wt=S.t}if(!in_&&o.y<s-34)o.wet=false;
   if(!in_){o.vy+=(o.k=='feather'||o.k=='leaf'?260:900)*dt;if(o.k=='feather'||o.k=='leaf'){o.vy=Math.min(o.vy,110);o.x+=Math.sin(S.t*3+o.ph)*40*dt}}
   else if(o.fl){const want=s+(o.k=='log'||o.k=='apple'||o.k=='orange'?7:-2);o.vy+=(want-o.y)*26*dt;o.vy*=1-2.6*dt;o.rot=mixn(o.rot,(h[col(o.x+14)]-h[col(o.x-14)])*.02+Math.sin(S.t*1.7+o.ph)*.08,.1);if(!o.known&&S.t-o.wt>1)learn(o);if(o.again&&S.t-o.wt>1){o.again=0;if(!cut)say('why_f')}}
   else{o.vy=mixn(o.vy,95,3*dt);o.rot+=Math.sin(S.t*3+o.ph)*dt*.6;if(Math.random()<dt*6&&o.y<YB-22)burst('bubble',o.x,o.y-14,1,{g:-170,v:20,r:4,life:1.3});if(o.y>=YB-16){if(!o.land){o.land=1;sfx.thud(.9);burst('puff',o.x,YB-6,7,{col:'#f3d79a',v:60,g:30,r:6})}o.y=YB-16;o.vy=0;if(!o.known)learn(o);if(o.again){o.again=0;if(!cut)say('why_s')}}}
   o.vx*=1-1.2*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<24||o.x>W-24){o.x=clamp(o.x,24,W-24);o.vx*=-.5}
   for(const q of obs)if(q!=o&&q.on=='free'&&q.fl==o.fl&&q.wet&&o.wet&&Math.abs(q.x-o.x)<42){const d=(o.x<q.x?-1:1)*(42-Math.abs(q.x-o.x))*dt*3;o.x+=d;q.x-=d}}
  for(const g of glass){g.t+=dt;g.y+=g.v*dt}},
 draw(){stamp(bg);cloud((S.t*5+90)%(W+160)-80,H*.12,.6,.9);
  // shelf
  const sw=gap*5+18;for(const x of[W/2-sw*.36,W/2+sw*.36])box(x-5,SH,10,Y0-SH+14,4,down(SH,Y0,'#a8693a','#7c4826'));
  for(const f of fish)at(f.x,f.y+Math.sin(S.t*2+f.y)*4,()=>{const w=Math.sin(S.t*(f.fast?26:9))*5;fill(`M-14 0L-27 ${-9+Math.round(w)}L-24 0L-27 ${9+Math.round(w)}Z`,tint(f.col,-.15));ball(0,0,17,11,f.col);fill('M-4 -9Q2 -18 9 -8Z',tint(f.col,-.15));eyeball(8,-2,3.4,{})},f.vx<0?-1:1,0,1);
  const byDepth=o=>thing(o.k,o.x,o.y,1.12,o.rot,o.sq);if(el?.in)pal('elephant',el.x,el.y,{s:.95,mood:el.mood,air:1,trunk:el.trunk,sq:el.sq,la:120,ra:120});for(const o of obs)if(o.on=='free'){if(!o.fl&&o.y>YB-40)shadow(o.x,YB,22,.3);byDepth(o)}
  crabPic(crab.x,YB-14-Math.max(0,crab.sq*30),.95,{mood:crab.mood});
  duckPic(duckling.x,top(duckling.x)-12-Math.max(0,duckling.sq*34),.95,(h[col(duckling.x+20)]-h[col(duckling.x-20)])*.02,{mood:duckling.mood,flip:true});
  // the water in front
  c.beginPath();c.moveTo(0,H);for(let i=0;i<N;i++){const x=i*W/(N-1);c.lineTo(x,top(x)+4)}c.lineTo(W,H);c.fillStyle=down(Y0-10,H,'rgba(120,220,255,.4)','rgba(60,150,235,.1)','rgba(20,90,200,.08)');c.fill();c.beginPath();for(let i=0;i<N;i++){const x=i*W/(N-1);c.lineTo(x,top(x)+4)}c.strokeStyle='#ffffffd0';c.lineWidth=4;c.lineJoin='round';c.stroke();
  box(W/2-sw/2,SH,sw,15,7,down(SH,SH+15,'#e0a465','#a8693a'));for(const o of obs)if(o.on!='free'&&o!=held){shadow(o.x,SH+2,20,.25);byDepth(o)}
  if(el&&!el.in)at(el.x,el.y-55,()=>pal('elephant',0,55,{s:1,mood:el.mood,walk:el.walk,trunk:el.trunk,sq:el.sq,air:el.gone,la:el.gone?140:20,ra:el.gone?140:20}),1,el.rot);if(held)thing(held.k,held.x,held.y,1.35,Math.sin(S.t*6)*.06,held.sq)},
 front(){for(const g of glass){const s=ease.back(Math.min(1,g.t*5));at(g.x,g.y,()=>{c.globalAlpha=.82;c.beginPath();c.ellipse(0,0,g.r,g.r*1.16,0,0,TAU);const q=c.createRadialGradient(-g.r*.3,-g.r*.4,2,0,0,g.r*1.15);q.addColorStop(0,'#ffffff');q.addColorStop(.35,'rgba(190,235,255,.55)');q.addColorStop(.8,'rgba(70,160,240,.5)');q.addColorStop(1,'rgba(230,250,255,.95)');c.fillStyle=q;c.fill();oval(-g.r*.35,-g.r*.45,g.r*.22,g.r*.14,'#fff',-.5);oval(g.r*.35,g.r*.5,g.r*.16,g.r*.1,'#ffffffb0',-.5)},s)}},
 hint(){if(phase=='wipe')return glass[0]&&[[glass[0].x,glass[0].y],[glass.at(-1).x,glass.at(-1).y]];if(phase=='board')return el.ready&&!el.gone&&[[el.x,el.y-50]];const o=obs.find(o=>o.on=='shelf');return o&&[[o.x,o.y],[o.x,Y0+20]]},
 down(p){if(phase=='wipe')return wipe(p);if(phase=='board'&&el.ready&&Math.hypot(el.x-p.x,el.y-60-p.y)<100)return jump();
  const o=closest(obs,p,48);if(o){held=o;o.on='held';o.land=0;o.wet=false;knock(o,4);sfx.tap();held.y=p.y-16;return}
  if(near({x:duckling.x,y:Y0-20},p,48)){knock(duckling,8);sfx.squeak();guess='float';hit(duckling.x,90);return}if(near({x:crab.x,y:YB-20},p,48)){knock(crab,8);sfx.clunk();guess='sink';return}
  const f=closest(fish,p,40);if(f){f.fast=.9;f.vx*=-1;sfx.plop();burst('bubble',f.x,f.y,6,{g:-150,v:60,r:5});return}
  if(p.y>Y0-20){hit(p.x,p.y<Y0+60?260:60);sfx.splash(.12);burst('bubble',p.x,Math.max(p.y,Y0+10),4,{g:-150,v:40,r:5})}else{burst('puff',p.x,p.y,4,{col:'#ffffff',v:50,g:-10,r:6});sfx.tap()}},
 move(p){if(phase=='wipe')return wipe(p);if(held){held.x=clamp(p.x,22,W-22);held.y=clamp(p.y-16,30,YB-20);if(held.y>Y0&&Math.abs(p.dx)+Math.abs(p.dy)>3)hit(held.x,(p.dy||0)*7)}else if(p.y>Y0-30){hit(p.x,clamp((p.dy||0)*9+Math.abs(p.dx||0)*3,-160,160),2);if((S.sl||0)<S.t){S.sl=S.t+.16;noise(.18,{f:rnd(700,1100),to:400,v:.07,a:.04})}}},
 up(p){const o=held;held=null;if(!o)return;if(p.far<16&&!o.known&&p.y<Y0){o.on='free';o.vy=-360;o.vx=rnd(-20,20);o.y=SH-20;sfx.boing(1.3);return}if(o.y<SH+4&&p.far<40&&!o.known){o.on='shelf';to(o,{x:W/2+(obs.indexOf(o)-2)*gap,y:SH-20},.3,'back');return}o.on='free';o.again=o.known&&phase=='play';o.vy=0;o.vx=clamp((p.dx||0)*18,-160,160)}}};
// ---------- zoom: how high the slide is decides how far the cart flies ----------
MAKE.zoom=()=>{
 const V=tall(),GY=H*(V?.83:.84),X0=V?44:60,XE=V?146:Math.max(190,W*.27),RH=V?H*.46:H*.5,K=V?.64:.8,slotX=i=>XE+(W-XE)*(i+.5)/3,RL=(W-XE)/3;
 const order=mix([0,1,2]),pals=mix(['rabbit','monkey','lion','cat','dog','goat']).slice(0,3);let round=0,state='in',trail=[],old=[],lay=[],drag=null;
 const r={h:.5,sq:0},car={x:X0,y:0,a:0,s:1},g={who:pals[0],mood:'happy',sq:0,x:0,y:0,rot:0,mud:0,la:20,ra:20,on:true},tr={sq:0},hayB={sq:0};
 const topY=()=>GY-mixn(46,RH,r.h),bez=u=>{const a={x:X0-26,y:topY()},b={x:X0+34,y:topY()-4},d={x:XE-62,y:GY+16},e={x:XE,y:GY-34},k=1-u;return{x:k*k*k*a.x+3*k*k*u*b.x+3*k*u*u*d.x+u*u*u*e.x,y:k*k*k*a.y+3*k*k*u*b.y+3*k*u*u*d.y+u*u*u*e.y}};
 const seat=()=>{if(state!='ready'&&state!='in')return;const p=bez(.2);car.x=p.x;car.y=p.y-7;car.a=Math.atan2(bez(.24).y-p.y,bez(.24).x-p.x)};
 const set=()=>{const t=order[round],o=mix(['mud','hay']);lay=[0,1,2].map(i=>i==t?'tramp':o.pop());r.h=t==1?(Math.random()<.5?.08:.95):.5;Object.assign(g,{who:pals[round],mud:0,mood:'happy',rot:0,on:true});car.s=0;old=[];state='in';seat();to(car,{s:1},.5,'back').then(()=>{state='ready';chat(g.who,3);to(g,{la:150,ra:150},.25);later(.9,()=>state=='ready'&&to(g,{la:30,ra:30},.3))})};
 const land=()=>clamp(Math.floor(r.h*3),0,2);
 const fly=async()=>{if(state!='ready')return;state='roll';const h=r.h,i=land(),lx=XE+(W-XE)*clamp(h,.06,.94),x1=mixn(lx,slotX(i),.72);g.mood='wow';to(g,{la:160,ra:160},.2);sfx.squeak();await sleep(.15);sfx.rumble(.14,.7);const q={u:.2};const roll=to(q,{u:1},mixn(.85,.6,h),'in');car.follow=()=>{const p=bez(q.u),n=bez(Math.min(1,q.u+.03)),m=q.u>.97?bez(.97):p;car.a=Math.atan2(n.y-m.y,Math.max(.1,n.x-m.x));car.x=p.x;car.y=p.y-7};await roll;car.follow=null;
  state='air';sfx.wee();trail=[];const a={x:car.x,y:car.y},k={t:0},up=mixn(46,H*(V?.3:.26),h),a0=car.a;const go_=to(k,{t:1},mixn(.75,1.25,h),'lin');car.follow=()=>{const t=k.t;car.x=mixn(a.x,x1,t);car.y=mixn(a.y,GY-12,t)-4*up*t*(1-t);car.a=mixn(a0,.7,t);if(!trail.length||Math.hypot(trail.at(-1).x-car.x,trail.at(-1).y-car.y)>17)trail.push({x:car.x,y:car.y})};await go_;car.follow=null;state='down';old=trail;trail=[];
  g.on=false;g.x=x1;g.y=GY;const kind=lay[i];if(kind=='tramp')return hitStar(x1);
  to(car,{x:x1+34,y:GY-9,a:0},.4,'bounce');if(kind=='mud'){sfx.squelch();burst('dot',x1,GY-10,26,{col:['#7a4b2a','#5f371b','#94623a'],v:280,r:7});g.mud=1;g.mood='wow';knock(g,-9);await sleep(.9);g.mood='laugh';sfx.giggle(VOICE[g.who])}else{sfx.thud();noise(.3,{f:3000,v:.25});burst('hay',x1,GY-26,28,{col:['#ffd75e','#e8b23a','#fff0a8'],v:280});knock(hayB,-7);g.hide=1;g.mood='wow';await sleep(.7);g.hide=0;knock(g,9);sfx.sneeze();burst('hay',x1,GY-60,12,{col:'#ffd75e',v:180});await sleep(.5);g.mood='laugh';sfx.giggle(VOICE[g.who])}
  say(i<order[round]?'high':'low',1.5);await sleep(1.6);to(car,{s:0},.25,'in');sfx.slide(500,900,.3);to(g,{y:GY-90,x:X0},.6,'io').then(()=>{g.on=true;g.mud=0;g.mood='happy';state='in';seat();to(car,{s:1},.35,'back').then(()=>state='ready');S.hintAt=S.t-3})};
 const hitStar=async x=>{g.mood='laugh';to(car,{x:x+RL*.3,y:GY-9,a:0},.5,'bounce').then(()=>to(car,{s:0},.3,'in',.2));g.x=slotX(order[round]);g.air=1;for(let b=0;b<3;b++){g.y=GY-30;knock(tr,-10);sfx.boing(.8+b*.25);burst('star',g.x,GY-36,8+b*4,{v:240,r:8,col:CONF});const up=[150,210,H*.42][b];to(g,{rot:g.rot+(calm()?0:TAU)},.9,'lin');await to(g,{y:GY-30-up},.45,'out');if(b==2){earn(g.x,g.y-60);pop(round+1,g.x,g.y-90)}await to(g,{y:GY-30},.45,'in')}knock(tr,-5);g.air=0;g.rot=0;sfx.fan();confetti(30);say('kare');await sleep(1.5);if(++round>2)return finish('zoom',.3);await to(g,{x:W+70,y:GY},.6,'in');set()};
 const bg=bake(()=>{daySky('#4fb0f6','#b5e4ff','#fff3d9');sun(W*.78,H*.14,26);hill(GY-90,22,70,120,1,['#c9f0a8','#9adb8b']);hill(GY-44,12,110,190,4,['#a4e487','#6cc873']);c.fillStyle=down(GY-8,H,'#86d873','#3f9f57');c.fillRect(0,GY-6,W,H);meadow(GY+16,H-6,20)});
 return{music:'play',r,order,g,car,get lay(){return lay},get state(){return state},get round(){return round},start(){goal(3);set()},
 update(dt){for(const o of[r,g,tr,hayB])spring(o,dt);car.follow?.();seat();S.wheel=state=='roll'?S.t*22:state=='air'?S.t*9:0},
 draw(){stamp(bg);cloud((S.t*7)%(W+160)-80,H*.1,.7,.9);cloud(W-(S.t*4)%(W+160)+80,H*.2,.5,.8);
  for(const p of old)oval(p.x,p.y,3.2,3.2,'#ffffffb0');
  for(let i=0;i<3;i++){const x=slotX(i),k=Math.min(1,RL/118);if(lay[i]=='mud'){oval(x,GY+2,RL*.42,13,'#5f371b');oval(x,GY,RL*.38,10,'#7a4b2a');for(const j of[-.2,.1,.24])oval(x+j*RL,GY-1+j*8,5,3,'#94623a')}
   if(lay[i]=='tramp')at(x,GY,()=>{shadow(0,4,56);line('M-40 0L-34 -24M40 0L34 -24M0 2V-18','#5a46b0',6);c.beginPath();c.ellipse(0,-26,50,12,0,0,TAU);c.fillStyle='#7a5ae0';c.fill();c.beginPath();c.ellipse(0,-27-tr.sq*14,40,8.5,0,0,TAU);c.fillStyle='#2a2158';c.fill();starry(0,-100+Math.sin(S.t*3)*6,1.35);glow(0,-100,40,'#fff0a0',.35)},k)
   else if(lay[i]=='hay'&&!g.hide)at(x,GY,()=>hayPic(),k*(1-hayB.sq*.5),0,k*(1+hayB.sq))}
  // the slide and its tower
  const ty=topY();for(const x of[X0-24,X0+18])box(x-5,ty,10,GY-ty+4,4,down(ty,GY,'#ffb347','#d9742a'));for(let y=ty+26;y<GY-8;y+=34)line(`M${X0-24} ${y}L${X0+18} ${y+(y+30<GY?18:0)}`,'#e08a35',5);
  const sl=new Path2D();for(let u=0;u<=1.001;u+=.05){const p=bez(u);u?sl.lineTo(p.x,p.y):sl.moveTo(p.x,p.y)}line(sl,'#c22f4e',17);line(sl,'#ff5f7c',11);line(sl,'#ffc1cc',3);line(`M${XE-6} ${GY-28}V${GY}M${XE-40} ${GY-14}V${GY}`,'#d9742a',7);
  if(state=='ready'){const a=Math.sin(S.t*4)*3;at(X0-3,GY-22,()=>{box(-17,-34,34,68,17,'#ffffffe8');fill('M0 -26L11 -9H-11Z',r.h<.95?'#1f9a55':'#b9c4d4');fill('M0 26L11 9H-11Z',r.h>.05?'#1f9a55':'#b9c4d4')},1+Math.abs(a)*.01)}
  const pl=g.on?null:()=>{if(!g.hide)at(g.x,g.y-34*K,()=>pal(g.who,0,34*K/K,{s:K,mood:g.mood,mud:g.mud,sq:g.sq,air:g.air||g.y<GY-5,la:g.air?150:20,ra:g.air?150:20}),1,g.rot)};
  at(car.x,car.y,()=>{if(g.on)pal(g.who,0,8,{s:K,mood:g.mood,air:1,la:g.la,ra:g.ra,sq:g.sq});at(0,0,cart,K*.95)},Math.max(.01,car.s),car.a);pl?.();if(g.hide){const i=land();at(slotX(i),GY,()=>{hayPic();eyeball(-9,-30,5,{mood:'wow'});eyeball(9,-30,5,{mood:'wow'})},Math.min(1,RL/118))}},
 hint(){if(state!='ready')return null;const t=(order[round]+.5)/3;if(Math.abs(t-r.h)>.17){return[[X0,topY()+50],[X0,topY()+50-(t-r.h)*(RH-46)]]}return[[car.x,car.y-10]]},
 down(p){drag=null;if(p.x<XE+30){drag={h:r.h,y:p.y,last:0};sfx.tap()}else if(!g.on&&near(g,p,70,-40)){knock(g,6);chat(g.who,2)}else{const i=clamp(Math.floor((p.x-XE)/RL),0,2);if(p.y>GY-80){if(lay[i]=='tramp'){knock(tr,-6);sfx.boing(1.3)}else if(lay[i]=='hay'){knock(hayB,-5);burst('hay',p.x,p.y,6,{col:'#ffd75e'});sfx.scrub()}else{burst('dot',p.x,p.y,8,{col:'#7a4b2a',r:5});sfx.squelch()}}else{sfx.tap();burst('puff',p.x,p.y,4,{col:'#fff',v:50,g:-10,r:6})}}},
 move(p){if(!drag||state!='ready'||p.far<12)return;r.h=clamp(drag.h-(p.y-drag.y)/(RH-46),0,1);const k=Math.round(r.h*8);if(k!=drag.last){drag.last=k;tone(nt(k+2),.12,{w:'triangle',v:.12})}g.mood=r.h>.75?'wow':'happy'},
 up(p){if(drag&&p.far<12)fly();drag=null}}};
const hayPic=()=>{shadow(0,2,54);fill('M-46 2Q-50 -30 -26 -44Q0 -60 26 -44Q50 -30 46 2Z',down(-52,2,'#ffe07a','#e0a432'));for(let i=0;i<14;i++){const a=(i*.618)%1*80-40,b=-4-(i*.37)%1*38;line(`M${a.toFixed(0)} ${b.toFixed(0)}l${i%2?9:-9} ${i%3*3-4}`,i%2?'#fff2b0':'#c98a22',2.4)}};
