// Stories, part 3: moving the drawings, and telling a story page by page
const scene=$('scene'),NS='http://www.w3.org/2000/svg';
let parts={},tweens=[],now=0,story=null,pageAt=0,page=null,lang='en',bedtime=ls.get('bedtime')=='on',turn=0,ready=false,speaking=null,readyAt=0,box=[0,0,800,600];
// ---------- parts ----------
function paint(p){const s=`translate(${(p.x+p.dx).toFixed(2)} ${(p.y+p.dy).toFixed(2)})`+(p.r||p.dr?` rotate(${(p.r+p.dr).toFixed(2)})`:'')+(p.sx*p.ex!=1||p.sy*p.ey!=1?` scale(${(p.sx*p.ex).toFixed(4)} ${(p.sy*p.ey).toFixed(4)})`:'');if(s!=p.was){p.el.setAttribute('transform',s);p.was=s}if(p.o!=p.wo){p.el.setAttribute('opacity',p.o);p.wo=p.o}}
const collect=root=>{const all=[...root.querySelectorAll('[data-p]')];if(root.dataset?.p)all.unshift(root);for(const el of all){const d=el.dataset,p={el,x:+d.x,y:+d.y,r:+d.r||0,sx:1,sy:1,o:1,dx:0,dy:0,dr:0,ex:1,ey:1,seed:Math.random()*9,wo:1};parts[d.p]=p;paint(p)}};
const add=(html,before)=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;const el=g.firstElementChild;scene.insertBefore(el,before?parts[before]?.el:null);collect(el);return parts[el.dataset.p]};
const drop=n=>{const p=parts[n];if(p){p.el.remove();delete parts[n];tweens=tweens.filter(t=>t.p!=p)}};
const EASE={io:t=>t<.5?2*t*t:1-(2-2*t)**2/2,out:t=>1-(1-t)**3,in:t=>t*t,line:t=>t,back:t=>1+2.4*(t-1)**3+1.4*(t-1)**2};
// move a part. A later move of the same kind takes over. The promise waits for ever once the page has turned, so an old page can never go on
const to=(n,v,ms=400,ease='io')=>new Promise(ok=>{const p=parts[n];if(!p)return ok();for(const k in v){tweens=tweens.filter(t=>t.p!=p||t.k!=k);tweens.push({p,k,a:p[k],b:v[k],t:now,ms,e:EASE[ease]})}later(ms,ok)});
let waits=[];const later=(ms,f)=>{waits.push({at:now+ms,f})},wait=ms=>new Promise(ok=>later(ms,ok));
const hop=(n,h=30,ms=320)=>{const p=parts[n];if(!p)return;const y=p.home??=p.y,k=p.hops1=(p.hops1||0)+1;to(n,{y:y-h},ms/2,'out').then(()=>to(n,{y},ms/2,'in')).then(()=>{if(p.hops1==k)p.home=undefined})};
const wob=async(n,a=5,c=3,ms=80)=>{for(let i=0;i<c;i++){await to(n,{r:i%2?-a:a},ms)}await to(n,{r:0},ms)};
const look=(w,f,root=scene)=>root.querySelectorAll(`[data-f^="${w}:"]`).forEach(e=>e.dataset.f==w+':'+f?e.removeAttribute('display'):e.setAttribute('display','none'));
// ---------- small surprises ----------
let puffN=0;const puff=(html,x,y,{dx=0,dy=-90,ms=1300,r=0}={})=>{if(puffN>40)return;const n='puff'+Math.random().toString(36).slice(2);puffN++;add(part(n,x,y,html,'pointer-events="none"'));to(n,{x:x+dx,y:y+dy,r,o:0},ms,'out').then(()=>{drop(n);puffN--})};
const zzz=(x,y)=>[0,1,2].forEach(i=>later(i*420,()=>puff(`<path d="M-9 -9H9L-9 9H9" fill="none" stroke="#3f5f9a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="scale(${1+i*.35})"/>`,x+i*16,y-i*14,{dx:36,dy:-80,ms:1800})));
const hearts=(x,y,n=5)=>{for(let i=0;i<n;i++)later(i*110,()=>puff(heart(rnd(.8,1.4)),x+rnd(-60,60),y+rnd(-20,20),{dx:rnd(-50,50),dy:-rnd(90,170),ms:1500}))};
const stars=(x,y,n=8)=>{for(let i=0;i<n;i++){const a=i/n*6.28;puff(star(rnd(9,15),['#ffd23f','#ff7d9c','#5cc8ff','#8be06a'][i%4]),x,y,{dx:Math.cos(a)*130,dy:Math.sin(a)*130,r:160,ms:1000})}};
const leaves=(x,y)=>{for(let i=0;i<5;i++)puff(P('M0 -9Q12 0 0 11Q-12 0 0 -9Z','#55b257'),x+rnd(-110,110),y+rnd(-30,40),{dx:rnd(-50,50),dy:rnd(160,240),r:rnd(-220,220),ms:2000})};
// ---------- every frame ----------
let last=0,frameAt=performance.now();
function idle(t){const s=(n,k,v)=>{const p=parts[n];if(p)p[k]=v};
 s('mane','dr',Math.sin(t*.9)*1.6);for(const n of['tail','mtail'])s(n,'dr',Math.sin(t*1.7)*7);s('belly','ey',1+Math.sin(t*1.6)*.018);s('head','dy',Math.sin(t*1.6)*2.2);s('mhead','dr',Math.sin(t*1.3)*2.5);s('crown','dr',Math.sin(t*.7)*1);s('sun','ex',1+Math.sin(t)*.015);s('sun','ey',1+Math.sin(t)*.015);
 const b=t%4.1<.13?.1:1;s('eyes','ey',b==1||!scene.querySelector('[data-f="eyes:open"]:not([display]),[data-f="eyes:side"]:not([display])')?1:b);s('meyes','ey',(t+1.7)%3.6<.13?.1:1);
 for(const n in parts){const p=parts[n];if(n.startsWith('cloud'))p.dx=Math.sin(t*.12+p.seed)*26;else if(n.startsWith('fly')){p.dx=Math.sin(t*.9+p.seed)*34;p.dy=Math.sin(t*1.7+p.seed)*16;if(parts['w'+n])parts['w'+n].ex=.55+Math.abs(Math.sin(t*9+p.seed))*.45}else if(n.startsWith('flower'))p.dr=Math.sin(t*1.1+p.seed)*3;else if(n.endsWith('_head'))p.dr=Math.sin(t*1.2+p.seed)*1.8;else if(n.endsWith('_eyes'))p.ey=(t+p.seed)%4.3<.13&&p.el.querySelector('[data-f$=":open"]:not([display]),[data-f$=":side"]:not([display]),[data-f$=":left"]:not([display])')?.1:1;else if(n.endsWith('_tail'))p.dr=Math.sin(t*1.8+p.seed)*6;else if(n.includes('_flap'))p.dr=Math.sin(t*9+p.seed*(n.startsWith('bird')?1:0))*16;else if(n.endsWith('_earL')||n.endsWith('_earR'))p.dr=Math.sin(t*1.5+p.seed)*3;else if(n=='cloth')p.ey=1+Math.sin(t*3)*.07}
 if(speaking){const[w,a,z]=speaking,m=(t*1000/135|0)%2?a:z;if(speaking[3]!=m){speaking[3]=m;look(w,m)}}
 for(const[n,a]of Object.entries(walking)){const k=Math.sin(t*a[1])*a[2];a[0].forEach((l,i)=>s(l,'dr',i%2?k:-k));s(n,'dy',-Math.abs(Math.cos(t*a[1]))*a[3])}}
let walking={};const walk=(n,legs,speed=9,swing=18,bob=5)=>{walking[n]=[legs,speed,swing,bob]},halt=n=>{const a=walking[n];if(a){delete walking[n];for(const l of[...a[0],n])if(parts[l])parts[l].dr=parts[l].dy=0}};
function step(ms){now+=ms;tweens=tweens.filter(t=>{const k=Math.min(1,(now-t.t)/t.ms);t.p[t.k]=t.a+(t.b-t.a)*t.e(k);return k<1});const due=waits.filter(w=>w.at<=now);if(due.length){waits=waits.filter(w=>w.at>now);due.forEach(w=>w.f())}idle(now/1000);for(const n in parts)paint(parts[n])}
function frame(t){requestAnimationFrame(frame);frameAt=performance.now();const d=Math.min(60,t-last||0);last=t;if(resting||document.hidden||!$('panel').hidden||!page)return;step(d)}
// ---------- the picture fills the screen; the important part stays above the words ----------
function fit(){if(!page)return;const W=innerWidth,H=innerHeight,c=$('words').hidden?0:$('words').getBoundingClientRect();if(c)$('finish').style.bottom=H-c.top+14+'px';const tall=c&&H>W&&!$('finish').hidden?$('finish').getBoundingClientRect().top:0,low=c?H-(tall||c.top)+6:0,top=story?Math.min(64,H*.1):0,[x,y,w,h]=box,k=Math.min(W/w,Math.max(80,H-low-top)/h),vw=W/k,vh=H/k;
 scene.setAttribute('viewBox',`${(x+w/2-vw/2).toFixed(1)} ${(y+h-(H-low)/k+Math.max(0,(H-low-top)/k-h)*.42).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`)}
// ---------- telling ----------
const wordsOf=u=>lang=='en'?u.say.map(s=>s.t):text['yo_'+story.id+'_'+u.key]?[text['yo_'+story.id+'_'+u.key]]:[];
function caption(u){const w=wordsOf(u);$('text').lang=lang;$('text').innerHTML=w.map((t,i)=>`<span data-i="${i}">${esc(t)}</span>`).join(' ');$('words').classList.toggle('bare',!w.length);fit()}
const light=i=>document.querySelectorAll('#text span').forEach(e=>e.classList.toggle('on',lang=='en'&&+e.dataset.i==i));
let cueN=0;const talking=s=>{cueN++;const old=speaking;speaking=null;if(old)look(old[0],old[1]);if(s)speaking=[...s]};
async function tell(u,me){caption(u);const own=recorded(`${lang}_${story.id}_${u.key}`),cue=i=>{light(i);const s=u.say[i];talking(s.who);return s.run?.()};
 if(own){const total=u.say.reduce((n,s)=>n+s.t.length,0);let n=0;const ok=await play(own,d=>{u.say.forEach((s,i)=>{const at=n/total*d*1000;n+=s.t.length;later(at,()=>{if(me==turn)cue(i)})})});if(me!=turn)return;if(!ok){n=0;for(let i=0;i<u.say.length;i++){cue(i);await wait(900)}}}
 else for(let i=0;i<u.say.length;i++){const s=u.say[i];await cue(i);if(me!=turn)return;const src=lang=='en'&&line(story.id+'_'+s.id);if(src)await play(src);else await wait(Math.max(900,s.t.split(' ').length*(lang=='en'?370:120)));if(me!=turn)return;talking(null);await wait(i<u.say.length-1?620:300);if(me!=turn)return}
 if(me!=turn)return;talking(null);light(-1)}
// an extra line, such as a question to the child. In Yoruba it is heard only when a parent has recorded it
async function extra(key,me=turn){const u=story.units.find(q=>q.key==key),s=u.say[0],own=recorded(`${lang}_${story.id}_${key}`),src=own||lang=='en'&&line(story.id+'_'+s.id);if(lang=='en'||own)if(lang=='en'||text[`yo_${story.id}_${key}`])caption(u);if(src)await play(src);else await wait(lang=='en'?1200:200);return me==turn}
async function open(i){turn++;const me=turn;hush();pageAt=i;page=story.pages[i];page.work=null;ready=false;tweens=[];waits=[];walking={};speaking=null;puffN=0;parts={};
 const first=story.units.find(u=>u.key==page.unit);scene.innerHTML=DEFS+page.draw();collect(scene);box=page.box||[0,0,800,600];
 $('next').hidden=$('back').hidden=$('again').hidden=true;$('finish').hidden=true;$('words').hidden=false;$('dots').innerHTML=story.pages.map((p,n)=>`<i class="${n==i?'on':n<i?'was':''}"></i>`).join('');caption(first);step(0);page.start?.();
 await wait(450);await loadVoice(story.id);if(me!=turn)return;await tell(first,me);if(me!=turn)return;await page.then?.(me);if(me!=turn)return;done()}
function done(){ready=true;readyAt=now;touchAt=performance.now();if(page.last)return;$('next').hidden=$('again').hidden=false;$('back').hidden=pageAt==0;fit();const me=turn;if(bedtime)later(2600,()=>{if(me==turn)next()})}
const next=()=>{if(!story||!ready||pageAt>=story.pages.length-1)return;FX.page();open(pageAt+1)};
// ---------- the shelf ----------
const still1=(h,id)=>h.replace(/id="/g,`id="${id}_`).replace(/url\(#/g,`url(#${id}_`).replace(/<g data-p="[^"]*" data-x="([^"]*)" data-y="([^"]*)"/g,'<g transform="translate($1 $2)"'); // a picture that does not move
const canYo=id=>STORIES[id].units.filter(u=>u.need).every(u=>recorded(`yo_${id}_${u.key}`));
function shelf(){turn++;hush();story=null;ready=false;tweens=[];waits=[];walking={};speaking=null;puffN=0;parts={};page={};box=[0,0,800,600];scene.innerHTML=DEFS+homeScene();collect(scene);$('words').hidden=$('finish').hidden=$('home').hidden=$('dots').hidden=true;$('shelf').hidden=$('parent').hidden=false;
 $('books').innerHTML=Object.values(STORIES).map(s=>`<article class="book"><button class="cover" data-open="${s.id}" data-lang="en" aria-label="${esc(s.title)}"><svg viewBox="0 0 400 300" aria-hidden="true">${still1(DEFS+s.cover(),s.id)}</svg><b>${esc(s.title)}</b></button><div><button class="go" data-open="${s.id}" data-lang="en">${PLAY}English</button>${canYo(s.id)?`<button class="go yo" data-open="${s.id}" data-lang="yo" lang="yo">${PLAY}Yorùbá</button>`:''}</div></article>`).join('');$('bed').setAttribute('aria-pressed',bedtime);step(0);fit();loadVoice()}
const PLAY='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3L17 10L5 17Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
function begin(id,l){AC();FX.tap();story=STORIES[id];lang=l=='yo'&&canYo(id)?'yo':'en';$('shelf').hidden=$('parent').hidden=true;$('home').hidden=$('dots').hidden=false;open(0)}
// ---------- fingers. The sound system may only wake when a finger lifts, so it is asked there too ----------
addEventListener('pointerup',()=>{if(!resting)AC()},true);
scene.addEventListener('pointerdown',e=>{touchAt=performance.now();if(resting||!page)return;const g=e.target.closest('[data-tap]');if(!g)return;const w=g.dataset.tap,n=g.dataset.p;
 if(w=='sun'){FX.sun();wob(n,8,2,120)}else if(w=='cloud'){FX.pop();to(n,{sy:.85},120).then(()=>to(n,{sy:1},260,'back'))}else if(w=='flower'){FX.pop();wob(n,14,3,90)}else if(w=='butterfly'){FX.sun();to(n,{y:parts[n].y-50},350,'out').then(()=>to(n,{y:+g.dataset.y},900))}
 else if(w=='tree'&&!speaking&&(!story||ready)){FX.rustle();const p=parts.tree;leaves(p.x,p.y-250);wob('crown',2.5,4,90)}else if(w=='bird'&&(!story||ready)){FX.bird();hop(n,34)}
 else if(story){if(page.work)page.work(n);else if(page.tap?.[w]){if(ready||page.early?.includes(w))page.tap[w](n)}else if(ready&&parts[n])(parts[n+'_head']||n=='mouse'?poke:nudge)(n)}else FX.tap()});
$('books').onclick=e=>{const b=e.target.closest('[data-open]');if(b)begin(b.dataset.open,b.dataset.lang)};
$('bed').onclick=()=>{bedtime=!bedtime;ls.set('bedtime',bedtime?'on':'off');$('bed').setAttribute('aria-pressed',bedtime);AC();FX.tap()};
$('next').onclick=next;$('back').onclick=()=>{if(ready&&pageAt>0){FX.page();open(pageAt-1)}};$('again').onclick=()=>{if(ready)open(pageAt)};
$('home').onclick=()=>{AC();FX.tap();shelf()};$('replay').onclick=()=>{AC();FX.page();open(0)};$('out').onclick=()=>{AC();FX.tap();shelf()};
addEventListener('keydown',e=>{if(!$('panel').hidden||resting)return;if(e.key=='ArrowRight')next();if(e.key=='ArrowLeft')$('back').click()});
// ---------- resting. Screen Time can cover the page without telling it, so it also rests when it loses focus, when its pictures are no longer drawn, or after 45 seconds without a touch once a page is over ----------
const rest=()=>{if(resting||!$('panel').hidden||rec||asking)return;resting=true;turn++;hush();ac?.suspend().catch(()=>{});$('rest').hidden=false};
$('rest').onclick=()=>{resting=false;touchAt=frameAt=performance.now();$('rest').hidden=true;AC();if(story)open(pageAt)};
let still=0;setInterval(()=>{if(resting||!$('panel').hidden)return;const t=performance.now();still=t-frameAt>1000?still+1:0;if(still>2||story&&ready&&!bedtime&&t-touchAt>45000)rest()},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(rec)rec.stop();rest()}});addEventListener('blur',()=>{if(story)rest()});addEventListener('pagehide',rest);
let turnT;addEventListener('resize',()=>{clearTimeout(turnT);turnT=setTimeout(fit,60)});for(const x of['gesturestart','contextmenu'])$('app').addEventListener(x,e=>e.preventDefault());
