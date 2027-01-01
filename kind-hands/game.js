{
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- words: [English, Yoruba, note for parents, not used right now] ----------
// words that are not used right now stay in the list, so recordings already made for them are never lost
const X={
stop:['Stop!','Dúró!','Dance and stop'],gentle:['Gently','Jẹ́jẹ́','Gentle hands'],in:['Breathe in','Mí sínú','Balloon breaths'],out:['Breathe out','Mí síta','Balloon breaths'],
thanks:['Thank you','Ẹ ṣé','Share it'],fault:["Sorry, that was me",'Ẹ má bínú','Fix it together'],comfort:["Sorry you're hurt",'Ẹ pẹ̀lẹ́','Make it better'],kare:['Well done!','Káre!','the cheer'],
song:['','','played at the end of every game, up to 25 seconds'],
help:['Please help me','Ẹ jọ̀ọ́, ẹ ràn mí lọ́wọ́','',1],no:["No, I don't want that",'Rárá, mi ò fẹ́','',1],s_toy:['My friend took my toy!','','',1],s_wild:["I'm so excited!",'','',1],s_blocks:['Oh no, the blocks fell!','','',1]};
const LG=['en','yo'],ORIG={};for(const k in X)LG.forEach((l,i)=>ORIG[l+'_'+k]=X[k][i]);
const text={...ORIG};
// ---------- drawing ----------
const P=(d,f,s='')=>`<path d="${d}" fill="${f}" ${s}/>`,L=(d,c,w)=>P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`),O=(x,y,a,b,f,s='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`;
const K='#171b45',eye=(x,y,r=4.5)=>O(x,y,r,r,K)+O(x+1.4,y-1.4,r/3,r/3,'#fff');
const E=s=>`<g class="eyes">${s}</g>`;
const FACE={
happy:E(eye(40,46)+eye(60,46))+P('M38 57Q50 61 62 57Q60 70 50 70T38 57Z','#7d1f2e')+P('M41 59Q50 62 59 59L58 62Q50 64 42 62Z','#fff'),
calm:L('M35 47Q40 51 45 47M55 47Q60 51 65 47',K,2.8)+L('M43 61Q50 66 57 61','#7d1f2e',3),
sad:E(eye(40,47)+eye(60,47))+L('M34 38L44 35M66 38L56 35','#2a1710',2.8)+L('M42 65Q50 58 58 65','#7d1f2e',3),
mad:E(eye(40,48)+eye(60,48))+L('M33 36L45 41M67 36L55 41','#2a1710',3.4)+L('M41 65Q45 60 50 64T59 64','#7d1f2e',3.2),
wild:E(eye(40,45,5.6)+eye(60,45,5.6))+L('M34 35Q40 31 45 35M55 35Q60 31 66 35','#2a1710',2.6)+P('M36 56Q50 58 64 56Q62 74 50 74T36 56Z','#7d1f2e')+O(50,70,7,3.5,'#f2788a'),
wow:E(eye(40,46)+eye(60,46))+L('M35 36L44 34M65 36L56 34','#2a1710',2.6)+O(50,64,5,6,'#7d1f2e')};
const HAIR={short:P('M22 44Q20 16 50 16Q80 16 78 44Q74 32 62 31Q50 27 38 31Q26 32 22 44Z','#2a1710'),
puffs:O(22,22,14,14,'#1d120d')+O(78,22,14,14,'#1d120d')+P('M22 44Q20 16 50 16Q80 16 78 44Q70 30 50 29Q30 30 22 44Z','#1d120d')+O(30,28,4,4,'#ffc93c')+O(70,28,4,4,'#ffc93c'),
gele:P('M19 38Q6 14 30 6Q48 -8 62 4Q92 0 88 24Q88 34 81 38Q50 22 19 38Z','#b3247a')+L('M24 32Q48 6 84 14M22 26Q38 6 62 6','#e96bb0',3.4)};
// a person standing on 0,0; arms turn around the shoulder: 0 hangs down, positive lifts outward
const person=(id,x,o={})=>{const {s=1.1,skin='#9a5c36',shirt='#2f7be0',hair='short',mood='happy',l=12,r=12,y=268,cls=''}=o,arm=(sd,a)=>`<g transform="translate(${sd=='l'?-19:19} -74) scale(${sd=='l'?-1:1} 1)"><g class="arm ${sd}" style="transform:rotate(${-a}deg)">${L('M0 0V20',shirt,15)+L('M0 21V32',skin,10)+O(0,37,8,8.5,skin)}</g></g>`;
return `<g class="mv" id="${id}" style="transform:translate(${x}px,${y}px)"><g class="body ${cls}"><g transform="scale(${s})">${hair=='gele'?P('M-22 -42H22L29 -4H-29Z','#e58a1f')+L('M-22 -26H22M-25 -14H25','#ffd27a',4):L('M-10 -34V-8M10 -34V-8','#33415c',15)}${O(-12,-3,11,6,'#4a2f20')+O(12,-3,11,6,'#4a2f20')}
<g class="tum">${P('M-23 -32Q-26 -84 0 -84T23 -32Q0 -26 -23 -32Z',shirt)}</g><rect x="-7" y="-92" width="14" height="13" rx="5" fill="#0002"/>
<g transform="translate(-50 -160)">${O(22,50,5,7,skin)+O(78,50,5,7,skin)+O(50,48,28,28,skin)+HAIR[hair]+O(31,57,6,4,'#e8735a','opacity=".45"')+O(69,57,6,4,'#e8735a','opacity=".45"')}<g class="face">${FACE[mood]}</g></g>${arm('l',l)+arm('r',r)}</g></g></g>`};
const me=(x,o)=>person('me',x,o),pal=(x,o)=>person('pal',x,{shirt:'#ff7a45',skin:'#6f4022',hair:'puffs',...o}),adult=(x,o)=>person('adult',x,{shirt:'#b3247a',skin:'#84502f',hair:'gele',...o});
const g=(id,x,y,art,s=1,cls='')=>`<g id="${id}" class="${cls}" style="transform:translate(${x}px,${y}px) scale(${s})">${art}</g>`;
const HEART='M0 9C-22 -5 -16 -20 -7 -20Q-1 -20 0 -13Q1 -20 7 -20C16 -20 22 -5 0 9Z',COL=['#e8452f','#2f7be0','#ffc93c','#2f9a44','#a45bd6'];
const EYES={ijapa:[[17,55]],ologbo:[[38,50],[62,50]],ehoro:[[38,58],[62,58]],aja:[[38,45],[62,45]]};
// an animal with eyes that can close when it is happy
const pet=id=>`<g transform="translate(-50 -50)">${ART[id]}<g class="open">${E(EYES[id].map(e=>eye(e[0],e[1],id=='ijapa'?3.8:5)).join(''))}</g><g class="shut" visibility="hidden">${EYES[id].map(e=>L(`M${e[0]-5} ${e[1]}q5 5 10 0`,K,2.8)).join('')}</g></g>`;
const food=id=>`<g transform="translate(-26 -26) scale(.52)">${ART[id]}</g>`;
// ---------- saved recordings, in this game's own storage. Never rename it. ----------
const ask=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
let opened;const store=async m=>{opened=opened||(()=>{const q=indexedDB.open('kind-hands',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');return ask(q)})();return (await opened).transaction('clips',m).objectStore('clips')};
const keep=async(k,v)=>{navigator.storage?.persist?.().catch(()=>{});await ask((await store('readwrite')).put(v,k))};
const ls={get:k=>{try{return localStorage.getItem('kh_'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('kh_'+k,v)}catch{}}};
let lang=ls.get('lang')=='yo'?'yo':'en',name=(ls.get('name')||'').slice(0,24),voice='d',clips={},audio=new Audio(),ac,rec=null,asking=false,editing=null,lastVoice='m';
const base=k=>k.replace(/_m$/,''),isClip=v=>typeof v=='string'&&/^data:audio\/wav;base64,[A-Za-z0-9+/=]+$/.test(v);
const take=(k,v)=>{if(typeof v!='string')return false;if(k.startsWith('t_')){if(!(k.slice(2) in ORIG))return false;text[k.slice(2)]=v.slice(0,k.endsWith('_song')?200:60)||ORIG[k.slice(2)];return true}if(!(base(k) in ORIG)||!isClip(v))return false;clips[k]=v;return true};
// ---------- sound, made on the device ----------
try{navigator.audioSession.type='playback'}catch{} // so an iPhone on silent still plays
const AC=()=>{ac=ac||new AudioContext();if(ac.state!='running')ac.resume();return ac};
function tone(f,d=.25,{t=0,to=f,v=.12,w='sine'}={}){try{const a=AC(),o=a.createOscillator(),q=a.createGain(),s=a.currentTime+t;o.type=w;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d);q.gain.setValueAtTime(.0001,s);q.gain.exponentialRampToValueAtTime(v,s+.015);q.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(q).connect(a.destination);o.start(s);o.stop(s+d+.02)}catch{}}
let hiss;function noise(d=.2,{t=0,f=1200,to=f,v=.12,q=1}={}){try{const a=AC();if(!hiss){hiss=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const c=hiss.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=a.createBufferSource(),b=a.createBiquadFilter(),h=a.createGain(),n=a.currentTime+t;s.buffer=hiss;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(to,n+d);h.gain.setValueAtTime(.0001,n);h.gain.exponentialRampToValueAtTime(v,n+d*.15);h.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(b).connect(h).connect(a.destination);s.start(n);s.stop(n+d+.02)}catch{}}
const chime=f=>f.forEach((h,i)=>tone(h,.3,{t:i*.12}));
const FX={drum:()=>{tone(210,.22,{to:95,v:.3});noise(.05,{f:900,v:.12})},boing:()=>tone(180,.35,{to:620,w:'triangle',v:.14}),pop:()=>{noise(.09,{f:1800,v:.3});tone(500,.1,{to:1100,v:.15})},munch:()=>[0,.17,.34].forEach(t=>noise(.09,{t,f:700,v:.25})),snap:()=>{tone(330,.09,{w:'square',v:.06});tone(660,.12,{t:.06,v:.12})},crash:()=>[0,.08,.15,.26,.36].forEach((t,i)=>{tone(260-i*25,.12,{t,w:'square',v:.07});noise(.07,{t,f:500,v:.2})}),no:()=>tone(240,.25,{to:180,w:'triangle',v:.1}),purr:()=>tone(75,.13,{w:'sawtooth',v:.07}),inn:()=>noise(2.6,{f:500,to:1500,v:.09}),blow:()=>noise(2.4,{f:1500,to:400,v:.13}),rub:()=>noise(.09,{f:2600,v:.05})};
// an original little tune: talking drum, shaker and thumb piano
const TUNE=[392,0,440,392,330,0,294,0,330,392,440,0,392,0,0,0,523,0,440,392,440,0,330,0,294,330,392,0,262,0,0,0];
let beatT=0;const music=on=>{clearInterval(beatT);beatT=0;if(!on)return;let i=0;const b=()=>{const n=TUNE[i%32];if(n)tone(n,.34,{w:'triangle',v:.09});noise(.04,{f:5000,v:i%2?.03:.05});if(i%8==0)tone(150,.24,{to:80,v:.22});if(i%8==3||i%8==6)tone(200,.2,{to:300,v:.13});i++};b();beatT=setInterval(b,190)};
const pick=k=>{const a=[k,k+'_m'].filter(x=>clips[x]),c=a.find(x=>(x.endsWith('_m')?'m':'d')!=lastVoice)||a[0];if(c)lastVoice=c.endsWith('_m')?'m':'d';return c};
const play=(src,max=8000)=>new Promise(r=>{const x=setTimeout(r,max),d=()=>{clearTimeout(x);r()};audio.pause();audio.onended=audio.onerror=d;audio.src=src;audio.play().catch(d)});
// show a phrase and play a parent's voice for it, or leave a pause so a parent can say it
const say=id=>{const k=lang+'_'+id;$('line').textContent=text[k];$('line').lang=lang;const c=pick(k);return c?play(clips[c]):wait(1400)};
// ---------- one thing at a time: every step carries a ticket, and leaving cancels it ----------
let tick=0,again=null,timers=[],loops=[],H={};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),later=(ms,f)=>{const t=tick;timers.push(setTimeout(()=>t==tick&&f(),ms))},every=(ms,f)=>loops.push(setInterval(f,ms));
const halt=()=>{tick++;timers.forEach(clearTimeout);loops.forEach(clearInterval);timers=[];loops=[];H={};music(false);audio.pause()};
const step=f=>{halt();again=f;$('real').hidden=$('after').hidden=true;$('line').textContent='';f(tick)};
// ---------- the stage: 400 units across its short side, whatever the screen ----------
let VW=400,VH=600,cx=200,GY=560,sv,made='';
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const measure=()=>{const r=$('stage').getBoundingClientRect(),k=Math.min(r.width,r.height)/400;VW=r.width/k;VH=r.height/k;cx=VW/2;GY=VH-46;made=Math.round(r.width)+'x'+Math.round(r.height)};
const cloud=(x,y,s)=>`<g class="cloud" style="transform:translate(${x}px,${y}px) scale(${s})">${O(0,0,34,13,'#fff')+O(-14,-9,15,13,'#fff')+O(8,-13,18,16,'#fff')}</g>`,tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-46" width="12" height="48" rx="5" fill="#8a5a2b"/>${O(0,-66,32,30,'#3f9f57')+O(-22,-52,20,18,'#3f9f57')+O(22,-52,20,18,'#3f9f57')+O(-6,-76,12,9,'#5cba70')}</g>`,house=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-52" width="80" height="54" fill="#f6d9a6"/>${P('M-50 -50L0 -86L50 -50Z','#c4573a')}<rect x="-10" y="-34" width="20" height="36" rx="9" fill="#8a4a2b"/><rect x="-32" y="-38" width="14" height="14" rx="3" fill="#7cc6ea"/><rect x="18" y="-38" width="14" height="14" rx="3" fill="#7cc6ea"/></g>`;
const back=(gh=140)=>{const y=VH-gh;return `<rect width="${VW}" height="${VH}" fill="#aee0fb"/>${O(VW-54,96,27,27,'#ffe680')+cloud(VW*.2,120,1)+cloud(VW*.62,88,.75)}${P(`M0 ${y-16}Q${VW*.3} ${y-58} ${VW*.62} ${y-14}T${VW} ${y-30}V${VH}H0Z`,'#a5dc92')+house(VW*.86,y-12,.8)+tree(VW*.08,y-4,.95)+P(`M0 ${y}Q${VW*.5} ${y-20} ${VW} ${y}V${VH}H0Z`,'#7cc76a')}`+[[.1,.3],[.33,.75],[.52,.35],[.71,.8],[.93,.4]].map(p=>`<g transform="translate(${VW*p[0]} ${y+gh*p[1]})">${O(-4,0,3,3,'#fff')+O(4,0,3,3,'#fff')+O(0,-4,3,3,'#fff')+O(0,4,3,3,'#fff')+O(0,0,2.6,2.6,'#ffc93c')}</g>`).join('')};
const draw=(a,gh)=>{$('stage').hidden=false;measure();$('stage').innerHTML=`<svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none" aria-hidden="true">${back(gh)}<g id="art">${a}</g><g id="fx"></g></svg>`;sv=$('stage').firstChild};
const el=id=>sv.querySelector('#'+id),pos=(id,x,y,s=1,r=0)=>{const e=typeof id=='string'?el(id):id;if(e)e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`},to=(id,x,y)=>{const e=el(id);if(e)e.style.transform=`translate(${x}px,${y}px)`};
const arm=(id,s,a)=>{const e=el(id)?.querySelector('.'+s);if(e)e.style.transform=`rotate(${-a}deg)`},face=(id,m)=>{const e=el(id)?.querySelector('.face');if(e)e.innerHTML=FACE[m]},cls=(id,c,on=true)=>el(id)?.querySelector('.body')?.classList.toggle(c,on);
const nudge=(id,c)=>{const b=el(id)?.querySelector('.body');if(!b)return;b.classList.remove('hop1','shake');void b.getBoundingClientRect();b.classList.add(c)};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// small hearts, stars and drops that float away
function puff(x,y,art,n=1,spread=40){for(let i=0;i<n;i++){const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=art;el('fx').append(e);const X=x+rnd(-spread,spread),Y=y+rnd(-spread/2,spread/2);e.animate([{transform:`translate(${X}px,${Y}px) scale(.3)`,opacity:1},{transform:`translate(${X+rnd(-20,20)}px,${Y-60}px) scale(1.1)`,opacity:1,offset:.6},{transform:`translate(${X+rnd(-30,30)}px,${Y-110}px) scale(.9)`,opacity:0}],{duration:rnd(900,1400),delay:i*70,fill:'both'}).onfinish=()=>e.remove()}}
const heart=c=>P(HEART,c||'#f2617a');
function party(){chime([523,659,784,1047]);if(calm())return;for(let i=0;i<34;i++){const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=`<rect x="-5" y="-8" width="10" height="16" rx="3" fill="${COL[i%5]}"/>`;el('fx').append(e);const x=rnd(0,VW);e.animate([{transform:`translate(${x}px,-20px) rotate(0deg)`},{transform:`translate(${x+rnd(-60,60)}px,${VH+20}px) rotate(${rnd(-700,700)}deg)`}],{duration:rnd(1500,2900),delay:rnd(0,500),fill:'both'}).onfinish=()=>e.remove()}}
// hearts at the top show how far along the round is
let need=0,got=0;const goal=n=>{need=n;got=0;$('goal').hidden=false;$('goal').innerHTML=Array(n).fill(`<svg viewBox="-20 -24 40 36">${P(HEART,'currentColor')}</svg>`).join('')},score=()=>{const s=$('goal').children[got++];s?.classList.add('on');chime([660,880]);return got>=need};
// a hand that shows what to do, until the child touches the screen
let hintA=null,hintF=null;const HAND=P('M-7 0V-30Q-7 -37 0 -37T7 -30V-14L20 -10Q26 -8 25 0L22 18Q20 28 8 28H-2Q-10 28 -14 20L-24 2Q-26 -6 -18 -5Q-13 -4 -7 4Z','#fff','stroke="#15302b" stroke-width="3" stroke-linejoin="round"');
const unhint=()=>{hintA?.remove();hintA=null},hint=(f,ms=1500)=>{hintF=f;later(ms,()=>{if(hintF!=f||hintA)return;const h=f();if(!h)return;const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=HAND;el('fx').append(e);hintA=e;e.animate(h.map(p=>({transform:`translate(${p[0]}px,${p[1]+34}px) scale(${p[2]||1.15})`,opacity:p[3]??.95})),{duration:h.ms||1900,iterations:Infinity,easing:'ease-in-out'})})};
// ---------- one finger at a time; things are picked up when the finger is near enough ----------
let pid=null,drag=null,drags=[],lastP=null;
const pt=e=>{const r=sv.getBoundingClientRect();return{x:(e.clientX-r.x)/r.width*VW,y:(e.clientY-r.y)/r.height*VH,t:e.timeStamp}};
const look=p=>{if(!p||!sv)return;sv.querySelectorAll('.eyes').forEach(q=>{const r=q.getBoundingClientRect(),s=sv.getBoundingClientRect(),x=(r.x+r.width/2-s.x)/s.width*VW,y=(r.y+r.height/2-s.y)/s.height*VH,d=Math.hypot(p.x-x,p.y-y)||1,k=Math.min(2.6,d/30);q.style.transform=`translate(${(p.x-x)/d*k}px,${(p.y-y)/d*k}px)`})};
const thing=(id,x,y,o)=>{const d={id,x,y,hx:x,hy:y,s:1,r:46,...o};drags.push(d);pos(id,x,y,d.s,d.rot||0);return d},homeward=d=>{el(d.id)?.classList.add('mv');d.x=d.hx;d.y=d.hy;pos(d.id,d.x,d.y,d.s,d.rot||0)};
$('stage').onpointerdown=e=>{if(pid!=null||!sv||$('stage').hidden)return;e.preventDefault();AC();pid=e.pointerId;try{$('stage').setPointerCapture(pid)}catch{}unhint();const p=lastP=pt(e);look(p);
 drag=drags.filter(d=>!d.done).map(d=>[Math.hypot(d.x-p.x,d.y-p.y),d]).filter(a=>a[0]<a[1].r+16).sort((a,b)=>a[0]-b[0])[0]?.[1]||null;
 if(drag){const q=el(drag.id);q.classList.remove('mv');if(!drag.stay)q.parentNode.append(q);tone(420,.08,{v:.08});pos(drag.id,drag.x,drag.y,drag.s*1.15)}H.down?.(p)};
$('stage').onpointermove=e=>{const p=sv&&!$('stage').hidden&&pt(e);if(p&&(pid==null||e.pointerId==pid))look(p);if(e.pointerId!=pid||!p)return;if(drag){drag.x+=p.x-lastP.x;drag.y+=p.y-lastP.y;pos(drag.id,drag.x,drag.y,drag.s*1.15);drag.move?.(drag,p,lastP)}H.move?.(p,lastP);lastP=p};
const lift=e=>{if(e.pointerId!=pid)return;pid=null;const d=drag;drag=null;if(d&&!d.done){if(!d.drop?.(d)&&!d.done)homeward(d);}H.up?.(lastP);if(hintF)hint(hintF,5000)};
$('stage').onpointerup=$('stage').onpointercancel=lift;$('stage').oncontextmenu=e=>e.preventDefault();
// ---------- 1. Gentle hands: slow strokes make a friend happy, rough ones make it hide ----------
const SLOW=850,FAST=1500;
function gentle(){const S=Math.min(VW*.95,VH-165)/100,ay=VH-70-S*41,list=mix(['ologbo','ehoro','aja']).slice(0,2);list.unshift('ijapa');list.push(mix(['ologbo','ehoro','aja'].filter(a=>!list.includes(a)))[0]);
 draw(g('pet',cx,VH+200,'',1,'mv')+`<g id="bush">${[-.1,.08,.27,.45,.62,.8,.98,1.1].map((f,i)=>O(VW*f,VH-34+(i%2)*10,VW*.13,58,i%2?'#3f9f57':'#4bae64')).join('')}</g>`+g('meter',cx,VH-34,`<rect x="-105" y="-15" width="210" height="30" rx="15" fill="#fff"/><rect id="fill" x="-100" y="-10" width="200" height="20" rx="10" fill="#f2617a" style="transform:scaleX(0);transform-origin:-100px 0"/>`+`<g transform="translate(108 4) scale(1.3)">${heart()}</g>`),110);
 goal(4);let i=-1,full=0,hid=true,sp=0,fast=0,downs=[],purrT=0,told=false;
 const show=()=>{hid=false;pos('pet',cx,ay,S);tone(300,.3,{to:520,w:'triangle',v:.1})},eyes=c=>{el('pet').querySelector('.open').setAttribute('visibility',c?'hidden':'visible');el('pet').querySelector('.shut').setAttribute('visibility',c?'visible':'hidden')};
 const next=()=>{i++;full=0;el('fill').style.transform='scaleX(0)';el('pet').innerHTML=pet(list[i]);later(60,show)};
 const spook=()=>{if(hid)return;hid=true;fast=0;FX.boing();pos('pet',cx,VH+S*60,S);later(500,()=>say('gentle'));later(1900,()=>{eyes(false);show();hint(stroke,1200)})},stroke=()=>hid?null:Object.assign([[cx-60,ay-40],[cx+60,ay-40],[cx-60,ay-40]],{ms:2600});
 H.down=p=>{downs=[...downs.filter(t=>p.t-t<800),p.t];if(downs.length>3)spook()};
 H.move=(p,q)=>{const dt=clamp(p.t-q.t,1,80),v=Math.hypot(p.x-q.x,p.y-q.y)/dt*1000;sp=sp*.75+v*.25;if(hid||Math.hypot(p.x-cx,p.y-ay)>S*56)return;if(sp>FAST){if(++fast>4)spook();return}fast=0;if(sp>SLOW||v<8)return;
  full+=dt/2600;eyes(true);el('fill').style.transform=`scaleX(${Math.min(1,full)})`;if(p.t-purrT>150){purrT=p.t;FX.purr();if(Math.random()<.5)puff(p.x,p.y-20,heart(COL[Math.random()*5|0]),1,14);if(!told){told=true;say('gentle')}}
  if(full>=1){hid=true;const end=score();puff(cx,ay-30,heart(),8,90);pos('pet',cx,ay-30,S*1.08);later(400,()=>pos('pet',cx,ay,S));later(1300,()=>pos('pet',cx,VH+S*60,S));later(2000,()=>end?finish('gentle'):next())}};
 H.up=()=>{if(!hid)eyes(false);sp=0};next();hint(stroke)}
// ---------- 2. Dance and stop: drum to make everyone dance, keep still when the sign comes ----------
function dance(){const tall=clamp((VH-400)/250,0,1),dz=1+tall*.45,fy=VH-150-tall*70,ks=Math.min(1.35+tall*.15,(VH-250)/150);const wide=Math.min(150,VW*.262);draw(me(cx-wide,{s:ks,y:fy})+pal(cx+wide,{s:ks,y:fy})+tort(cx,fy+8,ks)+g('drum',cx,VH-14,P('M-62 -92L-34 0H34L62 -92Z','#a8562a')+L('M-54 -78L-16 -4M-28 -80L16 -4M28 -80L-16 -4M54 -78L16 -4','#f6d9a6',3)+O(0,-92,64,20,'#fff3df','stroke="#7a3d1c" stroke-width="6"')+O(0,-92,26,8,'#eccf9f'),dz,'quick')+g('sign',cx,VH*.27,`<g transform="scale(1.25)">${P('M-25 -60H25L60 -25V25L25 60H-25L-60 25V-25Z','#d3222a','stroke="#fff" stroke-width="7" stroke-linejoin="round"')}<g transform="translate(0 12) scale(1.1)">${L('M-15 -8V-34M-5 -10V-40M5 -10V-38M15 -8V-30M-17 8L-28 -6','#fff',9)+P('M-20 -12H20V10Q20 28 0 28T-20 10Z','#fff')}</g></g><circle id="ring" r="92" fill="none" stroke="#ffc93c" stroke-width="13" stroke-linecap="round" stroke-dasharray="578" stroke-dashoffset="578" transform="rotate(-90)"/>`,0,'quick'),190+tall*70);
 goal(4);let on=false,hits=0,born=0,still=0,want=8;const all=['me','pal'],sy=Math.max(VH*.27,146),sz=VH<470?.82:1;
 const pose=()=>all.forEach(k=>{arm(k,'l',rnd(20,150));arm(k,'r',rnd(20,150))}),sway=v=>[...all,'ijapa'].forEach(k=>cls(k,'sway',v)),sign=s=>pos('sign',cx,sy,s*sz);
 const go=()=>{on=true;hits=0;born=Date.now();want=6+(Math.random()*5|0);sign(0);$('line').textContent='';music(true);sway(true);all.forEach(k=>face(k,'happy'));hint(()=>on?Object.assign([[cx,VH-120],[cx,VH-90,1],[cx,VH-120]],{ms:600}):null,1300)};
 const stop=()=>{on=false;still=0;hintF=null;unhint();music(false);sway(false);pose();all.forEach(k=>face(k,mix(['wow','wild'])[0]));sign(1);tone(300,.3,{to:150,w:'square',v:.08});say('stop')};
 H.down=()=>{if(on){hits++;FX.drum();pos('drum',cx,VH-14,dz*.94);later(90,()=>pos('drum',cx,VH-14,dz));pose();[...all,'ijapa'].forEach(k=>nudge(k,'hop1'));puff(cx,VH-110,['<circle r="6" fill="#ffc93c"/>',P('M0 -9L3 -3L9 0L3 3L0 9L-3 3L-9 0L-3 -3Z','#fff')][hits%2],2,50)}else if(still>=0){still=0;FX.no();[...all,'ijapa'].forEach(k=>nudge(k,'shake'))}};
 every(100,()=>{const a=Date.now()-born;if(on){if(a>2500&&hits>=want||a>9000)stop();return}if(still<0)return;if(pid!=null)still=0;else still+=.1;el('ring').setAttribute('stroke-dashoffset',578*(1-Math.min(1,still/2.6)));
  if(still>=2.6){still=-1;const end=score();puff(cx,VH*.32,heart(),6,120);later(700,()=>end?finish('stop'):(el('ring').setAttribute('stroke-dashoffset',578),go()))}});
 go()}
const tort=(x,y,s,c='')=>`<g class="mv" id="ijapa" style="transform:translate(${x}px,${y}px)"><g class="body ${c}"><g transform="scale(${s}) translate(0 -41)">${pet('ijapa')}</g></g></g>`;
// ---------- 3. Balloon breaths: hold to breathe in, let go to breathe out into a balloon ----------
const balloon=(c,r=1)=>`<g transform="scale(${r})">${L('M0 34Q6 48 -2 62','#fff',2)+P('M-5 38L0 30L5 38Z',c)+O(0,0,28,34,c)+O(-10,-13,6,9,'#fff8')}</g>`;
function breathe(){const s=Math.min(2.3,(VH-190)/165),mx=cx-VW*.09,my=GY+16,lipX=mx+18*s,lipY=my-98*s;draw(me(mx,{s,y:my,mood:'mad'})+g('red',mx,my-112*s,O(0,0,28*s,28*s,'#ff3b20','opacity=".28"'))+g('b',lipX,lipY,'',0)+'<g id="up"></g>',120);el('me').after(el('red'));el('red').style.pointerEvents='none';
 goal(4);let n=0,air=0,hold=false,state='rest',t0=0,done=[];const tum=v=>{const e=el('me').querySelector('.tum');e.style.transform=`translate(0,-56px) scale(${1+v*.42},${1+v*.14}) translate(0,56px)`;arm('me','l',12+v*26);arm('me','r',12+v*26)};
 const MOOD=['mad','sad','calm','happy'];$('line').textContent=text[lang+'_in'];$('line').lang=lang;say('in');
 const out=()=>{state='out';say('out');FX.blow();face('me','wow');const c=COL[n%5];el('b').innerHTML=`<g transform="rotate(90)">${balloon(c)}</g>`;const a0=air,T=2400,b=Date.now();
  const f=()=>{const k=Math.min(1,(Date.now()-b)/T);tum(a0*(1-k));const z=.15+k*1.15;pos('b',lipX+36*z,lipY,z);if(k<1)return;clearInterval(id);air=0;el('b').innerHTML='';const u=document.createElementNS('http://www.w3.org/2000/svg','g');u.innerHTML=balloon(c);u.setAttribute('class','slow');el('up').append(u);u.style.transform=`translate(${lipX+45}px,${lipY}px) scale(1.3)`;const d={u,x:VW*(.16+.225*n),y:118+(n%2)*46};done.push(d);later(40,()=>u.style.transform=`translate(${d.x}px,${d.y}px) scale(1.25)`);
   n++;face('me',MOOD[Math.min(n,3)]);el('red').firstChild.setAttribute('opacity',Math.max(0,.28-n*.1));state='rest';if(score()){state='pop';later(1300,()=>{hint(()=>{const q=done.find(d=>!d.gone);return q?Object.assign([[q.x,q.y+20],[q.x,q.y,1],[q.x,q.y+20]],{ms:700}):null},300)})}else later(300,()=>{say('in');hint(press,2500)})};const id=setInterval(f,30);loops.push(id)};
 const press=()=>state=='rest'?Object.assign([[mx,my-40*s,1.3],[mx,my-52*s,1.05],[mx,my-52*s,1.05],[mx,my-40*s,1.3]],{ms:3400}):null;
 every(40,()=>{if(state!='in')return;if(hold||Date.now()-t0<300)air=Math.min(1,air+.04/2.6);tum(air);if(Math.random()<.25&&air<1)puffIn();if(air>=1&&Date.now()-t0>3800)out();else if(!hold){if(air>=.45)out();else{state='rest';FX.no();const q=setInterval(()=>{air=Math.max(0,air-.06);tum(air);if(!air)clearInterval(q)},30);loops.push(q)}}});
 const puffIn=()=>{const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML='<circle r="4" fill="#fff"/>';el('fx').append(e);const a=rnd(-.9,.9),x=lipX+Math.cos(a)*90,y=lipY+Math.sin(a)*70;e.animate([{transform:`translate(${x}px,${y}px)`,opacity:0},{opacity:1,offset:.4},{transform:`translate(${mx}px,${lipY}px) scale(.3)`,opacity:.8}],{duration:700}).onfinish=()=>e.remove()};
 H.down=p=>{if(state=='pop'){const q=done.filter(d=>!d.gone).find(d=>Math.hypot(d.x-p.x,d.y-p.y)<54);if(q){q.gone=true;q.u.remove();FX.pop();puff(q.x,q.y,heart(COL[Math.random()*5|0]),5,26);if(done.every(d=>d.gone)){state='end';later(700,()=>finish('breathe'))}}return}
  if(state!='rest')return;hold=true;state='in';t0=Date.now();air=0;$('line').textContent=text[lang+'_in'];FX.inn();face('me','calm')};
 H.up=()=>hold=false;hint(press)}
// ---------- 4. Share it: give each friend what they are asking for, then share the same thing with everyone ----------
function share(){const fy=VH-118,fs=Math.min(1.12,(VH-300)/140>1?1.12:Math.max(.86,(VH-230)/160)),xs=[VW*.18,VW*.5,VW*.83],who=['pal','adult','ijapa'],top=[fy-150*fs,fy-178*fs,fy-88*fs];
 draw(pal(xs[0],{s:fs,y:fy})+adult(xs[1],{s:fs*1.16,y:fy})+tort(xs[2]+4,fy+4,fs*1.05)+`<g id="bub"></g><rect x="${cx-190}" y="${VH-92}" width="380" height="110" rx="26" fill="#e58a1f"/><rect x="${cx-190}" y="${VH-92}" width="380" height="20" rx="10" fill="#ffd27a"/><g id="tray"></g>`,205);
 goal(6);let want=[],fed=[];
 const round=n=>{drags=[];fed=[0,0,0];const f=n?Array(3).fill(mix(['osan','eyin'])[0]):mix(['ogede','osan','eyin']),tr=mix(f);want=f;
  el('bub').innerHTML=f.map((k,i)=>g('w'+i,xs[i],top[i]-30,O(0,0,33,30,'#fff')+O(-4,33,6,5,'#fff')+O(0,43,3,3,'#fff')+food(k),0,'mv')).join('');later(60,()=>f.forEach((_,i)=>pos('w'+i,xs[i],top[i]-30,1)));
  el('tray').innerHTML=tr.map((k,i)=>g('f'+i,0,0,food(k),1)).join('');tr.forEach((k,i)=>thing('f'+i,cx-110+i*110,VH-44,{s:1.35,r:44,kind:k,drop:give}));hint(()=>{const d=drags.find(d=>!d.done);if(!d)return null;const i=want.findIndex((w,j)=>w==d.kind&&!fed[j]);return[[d.hx,d.hy],[xs[i],fy-60],[xs[i],fy-60,1.15,0]]})};
 const give=d=>{if(d.y>VH-100)return false;const i=xs.map((x,j)=>[Math.abs(x-d.x),j]).sort((a,b)=>a[0]-b[0])[0][1];if(Math.abs(xs[i]-d.x)>90)return false;
  if(fed[i]||want[i]!=d.kind){FX.no();nudge(who[i],'shake');return false}
  fed[i]=1;d.done=true;const mxy=who[i]=='ijapa'?[xs[i]-36*fs,fy-24*fs]:[xs[i],fy-96*fs*(i==1?1.16:1)];el(d.id).classList.add('mv');pos(d.id,mxy[0],mxy[1],.5);pos('w'+i,xs[i],top[i]-30,0);face(who[i],'wow');
  later(420,()=>{FX.munch();el(d.id)?.remove();face(who[i],'happy');nudge(who[i],'hop1');puff(xs[i],top[i]+20,heart(),4,30)});const end=score();
  if(fed.every(Boolean)){later(500,()=>say('thanks'));later(2300,()=>end?finish('thanks'):round(1))}return true};
 round(0)}
// ---------- 5. Fix it together: the tower falls, so say sorry and build it again ----------
function fix(){const n=VH<470?3:5,B=Math.min(70,(VH-240)/n),by=VH-112,kx=Math.min(148,VW*.36),ks=Math.min(1.15,(VH-220)/160),cube=c=>`<rect x="${-B/2}" y="${-B/2}" width="${B}" height="${B}" rx="9" fill="${c}"/><rect x="${-B/2+6}" y="${-B/2+6}" width="${B-12}" height="${B*.2}" rx="5" fill="#fff5"/>`+P(HEART,'#fff9',`transform="translate(0 ${B*.16})"`),sy=i=>by-B/2-i*(B+1),cols=mix(COL).slice(0,n);
 draw(pal(cx+kx,{s:ks,y:by})+me(-60,{s:ks,y:by})+`<g id="slots"></g><g id="bl">${cols.map((c,i)=>g('k'+i,cx,sy(i),cube(c),1,'mv')).join('')}</g>`,150);goal(n);
 later(400,()=>{cls('me','hop');to('me',cx-B/2-34,by)});
 later(1500,()=>{cls('me','hop',false);face('me','wow');face('pal','wow');FX.crash();const sl=mix([...Array(n).keys()]);cols.forEach((c,i)=>{thing('k'+i,cx+(sl[i]-(n-1)/2)*Math.min(78,VW/5.2),VH-36,{rot:rnd(-24,24),r:B*.62,i,c,drop:place})})});
 later(2400,()=>{to('me',cx-kx,by);face('me','sad');face('pal','sad');say('fault')});
 later(3200,()=>{el('slots').innerHTML=cols.map((c,i)=>`<rect data-slot="${i}" x="${cx-B/2}" y="${sy(i)-B/2}" width="${B}" height="${B}" rx="9" fill="#fff6" stroke="${c}" stroke-width="5" stroke-dasharray="9 7"/>`).join('');hint(()=>{const d=drags.filter(d=>!d.done).sort((a,b)=>a.i-b.i)[0];return d?[[d.x,d.y],[cx,sy(d.i)],[cx,sy(d.i),1.15,0]]:null},900)});
 let ok=0;const place=d=>{if(!el('slots').firstChild)return false;if(Math.hypot(d.x-cx,d.y-sy(d.i))>B*1.05){if(d.y<by&&Math.abs(d.x-cx)<B)FX.no();return false}
  d.done=true;el(d.id).classList.add('quick');pos(d.id,cx,sy(d.i));FX.snap();ok++;face('pal',ok<2?'sad':ok<n-1?'calm':'happy');face('me',ok<n-1?'calm':'happy');nudge('me','hop1');if(score()){hintF=null;['me','pal'].forEach(k=>{arm(k,'l',130);arm(k,'r',130);cls(k,'hop')});puff(cx,sy(n-1)-30,P('M0 -20L6 -6L20 -5L9 5L13 19L0 11L-13 19L-9 5L-20 -5L-6 -6Z','#ffc93c'),6,60);say('thanks');later(2300,()=>finish('fault'))}return true}}
// ---------- 6. Make it better: wipe the tears, put on a plaster, then a hug ----------
const plaster=c=>`<g transform="rotate(-18)"><rect x="-27" y="-11" width="54" height="22" rx="11" fill="${c}"/><rect x="-10" y="-11" width="20" height="22" fill="#fff8"/>${O(-4,-4,1.6,1.6,K)+O(4,-4,1.6,1.6,K)+O(-4,4,1.6,1.6,K)+O(4,4,1.6,1.6,K)}</g>`;
function care(){const s=Math.min(2.6,(VH-215)/160),py=VH-104,fxy=[cx,py-112*s],kn=[cx+10*s,py-20*s];
 draw(pal(cx,{s,y:py,mood:'sad'})+g('tears',cx,py-112*s,[-1,1].map(k=>[0,1,2].map(i=>`<g class="tear" style="animation-delay:${-i*.4-(k+1)*.1}s">${P(`M${k*10*s} ${5*s}q${-4*s} ${7*s} 0 ${8*s}q${4*s} ${-1*s} 0 ${-8*s}Z`,'#35a7ee')}</g>`).join('')).join(''))+g('sore',kn[0],kn[1],O(0,0,9,7,'#d3222a')+L('M-5 -2L4 3M-3 4L5 -3','#ff9a8a',2))+'<g id="kit"></g>',150);
 goal(3);later(300,()=>say('comfort'));let wiped=0,rubT=0;
 el('kit').innerHTML=g('tis',0,0,P('M-26 -18Q-8 -26 4 -18T28 -20L24 20Q8 14 -4 21T-28 18Z','#fff','stroke="#c9d6e8" stroke-width="3" stroke-linejoin="round"')+L('M-14 -6Q0 -12 14 -6','#dfe8f4',3));
 thing('tis',cx-100,VH-44,{s:1.3,r:50,move:(d,p,q)=>{if(d.done||Math.hypot(d.x-fxy[0],d.y-fxy[1])>34*s)return;wiped+=Math.hypot(p.x-q.x,p.y-q.y);el('tears').style.opacity=Math.max(0,1-wiped/260);if(p.t-rubT>110){rubT=p.t;FX.rub()}
  if(wiped>260){d.done=true;drag=null;el('tears').remove();el('tis').remove();face('pal','calm');score();puff(fxy[0],fxy[1]-20,heart(),4,40);later(700,two)}}});
 hint(()=>drags[0].done?null:Object.assign([[drags[0].hx,drags[0].hy],[cx-20*s,fxy[1]],[cx+20*s,fxy[1]],[cx-20*s,fxy[1]],[cx+20*s,fxy[1],1.15,0]],{ms:2800}));
 const two=()=>{drags=[];el('kit').innerHTML=['#ffc93c','#5fe0b0','#a45bd6'].map((c,i)=>g('pl'+i,0,0,plaster(c))).join('');[0,1,2].forEach(i=>thing('pl'+i,cx-105+i*105,VH-40,{s:1.35,r:46,drop:d=>{if(Math.hypot(d.x-kn[0],d.y-kn[1])>58)return false;d.done=true;drags.forEach(o=>{if(o!=d){o.done=true;el(o.id).remove()}});el(d.id).classList.add('quick');pos(d.id,kn[0],kn[1],.42*s);el('sore').remove();FX.snap();face('pal','happy');nudge('pal','hop1');score();later(900,three);return true}}));hint(()=>drags.some(d=>d.done)?null:[[cx-105,VH-40],kn,[...kn,1.15,0]],900)};
 const three=()=>{drags=[];const hs=s*.92,x0=Math.max(48,cx-VW*.36);el('kit').insertAdjacentHTML('beforeend',me(-80,{s:hs,y:py,r:80,l:30}));later(60,()=>to('me',x0,py));later(700,()=>{const d=thing('me',x0,py,{r:0,stay:1,drop:hug});d.near=1});H.down=p=>{};
  // the friend is tall, so it can be picked up anywhere along the body
  H.move=(p,q)=>{const d=drags[0];if(!d||d.done||(!d.held&&(Math.abs(q.x-d.x)>46*hs||q.y<py-150*hs)))return;d.held=1;el('me').classList.remove('mv');d.x=clamp(d.x+p.x-q.x,30,VW-30);to('me',d.x,py);if(Math.abs(d.x-cx)<48*s)hug(d)};H.up=()=>{const d=drags[0];if(d&&!d.done){d.held=0;el('me').classList.add('mv');d.x=x0;to('me',x0,py)}};
  hint(()=>drags[0]?.done?null:[[x0,py-60*s],[cx-20,py-60*s],[cx-20,py-60*s,1.15,0]],1200)};
 const hug=d=>{if(d.done)return true;d.done=true;hintF=null;el('me').classList.add('mv');to('me',cx-34*s,py);arm('me','r',72);arm('pal','l',72);face('me','calm');face('pal','calm');puff(cx-16*s,py-120*s,heart(),12,80);score();chime([392,494,587]);later(900,()=>say('thanks'));later(2700,()=>finish('comfort'));return true}}
// ---------- menu and the end of a round ----------
const GAMES={gentle:{en:'Gentle hands',say:'gentle',run:gentle,bg:'#ffd98a',pic:()=>`<g transform="translate(100 96) scale(1.5)">${pet('ijapa')}</g><g transform="translate(118 62) rotate(-28) scale(1.25)">${HAND}</g><g transform="translate(40 40)">${heart()}</g><g transform="translate(168 48) scale(.8)">${heart()}</g>`,real:'Now stroke a teddy, a pet or someone’s arm, slowly and softly.'},
stop:{en:'Dance and stop',say:'stop',run:dance,bg:'#ffc9d6',pic:()=>person('',62,{s:.92,y:158,l:130,r:100})+`<g transform="translate(142 84) scale(.78)">${P('M-25 -60H25L60 -25V25L25 60H-25L-60 25V-25Z','#d3222a','stroke="#fff" stroke-width="8" stroke-linejoin="round"')}<g transform="translate(0 12) scale(1.1)">${L('M-15 -8V-34M-5 -10V-40M5 -10V-38M15 -8V-30M-17 8L-28 -6','#fff',9)+P('M-20 -12H20V10Q20 28 0 28T-20 10Z','#fff')}</g></g>`,real:'Now put on a song and dance. When someone says “{stop}”, freeze!'},
breathe:{en:'Balloon breaths',say:'in',run:breathe,bg:'#bfe6ff',pic:()=>`<g transform="translate(58 70) scale(1.35)">${balloon(COL[0])}</g><g transform="translate(138 58) scale(1.1)">${balloon(COL[2])}</g><g transform="translate(104 98) scale(1.2)">${balloon(COL[4])}</g>`,real:'Next time you feel cross, blow up a pretend balloon. In through your nose, out through your mouth.'},
thanks:{en:'Share it',say:'thanks',run:share,bg:'#c9f0a8',pic:()=>`<g transform="translate(56 92) scale(1.7)">${food('ogede')}</g><g transform="translate(144 92) scale(1.7)">${food('osan')}</g><g transform="translate(100 46)">${heart()}</g>`,real:'Share a snack at home. One for you, one for me!'},
fault:{en:'Fix it together',say:'fault',run:fix,bg:'#d8c9ff',pic:()=>[[70,132,0],[130,132,1],[100,82,2],[100,32,3]].map(b=>`<g transform="translate(${b[0]} ${b[1]}) rotate(${b[2]*5-8})"><rect x="-24" y="-24" width="48" height="48" rx="8" fill="${COL[b[2]]}"/>${P(HEART,'#fff9','transform="translate(0 7)"')}</g>`).join(''),real:'Build a tower together. If it falls, build it again as a team.'},
comfort:{en:'Make it better',say:'comfort',run:care,bg:'#b9ecd9',pic:()=>`<g transform="translate(100 100) scale(1.5) translate(0 112)">${pal(0,{s:1,y:0,mood:'sad'})}</g><g transform="translate(150 134) scale(1.5)">${plaster('#ffc93c')}</g>`,real:'Give someone at home a soft hug and say “{comfort}”.'}};
function menu(){halt();again=menu;drags=[];$('stage').hidden=$('real').hidden=$('after').hidden=$('home').hidden=$('goal').hidden=true;$('parent').hidden=$('menu').hidden=$('title').hidden=false;$('line').textContent=name;$('line').lang='yo';
 $('menu').innerHTML=Object.entries(GAMES).map(([k,s])=>`<button class="card" data-go="${k}" style="background:${s.bg}"><svg viewBox="0 0 200 165" aria-hidden="true">${s.pic()}</svg><b lang="${lang}">${lang=='yo'?esc(text['yo_'+s.say]):s.en}</b></button>`).join('')}
const run=k=>{$('menu').hidden=$('parent').hidden=$('title').hidden=true;$('home').hidden=false;scrollTo(0,0);cur=k;step(()=>{drags=[];drag=null;pid=null;hintA=null;hintF=null;$('stage').hidden=false;measure();GAMES[k].run()})};
let cur=null;
const finish=k=>step(()=>{drags=[];hintF=null;$('goal').hidden=true;$('real').hidden=$('after').hidden=false;$('real').innerHTML=GAMES[k].real.replace(/\{(\w+)\}/g,(_,k)=>`<b lang="${lang}">${esc(text[lang+'_'+k])}</b>`);
 $('stage').hidden=false;measure();const s=Math.min(1.35,(VH-130)/150),y=VH-40;draw(me(cx-105,{s,y,l:128,r:128,cls:'sway'})+tort(cx,y+4,s,'hopping')+pal(cx+105,{s,y,l:128,r:128,cls:'sway'}),110);party();const t=tick;
 // dancers can be tickled while the song plays
 H.down=p=>{const k=p.x<cx-50?'me':p.x>cx+50?'pal':'ijapa';FX.boing();puff(p.x,p.y,heart(COL[Math.random()*5|0]),3,20);if(k!='ijapa')face(k,'wild');later(700,()=>face(k,'happy'))};
 (async()=>{const c=say('kare');if(name)$('line').textContent+=' '+name;await c;if(t!=tick)return;const q=pick(lang+'_song');if(q)await play(clips[q],26000);else{music(true);later(6200,()=>music(false))}})()});
$('menu').onclick=e=>{const k=e.target.closest('[data-go]')?.dataset.go;if(k){AC();chime([523,659]);run(k)}};
$('home').onclick=$('out').onclick=menu;$('again').onclick=()=>run(cur);
addEventListener('visibilitychange',()=>{if(document.hidden){pid=null;drag=null;halt();rec?.stop()}else if($('panel').hidden)again==menu?menu():again&&step(again)});
// turning the device starts the same game again, laid out for the new shape
let turn=0;addEventListener('resize',()=>{clearTimeout(turn);turn=setTimeout(()=>{if($('stage').hidden||!$('panel').hidden)return;const r=$('stage').getBoundingClientRect(),[w,h]=made.split('x').map(Number);if(Math.abs(r.width-w)>40||Math.abs(r.height-h)>90)$('after').hidden?run(cur):finish(cur)},250)});
// ---------- parents: press and hold for one second, or use the keyboard ----------
let hold;const label='Hold for parents',open=()=>{halt();$('game').hidden=$('parent').hidden=true;$('panel').hidden=false;$('name').value=name;msg('');rows();scrollTo(0,0)},msg=t=>$('msg').textContent=t;
$('parent').onpointerdown=()=>{$('parent').textContent='Keep holding';clearTimeout(hold);hold=setTimeout(open,1000)};
for(const x of ['pointerup','pointerleave','pointercancel'])$('parent').addEventListener(x,()=>{clearTimeout(hold);$('parent').textContent=label});
$('parent').onclick=e=>{if(e.detail==0)open()};$('parent').oncontextmenu=e=>e.preventDefault();
$('done').onclick=()=>{rec?.stop();editing=null;audio.pause();$('panel').hidden=true;$('game').hidden=false;$('parent').textContent=label;menu()};
$('saveName').onclick=()=>{name=$('name').value.normalize('NFC').trim().slice(0,24);ls.set('name',name);msg(name?name+' is saved on this device.':'The name is removed.')};
$('panel').addEventListener('click',e=>{const d=e.target.dataset;if(rec||asking)return;if(d.lang){lang=d.lang;ls.set('lang',lang);editing=null;rows()}if(d.voice){voice=d.voice;rows()}});
function rows(){for(const [a,v] of [['lang',lang],['voice',voice]])document.querySelectorAll(`[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]==v));
 const row=id=>{const k0=lang+'_'+id,k=k0+(voice=='m'?'_m':''),t=text[k0],other=lang=='yo'?X[id][0]:'',who=[clips[k0]&&'Dad',clips[k0+'_m']&&'Mom'].filter(Boolean).join(' and ');
  if(editing==k0)return `<div class="row ed" data-id="${k}"><input id="ed" maxlength="${id=='song'?200:60}" lang="${lang}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Words for ${esc(X[id][0])}" value="${esc(t)}">${lang=='yo'?`<div>${['ẹ','ọ','ṣ','\u0301','\u0300'].map(c=>`<button data-c="${c}">${c=='\u0301'?'High tone ´':c=='\u0300'?'Low tone `':c}</button>`).join('')}</div>`:''}<div><button data-a="ok" class="main">Save</button><button data-a="no">Cancel</button><button data-a="orig">Use original</button></div></div>`;
  return `<div class="row" data-id="${k}"><span><b lang="${lang}">${t?esc(t):'Add your own words'}</b><small>${[other,X[id][2],who].filter(Boolean).map(esc).join(', ')}</small></span><button data-a="edit">Edit</button>${clips[k]?'<button data-a="play">Play</button>':''}<button data-a="rec">Record</button><label class="file">Add file<input type="file" id="f_${k}" accept="audio/*,video/mp4,video/webm,.m4a,.mp3,.wav,.ogg"></label></div>`},ids=Object.keys(X).filter(i=>!X[i][3]);
 $('rows').innerHTML='<h3>Phrases</h3>'+ids.filter(i=>i!='song').map(row).join('')+'<h3>Your song</h3>'+row('song')}
// every clip becomes a short trimmed WAV, so it plays on iPhone and Android alike
async function toWav(blob,max=6){ac=ac||new AudioContext();const b=await ac.decodeAudioData(await blob.arrayBuffer()),R=16000,off=new OfflineAudioContext(1,Math.ceil(Math.min(b.duration,30)*R),R),s=off.createBufferSource();s.buffer=b;s.connect(off.destination);s.start();
 const d=(await off.startRendering()).getChannelData(0);let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v));if(pk<.005)throw Error('silent');
 let a=0,z=d.length-1;while(Math.abs(d[a])<pk*.06)a++;while(Math.abs(d[z])<pk*.06)z--;a=Math.max(0,a-1200);z=Math.min(d.length,z+2400,a+max*R);
 const u=new DataView(new ArrayBuffer(44+(z-a)*2)),t=(o,x)=>[...x].forEach((c,i)=>u.setUint8(o+i,c.charCodeAt(0)));
 t(0,'RIFF');u.setUint32(4,36+(z-a)*2,true);t(8,'WAVEfmt ');u.setUint32(16,16,true);u.setUint16(20,1,true);u.setUint16(22,1,true);u.setUint32(24,R,true);u.setUint32(28,R*2,true);u.setUint16(32,2,true);u.setUint16(34,16,true);t(36,'data');u.setUint32(40,(z-a)*2,true);
 for(let i=a;i<z;i++)u.setInt16(44+(i-a)*2,Math.max(-1,Math.min(1,d[i]*.9/pk))*32767,true);
 return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([u.buffer],{type:'audio/wav'}))})}
const called=k=>text[base(k)]||X[base(k).slice(3)][0];
async function save(k,blob){msg('Saving…');let wav;try{wav=await toWav(blob,/_song/.test(k)?25:6)}catch(e){return msg(e.message=='silent'?'That recording was silent. Please try again.':'That file could not be read as sound. Try an MP3, M4A or WAV.')}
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
 const parts=[];rec.ondataavailable=x=>parts.push(x.data);const lim=setTimeout(()=>rec?.stop(),/_song/.test(id)?25000:6000);
 rec.onstop=()=>{clearTimeout(lim);st.getTracks().forEach(t=>t.stop());const type=rec.mimeType;rec=null;b.className='';b.textContent='Record';save(id,new Blob(parts,{type}))};
 rec.start();b.className='live';b.textContent='Stop';msg('Recording. Say it now.')};
// move voices and spelling fixes between a family's own devices as one file; nothing is uploaded, and the child's name is not included
$('send').onclick=async()=>{const items={...clips};for(const k in ORIG)if(text[k]!=ORIG[k])items['t_'+k]=text[k];if(!Object.keys(items).length)return msg('There is nothing to send yet. Record a phrase first.');
 const f=new File([JSON.stringify({app:'kind-hands',items})],'kind-hands-voices.txt',{type:'text/plain'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});msg('Voices sent. On the other device, tap Get voices and pick the file.');return}catch(e){if(e.name=='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);msg('Saved as kind-hands-voices.txt in your downloads.')};
$('get').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(d.app!='kind-hands')throw 0}catch{return msg('That is not a Kind hands voices file. Look for kind-hands-voices.txt.')}
 let n=0,bad=0;for(const [k,v] of Object.entries(d.items||{})){if(!take(k,v))continue;n++;try{await keep(k,v)}catch{bad++}}rows();msg(bad?'Some items play now but could not be saved. Please try again.':n+' items added to this device.')};
menu();
(async()=>{try{const s=await store('readonly'),k=await ask(s.getAllKeys()),v=await ask((await store('readonly')).getAll());k.forEach((id,i)=>{if(!clips[id])take(id,v[i])});if(!$('panel').hidden&&!rec&&!editing)rows()}catch{msg('Saved recordings could not load. Close the app and open it again.')}})();
navigator.serviceWorker?.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active?.postMessage('fill')).catch(()=>{});
}
