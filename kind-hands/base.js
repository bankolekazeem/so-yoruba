// Kind hands, part 1: words, saved recordings and sound
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- words: [English, Yoruba, note for parents, group]. Group 1 is not used right now, 2 is what the voice says to help, 3 is the name of a thing ----------
// words that are not used right now stay in the list, so recordings already made for them are never lost
const X={
stop:['Stop!','Dúró!','the drum party'],gentle:['Gently','Jẹ́jẹ́','washing and hugging'],in:['Breathe in','Mí sínú','the balloon ride'],out:['Breathe out','Mí síta','the balloon ride'],
thanks:['Thank you','Ẹ ṣé','sharing food'],fault:["Sorry, that was me",'Ẹ má bínú','the fallen tower'],comfort:["Sorry you're hurt",'Ẹ pẹ̀lẹ́','helping someone who is hurt'],kare:['Well done!','Káre!','the cheer'],
song:['','','played at the party, up to 25 seconds'],
help:['Please help me','Ẹ jọ̀ọ́, ẹ ràn mí lọ́wọ́','',1],no:["No, I don't want that",'Rárá, mi ò fẹ́','',1],s_toy:['My friend took my toy!','','',1],s_wild:["I'm so excited!",'','',1],s_blocks:['Oh no, the blocks fell!','','',1]};
const LINES={who:'Who needs help?',wash:"Let's wash off the mud",rinse:'Now rinse the bubbles',clean:'All clean!',play:'Play the drums!',dance:'Dance!',stars:'Touch the stars',cut:'Cut it so everyone gets some',share:'Share it with everyone',guest:'Look, another friend!',fell:'Oh no, it fell down!',sorry:"Let's say sorry",build:"Let's build it again",wipe:'Wipe it clean',pull:'Pull it out',ice:'Cold ice helps',bless:'Bless you!',tea:'Some warm tea',bandage:'Put on a bandage',hug:'A gentle hug',better:'All better!',party:"Let's go to the party!",open:'Open the present',sleepy:'Time for bed',blanket:'Pull up the blanket',lamp:'Turn off the light',night:'Good night',hello:'Hello!',
// at school
school:"Let's go to school!",byeq:'How shall we say goodbye?',bye:'Bye bye! See you after school!',wave:"Let's wave!",five:'High five!',bighug:'A big hug!',morning:'Good morning! Welcome to school!',
lineup:"Let's line up",step:'Step forward',room:'Give your friend some room',urge:'My hands want to touch!',home:'Hands home!',tummy:'Put your hands on your tummy',waited:'You waited. Well done!',
copy:'Circle time! Copy me!',clap:'Clap, clap, clap!',knees:'Tap your knees!',high:'Hands up high!',
want:'I want that bus!',what:'What can I do?',turn:'Can I have a turn, please?',soon:"Yes, when I'm done",wait:'I can play while I wait',yours:'Your turn!',teacher:'Teacher, can you help us?',turns:"Let's take turns",line1:"Let's wait for a turn on the slide",theirs:"It's my friend's turn",notyet:"Not yet. It's my friend's turn",mine:"Now it's my turn!",waitclap:"Let's clap while we wait",waitcount:"Let's count while we wait",waitsing:"Let's sing while we wait",n1:'One',n2:'Two',n3:'Three',n4:'Four',n5:'Five',swap:'Do you want to swap?',swapyes:"Okay, let's swap!",myturn:'Can I have a turn?',
playtime:'Time to play!',hugq:'Can I have a hug?',yes:'Yes, please!',nothanks:'No, thank you',okay:"That's okay!",playq:'Can I play too?',come:'Yes, come and play!',
// questions for the child, and what comes back after a pause
q_hands:'Where do your hands go?',a_hands:'On your tummy! Hands home!',q_turn:'What can you say when you want a turn?',a_turn:'Good talking! Can I have a turn, please?',q_wait:'What can you do while you wait?',a_wait:'Clap, or count, or sing a song!',q_no:'Your friend says no to a hug. What can you do?',a_no:'Say okay, and give a wave!',q_feel:'How do you feel today?',a_feel:'Thank you for telling me!',
// at home: cooking, feeding and looking after everyone
houseplay:'Come in and play!',cook:'Put some food in the pot',stir:'Stir, stir, stir!',hotpot:"It's hot. Let's wait for it to cook",ready:"It's ready!",hungry:'Can I have some, please?',yum:'Yummy!',spicy:'Hot, hot, hot!',needwater:'Some water, please!',phew:"That's better",handwash:'Now wash your hands',
// the feelings mirror
f_q:'How do you feel?',f_happy:'I feel happy!',f_sad:'I feel sad',f_mad:'I feel mad!',f_scared:'I feel scared',f_tired:'I feel tired',h_happy:"Let's dance!",h_sad:'A hug can help',h_mad:"Hands home. Let's breathe",h_scared:"Let's hold hands",h_tired:"Let's rest",f_ok:'Every feeling is okay',
// the baby and the doctor
crying:'The baby is crying',soft:'Gently, gently',checkup:'Time for a check-up!',listen:"Let's hear your heart",openwide:'Open wide. Say ah!',pinch:'One little pinch. Hands home!',ouch:'Ouch!',brave:'So brave!',sticker:'Pick a sticker',
// the garden
seed:'Plant a seed',waterit:'Give it some water',grow:'It grows while we wait. See you tomorrow!',grown:'Look how it grew!',pickit:'Pick it and share it',
// songs, one clip for each line
s5a:"When I feel mad, here's what I do:",s5b:'Hands home, breathe in, one and two!',s1a:'Hands home, hands home, one, two!',s1b:"Hands on my tummy, that's what I do!",s2a:"Want a turn? Here's what to do:",s2b:'Ask, and wait, and then play too!',s4a:'Waiting, waiting, one, two, three,',s4b:'Soon it will be a turn for me!',s3a:'Stop, stop, hands go low.',s3b:'Breathe in big, and breathe out slow.',s3c:'Soft hands, kind hands, here we go,',s3d:'Kind hands help my friends, you know!'};
const THINGS={goat:'Goat',ijapa:'Tortoise',dog:'Dog',hen:'Hen',chick:'Chick',egg:'Egg',fish:'Fish',frog:'Frog',bird:'Bird',owl:'Owl',mama:'Grandma',friend:'Friend',tree:'Tree',mango:'Mango',flower:'Flowers',sun:'Sun',moon:'Moon',rain:'Rain',rainbow:'Rainbow',cloud:'Cloud',star:'Star',bus:'Bus',shirt:'Shirt',pants:'Pants',kite:'Kite',melon:'Watermelon',cake:'Cake',pie:'Pie',robot:'Robot',castle:'Castle',giraffe:'Giraffe',ball:'Ball',hat:'Hat',shades:'Sunglasses',glasses:'Glasses',phones:'Headphones',crown:'Crown',cape:'Cape',hair:'Hair',drum:'Drum',blocks:'Blocks',slide:'Slide',bell:'Bell',parrot:'Parrot',baby:'Baby',doctor:'Doctor',snail:'Snail',house:'House',bed:'Bed',bath:'Bath',duck:'Duck',light:'Light',sofa:'Sofa',fridge:'Fridge',plantain:'Plantain',pepper:'Pepper',tomato:'Tomato',bread:'Bread',stew:'Stew',water:'Water',radio:'Radio',toilet:'Toilet',mirror:'Mirror'};
// what the voice adds when the same thing is touched a second time
const MORE={w_hello:"I keep my hands to myself!",w_friend:"Friends take turns.",w_mama:"Ask Grandma for a hug!",w_baby:"Babies need gentle hands.",w_dog:"Pet the dog gently.",w_goat:"Goats eat green leaves.",w_ijapa:"Slow and steady. I can wait!",w_hen:"The hen keeps her chicks warm.",w_chick:"Chicks are tiny. Be gentle!",w_egg:"Eggs can break. Be gentle!",w_frog:"Frogs can jump so far!",w_fish:"Fish swim in the water.",w_bird:"Birds sing in the morning.",w_owl:"Owls wake up at night.",w_duck:"Ducks love to splash!",w_snail:"The snail has its own house!",w_doctor:"Doctors help us feel better.",w_tree:"Mangoes grow on this tree.",w_mango:"Mangoes are sweet!",w_flower:"Smell the flowers gently.",w_sun:"The sun keeps us warm.",w_moon:"The moon comes out at night.",w_rain:"Rain helps the flowers grow.",w_rainbow:"So many colors!",w_cloud:"Clouds bring the rain.",w_star:"Stars shine at night.",w_bus:"We sit down on the bus.",w_slide:"One at a time on the slide!",w_ball:"Roll the ball to a friend.",w_robot:"Beep, beep! Hello!",w_castle:"We can build it together.",w_giraffe:"Giraffes are so tall!",w_kite:"The wind lifts the kite.",w_bed:"Sleep helps us grow.",w_bath:"Splash, splash! All clean!",w_toilet:"Flush, then wash your hands.",w_fridge:"It's cold inside!",w_sofa:"We sit on the sofa.",w_light:"On and off!",w_mirror:"Who do you see?",w_water:"Water is good for you.",w_tomato:"Tomatoes are red and juicy.",w_pepper:"Peppers can be hot!",w_bread:"Bread smells so good!",w_plantain:"Plantain is yummy!",w_melon:"Share the watermelon!",w_drum:"We tap drums, not friends."};Object.assign(LINES,MORE);
for(const k in LINES)X[k]=[LINES[k],'','',2];for(const k in THINGS)X[k]=[THINGS[k],'','',3];
// words that are different in British English
const GB={w_rainbow:"So many colours!",bandage:'Put on a plaster',pants:'Trousers',f_mad:'I feel cross!',s5a:"When I feel cross, here's what I do:"};
const LG=['en','yo'],ORIG={};for(const k in X)LG.forEach((l,i)=>ORIG[l+'_'+k]=X[k][i]);
const text={...ORIG};
// ---------- saved recordings, in this game's own storage. Never rename it. ----------
const ask=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
let opened;const store=async m=>{opened=opened||(()=>{const q=indexedDB.open('kind-hands',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');return ask(q)})();return (await opened).transaction('clips',m).objectStore('clips')};
const keep=async(k,v)=>{navigator.storage?.persist?.().catch(()=>{});await ask((await store('readwrite')).put(v,k))};
const ls={get:k=>{try{return localStorage.getItem('kh_'+k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem('kh_'+k,v)}catch{}}};
// English only for now. The Yoruba words and recordings stay saved, and kh_lang keeps the family's choice for when it comes back.
let lang='en',name=(ls.get('name')||'').slice(0,24),voice='d',clips={},ac,rec=null,asking=false,editing=null,lastVoice='m';
const base=k=>k.replace(/_m$/,''),isClip=v=>typeof v=='string'&&/^data:audio\/wav;base64,[A-Za-z0-9+/=]+$/.test(v);
const take=(k,v)=>{if(typeof v!='string')return false;if(k.startsWith('t_')){if(!(k.slice(2) in ORIG))return false;text[k.slice(2)]=v.slice(0,k.endsWith('_song')?200:60)||ORIG[k.slice(2)];return true}if(!(base(k) in ORIG)||!isClip(v))return false;clips[k]=v;return true};
const pick=k=>{const a=[k,k+'_m'].filter(x=>clips[x]),c=a.find(x=>(x.endsWith('_m')?'m':'d')!=lastVoice)||a[0];if(c)lastVoice=c.endsWith('_m')?'m':'d';return c};
// ---------- sound, all made on the device ----------
const session=t=>{try{navigator.audioSession.type=t}catch{}};session('playback') // so an iPhone on silent still plays; parents mode changes it, because the microphone stops under 'playback'
// true while the game rests: then nothing may start the sound again except a touch
let resting=false,touchAt=performance.now();
let out,band,quiet=ls.get('music')=='off';
const AC=()=>{if(!ac)ac=new AudioContext();if(!out){out=ac.createDynamicsCompressor();out.connect(ac.destination);band=ac.createGain();band.gain.value=.55;band.connect(out)}if(ac.state!='running'&&!document.hidden&&!resting)ac.resume().catch(()=>{});return ac};
function tone(f,d=.25,{t=0,to=f,v=.12,w='sine',a=.008,bus}={}){try{const A=AC(),o=A.createOscillator(),q=A.createGain(),s=A.currentTime+Math.max(0,t);o.type=w;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d);q.gain.setValueAtTime(.0001,s);q.gain.exponentialRampToValueAtTime(v,s+a);q.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(q).connect(bus||out);o.start(s);o.stop(s+d+.02)}catch{}}
let hiss;function noise(d=.2,{t=0,f=1200,to=f,v=.12,q=1,bus}={}){try{const A=AC();if(!hiss){hiss=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const c=hiss.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=A.createBufferSource(),b=A.createBiquadFilter(),h=A.createGain(),n=A.currentTime+Math.max(0,t);s.buffer=hiss;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(to,n+d);h.gain.setValueAtTime(.0001,n);h.gain.exponentialRampToValueAtTime(v,n+d*.15);h.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(b).connect(h).connect(bus||out);s.start(n,Math.random());s.stop(n+d+.02)}catch{}}
const rnd=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.random()*a.length|0];
const pluck=(f,t=0,v=.13,bus)=>{tone(f,.5,{t,v,bus});tone(f*3.01,.12,{t,v:v*.3,bus});noise(.02,{t,f:3000,v:v*.3,bus})};
const FX={
tap:()=>tone(620,.08,{to:880,v:.08}),step:()=>noise(.05,{f:420,v:.05}),
drum:(i=1,v=.34)=>{const f=[250,180,120][i];tone(f*1.25,.28,{to:f*.6,v});tone(f*2.3,.06,{v:v*.3,w:'triangle'});noise(.05,{f:1300-i*300,v:v*.4})},
talk:(up=1)=>tone(up?170:280,.24,{to:up?300:160,v:.22}),
boing:()=>tone(170,.38,{to:640,w:'triangle',v:.16}),pop:()=>{noise(.08,{f:1900,v:.3});tone(480,.1,{to:1200,v:.15})},
bubble:()=>tone(rnd(500,900),.09,{to:rnd(1000,1600),v:.05}),plip:()=>tone(rnd(900,1400),.07,{to:600,v:.05}),
munch:()=>[0,.19,.38].forEach(t=>noise(.1,{t,f:rnd(600,900),v:.26})),gulp:()=>tone(330,.2,{to:120,v:.2}),burp:()=>tone(120,.34,{to:70,w:'sawtooth',v:.08}),
snap:()=>{tone(300,.08,{w:'square',v:.06});tone(640,.14,{t:.05,v:.14})},crash:()=>[0,.07,.15,.26,.38].forEach((t,i)=>{tone(260-i*25,.12,{t,w:'square',v:.06});noise(.08,{t,f:500,v:.2})}),
no:()=>tone(240,.25,{to:170,w:'triangle',v:.1}),inn:d=>noise(d,{f:450,to:1600,v:.08}),blow:()=>noise(1.7,{f:1500,to:350,v:.16}),whoosh:()=>noise(.5,{f:400,to:2200,v:.14}),
rub:()=>noise(.09,{f:rnd(2200,3200),v:.05}),water:()=>noise(.16,{f:rnd(1500,2800),v:.06}),splash:()=>{noise(.5,{f:2400,to:500,v:.25});tone(300,.15,{to:700,v:.08})},
chime:(n=3)=>[0,4,7,12,16,19].slice(0,n).forEach((s,i)=>pluck(523*2**(s/12),i*.09,.14)),star:i=>pluck(523*2**([0,2,4,7,9,12,14,16,19,21][i%10]/12),0,.17),
giggle:()=>[0,.1,.2,.3,.42].forEach((t,i)=>tone(rnd(620,760)-i*22,.08,{t,to:900-i*30,w:'triangle',v:.1})),aww:()=>tone(420,.5,{to:250,w:'triangle',v:.09}),wow:()=>tone(330,.45,{to:780,w:'triangle',v:.1}),hmm:()=>tone(300,.3,{to:330,w:'triangle',v:.08}),
goat:()=>{for(let i=0;i<7;i++)tone(rnd(410,440)-i*6,.075,{t:i*.075,w:'sawtooth',v:.055})},hen:()=>[0,.13,.26,.42].forEach((t,i)=>tone(i==3?900:520,.09+(i==3)*.14,{t,to:i==3?600:430,w:'square',v:.035})),chick:()=>[0,.12].forEach(t=>tone(2300,.07,{t,to:3000,v:.05})),dog:()=>[0,.22].forEach(t=>{tone(330,.11,{t,to:160,w:'sawtooth',v:.1});noise(.08,{t,f:700,v:.12})}),frog:()=>[0,.16].forEach(t=>tone(130,.13,{t,to:210,w:'square',v:.05})),bird:()=>[0,.1,.24].forEach(t=>tone(1900,.09,{t,to:2700,v:.05})),
honk:()=>[0,.24].forEach(t=>{tone(392,.2,{t,w:'square',v:.05});tone(494,.2,{t,w:'square',v:.05})}),sneeze:()=>{tone(300,.5,{to:620,w:'triangle',v:.1});noise(.45,{t:.55,f:2600,to:500,v:.45})},
boom:()=>{noise(.6,{f:300,to:90,v:.35});[0,.06,.12,.2].forEach(t=>noise(.06,{t:.12+t,f:4000,v:.09}))},snip:()=>{noise(.06,{f:3500,v:.2});noise(.06,{t:.09,f:2500,v:.2})},zip:()=>tone(300,.3,{to:1300,w:'sawtooth',v:.04}),baby:()=>[0,.42,.84].forEach(t=>{tone(520,.34,{t,to:390,w:'triangle',v:.1});tone(1040,.3,{t,to:800,w:'sine',v:.03})}),yawn:()=>{tone(300,.5,{to:480,w:'triangle',v:.08});tone(480,.9,{t:.5,to:190,w:'triangle',v:.08})},rooster:()=>[[520,.16],[620,.14],[780,.5]].forEach(([f,d],i)=>tone(f,d,{t:i*.17,to:i==2?560:f*1.05,w:'sawtooth',v:.05}))};
// original music: thumb piano, bass, shaker and talking drum. Each place has its own feel.
const N=s=>261.63*2**(s/12),_=null,SONGS={
day:{bpm:104,v:.085,a:[7,_,12,9,7,_,4,_,2,_,4,7,4,_,0,_, 9,_,12,_,14,12,9,_,7,_,4,2,0,_,_,_],b:[12,_,_,14,16,_,14,12,9,_,12,_,7,_,_,_, 4,_,7,_,9,7,4,_,2,_,4,_,0,_,_,_],bass:[0,_,_,0,_,_,7,_,5,_,_,5,_,_,7,_],kick:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0]},
dance:{bpm:118,v:.1,a:[12,_,12,14,_,12,9,_,12,_,7,_,9,_,7,4, 12,_,12,14,_,16,14,_,12,_,9,_,7,_,_,_],b:[16,_,16,14,_,12,14,_,16,_,19,_,16,_,14,12, 9,_,9,12,_,14,12,_,9,_,7,_,12,_,_,_],bass:[0,_,0,_,_,7,_,_,5,_,5,_,_,7,_,7],kick:[1,0,0,1,0,0,1,0,0,0,1,0,1,0,0,0]},
night:{bpm:66,v:.075,a:[7,_,_,4,_,_,2,_,0,_,_,4,_,_,_,_, 9,_,_,7,_,_,4,_,2,_,_,0,_,_,_,_],b:[12,_,_,9,_,_,7,_,4,_,_,7,_,_,_,_, 4,_,_,2,_,_,4,_,0,_,_,_,_,_,_,_],bass:[0,_,_,_,_,_,_,_,5,_,_,_,_,_,_,_],kick:[]}};
let song='',want='',at=0,nx=0,lift=1;
const music=s=>{if(s==want)return;want=s;at=0;nx=0};
setInterval(()=>{const m=SONGS[want];if(!m||quiet||!ac||ac.state!='running'||document.hidden||resting){nx=0;return}if(at%32==0&&performance.now()-touchAt>30000){nx=0;return} // with nobody touching, the tune finishes and waits
 const sp=60/m.bpm/4*(want=='night'?1:1.0);if(!nx||nx<ac.currentTime-.3)nx=ac.currentTime+.06;
 while(nx<ac.currentTime+.18){const t=nx-ac.currentTime,i=at%32,bar=(at>>5)%4,mel=(bar==2?m.b:m.a)[i],B=m.bass[i%16],o={t,bus:band};if(mel!=_)pluck(N(mel),t,m.v*(bar==3&&want=='day'?.6:1),band);if(B!=_)tone(N(B-24),.3,{...o,v:.2,w:'triangle'});
  if(want!='night'){noise(.035,{...o,f:6000,v:i%4==2?.045:.022});if(m.kick[i%16])tone(120,.18,{...o,to:55,v:.25});if(i%16==6||i%16==14)tone(i%16==6?180:270,.2,{...o,to:i%16==6?270:170,v:.09})}
  at++;nx+=sp*(at%2?1.08:.92)}},50);
const duck=v=>{try{band.gain.setTargetAtTime(v,ac.currentTime,.1)}catch{}};
// recordings play through the same sound system as everything else, because an iPhone blocks a separate player that no finger started
let voiceOn=null,voiceN=0,songStop=null;const hush=()=>{songStop?.();voiceN++;const v=voiceOn;voiceOn=null;try{const t=ac.currentTime;v?.g.gain.setTargetAtTime(0,t,.015);v?.s.stop(t+.07)}catch{}}; // a short fade, because a word cut off hard makes a click
const play=(src,max=8000,rate=1)=>new Promise(async r=>{hush();const me=voiceN;let x;const d=()=>{clearTimeout(x);if(me==voiceN){voiceOn=null;duck(.55)}r()};x=setTimeout(d,max);
 try{const A=AC(),b=atob(src.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const q=await A.decodeAudioData(u.buffer);if(me!=voiceN)return d();const s=A.createBufferSource();s.buffer=q;s.playbackRate.value=rate;const g=A.createGain();s.connect(g).connect(A.destination);s.onended=d;voiceOn={s,g};duck(.12);s.start()}catch{d()}});
// ---------- the spoken voice: clear English clips, American or British. A parent's own recording always comes first ----------
let accent=['us','gb','off'].includes(ls.get('voice'))?ls.get('voice'):'us',talk={};
const words=k=>accent=='gb'&&text[k]==ORIG[k]&&k.startsWith('en_')&&GB[k.slice(3)]||text[k];
const loadVoice=async()=>{const a=accent;if(a=='off'||talk[a])return;try{const r=await fetch(`voice-${a}.json`);if(r.ok)talk[a]=await r.json()}catch{}};
// the voice stays quiet for a phrase whose words a parent has changed, because it would say the old words
const spoken=k=>{const q=pick(k);if(q)return clips[q];const v=text[k]==ORIG[k]&&talk[accent]?.[k.slice(3)];return v?'data:audio/mpeg;base64,'+v:null};
// one voice plays every part, so friends sound a little lighter and the teacher and the tortoise a little deeper. A parent's recording is never changed
const RATE={};for(const k of 'soon swapyes yours myturn yes nothanks come'.split(' '))RATE[k]=1.09;for(const k of 'morning lineup copy turns guest'.split(' '))RATE[k]=.95;for(const k in X)if(/^en_[qa]_/.test(k)||/^[qa]_/.test(k))RATE[k.replace('en_','')]=.94;
loadVoice();
