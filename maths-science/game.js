{
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- words: [English, Yoruba, note for parents]. Kazeem checked the Yoruba. ----------
// The two reasons have no Yoruba yet, so they stay silent in Yoruba until a parent adds the words.
const X={
n1:['one','ení','counting'],n2:['two','èjì','counting'],n3:['three','ẹ̀ta','counting'],n4:['four','ẹ̀rin','counting'],n5:['five','àrún','counting'],
o1:['one orange','ọsàn kan','how many'],o2:['two oranges','ọsàn méjì','how many'],o3:['three oranges','ọsàn mẹ́ta','how many'],o4:['four oranges','ọsàn mẹ́rin','how many'],o5:['five oranges','ọsàn márùn-ún','how many'],
float:['It floats','Ó léfòó','water'],sink:['It sinks','Ó rì','water'],why_f:['It is light for its size','','water, the reason'],why_s:['It is heavy for its size','','water, the reason'],
kare:['Well done!','Káre!','the cheer']};
const LG=['en','yo'],ORIG={};for(const k in X)LG.forEach((l,i)=>ORIG[l+'_'+k]=X[k][i]);
const text={...ORIG};
// ---------- drawing ----------
const P=(d,f,s='')=>`<path d="${d}" fill="${f}" ${s}/>`,L=(d,c,w)=>P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`),O=(x,y,a,b,f,s='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`;
const K='#171b45',eye=(x,y,r=4.5)=>O(x,y,r,r,K)+O(x+1.4,y-1.4,r/3,r/3,'#fff'),E=s=>`<g class="eyes">${s}</g>`;
const g=(id,x,y,art,s=1,cls='')=>`<g id="${id}" class="${cls}" style="transform:translate(${x}px,${y}px) scale(${s})">${art}</g>`;
const COL=['#e8452f','#2f7be0','#ffc93c','#2f9a44','#a45bd6'],STAR='M0 -20L6 -6L20 -5L9 5L13 19L0 11L-13 19L-9 5L-20 -5L-6 -6Z',star=c=>P(STAR,c||'#ffc93c');
const EYES={ijapa:[[17,55]],ologbo:[[38,50],[62,50]],ehoro:[[38,58],[62,58]],aja:[[38,45],[62,45]]};
const pet=id=>`<g transform="translate(-50 -50)">${ART[id]}${E(EYES[id].map(e=>eye(e[0],e[1],id=='ijapa'?3.8:5)).join(''))}</g>`;
const thingArt=(id,k=.56)=>`<g transform="translate(${-50*k} ${-50*k}) scale(${k})">${ART[id]}</g>`;
const numeral=(n,size,c='#14243d')=>`<text text-anchor="middle" dominant-baseline="central" font-family="Andika,Verdana,sans-serif" font-weight="700" font-size="${size}" fill="${c}">${n}</text>`;
// ---------- saved recordings, in this game's own storage. Never rename it. ----------
const ask=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
let opened;const store=async m=>{opened=opened||(()=>{const q=indexedDB.open('maths-science',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');return ask(q)})();return (await opened).transaction('clips',m).objectStore('clips')};
const keep=async(k,v)=>{navigator.storage?.persist?.().catch(()=>{});await ask((await store('readwrite')).put(v,k))};
const ls={get:k=>{try{return localStorage.getItem('ms_'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('ms_'+k,v)}catch{}}};
let lang=ls.get('lang')=='yo'?'yo':'en',most=ls.get('top')=='5'?5:3,voice='d',clips={},audio=new Audio(),ac,rec=null,asking=false,editing=null,lastVoice='m';
const base=k=>k.replace(/_m$/,''),isClip=v=>typeof v=='string'&&/^data:audio\/wav;base64,[A-Za-z0-9+/=]+$/.test(v);
const take=(k,v)=>{if(typeof v!='string')return false;if(k.startsWith('t_')){if(!(k.slice(2) in ORIG))return false;text[k.slice(2)]=v.slice(0,60)||ORIG[k.slice(2)];return true}if(!(base(k) in ORIG)||!isClip(v))return false;clips[k]=v;return true};
// ---------- sound, made on the device ----------
try{navigator.audioSession.type='playback'}catch{} // so an iPhone on silent still plays
const AC=()=>{ac=ac||new AudioContext();if(ac.state!='running')ac.resume();return ac};
function tone(f,d=.25,{t=0,to=f,v=.12,w='sine'}={}){try{const a=AC(),o=a.createOscillator(),q=a.createGain(),s=a.currentTime+t;o.type=w;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d);q.gain.setValueAtTime(.0001,s);q.gain.exponentialRampToValueAtTime(v,s+.015);q.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(q).connect(a.destination);o.start(s);o.stop(s+d+.02)}catch{}}
let hiss;function noise(d=.2,{t=0,f=1200,to=f,v=.12,q=1}={}){try{const a=AC();if(!hiss){hiss=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const c=hiss.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=a.createBufferSource(),b=a.createBiquadFilter(),h=a.createGain(),n=a.currentTime+t;s.buffer=hiss;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(to,n+d);h.gain.setValueAtTime(.0001,n);h.gain.exponentialRampToValueAtTime(v,n+d*.15);h.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(b).connect(h).connect(a.destination);s.start(n);s.stop(n+d+.02)}catch{}}
const chime=f=>f.forEach((h,i)=>tone(h,.3,{t:i*.12})),NOTE=[392,440,494,587,659];
const FX={count:n=>tone(NOTE[(n-1)%5],.4,{w:'triangle',v:.18}),pluck:()=>{noise(.06,{f:2400,v:.12});tone(300,.12,{to:460,v:.1})},boing:()=>tone(180,.35,{to:620,w:'triangle',v:.14}),munch:()=>[0,.17,.34].forEach(t=>noise(.09,{t,f:700,v:.25})),no:()=>tone(240,.25,{to:180,w:'triangle',v:.1}),
splash:p=>{noise(.25+p*.4,{f:900+p*900,to:350,v:.1+p*.25});tone(320,.18,{to:90,v:.1+p*.12});tone(500,.09,{t:.22,to:900,v:.07});tone(420,.09,{t:.33,to:800,v:.05})},plop:()=>tone(300,.12,{to:760,v:.1}),clunk:()=>{tone(170,.13,{to:120,w:'triangle',v:.2});noise(.05,{f:500,v:.12})}};
// an original little tune: thumb piano, shaker and drum
const TUNE=[392,494,587,0,494,392,440,0,494,587,659,0,587,494,440,0,392,494,587,0,659,587,494,0,440,494,440,0,392,0,392,0];
let beatT=0;const music=on=>{clearInterval(beatT);beatT=0;if(!on)return;let i=0;const b=()=>{const n=TUNE[i%32];if(n)tone(n,.34,{w:'triangle',v:.09});noise(.04,{f:5000,v:i%2?.03:.05});if(i%8==0)tone(150,.24,{to:80,v:.22});if(i%8==3||i%8==6)tone(200,.2,{to:300,v:.13});i++};b();beatT=setInterval(b,180)};
const pick=k=>{const a=[k,k+'_m'].filter(x=>clips[x]),c=a.find(x=>(x.endsWith('_m')?'m':'d')!=lastVoice)||a[0];if(c)lastVoice=c.endsWith('_m')?'m':'d';return c};
// a new clip cuts off the one before it, and whoever waited for that one carries on
let cut=null;const play=(src,max=8000)=>new Promise(r=>{cut?.();const x=setTimeout(()=>d(),max),d=()=>{clearTimeout(x);if(cut==d)cut=null;r()};cut=d;audio.pause();audio.onended=audio.onerror=()=>cut==d&&d();audio.src=src;audio.play().catch(d)});
// show the words and play a parent's voice for them, or leave a pause so a parent can say them
const show=t=>{$('line').textContent=t;$('line').lang=lang},say=(id,gap=1300)=>{const k=lang+'_'+id,c=pick(k);if(!text[k]&&!c)return Promise.resolve();show(text[k]);return c?play(clips[c]):wait(gap)};
// ---------- one thing at a time: every step carries a ticket, and leaving cancels it ----------
let tick=0,again=null,timers=[],loops=[],H={};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),later=(ms,f)=>{const t=tick;timers.push(setTimeout(()=>t==tick&&f(),ms))},every=(ms,f)=>loops.push(setInterval(f,ms));
const halt=()=>{tick++;timers.forEach(clearTimeout);loops.forEach(clearInterval);timers=[];loops=[];H={};music(false);audio.pause()};
const frames=f=>{const t=tick;let was=performance.now();const run=now=>{if(t!=tick)return;f(Math.min(.033,Math.max(.001,(now-was)/1000)),now/1000);was=now;requestAnimationFrame(run)};requestAnimationFrame(run)};
const step=f=>{halt();again=f;$('real').hidden=$('after').hidden=true;$('line').textContent='';f(tick)};
// ---------- the stage: 400 units across its short side, whatever the screen ----------
let VW=400,VH=600,cx=200,sv,made='';
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const measure=()=>{const r=$('stage').getBoundingClientRect(),k=Math.min(r.width,r.height)/400;VW=r.width/k;VH=r.height/k;cx=VW/2;made=Math.round(r.width)+'x'+Math.round(r.height)};
const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${O(0,0,34,13,'#fff')+O(-14,-9,15,13,'#fff')+O(8,-13,18,16,'#fff')}</g>`;
const sky=()=>`<rect width="${VW}" height="${VH}" fill="#aee0fb"/>${O(VW-54,96,27,27,'#ffe680')+cloud(VW*.2,120,1)+cloud(VW*.62,88,.75)}`;
const land=gh=>{const y=VH-gh;return P(`M0 ${y-16}Q${VW*.3} ${y-58} ${VW*.62} ${y-14}T${VW} ${y-30}V${VH}H0Z`,'#a5dc92')+P(`M0 ${y}Q${VW*.5} ${y-20} ${VW} ${y}V${VH}H0Z`,'#7cc76a')};
const draw=(a,where)=>{$('stage').hidden=false;$('stage').className=where||'';measure();$('stage').innerHTML=`<svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none" aria-hidden="true">${a()}<g id="fx"></g></svg>`;sv=$('stage').firstChild};
const el=id=>sv.querySelector('#'+id),pos=(id,x,y,s=1,r=0)=>{const e=el(id);if(e)e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`};
const nudge=(id,c)=>{const b=el(id)?.querySelector('.body');if(!b)return;b.classList.remove('hop1','shake');void b.getBoundingClientRect();b.classList.add(c)};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg',bit=(art,home='fx')=>{const e=document.createElementNS(NS,'g');e.innerHTML=art;el(home).append(e);return e};
function puff(x,y,art,n=1,spread=40){for(let i=0;i<n;i++){const e=bit(art),X=x+rnd(-spread,spread),Y=y+rnd(-spread/2,spread/2);e.animate([{transform:`translate(${X}px,${Y}px) scale(.3)`,opacity:1},{transform:`translate(${X+rnd(-20,20)}px,${Y-60}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${X+rnd(-30,30)}px,${Y-110}px) scale(.8)`,opacity:0}],{duration:rnd(900,1400),delay:i*60,fill:'both'}).onfinish=()=>e.remove()}}
function party(){chime([523,659,784,1047]);if(calm())return;for(let i=0;i<34;i++){const e=bit(`<rect x="-5" y="-8" width="10" height="16" rx="3" fill="${COL[i%5]}"/>`),x=rnd(0,VW);e.animate([{transform:`translate(${x}px,-20px) rotate(0deg)`},{transform:`translate(${x+rnd(-60,60)}px,${VH+20}px) rotate(${rnd(-700,700)}deg)`}],{duration:rnd(1500,2900),delay:rnd(0,500),fill:'both'}).onfinish=()=>e.remove()}}
// stars at the top show how far along the round is
let need=0,got=0;const goal=n=>{need=n;got=0;$('goal').hidden=false;$('goal').innerHTML=Array(n).fill(`<svg viewBox="-22 -22 44 44">${star('currentColor')}</svg>`).join('')},score=()=>{$('goal').children[got++]?.classList.add('on');chime([660,880]);return got>=need};
// a hand that shows what to do, until the child touches the screen
let hintA=null,hintF=null,hintN=0;const HAND=P('M-7 0V-30Q-7 -37 0 -37T7 -30V-14L20 -10Q26 -8 25 0L22 18Q20 28 8 28H-2Q-10 28 -14 20L-24 2Q-26 -6 -18 -5Q-13 -4 -7 4Z','#fff','stroke="#14243d" stroke-width="3" stroke-linejoin="round"');
const unhint=()=>{hintN++;hintA?.remove();hintA=null},hint=(f,ms=1500)=>{hintF=f;const n=++hintN;later(ms,()=>{if(hintN!=n||hintA||pid!=null)return;const h=f();if(!h)return;hintA=bit(HAND);hintA.animate(h.map((p,i)=>({transform:`translate(${p[0]}px,${p[1]+34}px) scale(1.15)`,opacity:i==h.length-1?0:.95})),{duration:2000,iterations:Infinity,easing:'ease-in-out'})})};
// ---------- one finger at a time; things are picked up when the finger is near enough ----------
let pid=null,drag=null,drags=[],lastP=null,moved=0;
const pt=e=>{const r=sv.getBoundingClientRect();return{x:(e.clientX-r.x)/r.width*VW,y:(e.clientY-r.y)/r.height*VH,t:e.timeStamp}};
const look=p=>{if(!p||!sv)return;const s=sv.getBoundingClientRect();sv.querySelectorAll('.eyes').forEach(q=>{const r=q.getBoundingClientRect(),x=(r.x+r.width/2-s.x)/s.width*VW,y=(r.y+r.height/2-s.y)/s.height*VH,d=Math.hypot(p.x-x,p.y-y)||1,k=Math.min(2.6,d/30);q.style.transform=`translate(${(p.x-x)/d*k}px,${(p.y-y)/d*k}px)`})};
$('stage').onpointerdown=e=>{if(pid!=null||!sv||$('stage').hidden)return;e.preventDefault();AC();pid=e.pointerId;try{$('stage').setPointerCapture(pid)}catch{}unhint();moved=0;const p=lastP=pt(e);look(p);
 drag=drags.filter(d=>!d.done).map(d=>[Math.hypot(d.x-p.x,d.y-p.y)/d.r,d]).filter(a=>a[0]<1).sort((a,b)=>a[0]-b[0])[0]?.[1]||null;
 if(drag){const q=el(drag.id);q.classList.remove('mv','quick');if(!drag.stay)q.parentNode.append(q);drag.lift?.(drag)}H.down?.(p,drag)};
$('stage').onpointermove=e=>{const p=sv&&!$('stage').hidden&&pt(e);if(p&&(pid==null||e.pointerId==pid))look(p);if(e.pointerId!=pid||!p)return;moved+=Math.hypot(p.x-lastP.x,p.y-lastP.y);
 if(drag){drag.x=clamp(drag.x+p.x-lastP.x,10,VW-10);drag.y=clamp(drag.y+p.y-lastP.y,10,VH-10);pos(drag.id,drag.x,drag.y,(drag.s||1)*1.12)}H.move?.(p,lastP,drag);lastP=p};
const lift=e=>{if(e.pointerId!=pid)return;pid=null;const d=drag;drag=null;if(d&&!d.done)d.drop?.(d,moved<10);if(hintF)hint(hintF,5000)};
$('stage').onpointerup=$('stage').onpointercancel=lift;$('stage').oncontextmenu=e=>e.preventDefault();
// ---------- 1. Fill the basket: pick as many oranges as the friend asks for, then give the basket ----------
const BASK=P('M-58 -30H58L44 34Q0 44 -44 34Z','#c98d46')+L('M-50 -12H50M-46 8H46M-34 -26L-26 34M0 -26V38M34 -26L26 34','#94602a',4)+`<rect x="-64" y="-38" width="128" height="16" rx="8" fill="#a8672f"/>`,ORANGE=thingArt('osan',.5);
function basket(){
 const wide=VW>560,tx=wide?VW*.33:cx,tw=Math.min(wide?VW*.62:VW*1.04,560),gy=VH-62,bh=[wide?VW*.42:VW*.3,gy-36],fx=VW-(wide?120:82),fy=gy-92,q=clamp((VH-380)/260,0,1),ty=112+q*24;
 const many=most+2,spots=[...Array(many).keys()].map(i=>{const up=Math.ceil(many/2),row=i<up?0:1,n=row?many-up:up,k=row?i-up:i;return[tx+(k-(n-1)/2)*Math.min(82,tw*.8/up),ty+(row?46+q*16:-38-q*10)]});
 draw(()=>sky()+land(150)+P(`M${tx-24} ${gy-8}Q${tx-10} ${ty+60} ${tx-16} ${ty}H${tx+16}Q${tx+10} ${ty+60} ${tx+24} ${gy-8}Z`,'#8a5a2b')+[[-.36,20,.2,58],[.36,20,.2,58],[-.18,-34,.22,62],[.18,-34,.22,62],[0,28,.28,66]].map((c,i)=>O(tx+c[0]*tw,ty+c[1]*(1+q*.4),c[2]*tw,c[3]*(1+q*.35),i>3?'#4bae64':'#3f9f57')).join('')
  +g('pal',VW+120,fy,'<g class="body"></g>',1,'mv')+`<g transform="translate(${fx} ${gy})"><rect x="-74" y="-54" width="148" height="66" rx="8" fill="#b3247a"/>${L('M-46 -46V6M-16 -46V6M16 -46V6M46 -46V6','#e96bb0',8)}<rect x="-82" y="-62" width="164" height="16" rx="8" fill="#ffd27a"/></g>`+g('want',fx,fy-92,'',0,'mv')+'<g id="art"></g>','low');
 goal(3);const asks=most==5?[2,...mix([3,4,5]).slice(0,2)]:[1,...mix([2,3])],pals=mix(['ijapa','ehoro','ologbo','aja']);let r=-1,N=0,inside=[],busy=true,B,fruit=[];
 const bubble=pulse=>{el('want').innerHTML=P('M-14 28L10 52L18 26Z','#fff')+`<rect x="-72" y="-40" width="144" height="74" rx="26" fill="#fff"/>`+`<g transform="translate(-46 -4)">${numeral(N,46)}</g>`+[...Array(N).keys()].map(i=>{const two=N>3,x=two?(i<3?-8+i*26:5+(i-3)*26):18+(i-(N-1)/2)*28,y=two?(i<3?-17:12):-3;return i<inside.length?`<g transform="translate(${x} ${y})">${thingArt('osan',.27)}</g>`:O(x,y,9.5,9.5,'#ffe3c4','stroke="#ff8c1a" stroke-width="2.5" stroke-dasharray="4 3"')}).join('');if(pulse){pos('want',fx,fy-92,1.18);later(260,()=>pos('want',fx,fy-92))}};
 const badge=()=>{el('badge').innerHTML=inside.length?O(0,0,20,20,'#fff')+numeral(inside.length,26):''};
 // oranges sit in the basket in two rows
 const seat=i=>[-36+(i%4)*24+(i>3?12:0),-50-(i>3?18:0)],settle=()=>{inside.forEach((f,i)=>{const s=seat(i);f.x=B.x+s[0];f.y=B.y+s[1];pos(f.id,f.x,f.y,.85)})};
 const ground=f=>{f.in=false;f.s=1;el(f.id).classList.add('mv');f.y=gy-6;f.x=clamp(f.x,30,fx-110);pos(f.id,f.x,f.y,1,rnd(-160,160));later(520,()=>tone(140,.12,{to:90,v:.12}))};
 const put=f=>{f.in=true;f.done=true;inside.push(f);const e=el(f.id);e.classList.add('quick');el('loads').append(e);settle();const n=inside.length;FX.count(n);bubble();badge();nudge('bask','hop1');if(n<=5)say('n'+n,900);hint(guide,n==N?1200:3500)};
 const dropF=(f,tap)=>{if(busy)return ground(f);if(tap||Math.hypot(f.x-B.x,(f.y-B.y+20)*.8)<84)put(f);else ground(f)};
 const home=()=>{el('bask').classList.add('mv');B.x=B.hx;B.y=B.hy;pos('bask',B.x,B.y);inside.forEach(f=>{el(f.id).classList.remove('quick');el(f.id).classList.add('mv')});settle();later(720,()=>inside.forEach(f=>el(f.id)?.classList.remove('mv')))};
 const give=(b,tap)=>{if(busy)return home();if(!tap&&b.x<fx-(wide?190:130))return home();if(tap&&inside.length!=N){nudge('bask','shake');return home()}
  const n=inside.length;if(n==N)return thanks();
  busy=true;FX.no();nudge('pal','shake');
  if(n>N){inside.splice(N).forEach((f,i)=>{f.done=false;f.x=B.hx+40+i*44;later(i*200,()=>{el('loose').append(el(f.id));ground(f)})});bubble();badge()}
  home();later(500,()=>{bubble(1);say('o'+N)});later(1100,()=>{busy=false;hint(guide,2500)})};
 // the right number: count them all again, one by one, then say how many there are
 const thanks=async()=>{busy=true;hintF=null;unhint();drags=[];home();el('badge').innerHTML='';pos('want',fx,fy-92,0);const t=tick,y=VH*.5,gap=Math.min(78,VW*.8/N),row=[...inside];
  fruit.forEach(f=>{if(!f.in)el(f.id).style.opacity=0}); // only the oranges being counted stay in sight
  await wait(650);
  for(let i=0;i<N;i++){if(t!=tick)return;const f=row[i],e=el(f.id);el('loose').append(e);e.classList.remove('mv');e.classList.add('quick');f.x=cx+(i-(N-1)/2)*gap;f.y=y;pos(f.id,f.x,y,1.5);FX.count(i+1);const b=bit(numeral(i+1,54,'#fff'),'loose');b.id='num'+i;b.firstChild.setAttribute('stroke','#14243d');b.firstChild.setAttribute('stroke-width','9');b.firstChild.setAttribute('paint-order','stroke');pos(b.id,f.x,y-66);await say('n'+(i+1),850);await wait(120)}
  if(t!=tick)return;row.forEach((f,i)=>pos(f.id,f.x,y-14,1.75));chime([523,659,784]);nudge('pal','hop1');puff(cx,y,star(),7,120);await say('o'+N,1600);await wait(300);if(t!=tick)return;
  row.forEach((f,i)=>{el('num'+i)?.remove();const e=el(f.id);e.classList.add('mv');pos(f.id,fx,fy+10,.2);later(620+i*90,()=>e.remove())});later(600,()=>{FX.munch();nudge('pal','hop1')});const end=score();
  later(1500,()=>pos('pal',VW+140,fy,1.25));later(2200,()=>end?finish('basket'):next())};
 const guide=()=>{if(busy)return null;if(inside.length>=N)return[[B.x,B.y],[fx-60,B.y],[fx-60,B.y]];const f=fruit.find(f=>!f.in);return f&&[[f.x,f.y],[B.x,B.y-30],[B.x,B.y-30]]};
 const next=()=>{r++;N=asks[r];inside=[];busy=true;el('art').innerHTML='<g id="loose"></g>'+g('bask',bh[0],bh[1],`<g class="body">${BASK}<g id="badge" transform="translate(0 8)"></g></g>`)+'<g id="loads"></g>';
  // oranges in the basket are drawn behind its rim
  el('bask').before(el('loads'));B={id:'bask',x:bh[0],y:bh[1],hx:bh[0],hy:bh[1],r:66,stay:1,drop:give};fruit=spots.map((s,i)=>({id:'f'+i,x:s[0],y:s[1],r:40,lift:f=>{FX.pluck();puff(f.x,f.y-10,P('M0 0Q8 -14 18 -6Q12 6 0 0Z','#7ccf6a'),3,16)},drop:dropF}));
  el('loose').innerHTML=fruit.map(f=>g(f.id,f.x,f.y,ORANGE)).join('');drags=[...fruit,B];el('pal').firstChild.innerHTML=pet(pals[r]);bubble();
  later(60,()=>pos('pal',fx,fy,1.25));later(800,()=>{pos('want',fx,fy-92);FX.boing();say('o'+N)});later(1000,()=>{busy=false;hint(guide,2200)})};
 H.move=(p,q,d)=>{if(d==B)settle()};
 H.down=(p,d)=>{if(!d&&Math.hypot(p.x-fx,p.y-fy)<70){FX.boing();nudge('pal','hop1');if(!busy)say('o'+N)}};
 next()}
// ---------- 2. Splash: drop things in the water and see what happens. Everything can be picked up and tried again. ----------
const FLOAT=['osan','ogede','leaf','wood','ball'],SINK=['stone','spoon','key','coin','eyin'];
const DUCK=P('M-38 2Q-34 30 2 30Q40 30 42 -8Q26 4 12 -4Q-20 -8 -38 2Z','#ffc93c')+P('M-14 6Q4 -2 18 8Q8 22 -8 18Z','#e8a20c')+O(-18,-20,20,19,'#ffc93c')+P('M-34 -22L-52 -14L-34 -10Z','#f0782a')+E(eye(-24,-25,4)),
 CRAB=L('M-26 8L-42 20M-22 14L-34 28M26 8L42 20M22 14L34 28','#b8321f',5)+L('M-28 -6L-42 -22M28 -6L42 -22','#e8452f',7)+P('M-42 -20Q-60 -26 -52 -44L-44 -34L-36 -46Q-28 -28 -42 -20ZM42 -20Q60 -26 52 -44L44 -34L36 -46Q28 -28 42 -20Z','#e8452f')+O(0,2,32,22,'#e8452f')+L('M-10 -18V-28M10 -18V-28','#e8452f',5)+E(eye(-10,-32,6)+eye(10,-32,6))+L('M-9 8Q0 15 9 8','#7d1f2e',3);
function splash(){
 const shelf=148,top=Math.max(shelf+92,VH*.45),floor=VH-34,list=mix([...mix(FLOAT).slice(0,3),...mix(SINK).slice(0,3)]),gap=Math.min(104,(VW-24)/6);
 const n=29,wave=Array(n).fill(0),vel=Array(n).fill(0),dx=VW/(n-1);let clock=0,guess=null,fed=0,told={},ending=false;
 const at=x=>{const i=clamp(Math.round(x/dx),0,n-1);return top+wave[i]+Math.sin(clock*1.6+x/60)*3},push=(x,f,w=2)=>{const c=Math.round(x/dx);for(let i=c-w;i<=c+w;i++)if(i>=0&&i<n)vel[i]+=f*(1-Math.abs(i-c)/(w+1))};
 const dk=[66,top],cr=[VW-62,floor-26];
 draw(()=>sky()+`<rect x="0" y="${shelf}" width="${VW}" height="14" fill="#a8672f"/><rect x="0" y="${shelf+14}" width="${VW}" height="6" fill="#7a4420"/>`+`<path id="deep" fill="#2f9fe0"/>`+P(`M0 ${floor-6}Q${VW*.25} ${floor-20} ${VW*.5} ${floor-6}T${VW} ${floor-8}V${VH}H0Z`,'#f0d59a')+L(`M${VW*.3} ${floor}q-10 -24 2 -40q10 -16 0 -34M${VW*.3+16} ${floor}q10 -18 0 -36`,'#2f9a6a',7)+[[.44,14],[.58,18],[.16,15]].map(s=>O(VW*s[0],floor+s[1]-6,6,3,'#d9b871')).join('')
  +g('crab',...cr,`<circle class="ring" r="58" fill="#fff5" visibility="hidden"/><g class="body">${CRAB}</g>`)+g('duck',...dk,`<circle class="ring" r="56" fill="#fff8" visibility="hidden"/><g class="body">${DUCK}</g>`)+'<g id="art"></g><path id="front" fill="#6cc6f5" opacity=".2" pointer-events="none"/>','high');
 goal(6);const obj=list.map((k,i)=>({id:'o'+i,k,up:FLOAT.includes(k),x:cx+(i-2.5)*gap,y:shelf-26,vx:0,vy:0,rot:0,r:44,rest:true,wet:false,
  lift:o=>{o.held=true;o.rest=false;FX.pluck();if(!o.seen&&guess==null)['duck','crab'].forEach(a=>nudge(a,'hop1'))},drop:o=>{o.held=false;o.vx=0;o.vy=0}}));
 el('art').innerHTML=obj.map(o=>g(o.id,o.x,o.y,thingArt(o.k))).join('');drags=obj;
 const ring=w=>['duck','crab'].forEach(a=>el(a).querySelector('.ring').setAttribute('visibility',a==w?'visible':'hidden'));
 const drops=(x,p)=>{if(calm())return;for(let i=0;i<5+p*12;i++){const e=bit(O(0,0,rnd(3,6),rnd(4,8),'#8fd6fa')),a=rnd(-70,70)*(.4+p),h=rnd(30,70)+p*110;e.animate([{transform:`translate(${x}px,${top}px)`},{transform:`translate(${x+a*.6}px,${top-h}px)`,offset:.45,easing:'ease-in'},{transform:`translate(${x+a}px,${top+10}px)`}],{duration:500+p*400,easing:'ease-out',fill:'both'}).onfinish=()=>e.remove()}};
 const react=async o=>{const t=tick,a=o.up?'duck':'crab',right=guess==a;guess=null;ring();nudge(a,'hop1');puff(o.up?dk[0]+20:cr[0],(o.up?dk[1]:cr[1])-30,star(right?'#ffc93c':'#fff'),right?8:2,40);if(right)chime([784,988,1175]);
  if(score()){ending=true;hintF=null}fed=clock;const w=o.up?'why_f':'why_s';await say(o.up?'float':'sink');if(t==tick&&!told[w]&&got==obj.filter(x=>x.seen).length){told[w]=true;await say(w,1900)}};
 frames((dt,now)=>{clock+=dt;
  for(let i=0;i<n;i++)vel[i]+=((wave[i-1]??wave[i])+(wave[i+1]??wave[i])-2*wave[i])*260*dt-wave[i]*26*dt-vel[i]*1.9*dt;
  for(let i=0;i<n;i++)wave[i]=clamp(wave[i]+vel[i]*dt,-34,34);
  const pts=[...Array(n).keys()].map(i=>`${(i*dx).toFixed(1)} ${at(i*dx).toFixed(1)}`).join('L'),d=`M${pts}V${VH}H0Z`;el('deep').setAttribute('d',d);el('front').setAttribute('d',d);
  pos('duck',dk[0],at(dk[0])-14,1,Math.sin(clock*1.6)*4);dk[1]=at(dk[0]);
  for(const o of obj){if(o.rest||o.held)continue;const s=at(o.x),under=o.y>s;
   if(under&&!o.wet){o.wet=true;const p=clamp(o.vy/900,.12,1);FX.splash(p);drops(o.x,p);push(o.x,o.vy*.55+60);o.vy*=.45;if(!o.seen){o.seen=true;later(o.up?1000:1300,()=>react(o))}}
   if(!under&&o.y<s-30)o.wet=false;
   if(!under&&!(o.up&&o.wet))o.vy+=1500*dt;
   else if(o.up){o.vy+=((s-4-o.y)*34-o.vy*3.4)*dt;if(o.vy<-520)o.vy=-520;o.rot+=(Math.sin(clock*1.8+o.x)*9-o.rot)*dt*3}
   else{o.vy+=(130-o.vy)*4*dt;o.vx+=Math.sin(clock*4+o.x)*60*dt;o.rot+=dt*30*(o.x%2>1?1:-1);if(Math.random()<dt*5&&o.y<floor-30){const e=bit('<circle r="4" fill="none" stroke="#fff" stroke-width="2"/>');e.animate([{transform:`translate(${o.x}px,${o.y-16}px)`},{transform:`translate(${o.x+rnd(-10,10)}px,${s}px)`}],{duration:900}).onfinish=()=>e.remove()}}
   // things in the water nudge each other apart
   for(const p of obj)if(p!=o&&p.wet&&o.wet&&!p.held&&p.up==o.up&&Math.abs(p.x-o.x)<46&&Math.abs(p.y-o.y)<46)o.vx+=(o.x<p.x||o.x==p.x&&o.id<p.id?-1:1)*260*dt;
   o.vx*=1-2.2*dt;o.x=clamp(o.x+o.vx*dt,28,VW-28);o.y+=o.vy*dt;
   if(!o.up&&o.y>floor-16){if(o.vy>50){FX.clunk();for(let i=0;i<3;i++)puff(o.x,floor,O(0,0,5,3,'#e6c888'),1,20)}o.y=floor-16;o.vy=0}
   pos(o.id,o.x,o.y,1,o.rot)}
  if(ending&&pid==null&&clock-fed>5.5){ending=false;finish('splash')}});
 H.move=(p,q,o)=>{if(p.y>top-14&&Math.abs(p.y-top)<60||(p.y-top)*(q.y-top)<0)push(p.x,(p.y-q.y)*5+Math.abs(p.x-q.x)*3)};
 H.down=(p,o)=>{if(o)return;for(const [a,c] of [['duck',dk],['crab',cr]])if(Math.hypot(p.x-c[0],p.y-c[1])<60){nudge(a,'hop1');FX.boing();if(got<6&&obj.some(o=>!o.seen)){guess=guess==a?null:a;ring(guess)}return}
  if(p.y>top-20){FX.plop();drops(p.x,.1);push(p.x,150)}};
 hint(()=>{const o=obj.find(o=>o.rest);return o&&[[o.x,o.y],[o.x,top+10],[o.x,top+10]]})}
// ---------- menu and the end of a round ----------
const GAMES={basket:{en:'Fill the basket',yo:['n1','n2','n3'],run:basket,bg:'#c9f0a8',pic:()=>[[62,56],[100,42],[138,56]].map(p=>`<g transform="translate(${p}) scale(1.15)">${ORANGE}</g>`).join('')+`<g transform="translate(100 112) scale(1.15)">${BASK}<g transform="translate(0 8)">${O(0,0,20,20,'#fff')+numeral(3,26)}</g></g>`,real:'Now put spoons on the table together. Count each one, then say how many.'},
splash:{en:'Splash!',yo:['float','sink'],run:splash,bg:'#bfe6ff',pic:()=>P('M-400 78Q-375 66 -350 78'+'t50 0'.repeat(19)+'V400H-400Z','#4aaee8')+`<g transform="translate(58 62)">${DUCK}</g><g transform="translate(142 126) scale(.85)">${CRAB}</g><g transform="translate(140 64) rotate(12)">${thingArt('ball',.6)}</g><g transform="translate(62 138)">${thingArt('stone',.5)}</g>`,real:'Now try it for real with a grown-up. Drop a spoon and a leaf in a bowl of water. What happens?'}};
function menu(){halt();again=menu;drags=[];$('stage').hidden=$('real').hidden=$('after').hidden=$('home').hidden=$('goal').hidden=true;$('parent').hidden=$('menu').hidden=$('title').hidden=false;$('line').textContent='';
 $('menu').innerHTML=Object.entries(GAMES).map(([k,s])=>`<button class="card" data-go="${k}" style="background:${s.bg}"><svg viewBox="0 0 200 165" aria-hidden="true">${s.pic()}</svg><b lang="${lang}">${lang=='yo'?esc(s.yo.map(i=>text['yo_'+i]).join(', ')):s.en}</b></button>`).join('')}
let cur=null;const run=k=>{$('menu').hidden=$('parent').hidden=$('title').hidden=true;$('home').hidden=false;scrollTo(0,0);cur=k;step(()=>{drags=[];drag=null;pid=null;hintA=null;hintF=null;$('stage').hidden=false;measure();GAMES[k].run()})};
const finish=k=>step(()=>{drags=[];hintF=null;hintA=null;$('goal').hidden=true;$('real').hidden=$('after').hidden=false;$('real').textContent=GAMES[k].real;
 const who=mix(['ehoro','ologbo','aja']).slice(0,2);who.splice(1,0,'ijapa');draw(()=>{const s=Math.min(1.5,VH/280),y=VH-78-s*34;return sky()+land(120)+who.map((a,i)=>g('p'+i,cx+(i-1)*Math.min(128*s,VW*.32),y,`<g class="body"><g class="hopping" style="animation-delay:${-i*.15}s">${pet(a)}</g></g>`,s)).join('')+[-.02,.16,.34,.52,.7,.88,1.04].map((f,i)=>O(VW*f,VH-26+(i%2)*8,VW*.13,50,i%2?'#3f9f57':'#4bae64')).join('')});party();const t=tick;
 // the dancers can be tickled while the tune plays
 H.down=p=>{const i=clamp(Math.round((p.x-cx)/(VW*.3))+1,0,2);FX.boing();puff(p.x,p.y,star(COL[Math.random()*5|0]),3,20);nudge('p'+i,'hop1')};
 say('kare').then(()=>{if(t!=tick)return;music(true);later(5800,()=>music(false))})});
$('menu').onclick=e=>{const k=e.target.closest('[data-go]')?.dataset.go;if(k){AC();chime([523,659]);run(k)}};
$('home').onclick=$('out').onclick=menu;$('again').onclick=()=>run(cur);
addEventListener('visibilitychange',()=>{if(document.hidden){pid=null;drag=null;halt();rec?.stop()}else if($('panel').hidden)again==menu?menu():again&&step(again)});
// turning the device starts the same game again, laid out for the new shape
let turn=0;addEventListener('resize',()=>{clearTimeout(turn);turn=setTimeout(()=>{if($('stage').hidden||!$('panel').hidden)return;const r=$('stage').getBoundingClientRect(),[w,h]=made.split('x').map(Number);if(Math.abs(r.width-w)>40||Math.abs(r.height-h)>90)$('after').hidden?run(cur):finish(cur)},250)});
// ---------- parents: press and hold for one second, or use the keyboard ----------
let hold;const label='Hold for parents',open=()=>{halt();$('game').hidden=$('parent').hidden=true;$('panel').hidden=false;msg('');rows();scrollTo(0,0)},msg=t=>$('msg').textContent=t;
$('parent').onpointerdown=()=>{$('parent').textContent='Keep holding';clearTimeout(hold);hold=setTimeout(open,1000)};
for(const x of ['pointerup','pointerleave','pointercancel'])$('parent').addEventListener(x,()=>{clearTimeout(hold);$('parent').textContent=label});
$('parent').onclick=e=>{if(e.detail==0)open()};$('parent').oncontextmenu=e=>e.preventDefault();
$('done').onclick=()=>{rec?.stop();editing=null;audio.pause();$('panel').hidden=true;$('game').hidden=false;$('parent').textContent=label;menu()};
$('panel').addEventListener('click',e=>{const d=e.target.dataset;if(rec||asking)return;if(d.lang){lang=d.lang;ls.set('lang',lang);editing=null;rows()}if(d.top){most=+d.top;ls.set('top',most);rows()}if(d.voice){voice=d.voice;rows()}});
function rows(){for(const [a,v] of [['lang',lang],['top',most],['voice',voice]])document.querySelectorAll(`[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]==v));
 const row=id=>{const k0=lang+'_'+id,k=k0+(voice=='m'?'_m':''),t=text[k0],other=lang=='yo'?X[id][0]:'',who=[clips[k0]&&'Dad',clips[k0+'_m']&&'Mom'].filter(Boolean).join(' and ');
  if(editing==k0)return `<div class="row ed" data-id="${k}"><input id="ed" maxlength="60" lang="${lang}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Words for ${esc(X[id][0])}" value="${esc(t)}">${lang=='yo'?`<div>${['ẹ','ọ','ṣ','\u0301','\u0300'].map(c=>`<button data-c="${c}">${c=='\u0301'?'High tone ´':c=='\u0300'?'Low tone `':c}</button>`).join('')}</div>`:''}<div><button data-a="ok" class="main">Save</button><button data-a="no">Cancel</button><button data-a="orig">Use original</button></div></div>`;
  return `<div class="row" data-id="${k}"><span><b lang="${lang}">${t?esc(t):'Add your own words'}</b><small>${[other,X[id][2],who].filter(Boolean).map(esc).join(', ')}</small></span><button data-a="edit">Edit</button>${clips[k]?'<button data-a="play">Play</button>':''}<button data-a="rec">Record</button><label class="file">Add file<input type="file" id="f_${k}" accept="audio/*,video/mp4,video/webm,.m4a,.mp3,.wav,.ogg"></label></div>`};
 $('rows').innerHTML='<h3>Words</h3>'+Object.keys(X).map(row).join('')}
// every clip becomes a short trimmed WAV, so it plays on iPhone and Android alike
async function toWav(blob,max=6){ac=ac||new AudioContext();const b=await ac.decodeAudioData(await blob.arrayBuffer()),R=16000,off=new OfflineAudioContext(1,Math.ceil(Math.min(b.duration,30)*R),R),s=off.createBufferSource();s.buffer=b;s.connect(off.destination);s.start();
 const d=(await off.startRendering()).getChannelData(0);let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v));if(pk<.005)throw Error('silent');
 let a=0,z=d.length-1;while(Math.abs(d[a])<pk*.06)a++;while(Math.abs(d[z])<pk*.06)z--;a=Math.max(0,a-1200);z=Math.min(d.length,z+2400,a+max*R);
 const u=new DataView(new ArrayBuffer(44+(z-a)*2)),t=(o,x)=>[...x].forEach((c,i)=>u.setUint8(o+i,c.charCodeAt(0)));
 t(0,'RIFF');u.setUint32(4,36+(z-a)*2,true);t(8,'WAVEfmt ');u.setUint32(16,16,true);u.setUint16(20,1,true);u.setUint16(22,1,true);u.setUint32(24,R,true);u.setUint32(28,R*2,true);u.setUint16(32,2,true);u.setUint16(34,16,true);t(36,'data');u.setUint32(40,(z-a)*2,true);
 for(let i=a;i<z;i++)u.setInt16(44+(i-a)*2,Math.max(-1,Math.min(1,d[i]*.9/pk))*32767,true);
 return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([u.buffer],{type:'audio/wav'}))})}
const called=k=>text[base(k)]||X[base(k).slice(3)][0];
async function save(k,blob){msg('Saving…');let wav;try{wav=await toWav(blob,6)}catch(e){return msg(e.message=='silent'?'That recording was silent. Please try again.':'That file could not be read as sound. Try an MP3, M4A or WAV.')}
 clips[k]=wav;if(!$('panel').hidden){if(!editing)rows();play(wav)}try{await keep(k,wav);msg(called(k)+' is saved.')}catch{msg(called(k)+' plays now but could not be saved. It will be gone when you close this page.')}}
$('rows').onchange=e=>{const f=e.target.files?.[0];if(f)save(e.target.closest('.row').dataset.id,f)};
$('rows').onpointerdown=e=>{if(e.target.dataset.c)e.preventDefault()};
$('rows').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.row').dataset.id,k0=base(id),a=b.dataset.a,ed=$('ed');
 if(b.dataset.c){ed.setRangeText(b.dataset.c,ed.selectionStart,ed.selectionEnd,'end');ed.focus();return}
 if(rec&&a!='rec')return;
 if(a=='edit'){editing=k0;rows();$('ed').focus();return}
 if(a=='no'){editing=null;rows();return}
 if(a=='ok'||a=='orig'){const v=a=='orig'?'':ed.value.normalize('NFC').trim();text[k0]=v||ORIG[k0];editing=null;rows();try{await keep('t_'+k0,v);msg(called(k0)+' is saved.')}catch{msg('Changed for now, but it could not be saved.')}return}
 if(a=='play')return play(clips[id]);
 if(rec){rec.stop();return}
 if(asking)return;asking=true;audio.pause();let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(st)}catch{st?.getTracks().forEach(t=>t.stop());rec=null;msg('The microphone is not available here. Allow the microphone for this app in Settings, or record in your voice recorder app and tap Add file.');return}finally{asking=false}
 const parts=[];rec.ondataavailable=x=>parts.push(x.data);const lim=setTimeout(()=>rec?.stop(),6000);
 rec.onstop=()=>{clearTimeout(lim);st.getTracks().forEach(t=>t.stop());const type=rec.mimeType;rec=null;b.className='';b.textContent='Record';save(id,new Blob(parts,{type}))};
 rec.start();b.className='live';b.textContent='Stop';msg('Recording. Say it now.')};
// move voices and spelling fixes between a family's own devices as one file; nothing is uploaded
$('send').onclick=async()=>{const items={...clips};for(const k in ORIG)if(text[k]!=ORIG[k])items['t_'+k]=text[k];if(!Object.keys(items).length)return msg('There is nothing to send yet. Record a word first.');
 const f=new File([JSON.stringify({app:'maths-science',items})],'count-and-splash-voices.txt',{type:'text/plain'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});msg('Voices sent. On the other device, tap Get voices and pick the file.');return}catch(e){if(e.name=='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);msg('Saved as count-and-splash-voices.txt in your downloads.')};
$('get').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(d.app!='maths-science')throw 0}catch{return msg('That is not a Count and splash voices file. Look for count-and-splash-voices.txt.')}
 let n=0,bad=0;for(const [k,v] of Object.entries(d.items||{})){if(!take(k,v))continue;n++;try{await keep(k,v)}catch{bad++}}rows();msg(bad?'Some items play now but could not be saved. Please try again.':n+' items added to this device.')};
menu();
(async()=>{try{const s=await store('readonly'),k=await ask(s.getAllKeys()),v=await ask((await store('readonly')).getAll());k.forEach((id,i)=>{if(!clips[id])take(id,v[i])});if(!$('panel').hidden&&!rec&&!editing)rows()}catch{msg('Saved recordings could not load. Close the app and open it again.')}})();
navigator.serviceWorker?.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active?.postMessage('fill')).catch(()=>{});
}
