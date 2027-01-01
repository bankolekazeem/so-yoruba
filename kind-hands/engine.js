// Kind hands, part 3: the clock, fingers, sparkles and moving between places
// The short side of the screen is always 600 units, whatever the device.
let W=600,H=900,S=1,BIG=1,DPR=1,TOP=90,now=0,idle=0,scene=null,sceneName='',ticket=0,jobs=[],bits=[],swap=null,ready=false,hintOn=0;
let sharp=2;const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fit=()=>{const w=Math.max(200,cv.clientWidth),h=Math.max(200,cv.clientHeight);DPR=Math.min(sharp,devicePixelRatio||1);cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);S=Math.min(w,h)/600;W=w/S;H=h/S;BIG=clamp(H/780,.92,1.5);TOP=78/S;scene?.layout?.()};
// ---------- time. Everything waits on the scene's own clock, so leaving a place or hiding the app stops it cleanly ----------
const EASE={io:t=>t<.5?2*t*t:1-2*(1-t)*(1-t),out:t=>1-(1-t)**3,in:t=>t*t,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,lin:t=>t,bounce:t=>{const n=7.56,d=2.75;return t<1/d?n*t*t:t<2/d?n*(t-=1.5/d)*t+.75:t<2.5/d?n*(t-=2.25/d)*t+.9375:n*(t-=2.625/d)*t+.984}};
const tw=(o,to,d=.5,e='io',wait=0)=>new Promise(r=>{if(!wait)jobs=jobs.filter(j=>{const hit=j.o&&j.o==o&&j.w<=0&&Object.keys(to).some(k=>k in j.to);if(hit)j.r();return !hit});jobs.push({o,to,d,e:EASE[e],w:wait,t:0,r})});
const nap=s=>new Promise(r=>jobs.push({o:0,to:{},d:s,w:0,t:0,r})),after=(s,f)=>{nap(s).then(f)};
const runJobs=d=>{const end=[];for(const j of jobs){if(j.w>0){j.w-=d;continue}if(!j.from){j.from={};for(const k in j.to)j.from[k]=j.o[k]}j.t+=d;const k=clamp(j.t/j.d),e=j.e?j.e(k):k;for(const q in j.to)j.o[q]=mix(j.from[q],j.to[q],e);if(k>=1){j.done=1;end.push(j)}}jobs=jobs.filter(j=>!j.done);end.forEach(j=>j.r())};
// say a phrase in a parent's voice and show it. With no recording the words stay up long enough for a parent to read them out
let capT=0;const caption=(t,s=2.4)=>{$('line').textContent=t;capT=s};
let heard='',lineOn=0,named='',namedAt=-9,naming=null,nextName=null,line=null;
// the same line asked for again while it is still being said goes on instead of starting over
const say=(id,extra='')=>{if(line&&line.id==id&&line.n==lineOn&&line.t==ticket)return line.p;const p=say1(id,extra);const l=line={id,p,n:lineOn,t:ticket};p.then(()=>{if(line==l)line=null});return p};
const say1=(id,extra)=>{heard=id;naming=nextName=null;named='';const k=lang+'_'+id,q=spoken(k),me=ticket,n=++lineOn;caption(words(k)+extra,q?6:2.4);return q?new Promise(r=>play(q,8000,q.startsWith('data:audio/mpeg;base64,')&&q.slice(23)==talk[accent]?.[id]?RATE[id]||1:1).then(()=>{if(n==lineOn)lineOn=0;if(me==ticket){capT=n==lineOn||!lineOn?Math.min(capT,.7):capT;r()}})):nap(1.2).then(()=>{if(n==lineOn)lineOn=0})};
// name the thing that was touched. It never talks over a helping line, and a word is always finished: taps on the same thing do not start it again, and the newest
// other thing waits its turn for up to a second. Touching the same thing once more gives something new: its name, a short kind line, three notes, then the name again.
// Three quiet seconds start that over. Count and splash does the same. A kind line, or a parent's long recording, gives way to another thing
let nameN=0,turnN=0;const nameIt=id=>{const k=lang+'_'+id,q=spoken(k);if(!q||lineOn||swap)return;const same=named==id;
 if(naming){if(same){nextName=null;return}if(naming.step==0&&now-naming.at<1.5){nextName={id,at:now};return}}else if(same&&now-namedAt<.3)return;
 turnN=same&&now-namedAt<3?(turnN+1)%3:0;nextName=null;named=id;let w=k,v=q;if(turnN==1){w=lang+'_w_'+id;v=MORE['w_'+id]?spoken(w):null;if(!v)turnN=2}
 const me=naming={step:turnN,at:now},t=ticket;let p;if(turnN==2){hush();[0,1,2].forEach(i=>after(i*.13,()=>pluck([523,659,784][i])));p=nap(.55)}else{heard=w.slice(3);caption(words(w),turnN?4:1.6);p=play(v)}
 p.then(()=>{if(naming!=me)return;naming=null;namedAt=now;if(me.step)capT=Math.min(capT,.7);const n=nextName;nextName=null;if(n&&t==ticket&&now-n.at<1)nameIt(n.id)})};
const NAMES={ada:'friend',tobi:'friend',me:'hello'},nameOf=a=>nameIt(NAMES[a.kind]||a.kind);
// ---------- sparkles ----------
const spark=(x,y,k,n=6,o={})=>{if(RM)n=Math.ceil(n/3);if(bits.length>260)n=Math.min(n,2);for(let i=0;i<n;i++){const a=o.dir??rnd(0,TAU),v=rnd(.4,1)*(o.v??170);bits.push({x:x+rnd(-1,1)*(o.sp||6),y:y+rnd(-1,1)*(o.sp||6),vx:cos(a)*v+(o.vx||0),vy:sin(a)*v+(o.vy??-70),g:o.g??(k=='heart'||k=='note'||k=='bub'||k=='z'?-30:420),k,s:rnd(.6,1.15)*(o.s||1),r:rnd(-.5,.5),vr:rnd(-4,4)*(k=='heart'||k=='note'?.15:1),f:o.f||(k=='heart'?any(['#ff4f7b','#ff7fa5','#ffb3c7','#e0325f']):any(COL)),t:0,d:rnd(.7,1.15)*(o.d||1)})}};
const drawBits=()=>{for(const b of bits){const k=b.t/b.d;c.globalAlpha=clamp((1-k)*2.5);const s=b.s*Math.min(1,k*9);
 if(b.k=='heart')heart(b.x+sin(b.t*5+b.s*9)*6,b.y,s*.5,b.f);else if(b.k=='star')star(b.x,b.y,s*.42,b.f,b.r);else if(b.k=='conf')at2(b.x,b.y,()=>rr(-6,-4,12,8,2,b.f),b.r,s,s*cos(b.t*9+b.s*9));else if(b.k=='bub')bubblePic(b.x,b.y,13*s);else if(b.k=='drop')el(b.x,b.y,4.5*s,7*s,b.f,Math.atan2(b.vy,b.vx)+PI/2);else if(b.k=='leaf')el(b.x,b.y,10*s,4.5*s,b.f,b.r);
 else if(b.k=='note')at2(b.x,b.y,()=>{el(-4,8,7,5.5,b.f,-.3);ln([[2,7],[2,-15],[13,-11]],b.f,4)},b.r*.4,s);else if(b.k=='z')at2(b.x,b.y,()=>ln([[-8,-8],[8,-8],[-8,8],[8,8]],'#fff',4),0,s);else if(b.k=='puff')ci(b.x,b.y,15*s*(.6+k),b.f);else ci(b.x,b.y,5*s,b.f)}c.globalAlpha=1};
const stepBits=d=>{for(const b of bits){b.t+=d;b.x+=b.vx*d;b.y+=b.vy*d;b.vy+=b.g*d;b.r+=b.vr*d;if(b.k=='puff'||b.k=='leaf'){b.vx*=.97;b.vy*=.97}}bits=bits.filter(b=>b.t<b.d)};
const cheer=(n=40)=>{for(let i=0;i<4;i++)spark(W*(.15+.233*i),-10,'conf',n/4,{v:120,vy:60,g:150,d:2.6,sp:60})};
// ---------- fingers. Every finger works on its own, so a resting palm never blocks the game ----------
const fingers=new Map();const spot=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/S,y:(e.clientY-r.top)/S}};
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(e.button)return;AC();const q=spot(e),p={id:e.pointerId,...q,sx:q.x,sy:q.y,dx:0,dy:0,v:0,t:now,lt:performance.now()};fingers.set(p.id,p);try{cv.setPointerCapture(p.id)}catch{}idle=0;hintOn=0;if(!swap)scene?.down?.(p)});
cv.addEventListener('pointermove',e=>{const p=fingers.get(e.pointerId);if(!p)return;const q=spot(e),n=performance.now(),dt=Math.max(4,n-p.lt);p.dx=q.x-p.x;p.dy=q.y-p.y;p.v=mix(p.v,Math.hypot(p.dx,p.dy)/dt*1000,.3);p.lt=n;p.x=q.x;p.y=q.y;idle=0;if(!swap)scene?.move?.(p)});
const lift1=(e,bad)=>{const p=fingers.get(e.pointerId);if(!p)return;fingers.delete(p.id);p.bad=bad;if(!swap)scene?.up?.(p);p.held=null};
for(const k of['pointerup','touchend','click'])addEventListener(k,()=>{if(ready&&$('panel').hidden)AC()},true); // iPhones only allow sound after a finger lifts
cv.addEventListener('pointerup',e=>lift1(e));cv.addEventListener('pointercancel',e=>lift1(e,1));cv.addEventListener('lostpointercapture',e=>lift1(e,1));
const letGo=()=>{for(const p of[...fingers.values()])lift1({pointerId:p.id},1);fingers.clear()};
const near=(p,o,r=60)=>Math.hypot(p.x-o.x,p.y-o.y)<r,pressing=()=>fingers.values().next().value;
// things that can be picked up: {x,y,hx,hy} where hx,hy is where it goes back to
const grab=(p,list,r=70)=>{let b=null,d=r;for(const o of list)if(!o.used&&!o.by){const q=dist(p,o);if(q<d){d=q;b=o}}if(b){b.by=p;p.held=b;b.up=1;FX.tap()}return b};
const carry=p=>{const o=p.held;if(o){o.x+=p.dx;o.y+=p.dy;o.x=clamp(o.x,20,W-20);o.y=clamp(o.y,20,H-20)}return o};
const drop=p=>{const o=p.held;if(o){o.by=null;o.up=0;p.held=null}return o},home1=o=>tw(o,{x:o.hx,y:o.hy},.35,'out');
// ---------- moving between places through a closing circle ----------
const go=(n,arg={},x=W/2,y=H/2)=>{if(swap)return;swap={n,arg,x,y,t:0,d:.38,in:0};FX.whoosh()};
const enter=(n,arg)=>{letGo();hush();ticket++;lineOn=0;jobs=[];bits=[];naming=nextName=null;named='';capT=0;$('line').textContent='';idle=0;hintOn=0;sceneName=n;scene=PLACES[n](arg);$('home').hidden=!scene.leave;$('parent').hidden=!scene.parents;$('real').textContent=scene.real||'';$('title').hidden=!scene.title;$('who').textContent=name;music(scene.song||'');scene.start?.()};
const PLACES={};
// an older iPad that cannot keep up gets slightly softer pictures, so play stays smooth
let last=0,slow=0,frameAt=0;function frame(t){requestAnimationFrame(frame);frameAt=performance.now();const raw=t-last;if(ready&&!document.hidden&&raw<400){slow=slow*.98+raw*.02;if(slow>25&&sharp>1.1&&now>4){sharp-=.3;slow=12;fit()}}const d=Math.min(.05,(t-last)/1000||0);last=t;if(!ready||resting||!$('panel').hidden||document.hidden)return;tickOnce(d)}
function tickOnce(d){now+=d;idle+=d;if(capT>0&&(capT-=d)<=0)$('line').textContent='';
 if(swap){swap.t+=d;if(!swap.in&&swap.t>=swap.d){swap.in=1;swap.t=0;const a=swap;enter(a.n,a.arg);a.x=W/2;a.y=H/2}else if(swap.in&&swap.t>=swap.d)swap=null}
 runJobs(d);scene.update?.(d);stepBits(d);draw()}
function draw(){const k=DPR*S;c.setTransform(k,0,0,k,0,0);scene.draw();drawBits();scene.over?.();
 // a hand shows what to do after a few quiet seconds
 if(!swap&&idle>(scene.wait||3.5)){const h=scene.hint?.();if(h){hintOn+=1/60;const q=(hintOn%2.4)/2.4,a=h.a,b=h.b||a,f=clamp(Math.min(q,1-q)*6);c.globalAlpha=f;if(h.k=='tap')hand(a.x,a.y,q>.35&&q<.6?1:0);if(h.k=='hold')hand(a.x,a.y,q>.2?1:0);if(h.k=='drag'){const e=EASE.io(clamp((q-.15)/.65));hand(mix(a.x,b.x,e),mix(a.y,b.y,e),1)}if(h.k=='rub')hand(a.x+sin(q*TAU*2)*45,a.y+sin(q*TAU*4)*10,1);if(h.k=='swipe'){const e=EASE.io(clamp((q-.2)/.4));hand(mix(a.x,b.x,e),mix(a.y,b.y,e),1)}c.globalAlpha=1}}
 if(swap){const k=clamp(swap.t/swap.d),m=Math.hypot(W,H),r=(swap.in?EASE.in(k):1-EASE.out(k))*m;c.fillStyle='#2a1a3e';c.beginPath();c.rect(0,0,W,H);c.arc(swap.x,swap.y,Math.max(0,r),0,TAU,true);c.fill('evenodd')}}
// hearts at the top show how much of a game is done
const hearts=(n,of)=>{const y=40/S,g=Math.min(44,(W-150/S)/of),x=W-34-g*(of-.5);rr(x-g*.5-8,y-27,g*of+16,54,27,'#ffffffb8');for(let i=0;i<of;i++)heart(x+i*g,y,i<n?.52+(i==n-1?.08*sin(now*5):0):.44,i<n?'#ff4f7b':'#2a1a3e30')};
// ---------- resting ----------
// When screen time ends, the iPad puts its own screen over the game and may not tell it. So the game goes quiet and waits on any sign that nobody is playing:
// it is hidden, it loses focus, its pictures are no longer drawn, or nothing was touched for 45 seconds. Only a touch starts it again, because it can count as visible under that screen
const rest=()=>{if(!ready||resting||!$('panel').hidden)return;resting=true;letGo();hush();ac?.suspend().catch(()=>{});$('rest').hidden=false};
const wakeUp=()=>{if(!resting)return;resting=false;touchAt=performance.now();still=0;idle=0;$('rest').hidden=true;AC()};
let still=0;setInterval(()=>{if(!ready||resting||!$('panel').hidden)return;const t=performance.now();still=t-frameAt>1000?still+1:0;if(still>2||t-touchAt>45000)rest()},1000);
for(const k of['pointerdown','pointermove','pointerup','keydown'])addEventListener(k,()=>touchAt=performance.now(),true);
for(const k of['blur','pagehide'])addEventListener(k,rest);document.addEventListener('freeze',rest);
for(const k of['pointerup','click'])$('rest').addEventListener(k,wakeUp);$('rest').addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()}); // so this touch presses nothing underneath
// ---------- what is remembered on this device: the day, the garden and the dressing up box ----------
const world=(()=>{let w={};try{w=JSON.parse(ls.get('world')||'{}')||{}}catch{}const n=(v,d,m)=>Number.isFinite(v)?clamp(Math.floor(v),0,m):d;return{day:n(w.day,1,9999)||1,flowers:n(w.flowers,0,60),hats:n(w.hats,3,WEARS.length),wear:{hat:WEAR[w.wear?.hat]?.[0]=='hat'?w.wear.hat:null,eyes:WEAR[w.wear?.eyes]?.[0]=='eyes'?w.wear.eyes:null,back:WEAR[w.wear?.back]?.[0]=='back'?w.wear.back:null},hair:n(w.hair,0,3),shirt:n(w.shirt,1,5),skin:n(w.skin,0,3),garden:{s:n(w.garden?.s,0,3),d:n(w.garden?.d,0,9999),w:n(w.garden?.w,0,1)},turns:w.turns&&typeof w.turns=='object'?w.turns:{}}})();
const saveWorld=()=>ls.set('world',JSON.stringify(world));
const HAIR=['fade','twists','braids','fro'],SHADE=['#8d5334','#6f3f28','#a9693f','#c68a5c'];
const hero=o=>new Actor({kind:'me',wear:world.wear,style:{hair:HAIR[world.hair],shirt:COL[world.shirt],skin:SHADE[world.skin],print:PRINT[1+world.shirt%3]},...o});
// each game counts its visits, so the next visit brings a different friend, food or surprise
const turn=k=>{const n=Math.abs(world.turns[k]|0);world.turns[k]=n+1;saveWorld();return n};
