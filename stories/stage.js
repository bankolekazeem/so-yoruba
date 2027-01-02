// Stories, part 6: what every story can use to bring its friends to life
const STORIES={};
const talks=p=>p=='mouse'?['mmouth','calm','talk']:[p+'_mouth','calm','talk'];
// one thing that happens while a sentence is heard: who speaks, and what moves
const A=(who,run)=>({who:who&&talks(who),run}),eyes=(p,f)=>look(p=='mouse'?'meyes':p+'_eyes',f),mouthIs=(p,f)=>{const m=p=='mouse'?'mmouth':p+'_mouth';look(m,scene.querySelector(`[data-f="${m}:${f}"]`)?f:'calm')}; // a beak has no laugh
// one recording: its words come from text.js. see is what the parent reads while recording; without it the recording is not needed
const U=(id,key,name,see,...acts)=>({key,need:see?1:undefined,name,see,say:SAY[id][key].map((t,i)=>({id:key+'abcdef'[i],t,...acts[i]}))});
const extras=(id,more=[])=>[...more.map(([k,n])=>U(id,k,n)),U(id,'end','The end'),U(id,'q','Question: '+SAY[id].q[0]),U(id,'yes','Answer: '+SAY[id].yes[0]),U(id,'talk','Last question: '+SAY[id].talk[0])];
const SOUND={hare:'squeak',nap:'snore',mouse:'squeak',bird:'bird',papa:'laugh',mama:'laugh'};
// a friend who is touched laughs and hops
const poke=(p,h=26)=>{const a=parts[p];if(!a||a.busy)return;a.busy=1;const n=p=='mouse'?'meyes':p+'_eyes',was=scene.querySelector(`[data-f^="${n}:"]:not([display])`)?.dataset.f.split(':')[1];FX[SOUND[p]||(/^bird/.test(p)?'bird':'hop')]();if(was&&was!='sleep')look(n,'happy');if(was=='sleep')to(p,{sy:1.04},300).then(()=>to(p,{sy:1},400));else hop(p,h);later(900,()=>{a.busy=0;if(was)look(n,was)})};
const nudge=n=>{FX.pop();wob(n,4,3,80)};
const cheer=(p,h=40,d=0)=>later(d,()=>{eyes(p,'happy');mouthIs(p,'laugh');hop(p,h,380)});
// walk on four legs to a place
const stroll=async(p,v,ms,{speed=6,swing=16,bob=2}={})=>{walk(p,LEGS(p),speed,swing,bob);const steps=Math.round(ms/520);for(let i=0;i<steps;i++)later(i*520,FX.step);await to(p,v,ms,'line');halt(p)};
const dash=async(p,x,ms)=>{FX.patter();walk(p,LEGS(p),24,42,8);await to(p,{x},ms,'line');halt(p)};
// step along upright, with little hops
const trot=async(p,x,ms)=>{const n=Math.max(1,Math.round(ms/260)),a=parts[p].x;for(let i=1;i<=n;i++){to(p,{x:a+(x-a)*i/n},260,'line');FX.step();const y=parts[p].home??=parts[p].y;await to(p,{y:y-13},130,'out');await to(p,{y},130,'in')}};
const dust=(x,y)=>{for(let i=0;i<4;i++)puff(`<circle r="${10+i*3}" fill="#fff" opacity=".7"/>`,x+rnd(-20,20),y-8,{dx:rnd(-50,10),dy:rnd(-50,-10),ms:700})};
const idea=(x,y,c='#ffd23f')=>puff(star(17,c)+'<circle r="5" fill="#fff" opacity=".7"/>',x,y,{dx:rnd(-120,120),dy:-rnd(150,260),r:120,ms:1900});
// ---------- the page where the child helps. jobs() lists what can be touched now, act does one, over says when it is finished. A touch while something moves comes next. ----------
// If nobody helps, a hand points; later, or at bedtime, it happens by itself
const HAND='<g transform="rotate(-18)"><path d="M-9 4C-12 -6 9 -6 8 4L9 34C20 30 40 34 44 46C48 66 40 88 24 92H2C-14 84 -22 66 -32 54C-34 44 -22 42 -16 50L-9 56Z" fill="#fff" stroke="#3b2a4d" stroke-width="5" stroke-linejoin="round"/></g>';
async function task(me,ask,{jobs,act,over,hand,then}){let busy=false,idle=0;const wants=[];
 const work=async n=>{if(busy){if(!wants.includes(n))wants.push(n);return}if(over()||!jobs().includes(n))return;busy=true;idle=0;touchAt=performance.now();drop('hand');await act(n);if(me!=turn)return;busy=false;if(wants.length)work(wants.shift())};
 page.work=work;page.jobs=jobs;const pulse=()=>{if(parts.hand)to('hand',{sx:.86,sy:.86},420).then(()=>parts.hand&&to('hand',{sx:1,sy:1},420)).then(pulse)};extra(ask,me);
 while(!over()||busy){await wait(200);if(me!=turn)return;idle=busy?0:idle+200;if(busy||over())continue;if(idle>=(bedtime?2600:3500)){const n=jobs()[0];if(bedtime||idle>24000)work(n);else if(!parts.hand){const[x,y]=hand(n);add(part('hand',x,y,HAND,'pointer-events="none"'));pulse()}}}
 page.work=null;hush();drop('hand');await wait(350);if(me==turn)await tell(story.units.find(u=>u.key==then),me)}
// ---------- the last page: a question with two pictures, then something to talk about. box is the part of the drawing to show ----------
const choice=(box,html)=>`<svg viewBox="${box}" aria-hidden="true">${still1(DEFS+html,'q'+(choice.n=(choice.n||0)+1))}</svg>`;
async function ending(me,{wrong,right,at:[x,y],sound='pop'}){const f=$('finish'),box=$('choices');$('ends').hidden=true;
 if(lang=='en'||recorded('yo_'+story.id+'_q')){box.hidden=false;f.hidden=false;const b=(c,k)=>`<button data-who="${k}" aria-label="${c[0]}">${choice(c[1],c[2])}</button>`;box.innerHTML=b(wrong,'wrong')+b(right,'right');fit();
  const yes=()=>box.querySelector('[data-who=right]'),got=new Promise(ok=>{box.onclick=e=>{const b=e.target.closest('button');if(!b||me!=turn)return;touchAt=performance.now();if(b==yes()){b.classList.add('yes');ok()}else{FX[sound]();b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}}});
  if(!await extra('q',me))return;touchAt=performance.now();ready=true;await Promise.race([got,wait(bedtime?4500:3e7)]);ready=false;if(me!=turn)return;yes().classList.add('yes');FX.chime(5);hearts(x,y,8);stars(x,y-10,10);if(!await extra('yes',me))return;await wait(500);box.hidden=true}
 f.hidden=false;if(!await extra('talk',me))return;$('ends').hidden=false;fit()}
const bush=(x,y,c='#4fa34f')=>grass(x,y,1,c)+grass(x+44,y+10,.7,'#62b45a');
const homeScene=()=>place('noon',{sun:[700,40]})+cloud('cloud1',160,40)+cloud('cloud2',-260,110,.9)+cloud('cloud3',1060,90)+tree(-40,520,1.3)+tree(880,500,1.15)+bush(60,600)+bush(760,640)+bush(-240,620)+bush(1060,600)+flower('flower1',700,620,'#ff8fb3',1.2)+flower('flower2',140,650,'#fff',1.1)+butterfly('fly1',90,330,'#ff8fb3')+butterfly('fly2',740,250,'#ffb13d');
