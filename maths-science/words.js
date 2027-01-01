// ---------- words, and the recordings parents make of them ----------
// [English, Yoruba, which game]. The game is in English for now. The Yoruba that Kazeem checked stays here, with any
// recordings already made in it, for the day it is switched on again.
const X={
n1:['one','ení','Counting'],n2:['two','èjì','Counting'],n3:['three','ẹ̀ta','Counting'],n4:['four','ẹ̀rin','Counting'],n5:['five','àrún','Counting'],
o1:['one orange','ọsàn kan','Fruit feast'],o2:['two oranges','ọsàn méjì','Fruit feast'],o3:['three oranges','ọsàn mẹ́ta','Fruit feast'],o4:['four oranges','ọsàn mẹ́rin','Fruit feast'],o5:['five oranges','ọsàn márùn-ún','Fruit feast'],
float:['It floats','Ó léfòó','Splash'],sink:['It sinks','Ó rì','Splash'],why_f:['It is light for its size','','Splash'],why_s:['It is heavy for its size','','Splash'],
high:['Higher goes farther!','','Zoom'],low:['Lower goes near!','','Zoom'],
found:['I see you!','','Night light'],dark:['Who is hiding?','','Night light'],
red:['red','','Paint pots'],yellow:['yellow','','Paint pots'],blue:['blue','','Paint pots'],white:['white','','Paint pots'],orange:['orange','','Paint pots'],green:['green','','Paint pots'],purple:['purple','','Paint pots'],pink:['pink','','Paint pots'],cream:['light yellow','','Paint pots'],sky:['light blue','','Paint pots'],
tri:['triangle','','Rocket'],square:['square','','Rocket'],circle:['circle','','Rocket'],star:['star','','Rocket'],go:['Blast off!','','Rocket'],
egg:['Tap, tap, tap!','','Every game'],kare:['Well done!','Káre!','Every game'],
walk:["Help the ant walk across!",'','Caterpillars'],fits:["It fits!",'','Caterpillars'],long:["Too long! Tap to make it shorter.",'','Caterpillars'],caterpillar:["caterpillar",'','Caterpillars'],butterfly:["butterfly",'','Caterpillars'],ant:["ant",'','Caterpillars'],j11:["One and one make two.",'','Caterpillars'],j12:["One and two make three.",'','Caterpillars'],j13:["One and three make four.",'','Caterpillars'],j14:["One and four make five.",'','Caterpillars'],j21:["Two and one make three.",'','Caterpillars'],j22:["Two and two make four.",'','Caterpillars'],j23:["Two and three make five.",'','Caterpillars'],j31:["Three and one make four.",'','Caterpillars'],j32:["Three and two make five.",'','Caterpillars'],j41:["Four and one make five.",'','Caterpillars'],
plant:["Plant the seeds.",'','Garden'],rain:["Seeds need water.",'','Garden'],sunny:["Plants need sun.",'','Garden'],grow:["Look! It is growing!",'','Garden'],pull:["Pull!",'','Garden'],more:["New seeds!",'','Garden'],seed:["seed",'','Garden'],carrot:["carrot",'','Garden'],radish:["radish",'','Garden'],sunflower:["sunflower",'','Garden'],daisy:["daisy",'','Garden'],strawberry:["strawberry",'','Garden'],tomato:["tomato",'','Garden'],bee:["bee",'','Garden'],
next:["What comes next?",'','Marching band'],band:["Here comes the band!",'','Marching band'],drum:["drum",'','Marching band'],bell:["bell",'','Marching band'],shaker:["shaker",'','Marching band'],horn:["horn",'','Marching band'],
build:["Build it up high!",'','Tall tower'],taller:["Taller!",'','Tall tower'],wobble:["Whoops! Try the middle.",'','Tall tower'],reach:["You reached the star!",'','Tall tower'],crash:["Now knock it down!",'','Tall tower'],block:["block",'','Tall tower'],
sauce:["Spread the sauce.",'','Pizza'],sprinkle:["Sprinkle the cheese.",'','Pizza'],top:["Now the toppings.",'','Pizza'],bake:["Into the oven!",'','Pizza'],melt:["It is hot! The cheese melted.",'','Pizza'],half:["Cut it in half.",'','Pizza'],quarter:["Cut it again.",'','Pizza'],share:["Share it. One each.",'','Pizza'],yum:["Yum!",'','Pizza'],cheese:["cheese",'','Pizza'],mushroom:["mushroom",'','Pizza'],pepper:["pepper",'','Pizza'],
sleepy:["Who is sleepy?",'','Bedtime'],b_big:["A great big bed.",'','Bedtime'],b_mid:["The middle bed.",'','Bedtime'],b_small:["The little bed.",'','Bedtime'],nite:["Good night!",'','Bedtime'],sleep:["Sleep well.",'','Bedtime'],
// names of things, said when the child touches them
p_fruit:['Fruit feast','','Places'],p_splash:['Splash!','','Places'],p_zoom:['Zoom!','','Places'],p_night:['Night light','','Places'],p_paint:['Paint pots','','Places'],p_rocket:['Rocket','','Places'],p_cater:["Caterpillars",'','Places'],p_garden:["Garden",'','Places'],p_band:["Marching band",'','Places'],p_tower:["Tall tower",'','Places'],p_pizza:["Pizza",'','Places'],p_bed:["Bedtime",'','Places'],
apple:['apple','','Fruit'],mango:['mango','','Fruit'],banana:['banana','','Fruit'],
leaf:['leaf','','Things in the water'],log:['log','','Things in the water'],ball:['ball','','Things in the water'],feather:['feather','','Things in the water'],boat:['boat','','Things in the water'],stone:['stone','','Things in the water'],spoon:['spoon','','Things in the water'],key:['key','','Things in the water'],coin:['coin','','Things in the water'],shell:['shell','','Things in the water'],marble:['marble','','Things in the water'],
hello:['Hello!','','Friends'],ijapa:['tortoise','','Friends'],rabbit:['rabbit','','Friends'],monkey:['monkey','','Friends'],elephant:['elephant','','Friends'],lion:['lion','','Friends'],cat:['cat','','Friends'],dog:['dog','','Friends'],goat:['goat','','Friends'],duck:['duck','','Friends'],crab:['crab','','Friends'],fish:['fish','','Friends'],worm:['worm','','Friends'],alien:['alien','','Friends'],
chick:['chick','','Babies'],duckling:['duckling','','Babies'],turtle:['turtle','','Babies'],croc:['crocodile','','Babies'],owl:['owl','','Babies'],parrot:['parrot','','Babies'],snake:['snake','','Babies'],ostrich:['ostrich','','Babies'],lizard:['lizard','','Babies'],penguin:['penguin','','Babies'],peacock:['peacock','','Babies'],dino:['dinosaur','','Babies'],
sun:['sun','','All around'],cloud:['cloud','','All around'],rainbow:['rainbow','','All around'],moon:['moon','','All around'],tree:['tree','','All around'],basket:['basket','','All around'],bowl:['bowl','','All around'],balloon:['balloon','','All around'],slide:['slide','','All around'],tramp:['trampoline','','All around'],mud:['mud','','All around'],hay:['hay','','All around']};
const LG=['en','yo'],ORIG={};for(const k in X)LG.forEach((l,i)=>ORIG[l+'_'+k]=X[k][i]);
const text={...ORIG},lang='en';
// saved in this game's own storage. Never rename it.
const ask=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
let opened;const store=async m=>{opened=opened||(()=>{const q=indexedDB.open('maths-science',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');return ask(q)})();return (await opened).transaction('clips',m).objectStore('clips')};
const keep=async(k,v)=>{navigator.storage?.persist?.().catch(()=>{});await ask((await store('readwrite')).put(v,k))};
const ls={get:k=>{try{return localStorage.getItem('ms_'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('ms_'+k,v)}catch{}}};

let most=ls.get('top')=='5'?5:3,voice='d',clips={},rec=null,asking=false,editing=null,lastVoice='m';const voiceEl=new Audio();
const base=k=>k.replace(/_m$/,''),isClip=v=>typeof v=='string'&&/^data:audio\/wav;base64,[A-Za-z0-9+/=]+$/.test(v);
const take=(k,v)=>{if(typeof v!='string')return false;if(k.startsWith('t_')){if(!(k.slice(2) in ORIG))return false;text[k.slice(2)]=v.slice(0,60)||ORIG[k.slice(2)];return true}if(!(base(k) in ORIG)||!isClip(v))return false;clips[k]=v;return true};

const pick=k=>{const a=[k,k+'_m'].filter(x=>clips[x]),c=a.find(x=>(x.endsWith('_m')?'m':'d')!=lastVoice)||a[0];if(c)lastVoice=c.endsWith('_m')?'m':'d';return c};
// the ready-made English voice: American, British or off. A parent's own recording is always used first
let accent=['us','gb','off'].includes(ls.get('voice'))?ls.get('voice'):'us';const heard=new Map();
const loadVoice=()=>{if(accent=='off'||window.SPOKEN?.[accent]||$('v_'+accent))return;const t=document.createElement('script');t.id='v_'+accent;t.src='voice-'+accent+'.js';t.onerror=()=>t.remove();document.body.append(t)};
// a changed word in the parents' page no longer matches the ready-made clip, so that clip is left out
const ready=id=>accent!='off'&&text['en_'+id]==ORIG['en_'+id]&&window.SPOKEN?.[accent]?.[id];
// only one voice at a time. A new one cuts off the one before it, and whoever waited for that one carries on
let cut=null;const turn=(max,begin)=>new Promise(r=>{cut?.();let stop;const x=setTimeout(()=>d(),max),d=()=>{clearTimeout(x);if(cut==d){cut=null;duck(false)}stop?.();r()};cut=d;duck(true);begin(d,f=>stop=f)});
const play=(src,max=8000)=>turn(max,d=>{voiceEl.pause();voiceEl.onended=voiceEl.onerror=()=>cut==d&&d();voiceEl.src=src;voiceEl.play().catch(d)});
const playReady=id=>turn(4000,async(d,onStop)=>{try{const k=accent+id;let b=heard.get(k);if(!b){const s=atob(SPOKEN[accent][id]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);b=await ac.decodeAudioData(u.buffer);heard.set(k,b)}if(cut!=d)return;const n=ac.createBufferSource();n.buffer=b;n.connect(out);n.onended=()=>cut==d&&d();onStop(()=>{try{n.stop()}catch{}});n.start()}catch{d()}});
// say a word in the best voice there is. Gives back nothing when there is none
const speak=id=>{const q=pick(lang+'_'+id);return q?play(clips[q]):ready(id)&&ac?playReady(id):null};
// show the words and say them, or leave a pause so a parent can say them.
// If the child leaves the game in the meantime, whatever was waiting simply never happens
let lineN=0,naming=null;const say0=keep=>{lineN++;$('line').textContent='';if(keep&&naming)return;naming=null;voiceEl.pause();cut?.()};
const show=(id,s,n)=>{const l=$('line');l.textContent=text[lang+'_'+id];l.classList.remove('in');void l.offsetWidth;l.classList.add('in');later(s,()=>{if(n==lineN&&!cut)l.textContent=''})};
const say=(id,gap=1)=>{const s=S,n=++lineN,now=()=>{show(id,Math.max(2.6,gap+.8),n);const v=speak(id);return v?new Promise(r=>v.then(()=>{if(S!=s)return;later(.9,()=>{if(n==lineN)$('line').textContent=''});r()})):sleep(gap)};
 // the name of something just touched is finished first: "apple", then "one"
 return naming?new Promise(r=>naming.then(()=>{if(S==s)n==lineN?now().then(r):r()})):now()};
// the name of what the child touched. It never talks over the game itself, but a newer touch replaces an older one. True when a voice says it
const name=(id,quiet)=>{if(cut&&!naming)return false;const n=++lineN,s=S;if(!quiet)show(id,1.8,n);const v=speak(id);naming=v;v?.then(()=>{if(naming==v)naming=null;if(S==s&&n==lineN)later(.7,()=>{if(n==lineN)$('line').textContent=''})});return !!v};
