// Stories: The Enormous Turnip. An old Russian tale, told in our own words with our own pictures.
{const under=(y,h)=>`<clipPath id="dirt"><rect x="-900" y="-900" width="2600" height="${900+y}"/></clipPath><g id="hole" clip-path="url(#dirt)">${h}</g>`;
const field=(t='noon',o={})=>place(t,{sun:[110,70],hill:380,...o})+cloud('cloud1',520,60)+`<g transform="translate(640 372)">${P('M-70 0V-70L0 -120L70 -70V0Z','#fff0d2')}${P('M-88 -62L0 -130L88 -62Z','#e0604f')}<rect x="-16" y="-44" width="32" height="46" rx="14" fill="#4f9ad6"/></g>`+L('M-900 404H1700','#fff',7,'opacity=".7"')+Array.from({length:44},(_,i)=>L(`M${-900+i*60} 384V424`,'#fff',9,'opacity=".8"')).join('');
const ground=(x,k=1)=>under(560,turnipAt(x,582,k))+soil(x,566,150*k);
// everybody pulls: they lean back one after the other, and the turnip stretches a little
const heave=async(ps,n=2)=>{for(let i=0;i<n;i++){FX.tug();to('leavesT',{r:13},200);to('turnip',{sy:1.05,r:2},200);ps.forEach((p,k)=>later(k*35,()=>{eyes(p,'happy');to(p,{r:9,dx:0},210)}));await wait(430);to('leavesT',{r:0},220,'back');to('turnip',{sy:1,r:0},220,'back');ps.forEach((p,k)=>later(k*35,()=>{to(p,{r:0},240,'back')}));await wait(520)}ps.forEach(p=>eyes(p,'open'))};
const pull={armL:84,armR:84};
const line=(n,s=.95)=>[()=>grandpa({...pull,x:0,y:580,s:1.05*s}),()=>grandma({...pull,x:0,y:580,s:1.02*s}),()=>girl({...pull,x:0,y:580,s:.9*s}),()=>critter('dog',{x:0,y:582,s:.72*s,armL:80,armR:62}),()=>critter('cat',{x:0,y:582,s:.68*s,armL:80,armR:62}),()=>mouse({x:0,y:584,s:.86*s})].slice(0,n);
const WHO=['grandpa','grandma','girl','dog','cat','mouse'];
// the first n friends in a row behind the turnip, standing at these places
const row=xs=>line(xs.length).map((f,i)=>f().replace('data-x="0"',`data-x="${xs[i]}"`)).reverse().join('');
const sadAll=ps=>ps.forEach(p=>{mouthIs(p,'sad');eyes(p,'open')});
const B=(k,a,t={})=>({unit:k,draw:a,tap:t}),tug1=n=>({turnip:()=>{const t=parts.turnip;if(t.busy)return;t.busy=1;heave(WHO.slice(0,n),1).then(()=>t.busy=0)}});
const X6=[290,392,484,578,664,738];
const can=part('can',392,412,P('M-34 -26H30V30Q0 38 -34 30Z','#5b9fe0')+L('M-34 10L-68 -18','#5b9fe0',12)+P('M-82 -30L-58 -34L-60 -6Z','#3f7fc0')+L('M-20 -28Q0 -58 24 -28','#3f7fc0',8),'data-tap="can"');
const pour=()=>{FX.patter();to('can',{r:-32},350).then(()=>wait(1500)).then(()=>to('can',{r:0},350));for(let i=0;i<12;i++)later(350+i*120,()=>puff(P('M0 -9Q9 4 0 9Q-9 4 0 -9Z','#6fc4f5'),318+rnd(-16,16),420,{dx:-20,dy:130,ms:600}))};
STORIES.turnip={id:'turnip',title:SAY.turnip.title[0],
cover:()=>place('noon',{sun:[340,60],hill:200})+`<g transform="translate(0 0)">${turnipAt(120,196,.92)}</g>`+soil(120,270,130)+grandpa({x:262,y:288,s:.86,...pull,eyes:'happy'})+mouse({x:346,y:290,s:.85,eyes:'happy'}),
units:[U('turnip','title','Title'),
U('turnip','1','Page 1','Grandpa plants a seed and waters it.',A(0,()=>{puff(ell(0,0,9,12,'#a8693d'),330,420,{dx:-50,dy:140,ms:900});later(900,()=>{FX.pop();wob('grandpa_head',4)})}),A(0,pour)),
U('turnip','2','Page 2','The turnip grows and grows.',A(0,()=>{FX.sun();to('sun',{sx:1.3,sy:1.3},500,'back').then(()=>to('sun',{sx:1,sy:1},600))}),A(0,async()=>{for(const k of[.45,.72,1]){FX.hop();await to('turnip',{sx:k,sy:k},650,'back');await wait(420)}FX.chime(3);eyes('grandpa','happy');mouthIs('grandpa','laugh')})),
U('turnip','3','Page 3','Grandpa pulls by himself.',A(0,()=>wob('turnip',2,3)),A(0,()=>heave(['grandpa'],2)),A(0,()=>sadAll(['grandpa']))),
U('turnip','4','Page 4','Grandma helps to pull.',A('grandpa',()=>eyes('grandpa','side')),A(0,()=>trot('grandma',455,1500)),A(0,()=>heave(WHO.slice(0,2),2)),A(0,()=>sadAll(WHO.slice(0,2)))),
U('turnip','5','Page 5','The girl helps to pull.',A(0,()=>trot('girl',560,1500)),A(0,()=>heave(WHO.slice(0,3),2)),A(0,()=>sadAll(WHO.slice(0,3)))),
U('turnip','6','Page 6','The dog and the cat help to pull.',A(0,()=>trot('dog',X6[3],1300)),A(0,()=>trot('cat',X6[4],1100)),A(0,()=>heave(WHO.slice(0,5),2)),A(0,()=>sadAll(WHO.slice(0,5)))),
U('turnip','7','Page 7','The little mouse asks to help.',A(0,()=>{FX.patter();trot('mouse',560,1500)}),A('mouse',()=>{to('marmR',{r:-150},300)}),A('grandpa',()=>{eyes('grandpa','happy');to('marmR',{r:0},300);cheer('mouse',30)})),
U('turnip','8a','Page 8, before the turnip comes out','Everybody pulls together.',A(0,()=>heave(WHO,2))),
U('turnip','8b','Page 8, after the turnip comes out','The turnip comes out!',A(0,async()=>{FX.snap();scene.querySelector('#hole')?.removeAttribute('clip-path');stars(150,420,12);to('turnip',{y:250,r:-20},420,'out').then(()=>to('turnip',{y:452,r:-8},420,'in')).then(()=>{FX.drop();FX.chime(5)});WHO.forEach((p,i)=>{to(p,{r:14},160).then(()=>to(p,{r:0},500,'back'));cheer(p,44,500+i*90)})})),
U('turnip','9','Page 9','They eat turnip soup together.',A(0,()=>{FX.pop();wob('soup',3)}),A(0,()=>WHO.forEach((p,i)=>{cheer(p,20,i*200);later(i*200,FX.nibble)}))),
...extras('turnip',[['8q','Page 8, help for the child']])],
pages:[
B('title',()=>field()+ground(210,1.15)+grandpa({x:420,y:580,s:1.25})+mouse({x:590,y:584,s:1.5})+flower('flower1',730,590,'#ff8fb3')),
B('1',()=>field('morning')+soil(300,556,90)+grandpa({x:480,y:580,s:1.3,armL:62})+can+flower('flower1',700,595,'#ff8fb3')+bush(60,600),{can:()=>{if(!parts.can.busy){parts.can.busy=1;pour();later(2400,()=>parts.can.busy=0)}}}),
{...B('2',()=>field('noon',{sun:[390,90]})+ground(330,1.3)+grandpa({x:600,y:580,s:1.25})+flower('flower1',60,595,'#ff8fb3')),start:()=>{parts.turnip.sx=parts.turnip.sy=.12}},
B('3',()=>field()+ground(300,1.2)+grandpa({...pull,x:465,y:580,s:1.2})+bush(700,600),tug1(1)),
{...B('4',()=>field()+ground(210,1.05)+row([340,1000])),tap:tug1(2)},
B('5',()=>field()+ground(210,1.05)+row([340,455,1000]),tug1(3)),
B('6',()=>field()+ground(150,1)+row([...X6.slice(0,3),1000,1150]),tug1(5)),
B('7',()=>field('noon',{sun:[420,70]})+grandpa({x:290,y:585,s:1.45,eyes:'side'})+mouse({x:1000,y:588,s:2})+bush(40,600)+flower('flower1',740,600,'#ff8fb3')),
{...B('8a',()=>field()+ground(150,1)+row(X6)),then:me=>{let n=0;return task(me,'8q',{jobs:()=>['turnip'],over:()=>n>3,hand:()=>[150,450],then:'8b',act:async()=>{n++;to('turnip',{y:582-n*24},400,'back');await heave(WHO,1)}})}},
B('9',()=>field('dusk',{sun:[400,150]})+grandpa({x:200,y:535,s:1})+grandma({x:590,y:535,s:1})+girl({x:400,y:500,s:.9})+critter('dog',{x:90,y:592,s:.8})+critter('cat',{x:710,y:592,s:.8})+part('soup',400,590,shade(0,0,120,10)+P('M-120 -96H120Q118 0 60 0H-60Q-118 0 -120 -96Z','url(#gIron)')+ell(0,-96,124,26,'#3f4761')+ell(0,-95,108,19,'#ffdf9a')+[[-50,-98],[-10,-90],[36,-99],[66,-92]].map(([x,y])=>ell(x,y,13,6,'#e07fca')).join('')+steam(-10,-128)+steam(50,-124),'data-tap="soup"')+mouse({x:265,y:596,s:1})+bowl('bowl1',540,596,.7,'#4f9ad6','#3b7cb3'),{soup:()=>{FX.pop();wob('soup',2)}}),
{...B('end',()=>field('dusk',{sun:[400,170]})+[...'012345'].map((_,i)=>line(6,.92)[i]().replace('data-x="0"',`data-x="${[170,290,398,494,578,646][i]}"`).replace(/data-r="(84|80|62)"/g,'data-r="10"').replace(/(data-y="5)8\d/,'$148')).join('')),last:true,start:()=>{FX.end();WHO.forEach(p=>{eyes(p,'happy');mouthIs(p,'laugh')})},
 then:me=>ending(me,{wrong:['Grandpa','-80 -240 160 246',grandpa({x:0,y:0,air:1})],right:['The mouse','-78 -140 156 156',mouse({x:0,y:0,s:1,air:1})],at:[640,380]})}]}}
