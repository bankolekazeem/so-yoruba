{
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- words: [English, Yoruba, note for parents] ----------
const X={
stop:['Stop!','Dúró!','to pause'],in:['Breathe in','Mí sínú','smell the flower'],out:['Breathe out','Mí síta','blow the candle'],
gentle:['Gently','Jẹ́jẹ́','soft hands'],help:['Please help me','Ẹ jọ̀ọ́, ẹ ràn mí lọ́wọ́','ask a grown up'],no:["No, I don't want that",'Rárá, mi ò fẹ́','use words, not hands'],
fault:["Sorry, that was me",'Ẹ má bínú','to apologize'],comfort:["Sorry you're hurt",'Ẹ pẹ̀lẹ́','to comfort'],thanks:['Thank you','Ẹ ṣé','to thank'],kare:['Well done!','Káre!','the cheer'],
s_toy:['My friend took my toy!','','story 1'],s_wild:["I'm so excited!",'','story 2'],s_blocks:['Oh no, the blocks fell!','','story 3']};
const LG=['en','yo'],ORIG={};for(const k in X)LG.forEach((l,i)=>ORIG[l+'_'+k]=X[k][i]);
const text={...ORIG};
// ---------- drawing ----------
const P=(d,f,s='')=>`<path d="${d}" fill="${f}" ${s}/>`,L=(d,c,w)=>P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`),O=(x,y,a,b,f,s='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`;
const K='#171b45',eye=(x,y,r=4.5)=>O(x,y,r,r,K)+O(x+1.4,y-1.4,r/3,r/3,'#fff');
const FACE={
happy:eye(40,46)+eye(60,46)+P('M38 57Q50 61 62 57Q60 70 50 70T38 57Z','#7d1f2e')+P('M41 59Q50 62 59 59L58 62Q50 64 42 62Z','#fff'),
calm:L('M35 47Q40 51 45 47M55 47Q60 51 65 47',K,2.8)+L('M43 61Q50 66 57 61','#7d1f2e',3),
sad:eye(40,47)+eye(60,47)+L('M34 38L44 35M66 38L56 35','#2a1710',2.8)+L('M42 65Q50 58 58 65','#7d1f2e',3),
mad:eye(40,48)+eye(60,48)+L('M33 36L45 41M67 36L55 41','#2a1710',3.4)+L('M41 65Q45 60 50 64T59 64','#7d1f2e',3.2),
wild:eye(40,45,5.6)+eye(60,45,5.6)+L('M34 35Q40 31 45 35M55 35Q60 31 66 35','#2a1710',2.6)+P('M36 56Q50 58 64 56Q62 74 50 74T36 56Z','#7d1f2e')+O(50,70,7,3.5,'#f2788a'),
wow:eye(40,46)+eye(60,46)+L('M35 36L44 34M65 36L56 34','#2a1710',2.6)+O(50,64,5,6,'#7d1f2e')};
const HAIR={short:P('M22 44Q20 16 50 16Q80 16 78 44Q74 32 62 31Q50 27 38 31Q26 32 22 44Z','#2a1710'),
puffs:O(22,22,14,14,'#1d120d')+O(78,22,14,14,'#1d120d')+P('M22 44Q20 16 50 16Q80 16 78 44Q70 30 50 29Q30 30 22 44Z','#1d120d')+O(30,28,4,4,'#ffc93c')+O(70,28,4,4,'#ffc93c'),
gele:P('M19 38Q6 14 30 6Q48 -8 62 4Q92 0 88 24Q88 34 81 38Q50 22 19 38Z','#b3247a')+L('M24 32Q48 6 84 14M22 26Q38 6 62 6','#e96bb0',3.4)};
// a person standing on 0,0; arms turn around the shoulder: 0 hangs down, positive lifts outward
const person=(id,x,o={})=>{const {s=1.1,skin='#9a5c36',shirt='#2f7be0',hair='short',mood='happy',l=12,r=12,y=268,cls=''}=o,arm=(sd,a)=>`<g transform="translate(${sd=='l'?-19:19} -74) scale(${sd=='l'?-1:1} 1)"><g class="arm ${sd}" style="transform:rotate(${-a}deg)">${L('M0 0V20',shirt,15)+L('M0 21V32',skin,10)+O(0,37,8,8.5,skin)}</g></g>`;
return `<g class="mv" id="${id}" style="transform:translate(${x}px,${y}px)"><g class="body ${cls}"><g transform="scale(${s})">${hair=='gele'?P('M-22 -42H22L29 -4H-29Z','#e58a1f')+L('M-22 -26H22M-25 -14H25','#ffd27a',4):L('M-10 -34V-8M10 -34V-8','#33415c',15)}${O(-12,-3,11,6,'#4a2f20')+O(12,-3,11,6,'#4a2f20')}
${P('M-23 -32Q-26 -84 0 -84T23 -32Q0 -26 -23 -32Z',shirt)}<rect x="-7" y="-92" width="14" height="13" rx="5" fill="#0002"/>
<g transform="translate(-50 -160)">${O(22,50,5,7,skin)+O(78,50,5,7,skin)+O(50,48,28,28,skin)+HAIR[hair]}<g class="face">${FACE[mood]}</g></g>${arm('l',l)+arm('r',r)}</g></g></g>`};
const me=(x,o)=>person('me',x,o),pal=(x,o)=>person('pal',x,{shirt:'#ff7a45',skin:'#6f4022',hair:'puffs',...o}),adult=(x,o)=>person('adult',x,{s:1.45,shirt:'#b3247a',skin:'#84502f',hair:'gele',...o});
const ijapa=(x,s=.95,cls='')=>`<g class="mv" id="ijapa" style="transform:translate(${x}px,268px)"><g class="body ${cls}"><g transform="scale(${s}) translate(-50 -91)">${P('M80 74L95 78L80 82Z','#7fb04a')}<rect x="30" y="72" width="13" height="19" rx="6" fill="#7fb04a"/><rect x="62" y="72" width="13" height="19" rx="6" fill="#7fb04a"/>${P('M28 74Q18 78 12 72Q4 62 10 50Q18 40 27 48Q32 56 32 66Z','#97c95c')+P('M24 76Q24 28 56 28Q88 28 88 76Q56 84 24 76Z','#8a5a2b')+P('M56 34L70 44L66 60H46L42 44Z','#c98d46')+P('M38 47L42 63L30 70Q30 56 38 47ZM74 47L70 63L82 70Q82 56 74 47ZM46 65H66L70 76Q56 79 42 76Z','#b0763a')+L('M10 65Q14 69 19 66',K,2.4)+eye(17,55,3.8)}</g></g></g>`;
const at=(id,x,y,art)=>`<g class="mv" id="${id}" style="transform:translate(${x}px,${y}px)">${art}</g>`;
const car=(x,y=258)=>at('car',x,y,P('M-26 0Q-28 -14 -14 -15L-7 -27H10L18 -15Q28 -14 26 0Z','#d3222a')+P('M-3 -23H8L13 -15H-8Z','#cdefff')+O(-14,1,7.5,7.5,K)+O(14,1,7.5,7.5,K)+O(-14,1,3,3,'#fff')+O(14,1,3,3,'#fff'));
const ball=(x,y=252)=>at('ball',x,y,O(0,0,16,16,'#ffc93c')+P('M-16 0Q0 -9 16 0Q0 9 -16 0Z','#e8452f'));
const BC=['#e8452f','#2f7be0','#ffc93c','#2f9a44'],TOWER=[0,1,2,3].map(i=>[0,-15-i*30,0]),FALL=[[-6,-15,0],[-42,-15,16],[34,-15,-22],[66,-15,40]];
const blocks=(x,down)=>`<g transform="translate(${x} 268)">${(down?FALL:TOWER).map((b,i)=>`<g class="mv blk" style="transform:translate(${b[0]}px,${b[1]}px) rotate(${b[2]}deg)"><rect x="-15" y="-15" width="30" height="30" rx="5" fill="${BC[i]}"/>${O(0,0,6,6,'#fff9')}</g>`).join('')}</g>`;
const room='<rect width="400" height="300" fill="#bfe6ff"/>'+P('M0 232Q100 214 200 228T400 224V300H0Z','#8fce7c')+O(348,46,24,24,'#ffe680')+P('M38 60Q40 44 56 48Q66 34 80 48Q96 46 94 62Q66 68 38 60Z','#fff')+P('M206 40Q210 28 222 32Q232 22 242 33Q254 32 252 44Q230 49 206 40Z','#fff');
const svg=a=>`<svg viewBox="0 0 400 300" aria-hidden="true">${room+a}</svg>`;
// ---------- the three stories ----------
const UP=128;
const STORY={
toy:{name:'My toy!',line:'s_toy',hands:true,
 pic:()=>me(120,{mood:'mad'})+pal(285,{l:60})+car(218,192),
 set:()=>ijapa(56,.8)+me(150,{mood:'happy',r:40})+pal(318,{mood:'happy'})+car(212),
 act:()=>{to('pal',290);arm('pal','l',62);to('car',226,190);later(700,()=>{face('me','mad');arm('me','l',UP);arm('me','r',UP);to('car',334,190);arm('pal','l',12);arm('pal','r',62);to('pal',300)})},
 real:'Practice together: hold out a flat hand, turn away and say “{no}”.',
 picks:[
 {say:'help',pic:()=>me(140,{r:70})+adult(265,{l:35}),end:()=>{draw(me(120,{mood:'calm',r:70})+pal(330)+car(362,190)+adult(480));say('help');later(1700,()=>{to('adult',244);to('pal',352);face('me','happy')});later(3200,()=>{to('car',166);arm('me','r',30)});later(4300,()=>{party();return say('thanks')});return 6600}},
 {say:'no',pic:()=>me(210,{r:88,mood:'calm'})+pal(330,{mood:'wow'})+ijapa(80,.9),end:()=>{draw(me(200,{mood:'calm',r:88})+pal(330,{mood:'wow'})+car(362,190)+ijapa(60)+ball(108));say('no');later(2300,()=>{arm('me','r',12);to('me',176);face('me','happy');arm('me','l',35)});later(3300,()=>{to('ball',140,236);hop('ijapa');party()});return 5600}}]},
wild:{name:'So excited!',line:'s_wild',hands:true,
 pic:()=>me(130,{mood:'wild',l:UP,r:UP})+pal(290,{mood:'wow'}),
 set:()=>ijapa(60,.8)+me(165,{mood:'wild',l:UP,r:UP,cls:'hop'})+pal(300),
 act:()=>later(1500,()=>{face('pal','wow');to('pal',330);arm('pal','l',50);arm('pal','r',50)}),
 real:'Give someone at home a soft, slow high five and say “{gentle}”.',
 picks:[
 {say:'gentle',pic:()=>me(145,{r:105})+pal(255,{l:105}),end:()=>{draw(ijapa(56,.8)+me(130)+pal(310));later(500,()=>{to('me',160);to('pal',264);arm('me','r',104);arm('pal','l',104)});later(1500,()=>{party();return say('gentle')});return 4800}},
 {say:'gentle',pic:()=>me(150,{r:52,mood:'calm'})+ijapa(238,1.25),end:()=>{draw(me(90)+ijapa(220,1.2)+pal(340));later(500,()=>{to('me',142);arm('me','r',50);face('me','calm')});later(1500,()=>say('gentle'));later(2600,()=>{hop('ijapa');party()});return 5000}}]},
blocks:{name:'Oops, the blocks!',line:'s_blocks',hands:false,
 pic:()=>me(90,{mood:'wow'})+blocks(200,true)+pal(320,{mood:'sad'}),
 set:()=>me(70)+blocks(205)+pal(318),
 act:()=>{to('me',142);later(1000,()=>{stack(FALL);face('me','wow');face('pal','sad');arm('me','l',50);arm('me','r',50)});later(2300,()=>{face('me','sad');to('me',112);arm('me','l',12);arm('me','r',12)})},
 real:'Build a tower together. When it falls, breathe and build it again.',
 picks:[
 {say:'fault',pic:()=>me(140,{mood:'sad',l:-14,r:-14})+pal(270),end:()=>{draw(me(105,{mood:'sad',l:-14,r:-14})+blocks(200,true)+pal(322,{mood:'sad'}));say('fault');later(1900,()=>{face('pal','happy');face('me','happy');arm('me','r',50);arm('pal','l',50);stack(TOWER)});later(3300,()=>party());return 5400}},
 {say:'comfort',pic:()=>me(160,{r:70,mood:'calm'})+pal(240,{mood:'calm'}),end:()=>{draw(blocks(110,true)+pal(300,{mood:'sad'})+me(60,{mood:'sad'}));to('me',222);arm('me','r',62);later(1100,()=>say('comfort'));later(2700,()=>{face('pal','happy');face('me','happy');stack(TOWER)});later(4000,()=>{party();return say('thanks')});return 6200}}]}};
// ---------- saved recordings, in this game's own storage. Never rename it. ----------
const ask=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
let opened;const store=async m=>{opened=opened||(()=>{const q=indexedDB.open('kind-hands',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');return ask(q)})();return (await opened).transaction('clips',m).objectStore('clips')};
const keep=async(k,v)=>{navigator.storage?.persist?.().catch(()=>{});await ask((await store('readwrite')).put(v,k))};
const ls={get:k=>{try{return localStorage.getItem('kh_'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('kh_'+k,v)}catch{}}};
let lang=ls.get('lang')=='yo'?'yo':'en',name=(ls.get('name')||'').slice(0,24),voice='d',clips={},audio=new Audio(),ac,rec=null,asking=false,editing=null,lastVoice='m';
const base=k=>k.replace(/_m$/,''),isClip=v=>typeof v=='string'&&/^data:audio\/wav;base64,[A-Za-z0-9+/=]+$/.test(v);
const take=(k,v)=>{if(typeof v!='string')return false;if(k.startsWith('t_')){if(!(k.slice(2) in ORIG))return false;text[k.slice(2)]=v.slice(0,60)||ORIG[k.slice(2)];return true}if(!(base(k) in ORIG)||!isClip(v))return false;clips[k]=v;return true};
// ---------- sound ----------
function chime(f){try{ac=ac||new AudioContext();ac.resume();f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.13;o.frequency.value=h;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.31)})}catch{}}
const pick=k=>{const a=[k,k+'_m'].filter(x=>clips[x]),c=a.find(x=>(x.endsWith('_m')?'m':'d')!=lastVoice)||a[0];if(c)lastVoice=c.endsWith('_m')?'m':'d';return c};
const play=src=>new Promise(r=>{const x=setTimeout(r,8000),d=()=>{clearTimeout(x);r()};audio.pause();audio.onended=audio.onerror=d;audio.src=src;audio.play().catch(d)});
// show a phrase and play a parent's voice for it, or leave a pause so a parent can say it
const say=id=>{const k=lang+'_'+id,t=text[k];$('line').textContent=t;$('line').lang=lang;const c=pick(k);return c?play(clips[c]):wait(1400)};
// ---------- one thing at a time: every step carries a ticket, and leaving cancels it ----------
let tick=0,again=null,timers=[];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),later=(ms,f)=>{const t=tick;timers.push(setTimeout(()=>t==tick&&f(),ms))};
const halt=()=>{tick++;timers.forEach(clearTimeout);timers=[];audio.pause()};
const step=f=>{halt();again=f;$('picks').hidden=$('real').hidden=$('after').hidden=true;$('line').textContent='';f(tick)};
const draw=a=>{$('stage').hidden=false;$('stage').innerHTML=svg(a)};
const el=id=>$('stage').querySelector('#'+id),to=(id,x,y=268)=>{const e=el(id);if(e)e.style.transform=`translate(${x}px,${id=='car'&&y==268?258:id=='ball'&&y==268?252:y}px)`},arm=(id,s,a)=>{const e=el(id)?.querySelector('.'+s);if(e)e.style.transform=`rotate(${-a}deg)`},face=(id,m)=>{const e=el(id)?.querySelector('.face');if(e)e.innerHTML=FACE[m]},hop=id=>el(id)?.querySelector('.body').classList.add('hop');
const stack=p=>$('stage').querySelectorAll('.blk').forEach((b,i)=>b.style.transform=`translate(${p[i][0]}px,${p[i][1]}px) rotate(${p[i][2]}deg)`);
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function party(){chime([523,659,784]);if(calm())return;const r=$('stage').getBoundingClientRect();for(let i=0;i<24;i++){const d=document.createElement('i');d.className='dot';d.style.cssText=`left:${r.x+r.width/2}px;top:${r.y+r.height/3}px;background:${['#ffc93c','#ff7a45','#fff','#5fe0b0'][i%4]}`;document.body.append(d);const a=i/24*6.28,k=110+Math.random()*120;d.animate([{transform:'none'},{transform:`translate(${Math.cos(a)*k}px,${Math.sin(a)*k}px) scale(0)`}],{duration:1100,easing:'ease-out'}).onfinish=()=>d.remove()}}
// ---------- screens ----------
const flower=(x,y,n,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${L('M0 20V96','#2f9a44',9)+P('M0 74Q26 50 44 66Q28 88 0 80Z','#2f9a44')}${[0,1,2,3,4,5].map(i=>`<g class="pt" transform="rotate(${i*60})" opacity="${i<n?1:.22}">${O(0,-34,17,24,'#f2617a')}</g>`).join('')+O(0,0,18,18,'#ffc93c')}</g>`;
const candle=(x,y,lit,i)=>`<g transform="translate(${x} ${y})"><rect x="-8" y="0" width="16" height="52" rx="4" fill="${BC[i]}"/>${L('M0 0V-7',K,3)}<g class="flame" ${lit?'':'visibility="hidden"'}>${P('M0 -40Q16 -20 0 -7Q-16 -20 0 -40Z','#ff8c1a')+P('M0 -28Q8 -16 0 -8Q-8 -16 0 -28Z','#ffe680')}</g></g>`;
function menu(){halt();again=menu;$('stage').hidden=$('picks').hidden=$('real').hidden=$('after').hidden=$('home').hidden=true;$('parent').hidden=$('menu').hidden=$('title').hidden=false;$('line').textContent=name;$('line').lang='yo';
 $('menu').innerHTML=Object.entries(STORY).map(([k,s])=>`<button class="card" data-go="${k}">${svg(s.pic())}<b>${s.name}</b></button>`).join('')+`<button class="card" data-go="breathe"><svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#cdeee2"/>${flower(130,130,6,1.5)+[0,1].map(i=>candle(255+i*60,170,true,i)).join('')}</svg><b>Breathe</b></button>`}
const enter=()=>{$('menu').hidden=$('parent').hidden=true;$('home').hidden=false;scrollTo(0,0)};
let cur=null;
const story=k=>{cur=k;enter();const s=STORY[k];step(async t=>{draw(s.set());later(700,s.act);await wait(1500);if(t!=tick)return;if(text[lang+'_'+s.line]||pick(lang+'_'+s.line))await say(s.line);await wait(1900);if(t!=tick)return;s.hands?hands(k):step(()=>breathe(()=>choose(k)))})};
// Stop: tap each raised hand to bring it down
const hands=k=>step(t=>{const s=STORY[k];draw((k=='toy'?ijapa(56,.8)+pal(320,{r:62})+car(354,190):ijapa(60,.8)+pal(330,{mood:'wow',l:50,r:50}))+me(k=='toy'?150:165,{mood:k=='toy'?'mad':'wild',l:UP,r:UP}));
 const x=k=='toy'?150:165,up={l:1,r:1};$('stage').firstChild.removeAttribute('aria-hidden');
 $('stage').firstChild.insertAdjacentHTML('beforeend',['l','r'].map(h=>`<g class="ring" data-h="${h}" tabindex="0" role="button" aria-label="Lower the ${h=='l'?'left':'right'} hand"><circle cx="${x+(h=='l'?-53:53)}" cy="161" r="34" fill="#fff" fill-opacity=".01"/><circle class="r" cx="${x+(h=='l'?-53:53)}" cy="161" r="25" fill="none" stroke="#ffc93c" stroke-width="7"/></g>`).join(''));
 say('stop');for(const m of [7000,15000])later(m,()=>say('stop'));
 const low=g=>{const h=g.dataset.h;if(!up[h])return;up[h]=0;g.remove();arm('me',h,12);chime([h=='l'?440:392]);if(!up.l&&!up.r){face('me','calm');halt();later(1300,()=>step(()=>breathe(()=>choose(k))))}};
 $('stage').querySelectorAll('.ring').forEach(g=>{g.onclick=()=>low(g);g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();low(g)}}})});
// Breathe: press the flower to breathe in, let go to blow out a candle. A quick tap works too, so nobody can fail.
function breathe(next){const t=tick;let lit=4,busy=false,held=false;$('stage').hidden=false;
 $('stage').innerHTML=`<button id="blow" aria-label="Breathe with the flower"><svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#cdeee2"/><g id="fl"></g><g id="cd"></g></svg></button>`;
 const pic=(n,s=1.35)=>$('fl').innerHTML=`<g class="${busy?'':'wait'}">${busy?'':`<circle cx="120" cy="125" r="104" fill="none" stroke="#fff" stroke-width="9"/>`}</g>`+flower(120,125,n,s),cds=()=>$('cd').innerHTML=P('M222 222H386V272Q304 284 222 272Z','#fff')+P('M222 222Q242 244 263 224Q284 246 304 224Q325 246 345 224Q366 244 386 222V216H222Z','#f2617a')+[0,1,2,3].map(i=>candle(248+i*37,166,i<lit,i)).join('');
 pic(0);cds();$('line').textContent=text[lang+'_in'];$('line').lang=lang;say('in');for(const m of [9000,19000])later(m,()=>busy||say('in'));
 const go=async()=>{if(busy)return;busy=true;say('in');
  for(let i=1;i<=6;i++){pic(i,1.2+i*.06);await wait(500);if(t!=tick)return}
  for(let i=0;held&&i<20;i++){await wait(100);if(t!=tick)return}
  say('out');const f=$('cd').querySelectorAll('.flame')[lit-1];
  for(let i=5;i>=0;i--){pic(i,1.2+i*.06);f?.setAttribute('transform',`rotate(${i%2?26:38}) scale(${.35+i*.12})`);await wait(500);if(t!=tick)return}
  lit--;cds();chime([660-lit*60]);await wait(500);if(t!=tick)return;busy=false;if(lit)pic(0),$('line').textContent=text[lang+'_in'];else{await wait(500);if(t==tick)next()}};
 const b=$('blow');b.onpointerdown=()=>{held=true;go()};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>held=false;b.onclick=e=>{if(e.detail==0)go()};b.oncontextmenu=e=>e.preventDefault()}
// Choose: both pictures are kind, so both work
const choose=k=>step(async t=>{const s=STORY[k];$('stage').hidden=true;$('picks').hidden=false;$('picks').innerHTML=s.picks.map((p,i)=>`<button class="card" data-p="${i}">${svg(p.pic())}<b lang="${lang}">${esc(text[lang+'_'+p.say])}</b></button>`).join('');
 $('picks').onclick=e=>{const i=e.target.closest('[data-p]')?.dataset.p;if(i)step(()=>{later(s.picks[i].end(),()=>finish(s.real,()=>story(k)))})};
 await wait(500);for(const [i,p] of s.picks.entries()){if(t!=tick)return;const c=$('picks').children[i];c.classList.add('on');if(!i||p.say!=s.picks[0].say)await say(p.say);else await wait(900);c.classList.remove('on')}if(t==tick)$('line').textContent=''});
let redo=null;
const finish=(real,re)=>{redo=re;step(()=>{draw(me(125,{l:UP,r:UP,cls:'sway'})+ijapa(212,.95,'hop')+pal(305,{l:UP,r:UP,cls:'sway'}));party();say('kare');if(name)$('line').textContent+=' '+name;
 $('real').innerHTML=real.replace(/\{(\w+)\}/g,(_,k)=>`<b lang="${lang}">${esc(text[lang+'_'+k])}</b>`);$('real').hidden=$('after').hidden=false})};
const justBreathe=()=>{enter();step(()=>breathe(()=>finish('Do it off the screen too: smell a pretend flower, then blow out your fingers like candles.',justBreathe)))};
$('menu').onclick=e=>{const k=e.target.closest('[data-go]')?.dataset.go;if(k){chime([523]);k=='breathe'?justBreathe():story(k)}};
$('home').onclick=$('out').onclick=menu;$('again').onclick=()=>redo?.();
addEventListener('visibilitychange',()=>{if(document.hidden){halt();rec?.stop()}else if($('panel').hidden)again==menu?menu():again&&step(again)});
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
  if(editing==k0)return `<div class="row ed" data-id="${k}"><input id="ed" maxlength="60" lang="${lang}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Words for ${esc(X[id][0])}" value="${esc(t)}">${lang=='yo'?`<div>${['ẹ','ọ','ṣ','\u0301','\u0300'].map(c=>`<button data-c="${c}">${c=='\u0301'?'High tone ´':c=='\u0300'?'Low tone `':c}</button>`).join('')}</div>`:''}<div><button data-a="ok" class="main">Save</button><button data-a="no">Cancel</button><button data-a="orig">Use original</button></div></div>`;
  return `<div class="row" data-id="${k}"><span><b lang="${lang}">${t?esc(t):'Add your own words'}</b><small>${[other,X[id][2],who].filter(Boolean).map(esc).join(', ')}</small></span><button data-a="edit">Edit</button>${clips[k]?'<button data-a="play">Play</button>':''}<button data-a="rec">Record</button><label class="file">Add file<input type="file" id="f_${k}" accept="audio/*,video/mp4,video/webm,.m4a,.mp3,.wav,.ogg"></label></div>`},ids=Object.keys(X);
 $('rows').innerHTML='<h3>Phrases</h3>'+ids.filter(i=>!i.startsWith('s_')).map(row).join('')+'<h3>Story lines</h3>'+ids.filter(i=>i.startsWith('s_')).map(row).join('')}
// every clip becomes a short trimmed WAV, so it plays on iPhone and Android alike
async function toWav(blob){ac=ac||new AudioContext();const b=await ac.decodeAudioData(await blob.arrayBuffer()),R=16000,off=new OfflineAudioContext(1,Math.ceil(Math.min(b.duration,20)*R),R),s=off.createBufferSource();s.buffer=b;s.connect(off.destination);s.start();
 const d=(await off.startRendering()).getChannelData(0);let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v));if(pk<.005)throw Error('silent');
 let a=0,z=d.length-1;while(Math.abs(d[a])<pk*.06)a++;while(Math.abs(d[z])<pk*.06)z--;a=Math.max(0,a-1200);z=Math.min(d.length,z+2400,a+6*R);
 const u=new DataView(new ArrayBuffer(44+(z-a)*2)),t=(o,x)=>[...x].forEach((c,i)=>u.setUint8(o+i,c.charCodeAt(0)));
 t(0,'RIFF');u.setUint32(4,36+(z-a)*2,true);t(8,'WAVEfmt ');u.setUint32(16,16,true);u.setUint16(20,1,true);u.setUint16(22,1,true);u.setUint32(24,R,true);u.setUint32(28,R*2,true);u.setUint16(32,2,true);u.setUint16(34,16,true);t(36,'data');u.setUint32(40,(z-a)*2,true);
 for(let i=a;i<z;i++)u.setInt16(44+(i-a)*2,Math.max(-1,Math.min(1,d[i]*.9/pk))*32767,true);
 return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([u.buffer],{type:'audio/wav'}))})}
const called=k=>text[base(k)]||X[base(k).slice(3)][0];
async function save(k,blob){msg('Saving…');let wav;try{wav=await toWav(blob)}catch(e){return msg(e.message=='silent'?'That recording was silent. Please try again.':'That file could not be read as sound. Try an MP3, M4A or WAV.')}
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
