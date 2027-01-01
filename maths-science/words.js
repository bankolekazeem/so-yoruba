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
egg:['Tap, tap, tap!','','Every game'],kare:['Well done!','Káre!','Every game']};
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
// a new clip cuts off the one before it, and whoever waited for that one carries on
let cut=null;const play=(src,max=8000)=>new Promise(r=>{cut?.();const x=setTimeout(()=>d(),max),d=()=>{clearTimeout(x);if(cut==d)cut=null;duck(false);r()};cut=d;voiceEl.pause();voiceEl.onended=voiceEl.onerror=()=>cut==d&&d();voiceEl.src=src;duck(true);voiceEl.play().catch(d)});
// show the words and play a parent's voice for them, or leave a pause so a parent can say them.
// If the child leaves the game in the meantime, whatever was waiting simply never happens
let lineN=0;const say0=()=>{lineN++;voiceEl.pause();cut?.();$('line').textContent=''};
const say=(id,gap=1)=>{const s=S,k=lang+'_'+id,q=pick(k),n=++lineN;$('line').textContent=text[k];$('line').classList.remove('in');void $('line').offsetWidth;$('line').classList.add('in');later(Math.max(2.6,gap+.8),()=>{if(n==lineN&&!cut)$('line').textContent=''});return q?new Promise(r=>play(clips[q]).then(()=>{if(S!=s)return;later(.9,()=>{if(n==lineN)$('line').textContent=''});r()})):sleep(gap)};
