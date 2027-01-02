// ---------- the engine: screen, time, touch, sparkles, sound and music. Every game is built on this. ----------
const $=i=>document.getElementById(i),TAU=Math.PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mixn=(a,b,t)=>a+(b-a)*t,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const spread=(i,k=1)=>{const v=Math.sin(i*12.9898*k+k*78.233)*43758.5453;return v-Math.floor(v)}; // the same scattered numbers every time, for scenery
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- colour ----------
const hex=h=>h.length==4?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const memo={},tint=(h,k)=>memo[h+k]??=k>0?blend(h,'#ffffff',k):blend(h,'#1b1440',-k); // lighter above zero, darker below
// ---------- screen: 400 units across the short side, whatever the device ----------
const cv=$('cv');let c=cv.getContext('2d'),W=400,H=700,PX=1;
const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);PX=Math.min(cv.width,cv.height)/400;W=cv.width/PX;H=cv.height/PX};
const tall=()=>H>W;
// draw something once and keep the picture, so still scenery costs nothing
const bake=(f,w=W,h=H)=>{const k=document.createElement('canvas');k.width=Math.ceil(w*PX);k.height=Math.ceil(h*PX);const was=c;c=k.getContext('2d');c.scale(PX,PX);f();c=was;return{k,w:k.width/PX,h:k.height/PX}},stamp=(b,x=0,y=0)=>c.drawImage(b.k,x,y,b.w,b.h);
const at=(x,y,f,s=1,r=0,sy=s)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(s!=1||sy!=1)c.scale(s,sy);f();c.restore()};
// ---------- shapes with light on them ----------
let P2={},p2n=0;const path=d=>P2[d]??=(++p2n>1500&&(P2={},p2n=0),new Path2D(d)); // moving shapes make new paths all the time, so the store is emptied now and then
const oval=(x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,TAU);c.fillStyle=f;c.fill()};
const lit=(x,y,r,col,k=.38)=>{const g=c.createRadialGradient(x-r*.35,y-r*.45,r*.08,x,y,r*1.08);g.addColorStop(0,tint(col,k));g.addColorStop(.55,col);g.addColorStop(1,tint(col,-.26));return g};
const ball=(x,y,a,b,col,r=0,k)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(a,b);c.beginPath();c.arc(0,0,1,0,TAU);c.fillStyle=lit(0,0,1,col,k);c.fill();c.restore()};
const down=(y0,y1,...cols)=>{const g=c.createLinearGradient(0,y0,0,y1);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g};
const fill=(d,f)=>{c.fillStyle=f;c.fill(typeof d=='string'?path(d):d)},line=(d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(typeof d=='string'?path(d):d)};
const box=(x,y,w,h,r,f)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()};
const glow=(x,y,r,col,a=1)=>{if(r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r),[R,G,B]=hex(col);g.addColorStop(0,`rgba(${R},${G},${B},${a})`);g.addColorStop(1,`rgba(${R},${G},${B},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
const shadow=(x,y,a,o=.22)=>{if(a<=0)return;c.save();c.translate(x,y);c.scale(1,.24);const g=c.createRadialGradient(0,0,0,0,0,a);g.addColorStop(0,`rgba(20,16,60,${o*1.5})`);g.addColorStop(1,'rgba(20,16,60,0)');c.fillStyle=g;c.fillRect(-a,-a,a*2,a*2);c.restore()};
const word=(t,x,y,size,f='#fff',edge='#1c2a5a',w=size*.2)=>{c.font=`700 ${size}px Andika,Verdana,sans-serif`;c.textAlign='center';c.textBaseline='middle';if(edge){c.lineJoin='round';c.strokeStyle=edge;c.lineWidth=w;c.strokeText(t,x,y)}c.fillStyle=f;c.fillText(t,x,y)};
const STAR='M0 -20L6 -6.5L20 -5.5L9.5 4.5L13 18.5L0 11L-13 18.5L-9.5 4.5L-20 -5.5L-6 -6.5Z',starry=(x,y,s,col='#ffc93c',r=0)=>at(x,y,()=>{line(STAR,tint(col,-.3),5);fill(STAR,down(-20,18,tint(col,.45),col))},s,r);
// ---------- time: one clock for everything, so leaving the app pauses the game and nothing is lost ----------
const ease={io:t=>t<.5?2*t*t:1-(2-2*t)**2/2,out:t=>1-(1-t)**3,in:t=>t*t*t,lin:t=>t,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,bounce:t=>t<.36?7.56*t*t:t<.73?7.56*(t-=.545)*t+.75:t<.91?7.56*(t-=.818)*t+.94:7.56*(t-=.955)*t+.985};
let S=null,T=0,speed=1; // S is the scene on screen
const later=(s,f)=>{S.timers.push({at:S.t+s,f})},sleep=s=>new Promise(r=>later(s,r));
// move numbers over time: to(thing,{x:10},.5). A new move of the same number replaces the old one
const to=(o,v,s=.4,e='io',wait=0)=>new Promise(done=>{const q=S.tweens;for(const k in v)for(const t of q)if(t.o==o&&k in t.v)delete t.v[k];q.push({o,v:{...v},from:null,at:S.t+wait,s,e:ease[e],done})});
// a thing picked up by a finger stops moving by itself
const grab=o=>{S.tweens=S.tweens.filter(t=>t.o!=o);return o};
// a springy squash after a knock: give a thing sq and sv, call spring each frame
const spring=(o,dt,k=260,d=11)=>{o.sq??=0;o.sv??=0;for(let i=0;i<2;i++){o.sv+=(-o.sq*k-o.sv*d)*dt/2;o.sq+=o.sv*dt/2}},knock=(o,v=3)=>{o.sv=(o.sv||0)+v};
const scene=s=>Object.defineProperties({t:0,timers:[],tweens:[],fx:[],stars:null,hint:null,hintAt:0,touched:0},Object.getOwnPropertyDescriptors(s));
// ---------- sparkles ----------
const FX={star:p=>starry(0,0,p.r/18,p.col),leaf:p=>fill('M0 0Q8 -14 20 -8Q14 8 0 0Z',p.col),drop:p=>{fill('M0 -9Q8 2 0 7Q-8 2 0 -9Z',p.col)},dot:p=>oval(0,0,p.r,p.r,p.col),bubble:p=>{c.globalAlpha*=.8;oval(0,0,p.r,p.r,'#ffffff40');c.strokeStyle='#fff';c.lineWidth=1.3;c.stroke();oval(-p.r*.35,-p.r*.35,p.r*.2,p.r*.2,'#fff')},paper:p=>{c.scale(1,Math.cos(p.t*p.w));box(-5,-7,10,14,2,p.col)},heart:p=>fill('M0 9C-22 -5 -16 -20 -7 -20Q-1 -20 0 -13Q1 -20 7 -20C16 -20 22 -5 0 9Z',p.col),note:p=>{oval(-3,6,5,4,p.col,-.4);line('M2 5V-12Q8 -10 10 -4',p.col,2.6)},puff:p=>ball(0,0,p.r,p.r,p.col),hay:p=>line('M-9 0L9 2',p.col,3),num:p=>word(p.n,0,0,p.r),steam:p=>glow(0,0,p.r*2.2,'#ffffff',.75),spark:p=>{glow(0,0,p.r*3,p.col,.9);oval(0,0,p.r*.6,p.r*.6,'#fff')}};
const CONF=['#ff5a4d','#3f8cff','#ffc93c','#3ec46d','#b46bea','#ff8fc0'];
const burst=(kind,x,y,n=8,o={})=>{const q=o.home||S.fx;for(let i=0;i<n;i++){const a=rnd(o.a0??-Math.PI,o.a1??0),v=rnd(.4,1)*(o.v??190);q.push({kind,x:x+rnd(-1,1)*(o.w||6),y:y+rnd(-1,1)*(o.h||6),vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g??300,t:0,life:rnd(.7,1.2)*(o.life??1),r:rnd(.7,1.3)*(o.r??8),rot:rnd(0,6),w:rnd(-6,6),col:Array.isArray(o.col)?any(o.col):o.col||'#ffc93c',drag:o.drag??.6,n:o.n,end:o.end})}};
const pop=(n,x,y,size=52)=>S.fx.push({kind:'num',n,x,y,vx:0,vy:-46,g:0,t:0,life:1.3,r:size,rot:0,w:0,drag:0,grow:1});
const confetti=(n=70)=>{if(!calm())for(let i=0;i<n;i++)S.fx.push({kind:'paper',x:rnd(0,W),y:rnd(-H*.5,-10),vx:rnd(-20,20),vy:rnd(60,140),g:30,t:0,life:rnd(3,5),r:1,rot:rnd(0,6),w:rnd(-5,5),col:any(CONF),drag:.2})};
const drawFx=(q,dt)=>{for(let i=q.length;i--;){const p=q[i];p.t+=dt;if(p.t>p.life){q.splice(i,1);continue}p.vy+=p.g*dt;p.vx*=1-p.drag*dt;p.vy*=1-p.drag*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.w*dt;if(p.end&&p.y>p.end)p.t=9;c.save();c.globalAlpha=Math.min(1,(p.life-p.t)*3);c.translate(p.x,p.y);if(p.kind!='num'&&p.kind!='bubble')c.rotate(p.rot);if(p.grow){const s=ease.back(Math.min(1,p.t*4));c.scale(s,s)}FX[p.kind](p);c.restore()}};
// ---------- stars at the top: how far along the round is ----------
const goal=n=>S.stars={n,got:0,show:0,sq:[]};
const starAt=i=>({x:W-26-(S.stars.n-1-i)*30,y:30+SAFE});
// a star flies from where it was earned to its place at the top. True when that was the last one
const earn=(x,y)=>{const q=S.stars,i=q.got++,a=starAt(i),f={x,y,s:.2,r:0};q.fly=[...(q.fly||[]),f];sfx.win();to(f,{s:1.9},.3,'back').then(()=>to(f,{x:a.x,y:a.y,s:.8,r:TAU},.55,'io')).then(()=>{q.show++;q.fly.splice(q.fly.indexOf(f),1);q.sq[i]=1;sfx.ting();burst('dot',a.x,a.y,6,{r:3,v:90,g:0,col:'#ffe89a'})});return q.got>=q.n};
const drawStars=dt=>{const q=S.stars;if(!q)return;const a=starAt(0);box(a.x-20,a.y-19,(q.n-1)*30+40,38,19,'#15235a66');for(let i=0;i<q.n;i++){const p=starAt(i);q.sq[i]=Math.max(0,(q.sq[i]||0)-dt*2);i<q.show?starry(p.x,p.y,.68+q.sq[i]*.5):at(p.x,p.y,()=>fill(STAR,'#ffffff40'),.6)}for(const f of q.fly||[])starry(f.x,f.y,f.s,'#ffc93c',f.r)};
// ---------- a hand that shows what to do when nobody has touched the screen for a while ----------
// scene.hint returns a list of places to move between, or nothing
const HAND='M-7 0V-30Q-7 -37 0 -37T7 -30V-14L20 -10Q26 -8 25 0L22 18Q20 28 8 28H-2Q-10 28 -14 20L-24 2Q-26 -6 -18 -5Q-13 -4 -7 4Z';
const drawHint=()=>{const idle=S.t-S.hintAt-(S.touched?6:1.6);if(!S.hint||pid!=null||idle<0||busy)return;const h=S.hint();if(!h)return;const q=(idle%2.3)/2.3,a=h[0],b=h[h.length-1],m=ease.io(clamp((q-.2)/.5,0,1)),press=q>.12&&q<.78;c.save();c.globalAlpha=Math.min(1,q*8,(1-q)*6);const x=mixn(a[0],b[0],m),y=mixn(a[1],b[1],m)-(h.arc||0)*Math.sin(m*Math.PI);if(press)oval(x,y,17,17,'#ffffff70');at(x,y+38,()=>{line(HAND,'#1c2a5a',6);fill(HAND,'#fff')},press?1.05:1.25);c.restore()};
// ---------- touch: one finger plays; a resting palm is replaced by a finger that moves ----------
let pid=null,pAt=0,last=null;
const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.x)/r.width*W,y:(e.clientY-r.y)/r.height*H}};
cv.onpointerdown=e=>{e.preventDefault();wake();if(busy||!S||(pid!=null&&performance.now()-pAt<700))return;if(pid!=null)S.up?.(last);pid=e.pointerId;pAt=performance.now();try{cv.setPointerCapture(pid)}catch{}last={...pt(e),far:0};S.touched++;S.hintAt=S.t;S.down?.(last)};
cv.onpointermove=e=>{if(e.pointerId!=pid){if(pid==null&&S)S.look=pt(e);return}touchAt=performance.now();const p=pt(e);p.far=last.far+dist(p,last);p.dx=p.x-last.x;p.dy=p.y-last.y;pAt=performance.now();last=p;S.look=p;S.hintAt=S.t;S.move?.(p)};
// iPhones and iPads let sound start when a finger lifts, not when it lands, and this must come before the game hears of the lift
for(const k of['pointerup','touchend'])cv.addEventListener(k,()=>wake());
cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerId!=pid)return;pid=null;S.hintAt=S.t;S.up?.(last)};cv.oncontextmenu=e=>e.preventDefault();
document.addEventListener('touchmove',e=>{if(e.target==cv)e.preventDefault()},{passive:false});
// ---------- going from one scene to another through a closing circle ----------
let busy=false,iris=1,SAFE=0;const MAKE={};let nowName='',nowArg;
const enter=(name,arg)=>{S=null;pid=null;nowName=name;nowArg=arg;say0(true);fit();const s=scene(MAKE[name](arg));S=s;s.start?.();tune(s.music);ui(name);return s};
// the short wait lets everything the old scene was in the middle of finish first, so none of it lands in the new one
const go=async(name,arg)=>{if(busy)return;busy=true;sfx.whoosh();const step=(a,b)=>new Promise(r=>{let t=0;swipe=dt=>{t+=dt/(calm()?.05:.38);iris=mixn(a,b,ease.io(Math.min(1,t)));if(t>=1){swipe=null;r()}}});await step(1,0);await new Promise(r=>setTimeout(r));enter(name,arg);await step(0,1);busy=false;S.hintAt=S.t};
let swipe=null;
// ---------- the loop ----------
let was=0,raf=0;
const frame=now=>{raf=requestAnimationFrame(frame);let left=Math.min(.05,(now-was)/1000)*speed;was=now;if(!S)return;swipe?.(left);if(now-touchAt>QUIET*1000)quiet();beat();
 while(left>0&&S){const dt=Math.min(left,1/50),s=S;left-=dt;T+=dt;s.t+=dt;
  for(const w of [...s.tweens]){if(s.t<w.at)continue;w.from??=Object.fromEntries(Object.keys(w.v).map(k=>[k,w.o[k]??0]));const k=Math.min(1,(s.t-w.at)/w.s),e=w.e(k);for(const p in w.v)w.o[p]=mixn(w.from[p],w.v[p],e);if(k>=1){s.tweens.splice(s.tweens.indexOf(w),1);w.done()}}
  const due=s.timers.filter(q=>q.at<=s.t);if(due.length){s.timers=s.timers.filter(q=>q.at>s.t);due.sort((a,b)=>a.at-b.at).forEach(q=>q.f())}
  s.update?.(dt);if(S!=s)break;s.dt=(s.dt||0)+dt}
 const s=S;c.setTransform(PX,0,0,PX,0,0);c.globalAlpha=1;c.save();if(s.shake>0&&!calm()){c.translate(rnd(-1,1)*s.shake,rnd(-1,1)*s.shake)}s.draw();drawFx(s.fx,s.dt||0);c.restore();s.front?.();drawStars(s.dt||0);drawHint();s.dt=0;
 if(iris<1){const R=Math.hypot(W,H)/2;c.beginPath();c.rect(0,0,W,H);c.arc(W/2,H/2,Math.max(0,R*iris),0,TAU,true);c.fillStyle='#1c2a5a';c.fill()}};
const resume=()=>{cancelAnimationFrame(raf);was=performance.now();raf=requestAnimationFrame(frame)},rest=()=>{cancelAnimationFrame(raf);raf=0;hushed=true;ac?.suspend?.();voiceEl.pause()};
// ---------- sound ----------
let ac=null,out,fxBus,muBus,room,hiss,musicOn=true;
// 'playback' lets an iPhone on silent still play. An iPhone or iPad may give no microphone sound in it, so recording switches to 'auto' for as long as it lasts
const session=t=>{try{navigator.audioSession.type=t}catch{}};session('playback');
// When screen time ends, the iPad covers the game but may never say that the page is hidden, so the music would play on behind the cover.
// So all sound also fades out when the page loses focus, and after QUIET seconds with no touch. Only a touch brings it back,
// because the page may be called visible again while it is still covered.
let QUIET=45,touchAt=performance.now(),hushed=false;
const quiet=()=>{if(hushed)return;hushed=true;voiceEl.pause();if(!ac)return;out.gain.setTargetAtTime(0,ac.currentTime,.3);setTimeout(()=>{if(hushed)ac.suspend().catch(()=>{})},1800)};
const wake=()=>{touchAt=performance.now();try{if(ac&&hushed){out.gain.cancelScheduledValues(0);out.gain.setTargetAtTime(.9,ac.currentTime,.05)}hushed=false;if(!ac){ac=new AudioContext();const k=ac.createDynamicsCompressor();k.connect(ac.destination);out=ac.createGain();out.gain.value=.9;out.connect(k);fxBus=ac.createGain();fxBus.connect(out);muBus=ac.createGain();muBus.gain.value=.5;muBus.connect(out);
 const n=ac.sampleRate*1.1,b=ac.createBuffer(2,n,ac.sampleRate);for(const ch of[0,1]){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2}room=ac.createConvolver();room.buffer=b;const w=ac.createGain();w.gain.value=.22;room.connect(w).connect(out);fxBus.connect(room);muBus.connect(room);
 hiss=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const c0=hiss.getChannelData(0);for(let i=0;i<c0.length;i++)c0[i]=Math.random()*2-1}if(ac.state!='running')ac.resume()}catch{}};
const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)};
const tone=(f,d=.25,{t=0,to:f2=f,v=.16,w='sine',a=.008,bus=fxBus,when}={})=>{if(!ac||hushed)return;const o=ac.createOscillator(),g=ac.createGain(),s=when??ac.currentTime+t;o.type=w;o.frequency.setValueAtTime(f,s);if(f2!=f)o.frequency.exponentialRampToValueAtTime(f2,s+d);env(g,s,v,a,d);o.connect(g).connect(bus||fxBus);o.start(s);o.stop(s+d+.03)};
const noise=(d=.2,{t=0,f=1200,to:f2=f,v=.15,q=1,a=.01,bus=fxBus,when}={})=>{if(!ac||hushed)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),n=when??ac.currentTime+t;s.buffer=hiss;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,n);if(f2!=f)b.frequency.exponentialRampToValueAtTime(f2,n+d);env(g,n,v,a,d);s.connect(b).connect(g).connect(bus||fxBus);s.start(n,Math.random());s.stop(n+d+.03)};
const key=(f,o={})=>{const d=o.d||.7,v=o.v??.2;tone(f,d,{...o,v});tone(f*3.98,d*.28,{...o,v:v*.28});tone(f*2,d*.5,{...o,v:v*.16})}; // a soft thumb piano
const SC=[0,2,4,7,9],nt=(n,root=261.6)=>root*2**((Math.floor(n/5)*12+SC[((n%5)+5)%5])/12);
const sfx={count:n=>key(nt(n+1),{v:.32,d:.8}),tap:()=>key(nt(any([3,4,5])),{v:.14,d:.3}),pluck:()=>{noise(.07,{f:2600,v:.16});tone(280,.14,{to:520,v:.14})},boing:(k=1)=>{tone(170*k,.42,{to:640*k,w:'triangle',v:.16});tone(176*k,.42,{to:610*k,v:.1,t:.03})},no:()=>{tone(300,.16,{to:230,w:'triangle',v:.13});tone(230,.22,{t:.15,to:170,w:'triangle',v:.12})},thud:(k=1)=>{tone(130*k,.2,{to:55,v:.3});noise(.08,{f:400,v:.16})},
 win:()=>[5,7,9].forEach((n,i)=>key(nt(n),{t:i*.07,v:.2,d:.5})),ting:()=>key(nt(12),{v:.18,d:.6}),fan:()=>[5,7,9,10,9,12].forEach((n,i)=>key(nt(n),{t:[0,.13,.26,.4,.56,.7][i],v:.28,d:.9})),whoosh:()=>noise(.45,{f:400,to:1900,v:.12,a:.15}),munch:()=>[0,.13,.26].forEach(t=>{noise(.08,{t,f:900,v:.3});tone(190,.06,{t,to:120,v:.14})}),gulp:()=>tone(420,.18,{to:130,v:.2}),
 burp:()=>{for(let i=0;i<7;i++)tone(rnd(85,105)-i*3,.07,{t:i*.055,w:'sawtooth',v:.14})},giggle:(k=1)=>[0,.11,.22,.33,.45].forEach((t,i)=>tone((620-i*35)*k,.09,{t,to:(760-i*30)*k,w:'triangle',v:.14})),splash:p=>{noise(.3+p*.5,{f:1000+p*900,to:300,v:.16+p*.3,a:.005});tone(300,.2,{to:75,v:.14+p*.16});[.2,.3,.38].forEach(t=>tone(rnd(420,700),.08,{t,to:rnd(900,1300),v:.06}))},plop:()=>tone(260,.14,{to:820,v:.16}),clunk:()=>{tone(190,.12,{to:130,w:'triangle',v:.24});noise(.05,{f:700,v:.16})},clank:()=>{[523,790,1210].forEach(f=>tone(f,.28,{w:'triangle',v:.09}));noise(.05,{f:3000,v:.16})},crack:()=>[0,.05,.08].forEach(t=>noise(.05,{t,f:2200,v:.35,q:2})),
 chirp:(k=1)=>[0,.13,.24].forEach((t,i)=>tone(1500*k,.1,{t,to:(2300+i*200)*k,v:.1})),squeak:()=>tone(700,.16,{to:1250,w:'triangle',v:.12}),slide:(a,b,d=.6)=>tone(a,d,{to:b,w:'triangle',v:.12}),wee:()=>{tone(520,.9,{to:1180,w:'triangle',v:.13,a:.1});tone(528,.9,{to:1190,v:.08,a:.1})},rumble:(v=.2,d=.5)=>{noise(d,{f:110,v:v*2.4,a:.05});tone(52,d,{w:'sawtooth',v:v*.5})},roar:(d=2)=>{noise(d,{f:240,to:900,v:.5,a:.15});tone(60,d,{to:120,w:'sawtooth',v:.16,a:.1})},hoot:()=>[0,.3].forEach(t=>tone(360,.24,{t,to:310,v:.15,a:.05})),scrub:()=>noise(.1,{f:rnd(1500,2300),v:.07,a:.03}),squelch:()=>{noise(.22,{f:300,to:900,v:.32,q:3});tone(150,.16,{to:70,v:.2})},sneeze:()=>{tone(500,.25,{to:900,w:'triangle',v:.1});noise(.25,{t:.3,f:2600,to:700,v:.35})},beep:k=>tone(440*k,.22,{w:'square',v:.07})};
// every animal has a silly little voice, made of sounds and not of words
const VOICE={ijapa:.8,rabbit:1.5,monkey:1.35,elephant:.55,lion:.65,cat:1.25,dog:1,goat:.95};
const chat=(who,n=3)=>{const k=VOICE[who]||1;for(let i=0;i<n;i++){const f=rnd(330,520)*k;tone(f,.12,{t:i*.13,to:f*rnd(.8,1.35),w:'triangle',v:.13,a:.02})}};
// ---------- music: small original tunes for thumb piano, bass, shaker and drums ----------
// numbers are steps of a five note scale, a dot is a rest
const TUNES={home:{bpm:92,root:261.6,lead:'5.7.8.7.5.4...3.4.5.7.5.....8.9.10.8.7.5...4.5.7.4.3.....',bass:'0...0.3.2...2...-1...-1.2.0...0...',drum:'k..s..k.s..sk.s.'},play:{bpm:112,root:293.7,lead:'5.5.7.8...7.5...4.4.5.7...5.3...5.5.7.8.10.8.7.5.4.3.4.5...',bass:'0..0..2.3..3..2.-1..-1..2.0..0..0.',drum:'k.ss..k.k.s.k.ss'},water:{bpm:84,root:246.9,lead:'3...5...7.8.7...5...4...3.......2...4...5.7.5...4...3.......',bass:'0.......3.......-1.......0.......',drum:'s...s..ss...s...'},night:{bpm:70,root:220,lead:'5.....7...8.....7.5.....4...3.......2.....4...5.....7...5.......',bass:'0.......2.......-1.......0.......',drum:'....s.......s...'},space:{bpm:100,root:220,lead:'5.8.10.12.10.8.5.8.4.7.9.12.9.7.4.7.3.5.8.10.8.5.3.5.4.7.9.10.9.7.',bass:'0.0.0.0.-1.-1.-1.-1.-2.-2.-2.-2.-1.-1.-1.-1.',drum:'k.s.k.s.k.s.k.ss'},party:{bpm:126,root:293.7,lead:'5.7.8.8.10.8.7.5.7.7.8.7.5.4.3...5.7.8.8.10.12.10.8.7.8.7.5.5...',bass:'0.0.3.3.2.2.0.0.-1.-1.2.2.0.0.0.0.',drum:'k.sskks.k.sskkss'}};
for(const t of Object.values(TUNES))for(const k of['lead','bass'])t[k]=t[k].match(/-?\d+|\.\.?/g).flatMap(x=>x=='..'?[null,null]:[x=='.'?null:+x]);
let song=null,stepN=0,nextT=0;const tune=n=>{const s=TUNES[n]||null;if(s==song)return;song=s;stepN=0;nextT=0};
const beat=()=>{if(!ac||hushed||ac.state!='running'||!song||!musicOn)return;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;while(nextT<ac.currentTime+.18){const s=song,i=stepN++,w=nextT,o={when:w,bus:muBus},l=s.lead[i%s.lead.length],b=s.bass[i%s.bass.length],d=s.drum[i%s.drum.length],turn=Math.floor(i/s.lead.length)%3;
  if(l!=null&&turn<2)key(nt(l,s.root),{...o,v:.2,d:.9});else if(turn==2&&i%4==0)key(nt((i/4*2)%7+3,s.root),{...o,v:.11,d:.6});if(b!=null)tone(nt(b,s.root/4),.5,{...o,w:'triangle',v:.3});if(d=='k')tone(120,.2,{...o,to:48,v:.42});if(d=='s')noise(.05,{...o,f:6200,v:.07});nextT+=30/s.bpm}};
const duck=on=>{if(!ac||!muBus)return;muBus.gain.setTargetAtTime(on?.12:.5,ac.currentTime,.08);fxBus.gain.setTargetAtTime(on?.45:1,ac.currentTime,.05)};
