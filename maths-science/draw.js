// ---------- original pictures: animal friends, babies that hatch, things to play with, and the land ----------
const INK='#2a1c3d';
const WHO={
 ijapa:{skin:'#8fce5a',belly:'#f3e2a0',snout:'#a9de78'},rabbit:{skin:'#f6f0fa',belly:'#ffffff',snout:'#ffffff',inner:'#ffb3c7'},monkey:{skin:'#9a5f3a',belly:'#f5cfa0',snout:'#f5cfa0'},elephant:{skin:'#8fa9d6',belly:'#c3d3f0',snout:'#8fa9d6',inner:'#f3b6cc'},
 lion:{skin:'#f7b53d',belly:'#ffe3a1',snout:'#ffe9bd',mane:'#c8642a'},cat:{skin:'#ff9440',belly:'#ffe6c9',snout:'#fff0df',inner:'#ffb9a8'},dog:{skin:'#d99a5b',belly:'#fdeacb',snout:'#fdeacb',ear:'#8a4f2a'},goat:{skin:'#efe6da',belly:'#ffffff',snout:'#fff8ec',horn:'#b08a5a'}};
const eyeball=(x,y,r,o)=>{const q=o.look,lx=q?clamp(q.x,-1,1)*r*.22:0,ly=q?clamp(q.y,-1,1)*r*.2:0,b=o.shut??1;if(o.mood=='laugh'||o.mood=='yum'){line(`M${x-r} ${y+r*.35}Q${x} ${y-r*1.1} ${x+r} ${y+r*.35}`,INK,r*.5);return}if(b<.15||o.mood=='sleep'){line(`M${x-r} ${y}Q${x} ${y+r*.9} ${x+r} ${y}`,INK,r*.45);return}
 const R=o.mood=='wow'?r*1.18:r;c.save();c.translate(x,y);c.scale(1,b);oval(0,0,R,R*1.14,'#fff');oval(lx,ly,R*.78,R*.9,INK);oval(lx-R*.24,ly-R*.34,R*.3,R*.32,'#fff');oval(lx+R*.26,ly+R*.3,R*.14,R*.14,'#ffffffb0');c.restore()};
const mouth=(x,y,s,m)=>{at(x,y,()=>{if(m=='wow'){oval(0,3,4.2,5.4,'#7a1f3a');oval(0,6,2.8,2,'#ff7d92')}else if(m=='sad')line('M-6 5Q0 -2 6 5','#7a1f3a',2.6);else if(m=='laugh'||m=='happy'){const w=m=='laugh'?10:8,h=m=='laugh'?12:8;c.save();const p=new Path2D(`M${-w} 0Q0 3 ${w} 0Q${w-1} ${h} 0 ${h}T${-w} 0Z`);c.fillStyle='#7a1f3a';c.fill(p);c.clip(p);oval(0,h,w*.7,h*.45,'#ff7d92');c.restore()}else if(m=='chew')line(`M-6 2Q-2 ${4+Math.sin(T*22)*3} 6 2`,'#7a1f3a',3);else if(m=='yum'){line('M-7 1Q0 8 7 1','#7a1f3a',2.6);fill('M1 4Q8 4 6 9Q2 10 1 4Z','#ff7d92')}else line('M-6 1Q0 6 6 1','#7a1f3a',2.5)},s)};
// a friend standing on x,y. Arms: 0 hangs, 90 points out, 160 is up. A friend breathes, blinks and looks by itself
const SEED={};let seedN=0;const pal=(who,x,y,o={})=>{const q=WHO[who],s=o.s||1,sd=SEED[who]??=++seedN*1.7,t=T+sd,br=Math.sin(t*2.6)*.012,sq=clamp((o.sq||0)+br,-.4,.5),bl=o.belly||0,bk=t%3.7<.13?0:1,step=o.walk?Math.sin(o.walk*TAU):0,face={mood:o.mood||'smile',look:o.look?{x:(o.look.x-x)/70*(o.flip?-1:1),y:(o.look.y-(y-80*s))/70}:null,shut:bk};
 const arm=(side,a)=>at(side*20,-50,()=>{c.rotate(-side*(a+Math.sin(t*2.6+side)*3)*Math.PI/180);line('M0 0Q3 11 0 21',tint(q.skin,-.1),11);line('M0 0Q3 11 0 21',q.skin,9);ball(0,23,6.6,6.6,q.skin)});
 if(!o.air)shadow(x,y+1,34*s);
 at(x,y-(Math.abs(step)*3)*s,()=>{if(o.flip)c.scale(-1,1);
  // tail and anything behind the body
  if(who=='ijapa'){ball(0,-42,35+bl*5,37,'#9a6433');at(0,-42,()=>{for(const [a,b] of[[-22,-16],[22,-16],[-28,6],[28,6],[0,-31]])oval(a*1.02,b,7,8,'#c98b4a')})}
  if(who=='monkey')line(`M-14 -14Q-44 -8 -40 -36Q-36 -52 -26 -44`,tint(q.skin,-.12),6);if(who=='cat')line(`M14 -12Q42 -6 38 ${-34+Math.sin(t*2)*6}Q36 -52 46 -56`,q.skin,8);if(who=='lion'){line(`M14 -14Q40 -8 42 ${-34+Math.sin(t*2)*6}`,q.skin,5);ball(42,-38+Math.sin(t*2)*6,7,8,q.mane)}if(who=='dog')at(18,-20,()=>{line('M0 0Q16 -6 20 -20',q.skin,8)},1,Math.sin(t*9)*.25);if(who=='rabbit')ball(20,-16,9,9,'#fff');
  // legs
  at(-11+step*5,0,()=>{line('M0 -14V-5',tint(q.skin,-.14),13);ball(-2,-3,10,6.5,tint(q.skin,-.06))});at(11-step*5,0,()=>{line('M0 -14V-5',tint(q.skin,-.14),13);ball(2,-3,10,6.5,tint(q.skin,-.06))});
  const a1=o.la??12,a2=o.ra??12;if(a1<50)arm(-1,a1);if(a2<50)arm(1,a2);
  const bw=23+bl*12;ball(0,-34,bw,27+bl*3,q.skin);ball(0,-30,bw*.74,20+bl*4,q.belly,0,.25);if(who=='ijapa')line(`M${-bw*.5} -36Q0 -32 ${bw*.5} -36M${-bw*.55} -26Q0 -22 ${bw*.55} -26`,'#d9c06e',2);
  if(a1>=50)arm(-1,a1);if(a2>=50)arm(1,a2);
  at(0,-60,()=>{const e=Math.sin(t*1.7)*.05; // ears move a little
   if(who=='rabbit')for(const k of[-1,1])at(k*11,-42,()=>{ball(0,-20,8.5,25,q.skin);ball(0,-18,4.6,18,q.inner,0,.1)},1,k*(.16+e)+(o.mood=='sad'?k*1.1:0));
   if(who=='elephant')for(const k of[-1,1])at(k*24,-22,()=>{ball(k*14,0,19,23,q.skin);ball(k*14,1,13,17,q.inner,0,.1)},1,k*(.1+e*3));
   if(who=='lion')for(let i=0;i<13;i++){const a=i/13*TAU+e;ball(Math.cos(a)*31,-22+Math.sin(a)*29,11,11,i%2?q.mane:tint(q.mane,-.12))}
   if(who=='monkey')for(const k of[-1,1]){ball(k*31,-22,10,11,q.skin);ball(k*31,-22,6,7,q.belly,0,.1)}
   if(who=='cat')for(const k of[-1,1])at(k*19,-42,()=>{fill('M-13 8Q-9 -20 2 -24Q14 -12 14 8Z',q.skin);fill('M-6 6Q-4 -10 2 -15Q8 -6 8 6Z',q.inner)},1,k*.16,1);
   if(who=='lion')for(const k of[-1,1]){ball(k*20,-46,8,8,q.skin);ball(k*20,-45,4.5,4.5,'#ffd9a0')}
   if(who=='goat')for(const k of[-1,1]){at(k*12,-44,()=>fill('M-5 4Q-6 -14 6 -22Q5 -8 6 4Z',q.horn),1,k*.2);at(k*28,-24,()=>ball(k*6,3,12,6,q.skin),1,k*(.35+e))}
   if(who=='dog')for(const k of[-1,1])at(k*26,-32,()=>ball(k*3,14,9,19,q.ear),1,k*(-.16+e));
   ball(0,-22,31,28,q.skin);if(who=='cat')line('M0 -48V-39M-9 -46L-7 -39M9 -46L7 -39','#c85f14',3.6);if(who=='monkey'){ball(-10,-26,13,13,q.belly,0,.15);ball(10,-26,13,13,q.belly,0,.15)}
   if(who=='ijapa'){at(0,-43,()=>{fill('M-23 3Q-25 -17 -4 -22Q22 -24 24 2Q0 -6 -23 3Z',down(-22,4,'#5a7bff','#2c3fb8'));line('M-20 -3Q0 -11 21 -4','#ffd04a',3);for(const k of[-12,0,12])oval(k,-12+Math.abs(k)*.12,2,2,'#ffd04a')})}
   eyeball(-12,-24,7.4,face);eyeball(12,-24,7.4,face);oval(-20,-12,5,3.4,'#ff6f7d55');oval(20,-12,5,3.4,'#ff6f7d55');
   if(who=='elephant'){mouth(0,-3,.9,face.mood);const tr=o.trunk??0;c.save();c.lineCap='round';for(const [w,f] of[[13,tint(q.skin,-.16)],[11,q.skin]]){c.beginPath();c.moveTo(0,-16);c.quadraticCurveTo(-2-tr*16,tr*8,-9-tr*24,4-tr*26);c.strokeStyle=f;c.lineWidth=w;c.stroke()}c.restore()}
   else{if(who!='ijapa')ball(0,-10,12.5,9,q.snout,0,.2);mouth(0,who=='ijapa'?-10:-8,who=='ijapa'?1.05:.82,face.mood);if(who=='ijapa')oval(-3,-16,1.2,1,'#4f7d2c'),oval(3,-16,1.2,1,'#4f7d2c');else fill('M-4.6 -16Q0 -18.5 4.6 -16Q3 -11 0 -11T-4.6 -16Z',who=='dog'||who=='lion'||who=='monkey'?'#4a2a2e':'#ff7f97');if(who=='cat')line('M-16 -9L-34 -12M-16 -6L-33 -3M16 -9L34 -12M16 -6L33 -3','#7a3b1a90',1.5);if(who=='goat')fill('M-5 4Q0 18 5 4Z',q.horn);if(who=='rabbit')box(-3.6,-3,7.2,5,1.6,'#fff')}
   if(o.hat=='helmet'){c.globalAlpha*=.28;oval(0,-26,42,42,'#bfe8ff');c.globalAlpha/=.28;c.beginPath();c.arc(0,-26,42,0,TAU);c.strokeStyle='#fff';c.lineWidth=3.5;c.stroke();line('M-28 -46Q-20 -58 -8 -61','#ffffffd0',5)}
   if(o.mud)for(const [a,b,r] of[[-20,-40,7],[13,-4,7],[19,-38,5],[-22,-9,6]])oval(a,b,r,r*.8,'#6f4526');
  },1,(o.tilt||0)+Math.sin(t*1.3)*.02)},s*(1-sq*.5),o.rot||0,s*(1+sq))};
// ---------- twelve babies. All of these really hatch from eggs. ----------
const BABY=['chick','duckling','turtle','croc','owl','parrot','snake','ostrich','lizard','penguin','peacock','dino'];
const EGGC={chick:'#fff3dc',duckling:'#cfe9e6',turtle:'#f6f1e4',croc:'#e6efcf',owl:'#ffffff',parrot:'#ffe0ea',snake:'#efe3ff',ostrich:'#fbe9c6',lizard:'#d6f3ff',penguin:'#dfe7f3',peacock:'#e9dcc0',dino:'#c9f2c4'};
const BIRD={chick:['#ffd34d','#ffe793','#ff8a2b'],duckling:['#f7cf3e','#ffeeb0','#ff8a2b'],owl:['#b98a62','#f4dfc2','#f2a830'],parrot:['#33b864','#ffd94a','#e8452f'],penguin:['#3a4a78','#ffffff','#ffab2e'],ostrich:['#7a6a78','#f0dfe4','#f29a6b'],peacock:['#1f7fd0','#5fd0c0','#e0a63a']};
const baby=(k,x,y,o={})=>{const s=o.s||1,t=T*1+k.length*2.3+k.charCodeAt(1),sq=clamp((o.sq||0)+Math.sin(t*4)*.02,-.4,.5),f={mood:o.mood||'smile',shut:t%3.1<.12?0:1,look:null},b=BIRD[k];if(!o.air)shadow(x,y,19*s,.2);
 at(x,y,()=>{if(o.flip)c.scale(-1,1);const wig=Math.sin(t*(o.mood=='laugh'?18:5));
  if(b){if(k=='peacock')for(let i=-3;i<=3;i++)at(0,-14,()=>{fill('M-3 0Q-9 -26 0 -34Q9 -26 3 0Z','#2fa98c');oval(0,-27,4.5,5.5,'#ffd34d');oval(0,-27,2.4,3,'#2340a8')},1,i*.36+wig*.03);
   line('M-5 -6V-1M5 -6V-1',b[2],2.6);line('M-9 0H-2M2 0H9',b[2],3);const long=k=='ostrich';ball(0,-15,long?15:14,13,b[0]);ball(0,-12,9.5,9,b[1],0,.2);at(-13,-17,()=>ball(-1,4,4.5,8,tint(b[0],-.14)),1,.5+wig*.3);at(13,-17,()=>ball(1,4,4.5,8,tint(b[0],-.14)),1,-.5-wig*.3);
   if(long)line('M0 -24V-36','#f0c9bd',6);at(0,long?-42:-31,()=>{ball(0,0,long?10:13.5,long?9:12.5,long?'#f0c9bd':b[0]);if(k=='penguin'){ball(-5,1,7,8,'#fff',0,.1);ball(5,1,7,8,'#fff',0,.1)}if(k=='owl'){ball(-6,0,7.4,7.4,b[1],0,.2);ball(6,0,7.4,7.4,b[1],0,.2);fill('M-12 -8L-11 -18L-3 -11ZM12 -8L11 -18L3 -11Z',b[0])}if(k=='chick'||long)line('M0 -11Q-4 -17 -2 -19M0 -11Q2 -18 5 -18',long?'#7a6a78':b[0],2.4);if(k=='parrot'){line('M0 -12Q-6 -20 -10 -18M1 -12Q0 -21 -3 -23','#ffd94a',3)}if(k=='peacock')for(const i of[-1,0,1])at(0,-11,()=>{line('M0 0V-8','#1f7fd0',1.5);oval(0,-9,2.2,2.2,'#5fd0c0')},1,i*.35);
    eyeball(-5.2,-1,3.8,f);eyeball(5.2,-1,3.8,f);if(k=='duckling')ball(0,5.5,7,3.4,b[2],0,.3);else if(k=='parrot')fill('M-4.5 2Q0 -1 4.5 2Q4 11 0 11Q-3 8 -4.5 2Z',b[2]);else fill('M-4 3Q0 1 4 3L0 9Z',b[2])})}
  else if(k=='snake'){const col='#9b6be0';for(let i=9;i>=0;i--){const a=i/9;ball(Math.sin(a*6+t*3)*9*a+12*a-4,-5-(i<3?(3-i)*7:0),7.5-a*3.4,7-a*3,i%2?'#ffd34d':col)}at(-4,-32,()=>{ball(0,0,12,10.5,col);eyeball(-5,-1,3.8,f);eyeball(5,-1,3.8,f);line('M-4 5Q0 8 4 5','#4a2373',2);if(Math.sin(t*3)>.3)line('M0 7V13L-2 16M0 13L2 16','#ff4d6a',1.7)})}
  else{const col={turtle:'#77cf8a',croc:'#57b25a',lizard:'#3fb6e0',dino:'#6fd06a'}[k],b2={turtle:'#c8f0b8',croc:'#eaf3b0',lizard:'#ffcf9a',dino:'#fff0a8'}[k];
   at(12,-9,()=>{fill(`M0 -6Q16 -4 ${24} ${-4+wig*3}Q14 8 0 7Z`,tint(col,-.1));if(k!='turtle')for(const i of[4,11])fill(`M${i} -5L${i+4} -11L${i+7} -4Z`,k=='dino'?'#ff8f4d':tint(col,-.22))});for(const i of[-8,8])ball(i,-3,5,4,tint(col,-.12));
   if(k=='turtle'){ball(2,-15,17,14,'#b9743a');for(const [a,d] of[[2,-19],[-7,-12],[11,-12]])oval(a,d,4,3.6,'#e3a765')}else{ball(0,-14,13.5,13,col);ball(-1,-11,8.5,9,b2,0,.2);line('M-10 -15L-16 -11M10 -15L15 -11',col,4.5)}
   at(k=='turtle'?-9:-1,-30,()=>{if(k=='dino')for(const [a,d] of[[-7,-11],[0,-14],[7,-11]])fill(`M${a-4} ${d+5}L${a} ${d-5}L${a+4} ${d+5}Z`,'#ff8f4d');ball(0,0,13,11.5,col);if(k=='croc'){ball(-2,6,13,6,col);for(const i of[-10,-4,2])fill(`M${i} 9L${i+2} 13L${i+4} 9Z`,'#fff')}if(k=='lizard')for(const i of[-1,1])ball(i*8,-7,5.5,5.5,col);const ey=k=='lizard'?-7:k=='croc'?-5:-1;eyeball(-5.8,ey,4,f);eyeball(5.8,ey,4,f);if(k!='croc')line('M-5 5Q0 9 5 5','#1f5a3a',2);oval(-10,3,2.6,1.8,'#ff6f7d60');oval(10,3,2.6,1.8,'#ff6f7d60')})}
 },s*(1-sq*.6),o.rot||0,s*(1+sq))};
const eggPic=(k,x,y,o={})=>{const s=o.s||1,sq=o.sq||0;if(!o.air)shadow(x,y,24*s);at(x,y,()=>{const col=EGGC[k],p=path('M0 -62C20 -62 26 -30 26 -22A26 23 0 0 1 -26 -22C-26 -30 -20 -62 0 -62Z'),n=BABY.indexOf(k);c.save();c.clip(p);const g=c.createRadialGradient(-9,-44,3,0,-28,40);g.addColorStop(0,'#fff');g.addColorStop(.5,col);g.addColorStop(1,tint(col,-.3));c.fillStyle=g;c.fillRect(-30,-70,60,80);const a=CONF[n%6],b=CONF[(n+2)%6];c.globalAlpha=.8;
   if(n%3==0)for(const [i,j,r] of[[-12,-40,6],[9,-48,5],[14,-26,7],[-8,-16,7],[2,-32,4],[-20,-26,4]])oval(i,j,r,r,a);else if(n%3==1)for(const [j,q] of[[-44,a],[-27,b],[-11,a]])line(`M-30 ${j}l8 -6l8 6l8 -6l8 6l8 -6l8 6l8 -6`,q,4.5);else for(const [i,j] of[[-12,-38],[10,-46],[13,-20],[-7,-16]])at(i,j,()=>fill('M0 9C-22 -5 -16 -20 -7 -20Q-1 -20 0 -13Q1 -20 7 -20C16 -20 22 -5 0 9Z',a),.38);
   c.restore();c.globalAlpha=1;oval(-10,-44,4,8,'#ffffffb0',.4);if(o.cracks>0)line('M-24 -30L-15 -37L-8 -28','#4a3c5a',2);if(o.cracks>1)line('M-8 -28L2 -38L10 -27L17 -35L25 -28','#4a3c5a',2)},s*(1-sq*.5),o.rot||0,s*(1+sq))};
// ---------- things ----------
const THING={
 orange(){ball(0,2,19,18,'#ff9326');for(const [a,b] of[[-6,-3],[3,2],[8,-6],[-2,9]])oval(a,b,1,1,'#ffcf8f');line('M0 -15V-20','#6b4714',3);fill('M1 -18Q9 -28 20 -21Q13 -11 1 -18Z',down(-26,-12,'#6bd06a','#2f9a44'))},
 mango(){c.save();c.rotate(.35);ball(0,1,16,20,'#ffb02e');c.globalAlpha=.5;ball(5,-5,10,13,'#f2553d',0,.1);c.restore();line('M-6 -16L-8 -21','#6b4714',3);fill('M-7 -19Q4 -28 14 -20Q5 -12 -7 -19Z',down(-26,-12,'#6bd06a','#2f9a44'))},
 apple(){fill('M0 -12C12 -20 22 -10 19 4C17 15 9 21 0 18C-9 21 -17 15 -19 4C-22 -10 -12 -20 0 -12Z',lit(0,2,20,'#f0433f'));line('M0 -12Q0 -18 3 -22','#6b4714',3);fill('M2 -16Q9 -25 18 -19Q11 -10 2 -16Z','#4bb454');oval(-9,-4,3,5,'#ffffff90',.4)},
 banana(){fill('M13 -20L18 -21L19 -13Q24 9 4 18Q-10 23 -21 15L-20 11Q0 10 8 -3Q13 -10 13 -20Z',down(-20,20,'#ffe76b','#f2b61c'));line('M17 -12Q18 6 1 13Q-9 17 -18 14','#d99a00',1.6);fill('M12 -20L18 -21L19 -15L13 -15ZM-21 15L-20 11L-16 12L-17 16Z','#6b4714')},
 leaf(){fill('M-20 18Q-24 -8 0 -16Q12 -20 22 -20Q23 4 9 13Q-4 20 -16 14Z',down(-20,18,'#8ae07a','#2f9a4e'));line('M-23 21Q-8 2 15 -14M-9 6L-10 -5M0 -2V-12M-5 4L8 6','#1f7a3c',2)},
 log(){box(-24,-10,44,20,9,down(-10,10,'#c98a4d','#8a5527'));line('M-15 -4H6M-8 3H10','#7a4a20',2);ball(19,0,6,10,'#f3d7a0');c.beginPath();c.ellipse(19,0,3,5.5,0,0,TAU);c.strokeStyle='#b98a4d';c.lineWidth=1.5;c.stroke()},
 ball(){ball(0,0,20,20,'#ffffff',0,0);c.save();c.beginPath();c.arc(0,0,20,0,TAU);c.clip();for(let i=0;i<3;i++)at(0,0,()=>fill('M0 0L-9 -30H13Z',['#ff5a4d','#3f8cff','#ffc93c'][i]),1,i*TAU/3);c.globalAlpha=.35;c.fillStyle=lit(0,0,20,'#8fa0d0',.9);c.fillRect(-20,-20,40,40);c.restore();oval(0,0,4,4,'#fff');oval(-8,-10,4,3,'#ffffffd0',-.5)},
 feather(){c.rotate(.7);fill('M0 -24Q12 -14 9 6Q6 16 0 17Q-7 12 -9 2Q-11 -14 0 -24Z',down(-24,17,'#ffd0e6','#e070b0'));line('M0 -16V25','#a83c7c',2);line('M0 -6L7 -11M0 2L8 -3M0 -2L-7 -8M0 7L-7 1','#fff9',1.6)},
 boat(){fill('M-22 4H22Q18 17 10 17H-10Q-18 17 -22 4Z',down(4,17,'#ff7a5c','#c9372c'));line('M0 3V-20','#7a4a20',3);fill('M3 -20Q20 -10 18 -1H3Z','#fff');fill('M-3 -15Q-14 -8 -14 -1H-3Z','#ffd34d')},
 stone(){fill('M-19 8Q-20 -8 -8 -14Q8 -20 17 -6Q24 6 15 13Q0 19 -14 15Q-19 13 -19 8Z',lit(0,0,21,'#949cb3'));line('M-9 -6Q-2 -12 6 -9','#ffffff80',3);oval(7,5,2.4,1.8,'#6c748c')},
 spoon(){c.rotate(-.7);box(-3,-2,6,28,3,down(0,26,'#e7edf8','#8d9ab4'));ball(0,-11,10,14,'#cfd8e8');oval(0,-11,6.5,10,'#9fabc4');oval(-3,-15,2,5,'#ffffffc0')},
 key(){c.rotate(-.6);line('M0 0V24M0 15H8M0 23H7','#b57f10',6);line('M0 0V24M0 15H8M0 23H7','#f2bf3a',3.6);c.beginPath();c.arc(0,-9,9,0,TAU);c.strokeStyle='#b57f10';c.lineWidth=7;c.stroke();c.strokeStyle='#f2bf3a';c.lineWidth=4.4;c.stroke()},
 coin(){ball(0,2,18,18,'#b06a1e');ball(0,0,18,18,'#f0b43a');c.beginPath();c.arc(0,0,13,0,TAU);c.strokeStyle='#b97a1a';c.lineWidth=2;c.stroke();at(0,0,()=>fill(STAR,'#c98a22'),.48)},
 shell(){fill('M0 16Q-24 6 -20 -6Q-16 -18 0 -18Q16 -18 20 -6Q24 6 0 16Z',lit(0,-2,21,'#ff9fb8'));line('M0 14V-16M0 14L-10 -14M0 14L10 -14M0 14L-17 -5M0 14L17 -5','#d9597f',1.8)},
 marble(){ball(0,0,14,14,'#3f8cff');c.save();c.beginPath();c.arc(0,0,14,0,TAU);c.clip();line('M-14 6Q-2 -12 12 2','#ffe066',4);line('M-10 12Q4 -2 16 8','#ff7fb0',3);c.restore();oval(-5,-6,3.4,2.6,'#fff',-.5)},
 pot(){line('M-20 -4Q-28 -4 -24 4M20 -4Q28 -4 24 4','#4b5470',4);fill('M-19 -8H19L16 14Q0 20 -16 14Z',down(-8,16,'#7d88a8','#434c68'));box(-22,-12,44,7,3,'#99a4c2')}};
const thing=(k,x,y,s=1,r=0,sq=0)=>at(x,y,THING[k],s*(1-sq*.5),r,s*(1+sq));
// ---------- the land ----------
const cloud=(x,y,s,a=1)=>at(x,y,()=>{c.globalAlpha*=a;const g=down(-28,14,'#ffffff','#d6e6fb');for(const [i,j,r] of[[-26,0,14],[-10,-10,18],[12,-12,20],[29,-1,14],[2,3,18]])oval(i,j,r,r*.86,g)},s);
const sun=(x,y,r=30)=>{glow(x,y,r*3.2,'#fff2b0',.9);ball(x,y,r,r,'#ffd84d')};
const hill=(y,h,a,b,p=0,col=['#9be07e','#5fbf66'])=>{c.beginPath();c.moveTo(-5,H+5);for(let i=0;i<=40;i++){const x=-5+(W+10)*i/40;c.lineTo(x,y+Math.sin(x/a+p)*h+Math.sin(x/b+p*2)*h*.4)}c.lineTo(W+5,H+5);c.fillStyle=down(y-h,y+b*.9+60,...col);c.fill()};
const tuft=(x,y,s=1,col='#4aa85a')=>at(x,y,()=>fill('M-9 0Q-10 -8 -13 -11Q-5 -9 -4 -3Q-3 -12 0 -16Q3 -11 3 -3Q6 -9 13 -10Q9 -5 9 0Z',col),s);
const flower=(x,y,s=1,col='#ff8fc0')=>at(x,y,()=>{line('M0 0V-12','#3d9a50',2.4);for(let i=0;i<5;i++)oval(Math.cos(i*TAU/5-1.57)*5,-15+Math.sin(i*TAU/5-1.57)*5,3.6,3.6,col);oval(0,-15,3,3,'#ffd34d')},s);
const meadow=(y0,y1,n=16)=>{for(let i=0;i<n;i++){const f=(i+.5)/n,x=W*spread(i+1),y=mixn(y0,y1,f),s=.7+f*.7;i%3?tuft(x,y,s,i%2?'#4aa85a':'#58b862'):flower(x,y,s,['#ff8fc0','#fff','#ffb03c','#b99bff'][i/3%4|0])}};
const crown=(x,y,w,h,col='#45ad58')=>{for(const [i,j,r] of[[-.34,.16,.3],[.34,.16,.3],[-.17,-.2,.32],[.18,-.22,.32],[0,.14,.36]])ball(x+i*w,y+j*h,r*w,r*h*1.15,i?col:tint(col,.06),0,.3);c.save();c.globalAlpha=.3;for(let i=0;i<16;i++)fill2(x+Math.sin(i*2.4)*w*.44,y+Math.cos(i*3.1)*h*.36,i);c.restore()},fill2=(x,y,i)=>at(x,y,()=>line('M-5 2Q0 -4 5 2',i%2?'#bdf09a':'#237a45',2.4),1.2,i);
const trunk=(x,y0,y1,w)=>{c.beginPath();c.moveTo(x-w*.45,y0);c.bezierCurveTo(x-w*.4,y1-30,x-w*.6,y1-8,x-w,y1);c.lineTo(x+w,y1);c.bezierCurveTo(x+w*.6,y1-8,x+w*.4,y1-30,x+w*.45,y0);const g=c.createLinearGradient(x-w*.6,0,x+w*.6,0);g.addColorStop(0,'#b97a46');g.addColorStop(.45,'#9a6033');g.addColorStop(1,'#6b3f20');c.fillStyle=g;c.fill();line(`M${x-w*.1} ${y0+24}Q${x+w*.1} ${(y0+y1)/2} ${x-w*.15} ${y1-14}M${x+w*.2} ${y0+40}V${y1-34}`,'#5f371b70',2)};
const daySky=(...k)=>{if(!k.length)k=['#54b4f5','#c9efff'];c.fillStyle=down(0,H*(k.length>2?.82:.7),...k);c.fillRect(0,0,W,H)};
