// Stories, part 1: saved recordings and sound
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- saved recordings, in this app's own storage. Never rename it. ----------
const ask=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
let opened;const store=async m=>{opened=opened||(()=>{const q=indexedDB.open('stories',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');return ask(q)})();return (await opened).transaction('clips',m).objectStore('clips')};
const keep=async(k,v)=>{navigator.storage?.persist?.().catch(()=>{});await ask((await store('readwrite')).put(v,k))};
const ls={get:k=>{try{return localStorage.getItem('st_'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('st_'+k,v)}catch{}}};
let clips={},text={},accent=['us','gb','off'].includes(ls.get('voice'))?ls.get('voice'):'us',ac,out,rec=null,asking=false,resting=false,touchAt=performance.now();
// a recording is named language_story_part, and ends in _m when Mom made it
const base=k=>k.replace(/_m$/,''),isClip=v=>typeof v=='string'&&/^data:audio\/wav;base64,[A-Za-z0-9+/=]+$/.test(v);
const known=k=>{const m=/^(yo|en)_([a-z]+)_(\w+)$/.exec(k);return !!m&&!!STORIES[m[2]]?.units.some(u=>u.key==m[3])};
const take=(k,v)=>{if(typeof v!='string')return false;if(k.startsWith('t_')){if(!known(k.slice(2)))return false;text[k.slice(2)]=v.slice(0,400);return true}if(!known(base(k))||!isClip(v))return false;clips[k]=v;return true};
const recorded=k=>clips[k]||clips[k+'_m']||null;
// ---------- sound ----------
const session=t=>{try{navigator.audioSession.type=t}catch{}};session('playback'); // so an iPhone on silent still plays; recording changes it, because the microphone stops under 'playback'
const AC=()=>{if(!ac)ac=new AudioContext();if(!out){out=ac.createDynamicsCompressor();out.connect(ac.destination)}if(ac.state!='running'&&!document.hidden&&!resting)ac.resume().catch(()=>{});return ac};
function tone(f,d=.25,{t=0,to=f,v=.12,w='sine',a=.008,bus}={}){try{const A=AC(),o=A.createOscillator(),q=A.createGain(),s=A.currentTime+Math.max(0,t);o.type=w;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d);q.gain.setValueAtTime(.0001,s);q.gain.exponentialRampToValueAtTime(v,s+a);q.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(q).connect(bus||out);o.start(s);o.stop(s+d+.02)}catch{}}
let hiss;function noise(d=.2,{t=0,f=1200,to=f,v=.12,q=1,bus}={}){try{const A=AC();if(!hiss){hiss=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const c=hiss.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=A.createBufferSource(),b=A.createBiquadFilter(),h=A.createGain(),n=A.currentTime+Math.max(0,t);s.buffer=hiss;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(to,n+d);h.gain.setValueAtTime(.0001,n);h.gain.exponentialRampToValueAtTime(v,n+d*.15);h.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(b).connect(h).connect(bus||out);s.start(n,Math.random());s.stop(n+d+.02)}catch{}}
const rnd=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.random()*a.length|0];
const pluck=(f,t=0,v=.13,bus)=>{tone(f,.5,{t,v,bus});tone(f*3.01,.12,{t,v:v*.3,bus});noise(.02,{t,f:3000,v:v*.3,bus})};
const FX={tap:()=>tone(620,.08,{to:880,v:.06}),page:()=>noise(.28,{f:900,to:2600,v:.06}),step:()=>noise(.05,{f:420,v:.05}),patter:()=>[0,.09,.18,.27,.36,.45].forEach(t=>noise(.035,{t,f:rnd(1300,1900),v:.05})),
snore:()=>{noise(.8,{f:170,to:260,v:.16,q:2});noise(.7,{t:.95,f:900,to:500,v:.035})},
roar:()=>{tone(95,1,{to:62,w:'sawtooth',v:.16,a:.09});tone(143,.9,{to:80,w:'sawtooth',v:.08,a:.09});noise(1,{f:320,to:170,v:.3,q:.8})},
squeak:()=>[0,.13].forEach(t=>tone(1250,.1,{t,to:1750,v:.06})),laugh:()=>[0,.17,.34,.51].forEach((t,i)=>tone(235-i*9,.13,{t,to:180-i*8,w:'triangle',v:.17})),
bird:()=>[0,.1,.24].forEach(t=>tone(1900,.09,{t,to:2700,v:.04})),rustle:()=>[0,.12,.24].forEach(t=>noise(.12,{t,f:3200,v:.05})),hop:()=>tone(330,.16,{to:640,w:'triangle',v:.09}),
tug:()=>{tone(150,.22,{to:110,w:'triangle',v:.15});noise(.2,{f:500,v:.07})},drop:()=>{noise(.4,{f:2200,to:400,v:.13});tone(160,.2,{t:.3,to:80,v:.2})},
nibble:()=>[0,.13,.26].forEach(t=>noise(.06,{t,f:rnd(2400,3000),v:.15,q:3})),snap:()=>{tone(320,.08,{w:'square',v:.05});tone(700,.16,{t:.04,to:900,v:.12})},
chime:(n=4)=>[0,4,7,12,16].slice(0,n).forEach((s,i)=>pluck(523*2**(s/12),i*.1,.12)),end:()=>[0,4,7,12,7,12,16].forEach((s,i)=>pluck(392*2**(s/12),i*.19,.12)),sun:()=>pluck(784,0,.1),pop:()=>tone(520,.1,{to:1100,v:.08})};
// the voice plays through the same sound system as everything else, because an iPhone blocks a separate player that no finger started
let voiceOn=null,voiceN=0;const hush=()=>{voiceN++;const v=voiceOn;voiceOn=null;try{const t=ac.currentTime;v.g.gain.setTargetAtTime(0,t,.015);v.s.stop(t+.07)}catch{}};
const decode=async src=>{const b=atob(src.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return AC().decodeAudioData(u.buffer)};
// started gets the length in seconds. It always ends, even if the sound system never says so
const play=(src,started)=>new Promise(async done=>{hush();const me=voiceN;let x=setTimeout(()=>fin(false),4000);const fin=ok=>{clearTimeout(x);if(me==voiceN)voiceOn=null;done(ok)};
 try{const q=await decode(src);if(me!=voiceN)return fin(false);clearTimeout(x);x=setTimeout(()=>fin(true),q.duration*1000+1500);const A=AC(),s=A.createBufferSource(),g=A.createGain();s.buffer=q;s.connect(g).connect(A.destination);s.onended=()=>fin(true);voiceOn={s,g};started?.(q.duration);s.start()}catch{fin(false)}});
// ---------- the ready-made English voice, American or British ----------
// one file for each story; the lion's came first and keeps its short name
let talk={us:{},gb:{}},loads={};const loadVoice=(id='lion')=>{const a=accent,f=`voice-${a}${id=='lion'?'':'-'+id}.json`;if(a=='off')return Promise.resolve();return loads[f]??=fetch(f).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{Object.assign(talk[a],j)}).catch(()=>{delete loads[f]})};
const line=id=>{const v=talk[accent]?.[id];return v?'data:audio/mpeg;base64,'+v:null};
