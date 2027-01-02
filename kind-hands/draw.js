// Kind hands, part 2: how everything looks. All of it is drawn here; there are no picture files.
const cv=$('cv'),c=cv.getContext('2d'),PI=Math.PI,TAU=PI*2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,sin=Math.sin,cos=Math.cos,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const INK='#2a1a3e',COL=['#ef4a5f','#2f8fe8','#ffbe2e','#2fb573','#9b5de5','#ff8a3c'];
const rgb=h=>h.length<7?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,t)=>{const A=rgb(a),B=rgb(b);return '#'+A.map((v,i)=>Math.round(mix(v,B[i],t)).toString(16).padStart(2,'0')).join('')};
const memo={},dk=(h,t=.22)=>memo[h+t]||(memo[h+t]=blend(h,'#3a1450',t)),lt=(h,t=.3)=>memo[h+'l'+t]||(memo[h+'l'+t]=blend(h,'#fff6dc',t));
// ---------- small drawing words ----------
const at2=(x,y,f,r=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(sx!=1||sy!=1)c.scale(sx,sy);f();c.restore()};
const el=(x,y,a,b,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,Math.abs(a),Math.abs(b),r,0,TAU);c.fill()},ci=(x,y,r,f)=>el(x,y,r,r,f);
const rr=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const PC={},path=d=>PC[d]||(PC[d]=new Path2D(d)),fp=(d,f)=>{c.fillStyle=f;c.fill(path(d))},sp=(d,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(path(d))};
const ln=(p,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const qd=(a,b,d,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(b[0],b[1],d[0],d[1]);c.stroke()};
const lg=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g},rg=(x,y,r,a,b)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const HEARTP='M0 30C-44 2-36-30-16-30C-6-30 0-22 0-16C0-22 6-30 16-30C36-30 44 2 0 30Z';
const heart=(x,y,s=1,f='#ff4f7b',r=0)=>at2(x,y,()=>{fp(HEARTP,f);el(-15,-17,6,4,'#ffffff90',-.6)},r,s);
const starP=(()=>{let d='';for(let i=0;i<10;i++){const r=i%2?13:30,a=-PI/2+i*PI/5;d+=(i?'L':'M')+(cos(a)*r).toFixed(1)+' '+(sin(a)*r).toFixed(1)}return d+'Z'})();
const star=(x,y,s=1,f='#ffd23e',r=0)=>at2(x,y,()=>{fp(starP,f);sp(starP,f,8)},r,s);
const shadow=(x,y,w)=>el(x,y,w,w*.16,'#1b0f3a2e');
// ---------- faces ----------
// m: mood. look: where the eyes point, each -1 to 1. t: time. e: eye gap. big: eye size
function eyes(m,look,t,{e=19,y=-2,z=1,blink=false,skin='#8a5a3c'}={}){
 const arc=(up)=>{for(const s of[-1,1])qd([s*e-9*z,y+(up?3:-2)],[s*e,y+(up?-9:8)*z],[s*e+9*z,y+(up?3:-2)],INK,4.2*z)};
 if(m=='laugh'||m=='love')return arc(1);if(m=='calm'||m=='sleep'||m=='hug'||m=='chew'&&sin(t*3)>.3)return arc(0);
 if(m=='blow'||m=='sneeze'){for(const s of[-1,1])ln([[s*e-s*8,y-4],[s*e+s*3,y+1],[s*e-s*8,y+5]],INK,4*z);return}
 for(const s of[-1,1]){if(blink||m=='silly'&&s>0){qd([s*e-9*z,y],[s*e,y+5],[s*e+9*z,y],INK,4*z);continue}
  const k=m=='wow'?1.18:1,lx=look.x*4*z,ly=look.y*4*z+(m=='in'?-3:0);el(s*e,y,11.5*z*k,13.5*z*k,'#fff');el(s*e+lx,y+1+ly,8.2*z,9.8*z,INK);ci(s*e+lx+2.8*z,y-3+ly,3.2*z,'#fff');ci(s*e+lx-2.6*z,y+4.5+ly,1.6*z,'#ffffffb0')
  if(m=='sad'||m=='cross'){c.fillStyle=skin;c.beginPath();c.moveTo(s*e-15*z,y-17*z);c.lineTo(s*e+15*z,y-17*z);const a=(m=='sad'?s:-s);c.lineTo(s*e+15*z,y-8*z+a*4);c.lineTo(s*e-15*z,y-8*z-a*4);c.fill()}}}
function mouth(m,t,{y=19,z=1}={}){const M='#7a1f3d',T='#ff7d8f';
 if(m=='laugh'||m=='wowopen'){c.save();c.beginPath();c.moveTo(-17*z,y-5);c.quadraticCurveTo(0,y-1,17*z,y-5);c.quadraticCurveTo(15*z,y+18*z,0,y+18*z);c.quadraticCurveTo(-15*z,y+18*z,-17*z,y-5);c.closePath();c.fillStyle=M;c.fill();c.clip();el(0,y+17*z,12*z,8*z,T);rr(-14*z,y-7,28*z,7*z,3,'#fff');c.restore();return}
 if(m=='ahh'){el(0,y+5,15*z,(15+sin(t*9)*1.5)*z,M);el(0,y+14*z,10*z,6*z,T);return}
 if(m=='chew'){el(-20*z,y-4,10*z,9*z,'#ff8fa33a');const k=sin(t*16);qd([-9*z,y+2],[k*5,y+5+k*4],[9*z,y+2],M,5*z);return}
 if(m=='wow'||m=='sleep'){const k=m=='sleep'?.6+sin(t*2)*.15:1;el(0,y+4,7*z*k,9*z*k,M);return}
 if(m=='blow'){el(0,y+3,6*z,6.5*z,M);return}
 if(m=='in'){el(0,y+2,4.5*z,3*z,M);return}
 if(m=='sad'||m=='sneeze'){qd([-11*z,y+9],[0,y-2],[11*z,y+9],M,4.5*z);return}
 if(m=='cross'){ln([[-9*z,y+4],[9*z,y+3]],M,4.5*z);return}
 if(m=='silly'){qd([-14*z,y],[0,y+12],[14*z,y],M,4.5*z);at2(5*z,y+6,()=>{rr(-6*z,0,12*z,14*z,6*z,T)},.1);return}
 if(m=='happy'){c.fillStyle=M;c.beginPath();c.moveTo(-14*z,y-2);c.quadraticCurveTo(0,y+3,14*z,y-2);c.quadraticCurveTo(0,y+19*z,-14*z,y-2);c.fill();return}
 qd([-11*z,y],[0,y+10*z],[11*z,y],M,4.5*z)}
// ---------- things to wear. Head things are drawn with the middle of the head at 0,0 and the head about 48 wide each side ----------
const WEAR={
fila:['hat',()=>{fp('M-47 -24Q-50 -70 -14 -76Q30 -84 62 -60Q72 -50 54 -42Q48 -34 47 -24Q0 -40 -47 -24Z','#3b4bd8');fp('M-47 -24Q0 -40 47 -24L46 -34Q0 -52 -48 -35Z','#ffbe2e');for(let i=0;i<5;i++)star(-26+i*16,-52-sin(i)*5,.17,'#ffe9a6')}],
flowers:['hat',()=>{for(let i=-3;i<=3;i++)flower(i*15,-38-cos(i*.42)*12,1.05,COL[(i+6)%5])}],
shades:['eyes',()=>{for(const s of[-1,1]){rr(s*20-17,-16,34,27,10,'#1d1535');rr(s*20-12,-12,10,6,3,'#ffffff70')}ln([[-4,-8],[4,-8]],'#1d1535',5)}],
phones:['hat',()=>{sp('M-50 -4Q-50 -62 0 -62T50 -4','#ef4a5f',10);for(const s of[-1,1]){rr(s*52-11,-20,22,38,10,'#ef4a5f');rr(s*55-5,-14,10,26,5,'#ffbe2e')}}],
straw:['hat',()=>{el(0,-34,80,17,'#d99b3c');fp('M-44 -36Q-42 -84 0 -84T44 -36Q0 -24 -44 -36Z','#f2bd58');fp('M-45 -40Q0 -28 45 -40L44 -52Q0 -40 -44 -52Z','#ef4a5f')}],
stars:['eyes',()=>{for(const s of[-1,1]){star(s*20,-3,.66,'#ff5fa2');star(s*20,-3,.4,'#4a1d6e')}ln([[-6,-6],[6,-6]],'#ff5fa2',5)}],
crown:['hat',()=>{fp('M-40 -34L-48 -80L-22 -58L0 -90L22 -58L48 -80L40 -34Q0 -46 -40 -34Z','#ffc933');for(const[x,y,k]of[[0,-54,0],[-25,-48,1],[25,-48,3]])ci(x,y,6,COL[k]);for(const[x,y]of[[-48,-80],[0,-90],[48,-80]])ci(x,y,6,'#ffe9a6')}],
chef:['hat',()=>{for(const[x,y,r]of[[-26,-72,22],[26,-72,22],[0,-82,27]])ci(x,y,r,'#fff');rr(-38,-66,76,34,8,'#fff');rr(-38,-42,76,10,4,'#dfe6f5')}],
cape:['back',()=>{}],
};
const WEARS=Object.keys(WEAR);
const flower=(x,y,s,f)=>at2(x,y,()=>{for(let i=0;i<5;i++){const a=i*TAU/5-PI/2;ci(cos(a)*7,sin(a)*7,6.2,f)}ci(0,0,4.6,'#ffe27a')},0,s);
const wear=(w,slot)=>w&&w[slot]&&WEAR[w[slot]]&&WEAR[w[slot]][1]();
const partyHat=(k=0)=>{fp('M-24 -38L0 -92L24 -38Q0 -46 -24 -38Z',COL[k%6]);sp('M-15 -58L12 -64M-20 -44L18 -50','#ffffffa0',5);ci(0,-92,9,'#ffe27a')};
// ---------- people ----------
const SKIN=['#8d5334','#6f3f28','#a9693f'],PRINT=['plain','dots','zig','leaf'];
const LOOKS={me:{skin:'#8d5334',hair:'fade',shirt:'#2f8fe8',print:'zig',low:'#2c3470'},ada:{skin:'#7a4529',hair:'puffs',shirt:'#ff7a45',print:'dots',low:'#ff7a45',dress:1},tobi:{skin:'#a3653d',hair:'fro',shirt:'#2fb573',print:'leaf',low:'#7b4a2c',specs:1},mama:{skin:'#7d4a2e',hair:'gele',shirt:'#c02b86',print:'leaf',low:'#c02b86',dress:1,old:1}};
class Actor{constructor(o){Object.assign(this,{x:0,y:0,s:1,f:1,mood:'happy',look:{x:0,y:0},t:Math.random()*9,bl:rnd(1,4),L:{a:12,b:12},tg:{a:12,b:12},sq:0,sv:0,jy:0,jv:0,walk:0,rot:0,legs:[0,0],wear:null,kind:'me',vis:1,red:0},o)}
 pose(a,b=a){this.tg.a=a;this.tg.b=b;return this}
 hop(v=420){if(this.jy==0)this.jv=v;return this}
 squash(v=5){this.sv+=v;return this}
 update(d){this.t+=d;this.bl-=d;if(this.bl<-.13)this.bl=rnd(1.5,4.5);for(const k of['a','b'])this.L[k]+=(this.tg[k]-this.L[k])*Math.min(1,d*11);this.sv+=(-this.sq*260-this.sv*11)*d;this.sq=clamp(this.sq+this.sv*d,-.3,.3);if(this.jv||this.jy){this.jy+=this.jv*d;this.jv-=1500*d;if(this.jy<=0){this.jy=0;this.jv=0;this.sv-=3}}}
 get head(){return{x:this.x,y:this.y-(this.hy||158)*this.s-this.jy*this.s}}
 see(p){const h=this.head;const dx=p.x-h.x,dy=p.y-h.y,n=Math.max(90,Math.hypot(dx,dy));this.look.x+=(dx/n*this.f-this.look.x)*.2;this.look.y+=(dy/n-this.look.y)*.2}
 draw(){if(!this.vis)return;const br=sin(this.t*2.4)*.012;if(!this.noShadow)shadow(this.x,this.y,(this.wd||48)*this.s*(1-clamp(this.jy/400,0,.5)));at2(this.x,this.y-this.jy*this.s,()=>{(ANIMALS[this.kind]||person)(this)},this.rot,this.s*this.f*(1-this.sq*.6),this.s*(1+this.sq+br))}}
function prints(k,f,w,h){if(k=='plain')return;const d=lt(f,.5);if(k=='dots')for(let y=8;y<h;y+=17)for(let x=-w;x<w;x+=17)ci(x+(y/17|0)%2*8,y,3.4,d);if(k=='zig')for(let y=10;y<h;y+=20){const p=[];for(let i=0,x=-w;x<=w;x+=9,i++)p.push([x,y+(i%2?6:0)]);ln(p,d,3.6)}if(k=='leaf')for(let y=8;y<h;y+=20)for(let x=-w;x<w;x+=20){el(x+(y/20|0)%2*10,y,7,3.4,d,.7)}}
function person(p){const o=LOOKS[p.kind]||LOOKS.me,lk={...o,...p.style},sk=lk.skin,w=p.walk?sin(p.t*11):0,W2=p.wear;
 if(W2&&W2.back=='cape'){const k=sin(p.t*3)*6;c.fillStyle='#e23358';c.beginPath();c.moveTo(-24,-112);c.lineTo(24,-112);c.quadraticCurveTo(50+k,-60,42+k,-16);c.quadraticCurveTo(0,-4,-42+k,-16);c.quadraticCurveTo(-50+k,-60,-24,-112);c.fill()}
 // legs
 for(const[i,s]of[[0,-1],[1,1]]){const sw=w*s*.5,lf=(p.legs[i]||0),hx=s*13,fx=hx+sin(sw)*34+s*lf*.25,fy=-6-Math.max(0,w*s)*9-lf;qd([hx,-58],[hx+(fx-hx)*.3+s*lf*.35,-34-lf*.4],[fx,fy-4],lk.dress?sk:lk.low,17);el(fx+5,fy,14,8,p.bare?lt(sk,.1):dk(lk.shirt,.45));if(!p.bare)el(fx+5,fy+3,14,4,'#fff')}
 // far arm is drawn first, near arm last
 const arm=(s,a)=>{const r=a*PI/180,sx=s*25,sy=-106,Q=p.home||0,hx=mix(sx+s*sin(r)*52,s*9,Q),hy=mix(sy+cos(r)*52,-79,Q),bx=mix(sx+s*(sin(r)*26+cos(r)*9),s*47,Q),by=mix(sy+cos(r)*26+sin(r)*10*(a>90?-.2:1),-80,Q);qd([sx,sy],[bx,by],[hx,hy],sk,14);const mx=sx+(hx-sx)*.36,my=sy+(hy-sy)*.36;qd([sx,sy],[sx+(bx-sx)*.5,sy+(by-sy)*.5],[mx,my],dk(lk.shirt,.08),19);ci(hx,hy,10,lt(sk,.1));return[hx,hy]};
 const fr=p.front||p.home>.2;if(!fr)p.hands=[arm(-1,p.L.a),arm(1,p.L.b)];
 // body
 c.save();c.beginPath();if(lk.dress){c.moveTo(-23,-122);c.quadraticCurveTo(0,-128,23,-122);c.quadraticCurveTo(34,-80,lk.old?40:46,lk.old?-14:-34);c.quadraticCurveTo(0,lk.old?-4:-22,lk.old?-40:-46,lk.old?-14:-34);c.quadraticCurveTo(-34,-80,-23,-122)}else c.roundRect(-30,-124,60,74,[22,22,14,14]);c.fillStyle=lg(-124,-30,lt(lk.shirt,.16),dk(lk.shirt,.12));c.fill();c.clip();at2(0,-120,()=>prints(lk.print,lk.shirt,52,116));if(lk.old)rr(-50,-34,100,8,0,'#ffbe2e');c.restore();
 if(!lk.dress)rr(-26,-60,52,16,8,lk.low);el(0,-121,13,7,dk(sk,.12));
 if(fr)p.hands=[arm(-1,p.L.a),arm(1,p.L.b)];
 // head
 if(p.noHead)return;at2(0,-158,()=>personHead(p,lk,o))}
function personHead(p,lk,o){const sk=lk.skin,W2=p.wear;{const H=lk.hair,hc='#22142c';
  if(H=='puffs')for(const s of[-1,1]){ci(s*40,-36,23,hc);ci(s*40-6,-43,7,'#47304f');el(s*31,-26,6,6,COL[2])}
  if(H=='fro'){ci(0,-20,54,hc);ci(-30,-8,26,hc);ci(30,-8,26,hc)}
  if(H=='braids')for(const s of[-1,1])for(let i=0;i<4;i++)ci(s*(47+i*1.5),4+i*15,8.5-i*.6,i==3?COL[2]:hc);
  for(const s of[-1,1]){ci(s*47,4,10,sk);ci(s*47,4,5,dk(sk,.18))}
  c.fillStyle=rg(-10,-14,80,lt(sk,.14),sk);c.beginPath();c.moveTo(-47,-6);c.bezierCurveTo(-50,-62,50,-62,47,-6);c.bezierCurveTo(48,30,26,42,0,42);c.bezierCurveTo(-26,42,-48,30,-47,-6);c.fill();
  if(H=='fade'){fp('M-47 -8Q-52 -58 0 -58T47 -8Q42 -30 24 -32Q0 -36 -24 -32Q-42 -30 -47 -8Z',hc);ln([[18,-46],[27,-39]],sk,3)}
  if(H=='puffs'||H=='braids')fp('M-46 -10Q-50 -56 0 -56T46 -10Q36 -34 0 -38Q-36 -34 -46 -10Z',hc);if(H=='puffs')ln([[0,-55],[0,-39]],lt(sk,.1),2.5);
  if(H=='fro')fp('M-45 -10Q-44 -44 0 -44T45 -10Q30 -32 0 -32T-45 -10Z',hc);
  if(H=='twists')for(let i=-3;i<=3;i++){at2(i*13,-46+Math.abs(i)*4,()=>{rr(-6.5,-22,13,30,6.5,hc);ci(0,-20,3,'#ffbe2e')},i*.2)}
  if(H=='twists')fp('M-47 -8Q-50 -54 0 -54T47 -8Q36 -30 0 -33T-47 -8Z',hc);
  if(H=='gele'){fp('M-50 -12Q-82 -52 -46 -82Q-20 -102 8 -84Q48 -112 72 -74Q84 -38 50 -12Q0 -44 -50 -12Z','#e33b94');sp('M-44 -22Q-58 -56 -22 -80M-22 -34Q-28 -66 10 -82M12 -38Q16 -70 56 -82M34 -26Q54 -40 64 -66','#ffbe2e',4.5)}
  for(const s of[-1,1])el(s*31,15,9,6,'#ff5f6b45');if(p.red>0){c.globalAlpha=p.red*.55;c.fillStyle='#ff2d2d';c.beginPath();c.moveTo(-47,-6);c.bezierCurveTo(-46,-38,46,-38,47,-6);c.bezierCurveTo(48,30,26,42,0,42);c.bezierCurveTo(-26,42,-48,30,-47,-6);c.fill();c.globalAlpha=1}
  const m=p.mood;if(H!='gele'){for(const s of[-1,1]){const y=m=='wow'||m=='ahh'?-27:m=='sad'?-21:-22;ln([[s*12,y-(m=='sad'?5:m=='cross'?-5:0)],[s*27,y+(m=='sad'?2:m=='cross'?-3:1)]],hc,4)}}
  at2(p.look.x*3,p.look.y*2,()=>{eyes(m,p.look,p.t,{blink:p.bl<0,skin:sk});el(0,8,5.5,3.8,dk(sk,.2));mouth(m,p.t)});if(m=='in'||m=='chew')for(const s of[-1,1])el(s*31,17,13,11,lt(sk,.12));
  if(lk.old)for(const s of[-1,1])qd([s*36,-2],[s*41,1],[s*38,6],dk(sk,.25),2);
  if(p.tears)for(const s of[-1,1]){const k=(p.t*.8+(s>0?.5:0))%1;at2(s*22,10+k*30,()=>fp('M0 -9Q9 4 0 8Q-9 4 0 -9Z','#7fd0ff'))}
  if(lk.specs&&!(W2&&W2.eyes)){for(const s of[-1,1]){c.strokeStyle='#ffbe2e';c.lineWidth=4;c.beginPath();c.arc(s*19,-2,16.5,0,TAU);c.stroke()}ln([[-3,-3],[3,-3]],'#ffbe2e',4)}
  wear(W2,'eyes');wear(W2,'hat');if(p.party!=null&&!(W2&&W2.hat))partyHat(p.party)}
}
// ---------- animals. Feet at 0,0, looking right ----------
const legs4=(p,f,hoof,xs,h=44,w=13)=>xs.forEach((x,i)=>{const k=p.walk?sin(p.t*12+i*1.9)*11:0;ln([[x,-h],[x+k,-7-Math.max(0,k)*.5]],i%2?f:dk(f,.16),w);el(x+k+2,-5-Math.max(0,k)*.5,w*.62,5.5,hoof)});
const headOf=(p,x,y,f,z=1)=>{p.hy=-y;at2(x,y,()=>{f();if(p.party!=null)at2(0,10*z,()=>partyHat(p.party),.05,.72*z)},(p.nod||0)+sin(p.t*2)*.02)};
const ANIMALS={
goat(p){const f='#f6ead8',d='#b9794a';p.wd=62;const tw=sin(p.t*(p.mood=='laugh'||p.mood=='love'?22:5))*.35;at2(-52,-82,()=>fp('M4 4Q-20 -4 -20 -22Q-4 -20 8 -8Z',d),tw);legs4(p,f,'#5a3a46',[-36,-20,24,38]);
 c.fillStyle=lg(-104,-34,'#fffaf0',f);c.beginPath();c.ellipse(0,-66,58,35,0,0,TAU);c.fill();el(-24,-78,19,13,d,.3);el(8,-56,12,8,d,-.2);
 fp('M26 -70Q40 -120 62 -112L78 -72Q60 -48 34 -50Z',f);if(p.bell){rr(33,-82,40,9,4,COL[0]);ci(54,-66,8,'#ffc933')}
 headOf(p,62,-116,()=>{for(const s of[-1,1]){at2(s*13,-30,()=>fp('M-6 6Q-10 -18 '+(s*9)+' -26Q4 -10 7 6Z','#a58a74'));at2(s*30,-10,()=>{el(s*13,5,19,9,d,s*.35);el(s*13,6,12,5,'#ffb9a8',s*.35)},s*sin(p.t*3)*.1)}
  fp('M-31 -12Q-30 -36 0 -36T31 -12Q30 12 22 24Q12 38 0 38T-22 24Q-30 12 -31 -12Z',f);fp('M-14 -34Q0 -40 14 -34Q6 -14 0 -12Q-6 -14 -14 -34Z',d);el(0,20,20,15,'#ffe3cf');for(const s of[-1,1]){el(s*7,13,2.6,3.4,'#8a4a4a');el(s*24,8,6,4,'#ff5f6b40')}fp('M-7 36Q0 60 7 36Z','#e4d2ba');eyes(p.mood,p.look,p.t,{e:16,y:-7,z:.85,blink:p.bl<0,skin:f});mouth(p.mood,p.t,{y:22,z:.72})})},
ijapa(p){const g='#8ccf4d',o=p.out??1;p.wd=66;fp('M-62 -26Q-88 -24 -84 -12Q-70 -12 -56 -16Z',g);legs4(p,g,dk(g,.3),[-40,-26,26,40],28,19);
 at2(34+34*o,0,()=>{qd([-44*o-6,-34],[-14,-34],[0,-52-o*14],g,23);headOf(p,6,-72-o*10,()=>{c.fillStyle=rg(-8,-10,50,lt(g,.3),g);c.beginPath();c.ellipse(0,0,34,31,0,0,TAU);c.fill();for(const s of[-1,1])el(s*22,12,6.5,4.5,'#ff6f5f55');eyes(p.mood,p.look,p.t,{e:13.5,y:-5,z:.86,blink:p.bl<0,skin:g});mouth(p.mood,p.t,{y:11,z:.76})})});
 const sh=p.shell||['#b86f3a','#e2a25b','#8a4c28'];c.fillStyle=lg(-120,-20,lt(sh[0],.2),sh[0]);c.beginPath();c.moveTo(-68,-24);c.bezierCurveTo(-66,-142,58,-142,62,-24);c.closePath();c.fill();c.save();c.clip();
 const hex=(x,y,r,f)=>{c.fillStyle=f;c.strokeStyle=sh[2];c.lineWidth=5;c.lineJoin='round';c.beginPath();for(let i=0;i<6;i++)c.lineTo(x+cos(i*PI/3)*r,y+sin(i*PI/3)*r*.92);c.closePath();c.fill();c.stroke()};
 [[-3,-74,25],[-42,-52,22],[36,-52,22],[-36,-96,20],[30,-96,20],[-3,-30,22]].forEach(([x,y,r],i)=>hex(x,y,r,p.rainbow?COL[i%6]:i%2?sh[1]:lt(sh[1],.15)));el(-22,-104,16,7,'#ffffff55',-.4);c.restore();rr(-74,-31,142,14,7,sh[2])},
dog(p){const f='#e9a44c',d='#8c5428';p.wd=58;at2(-48,-70,()=>qd([0,0],[-24,-8],[-26,-34],f,13),sin(p.t*(p.mood=='sad'?2:13))*(p.mood=='sad'?.1:.45));legs4(p,f,lt(f,.5),[-34,-20,22,34],42,15);c.fillStyle=lg(-96,-34,lt(f,.15),f);c.beginPath();c.ellipse(-2,-62,52,31,0,0,TAU);c.fill();el(-20,-72,20,15,d,.2);el(28,-50,18,16,lt(f,.55));qd([30,-76],[40,-90],[46,-100],f,34);rr(26,-88,40,9,5,COL[1]);
 headOf(p,50,-116,()=>{for(const s of[-1,1])at2(s*28,-20,()=>{el(s*7,18,12,25,d,-s*.25)},s*sin(p.t*2.6)*.08);c.fillStyle=rg(-8,-14,56,lt(f,.18),f);c.beginPath();c.ellipse(0,-3,35,34,0,0,TAU);c.fill();el(16,-10,15,17,d,.2);el(0,14,20,15,lt(f,.6));el(0,6,8,5.5,INK);eyes(p.mood,p.look,p.t,{e:15,y:-10,z:.88,blink:p.bl<0,skin:f});mouth(p.mood,p.t,{y:17,z:.7})})},
hen(p){const f='#fff3e2',r='#ef4a5f';p.wd=36;const fl=p.flap?sin(p.t*36)*.6:0;for(const s of[-9,9])ln([[s,-24],[s+(p.walk?sin(p.t*16+s)*7:0),-3],[s+7,-2]],'#f5a623',5);for(let i=0;i<3;i++)at2(-30,-58,()=>el(-13,-13,11,23,[r,'#a33b52','#6b2b4a'][i],-.5),-.5+i*.38);c.fillStyle=lg(-100,-22,'#fff',f);c.beginPath();c.moveTo(-40,-62);c.bezierCurveTo(-36,-12,34,-12,34,-54);c.bezierCurveTo(36,-80,28,-88,24,-94);c.bezierCurveTo(4,-96,2,-74,-10,-66);c.bezierCurveTo(-20,-62,-32,-62,-40,-62);c.fill();at2(-12,-52,()=>el(0,8,19,13,'#f0cfa6',.2),fl);
 headOf(p,20,-98,()=>{for(const[x,y]of[[-9,-22],[0,-27],[9,-22]])ci(x,y,7.5,r);ci(0,0,24,'#fff');fp('M18 0L38 6L18 13Z','#f5a623');el(20,18,5,8,r);eyes(p.mood,p.look,p.t,{e:10,y:-4,z:.66,blink:p.bl<0,skin:'#ffffff'})},.8)},
chick(p){p.wd=15;for(const s of[-4,4])ln([[s,-8],[s+(p.walk?sin(p.t*22+s)*4:0),-1]],'#f08a24',3);ci(0,-19,14,'#ffd84a');ci(8,-34,10.5,'#ffe06a');fp('M17 -35L26 -32L17 -29Z','#f08a24');ci(11,-37,2.6,INK);el(-4,-19,7,5,'#f2bd2e',.3);p.hy=34}};
// ---------- food ----------
// whole round foods are cut into n pieces; each piece keeps its own colours
const FOODS={melon:{r:1,base(R){ci(0,0,R,'#2f8f4e');ci(0,0,R*.93,'#e9f7c9');ci(0,0,R*.86,'#ff5468')},bits(R){for(let i=0;i<22;i++){const a=i*2.4,k=.18+.62*((i*37%22)/22);at2(cos(a)*R*k,sin(a)*R*k,()=>el(0,0,R*.028,R*.05,'#3a1830'),a+PI/2)}},crumb:'#ff5468'},
cake:{base(R){ci(0,0,R,'#8a4b2a');ci(0,0,R*.94,'#fff0f4');ci(0,0,R*.8,'#ffd0de')},bits(R){for(let i=0;i<12;i++){const a=i*TAU/12+.26;ci(cos(a)*R*.86,sin(a)*R*.86,R*.075,i%2?'#ff5f86':'#fff')}for(let i=0;i<26;i++){const a=i*2.4,k=.15+.55*((i*17%26)/26);at2(cos(a)*R*k,sin(a)*R*k,()=>rr(-R*.05,-R*.013,R*.1,R*.028,2,COL[i%6]),a*3)}},crumb:'#ffd0de'},
pie:{base(R){ci(0,0,R,'#c9782c');ci(0,0,R*.88,'#ffb13d')},bits(R){for(let i=0;i<12;i++)at2(0,0,()=>el(R*.55,0,R*.2,R*.085,'#ff8f1f'),i*TAU/12+.26);for(let i=0;i<24;i++)ci(cos(i*TAU/24)*R*.94,sin(i*TAU/24)*R*.94,R*.06,'#e39a45')},crumb:'#ffb13d'}};
const slice=(k,R,a0,a1,bites=0)=>{c.save();c.beginPath();c.moveTo(0,0);c.arc(0,0,R*1.01,a0,a1);c.closePath();c.clip();FOODS[k].base(R);FOODS[k].bits(R);c.restore()};
const mango=(x,y,s=1,r=0)=>at2(x,y,()=>{c.fillStyle=rg(-6,-8,34,'#ffd24a','#f08a2c');c.beginPath();c.ellipse(0,0,15,19,.25,0,TAU);c.fill();el(7,7,7,9,'#ef4a5f55');ln([[2,-18],[4,-25]],'#6b4423',3.5);el(11,-25,9,4,'#3fa55b',-.3)},r,s);
// ---------- useful objects ----------
const drumPic=(k,hit=0)=>{const f=COL[k];c.fillStyle=lg(-10,120,lt('#a8532c',.15),'#7a3520');c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.quadraticCurveTo(44,70,38,118);c.lineTo(-38,118);c.quadraticCurveTo(-44,70,-60,0);c.fill();for(let i=-2;i<2;i++){ln([[i*29,8],[i*20+10,108]],'#ffe2b0',4);ln([[i*29+29,8],[i*20+10,108]],'#ffe2b0',4)}rr(-62,38,124,15,7,f);rr(-64,-8,128,18,9,dk(f,.1));el(0,-6+hit*5,62,19,f);el(0,-7+hit*6,54,15,'#fff3dc');el(0,-7+hit*6,26,7,'#f0cf9a')};
const gift=(s=0,f=COL[0])=>{at2(0,0,()=>{rr(-62,-86,124,86,12,f);rr(-12,-86,24,86,0,'#ffd23e');rr(-62,-86,124,18,0,'#0000001c')});at2(0,-86-s*10,()=>{rr(-70,-22,140,28,9,lt(f,.14));rr(-13,-22,26,28,0,'#ffd23e');for(const q of[-1,1]){at2(0,-24,()=>{el(q*24,-12,24,14,'#ffd23e',q*.5);el(q*23,-12,12,6,'#d99a1a',q*.5)})}ci(0,-26,10,'#ffe27a')},s*.1)};
const hand=(x,y,press=0,s=1)=>at2(x,y,()=>{c.shadowColor='#1b0f3a66';c.shadowBlur=14;c.shadowOffsetY=6;const d='M-9 4Q-9 -4 0 -4T9 4V34Q34 30 40 46Q44 64 34 84Q28 96 8 96Q-12 96 -20 82L-38 54Q-42 44 -32 42Q-24 42 -9 58Z';fp(d,'#fff');c.shadowColor='transparent';sp(d,INK,4.5);sp('M9 34V50M20 36V51M30 40V53',INK,3.5)},0,s*(1-press*.12));
const cloudPic=(x,y,s,f='#fff',face=0,t=0)=>at2(x,y,()=>{el(0,8,62,20,dk(f,.08));for(const[a,b,r]of[[-36,0,24],[-8,-15,33],[28,-5,27]])ci(a,b,r,f);rr(-60,-2,118,26,13,f);if(face){at2(0,-2,()=>{eyes(face,{x:0,y:0},t,{e:15,z:.72});mouth(face,t,{y:12,z:.6});for(const q of[-1,1])el(q*27,9,7,4,'#ff8fa370')})}},0,s);
const butterfly=(x,y,s,f,t)=>at2(x,y,()=>{const k=.35+.65*Math.abs(sin(t*9));for(const q of[-1,1])at2(0,0,()=>{el(q*11,-6,11,12,f,q*.4);el(q*9,8,8,8,lt(f,.4),q*.2)},0,k,1);rr(-2,-10,4,22,2,INK)},.2,s);
const bubblePic=(x,y,r)=>{ci(x,y,r,'#ffffff6e');c.strokeStyle='#ffffffd0';c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();el(x-r*.35,y-r*.4,r*.24,r*.15,'#fff',-.6)};
// ---------- places ----------
const SKY=[['#7cc7f2','#ffe3c2'],['#54bdf2','#d8f6f2'],['#3aa8e8','#cdeffa'],['#7b5cc4','#ffb07a'],['#1c1a52','#5a3f8c']],skyAt=t=>{const i=Math.min(3,t|0),k=t-i;return[blend(SKY[i][0],SKY[i+1][0],k),blend(SKY[i][1],SKY[i+1][1],k)]};
const night=t=>clamp(t-3);
function sky(t,W,H){const[a,b]=skyAt(t),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.8,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
const STARS=Array.from({length:70},(_,i)=>({x:(i*.6180339)%1,y:(i*.7548776)%1,r:1+(i*7%5)*.5}));
const starry=(W,H,a,t)=>{if(a<=0)return;c.globalAlpha=a;STARS.forEach((s,i)=>{ci(s.x*W,s.y*H*.7,s.r*(1+.35*sin(t*2+i)),'#fff6d0')});c.globalAlpha=1};
const sunPic=(x,y,r,t,mood='happy',cool)=>{at2(x,y,()=>{at2(0,0,()=>{for(let i=0;i<12;i++)at2(0,0,()=>{rr(r*1.2,-r*.1,r*.34+sin(t*3+i)*4,r*.2,r*.1,'#ffcf3f')},i*TAU/12)},t*.15);ci(0,0,r,'#ffd94f');ci(-r*.2,-r*.2,r*.7,'#ffe57f');at2(0,0,()=>{eyes(mood,{x:0,y:0},t,{e:19});mouth(mood,t);for(const q of[-1,1])el(q*30,12,8,5,'#ff8a5c80');if(cool)WEAR.shades[1]()},0,r/52)})};
const moonPic=(x,y,r,t,mood='calm')=>{ci(x,y,r*1.7,rg(x,y,r*1.7,'#fff2b866','#fff2b800'));ci(x,y,r,'#fff0b8');ci(x+r*.45,y-r*.4,r*.16,'#f0d894');ci(x-r*.55,y+r*.4,r*.12,'#f0d894');at2(x,y,()=>{eyes(mood,{x:0,y:0},t,{e:19});mouth(mood,t);for(const q of[-1,1])el(q*30,12,8,5,'#ff9f7c70')},0,r/52)};
const hills=(W,y,h,f,off,seed=0)=>{c.fillStyle=f;c.beginPath();c.moveTo(0,y+h*3);for(let x=0;x<=W+40;x+=40){const u=(x+off)*.0042+seed;c.lineTo(x,y-h*(.55+.45*sin(u))-h*.25*sin(u*2.3))}c.lineTo(W+40,y+h*3);c.fill()};
const palm=(x,y,s,t,f='#2f9d5f')=>at2(x,y,()=>{const k=sin(t*.9+x)*.04;qd([0,0],[10,-90],[-6,-178],'#9b6a3f',17);for(let i=1;i<7;i++)ln([[-2+i*.6,-i*24],[12-i*1.2,-i*24-3]],'#7d5230',3);at2(-6,-180,()=>{for(let i=0;i<7;i++)at2(0,0,()=>{c.fillStyle=i%2?f:dk(f,.14);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(48,-36,98,10+(i%3)*6);c.quadraticCurveTo(48,-8,0,10);c.fill()},-PI+.05+i*.5+k*(i%2?1:-1));for(const[a,b]of[[-8,8],[7,10],[0,15]])ci(a,b,8,'#7a4a28')})},0,s);
const bigTree=(x,y,s,t,f='#3aa35c',shake=0)=>at2(x,y,()=>{fp('M-34 0Q-16 -46 -22 -130L24 -130Q16 -46 40 0Q0 -12 -34 0Z','#8a5a36');sp('M-4 -14Q2 -60 -2 -110','#6f4528',5);at2(0,-120,()=>{for(const[a,b,r,k]of[[-78,-22,54,.14],[80,-26,56,.14],[0,-96,66,0],[-50,-66,58,0],[52,-70,60,0],[0,-32,66,.05]])ci(a,b,r,dk(f,k));for(const[a,b,r]of[[-44,-92,24],[22,-118,28],[62,-82,18],[-82,-34,16]])ci(a,b,r,lt(f,.18))},sin(t)*.012+shake)},0,s);
function house(x,y,w,h,wall,roof,door,open=0,lit=0,inside){at2(x,y,()=>{rr(-w/2,-h,w,h,6,wall);rr(-w/2,-20,w,20,0,dk(wall,.2));for(const s of[-1,1]){const q=s*w*.3;rr(q-25,-h*.66,50,46,8,dk(wall,.3));rr(q-20,-h*.66+5,40,36,5,lit?'#ffe27a':'#a9e4f5');ln([[q,-h*.66+5],[q,-h*.66+41]],dk(wall,.3),4)}rr(-27,-86,54,86,[27,27,0,0],'#3a1c38');if(open&&inside){c.save();c.beginPath();c.roundRect(-27,-86,54,86,[27,27,0,0]);c.clip();inside(open);c.restore()}at2(-27,0,()=>{rr(0,-86,54,86,[27,27,0,0],door);ci(43,-40,4.5,'#ffe27a')},0,1-open*.85,1);c.fillStyle=roof;c.beginPath();c.moveTo(-w/2-22,-h+10);c.lineTo(-w*.3,-h-62);c.lineTo(w*.3,-h-62);c.lineTo(w/2+22,-h+10);c.closePath();c.fill();for(let i=-4;i<=4;i++)ln([[i*w*.068,-h-58],[i*w*.115,-h+6]],dk(roof,.18),3.5)})}
function danfo(x,y,s,t,go){at2(x,y+(go?sin(t*30)*1.5:0),()=>{shadow(0,16,128);rr(-122,-104,236,100,[26,40,14,14],'#ffc21f');rr(-122,-46,236,9,0,INK);rr(-122,-31,236,9,0,INK);for(let i=0;i<4;i++)rr(-106+i*48,-92,40,36,8,i==3?'#c9f1ff':'#8fd3ea');at2(56,-62,()=>{c.save();c.beginPath();c.rect(-20,-30,40,38);c.clip();c.scale(.34,.34);ci(0,-20,46,'#8d5334');eyes('happy',{x:1,y:0},t,{y:-26});mouth('laugh',t,{y:-4});c.restore()});rr(104,-34,16,14,5,'#fff6b0');for(const a of[-70,70])at2(a,-2,()=>{ci(0,0,23,INK);ci(0,0,11,'#cfd3e6');rr(-2.5,-10,5,20,2,INK)},go?t*9:0)},0,s)}
const bunting=(x0,x1,y,sag,t,lit=0)=>{const n=Math.round((x1-x0)/46),P=i=>{const k=i/n;return[mix(x0,x1,k),y+sag*4*k*(1-k)]};c.strokeStyle='#5b3b6b';c.lineWidth=3;c.beginPath();for(let i=0;i<=n;i++){const p=P(i);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();for(let i=0;i<n;i++){const[a,b]=P(i+.5);if(lit){ci(a,b+12,26,COL[i%6]+'33');ci(a,b+12,8.5,blend(COL[i%6],'#fff6c0',.35+.3*sin(t*4+i*2)))}else at2(a,b,()=>fp('M-15 0H15L0 27Z',COL[i%6]),sin(t*2+i)*.12)}};
const tuft=(x,y,f)=>{sp('M0 0',f,1);at2(x,y,()=>sp('M-7 0Q-9 -8 -12 -12M0 0V-15M7 0Q9 -8 12 -12',f,3.6))};
// one background for the close up games: hills, palms, a wall of sunlight and soft ground
function meadow(W,H,g,t,day=1.2,ground='#7ccf63'){sky(day,W,H);starry(W,H,night(day),t);const nt=night(day),m=f=>blend(f,'#2a2566',nt*.62);hills(W,g-6,46,m('#a5dfa0'),200);hills(W,g+6,26,m('#8ed67e'),900,2);at2(W*.06,g+12,()=>palm(0,0,.95,t,m('#2f9d5f')));at2(W*.97,g+4,()=>palm(0,0,.8,t+2,m('#2f9d5f')));c.fillStyle=lg(g,H,m(ground),m(dk(ground,.16)));c.beginPath();c.moveTo(0,g+14);c.quadraticCurveTo(W/2,g-16,W,g+14);c.lineTo(W,H);c.lineTo(0,H);c.fill();for(let i=0;i<9;i++)tuft((i*.618%1)*W,g+34+((i*.37)%1)*(H-g-40),m(dk(ground,.2)))}
