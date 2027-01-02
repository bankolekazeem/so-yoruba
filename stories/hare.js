// Stories: The Hare and the Tortoise. An old tale by Aesop, told in our own words with our own pictures.
{const zoom=async()=>{const h=parts.hare;if(h.away)return;h.away=1;const x=h.x;for(let i=0;i<2;i++){dust(h.x-60,h.y);await dash('hare',1250,520);h.x=-380;await dash('hare',i?x:1250,i?520:640);if(!i)h.x=-380}h.away=0};
const plod=async(d=50)=>{const t=parts.tort;if(t.away)return;t.away=1;await stroll('tort',{x:t.x+d},1000);t.away=0};
const friends=()=>critter('cat',{x:70,y:455,s:.66})+critter('dog',{x:325,y:450,s:.66})+mouse({x:560,y:455,s:.9})+birdy(0,{p:'bird',x:690,y:455,s:.95});
const B=(k,a,t={})=>({unit:k,draw:a,tap:t});
STORIES.hare={id:'hare',title:SAY.hare.title[0],
cover:()=>place('noon',{sun:[330,60],hill:190})+hareRun({x:130,y:262,s:.95,mouth:'laugh'})+tortoise({x:284,y:286,s:.62,scarf:1})+bush(20,292),
units:[U('hare','title','Title'),
U('hare','1','Page 1','The hare runs very fast.',A(0,()=>hop('hare',20)),A(0,zoom)),
U('hare','2','Page 2','The tortoise walks slowly.',A(0,()=>eyes('tort','happy')),A(0,()=>{eyes('tort','open');stroll('tort',{x:430},3600)})),
U('hare','3','Page 3','The hare laughs at the tortoise.',A(0,()=>{FX.laugh();mouthIs('hare','laugh');eyes('hare','happy');hop('hare',24);later(420,()=>hop('hare',24))}),A('hare',()=>{eyes('hare','side');eyes('tort','side');mouthIs('tort','sad')})),
U('hare','4','Page 4','The tortoise asks for a race.',A('tort',()=>{mouthIs('tort','calm')}),A('tort',()=>to('tort_head',{r:-6},300).then(()=>to('tort_head',{r:0},300))),A('tort',()=>{eyes('tort','happy');hop('tort',16);eyes('hare','open')})),
U('hare','5','Page 5','The friends come to watch. The race starts.',A(0,()=>['cat','dog','mouse','bird'].forEach((p,i)=>later(i*260,()=>hop(p,26)))),A(0,()=>{later(1500,()=>{FX.chime(3);wob('flag',7,5,90);dust(250,560);dash('hare',1250,800);stroll('tort',{x:390},2000)})})),
U('hare','6','Page 6','The hare is far ahead. The tortoise is small, far behind.',A(0,async()=>{FX.patter();walk('hare',LEGS('hare'),24,42,8);to('hare',{x:580},1900);to('tree',{x:-60},2600,'line');await wait(1900);halt('hare')}),A(0,()=>{stroll('tort',{x:150},1800);eyes('hare','left')})),
U('hare','7','Page 7','The hare lies down and sleeps.',A('hare',()=>eyes('hare','happy')),A(0,async()=>{eyes('hare','sleep');mouthIs('hare','calm');await wait(900);await to('hare',{sy:.6,y:568},420,'in');const x=parts.hare.x;drop('hare');add(hareLie({x:x+30,y:560,s:1.15,p:'nap'}));FX.snore();zzz(x-70,420)})),
U('hare','8a','Page 8, before he passes the hare','The tortoise keeps walking.',A(0),A(0,()=>stroll('tort',{x:120},2000))),
U('hare','8b','Page 8, after he passes the hare','The tortoise walks past the sleeping hare.',A(0,()=>{eyes('tort','happy');stroll('tort',{x:610},2600);later(1500,()=>{FX.snore();zzz(330,370)})})),
U('hare','9','Page 9','The hare wakes up and runs.',A(0,()=>{eyes('nap','open');FX.squeak();to('nap_head',{y:-62},250,'back')}),A(0,async()=>{mouthIs('nap','sad');await wait(700);const x=parts.nap.x;drop('nap');add(hareRun({x,y:560,s:1.15,mouth:'sad'}));dust(x-50,560);await dash('hare',1300,700);parts.hare.x=-420;await dash('hare',1300,900);parts.hare.x=-420;await dash('hare',400,800);dust(330,560)})),
U('hare','10','Page 10','The tortoise wins the race.',A(0,async()=>{await stroll('tort',{x:470},2200);FX.snap();drop('ribbon')}),A(0,()=>{FX.chime(5);stars(470,300,12);eyes('tort','happy');mouthIs('tort','laugh');hop('tort',30);['cat','dog','mouse','bird'].forEach((p,i)=>cheer(p,34,i*140));later(900,()=>dash('hare',190,700).then(()=>mouthIs('hare','talk')))})),
U('hare','11','Page 11','They laugh and are friends.',A('hare',()=>{eyes('hare','happy')}),A('hare',()=>eyes('hare','side')),A(0,()=>{FX.laugh();cheer('hare');cheer('tort',20,200);hearts(430,300,7)})),
...extras('hare',[['8q','Page 8, help for the child']])],
pages:[
B('title',()=>place('noon')+cloud('cloud1',150,80)+tree(660,470,1.1)+hareSit({x:260,y:575,s:1.5})+tortoise({x:540,y:580,s:1.05,scarf:1})+bush(40,570)+flower('flower1',740,590,'#ff8fb3')),
B('1',()=>place('noon',{sun:[140,80]})+cloud('cloud1',460,70)+cloud('cloud2',-180,130,.8)+tree(660,440,.95)+bush(80,470)+flower('flower1',200,500,'#fff',.9)+hareRun({x:400,y:560,s:1.45})+flower('flower2',740,600,'#ff8fb3')+butterfly('fly1',130,330),{hare:zoom}),
B('2',()=>place('morning',{sun:[660,80]})+cloud('cloud1',240,70)+tree(120,450,.9)+bush(720,470)+bird(300,440,.9)+tortoise({x:230,y:565,s:1.3,scarf:1})+flower('flower1',700,590,'#ff8fb3',1.1)+flower('flower2',40,600,'#fff'),{tort:()=>parts.tort.x<560?plod():poke('tort',18)}),
B('3',()=>place('noon',{sun:[420,60]})+cloud('cloud1',160,90)+bush(60,500)+hareSit({x:230,y:575,s:1.65,eyes:'side',mouth:'laugh'})+tortoise({x:560,y:575,s:1.2,flip:1,scarf:1})+flower('flower1',745,600,'#ff8fb3')),
B('4',()=>place('noon',{sun:[420,60]})+cloud('cloud1',160,90)+bush(60,500)+hareSit({x:230,y:575,s:1.65,eyes:'side'})+tortoise({x:560,y:575,s:1.2,flip:1,scarf:1,eyes:'side'})+flower('flower1',745,600,'#ff8fb3')),
B('5',()=>place('noon',{sun:[700,60],hill:380})+cloud('cloud1',180,70)+friends()+flagpole(430,470)+L('M330 530L300 640','#fff',12,'opacity=".8"')+hareRun({x:200,y:545,s:.95,eyes:'side'})+tortoise({x:180,y:605,s:.72,scarf:1}),{hare:0}),
B('6',()=>place('noon',{sun:[140,70]})+cloud('cloud1',520,60)+tortoise({x:60,y:405,s:.28,scarf:1})+tree(700,450,1)+bush(60,500)+hareRun({x:240,y:570,s:1.4,mouth:'laugh'})+flower('flower1',60,600,'#ff8fb3'),{tort:()=>plod(14)}),
B('7',()=>place('noon',{sun:[130,80]})+cloud('cloud1',340,60)+tree(560,490,1.35)+bush(60,510)+hareSit({x:340,y:565,s:1.4})+flower('flower1',740,590,'#ff8fb3')+butterfly('fly1',150,330,'#ffb13d')),
{...B('8a',()=>place('noon',{sun:[130,80]})+cloud('cloud1',340,60)+tree(540,440,1.1)+bush(40,470)+hareLie({x:420,y:470,s:.9,p:'nap'})+tortoise({x:-140,y:590,s:.95,scarf:1})),
 then:me=>{let n=0;return task(me,'8q',{jobs:()=>['tort'],over:()=>n>3,hand:()=>[parts.tort.x,500],then:'8b',act:async()=>{n++;await stroll('tort',{x:110+n*92},1000,{speed:9});if(n==2){FX.snore();zzz(330,370)}}})}},
B('9',()=>place('dusk',{sun:[150,190]})+cloud('cloud1',380,70)+tree(560,490,1.35)+bush(60,510,'#7d9646')+hareLie({x:370,y:560,s:1.15,p:'nap'})+flower('flower1',740,590,'#ff8fb3'),{hare:zoom}),
B('10',()=>place('dusk',{sun:[120,170],hill:380})+cloud('cloud1',560,60)+friends()+L('M390 560V250M630 520V210','#9a6233',13)+P('M380 262L640 222V282L380 322Z','#ea4351')+`<g transform="translate(510 272) rotate(-9)">${[-80,-27,27,80].map(x=>`<g transform="translate(${x} 0)">${star(13,'#fff')}</g>`).join('')}</g>`+hareRun({x:-330,y:600,s:.9,mouth:'sad'})+part('ribbon',460,480,L('M-60 40L170 -20','#ffd23f',9))+tortoise({x:170,y:600,s:.95,scarf:1})),
B('11',()=>place('dusk',{sun:[420,150]})+cloud('cloud1',160,90)+bush(60,500,'#7d9646')+hareSit({x:230,y:575,s:1.65,eyes:'side'})+tortoise({x:560,y:575,s:1.2,flip:1,scarf:1})+flower('flower1',745,600,'#ff8fb3')),
{...B('end',()=>place('dusk',{sun:[400,190]})+cloud('cloud1',640,70,.9)+bush(30,500,'#7d9646')+hareSit({x:300,y:540,s:1.2,eyes:'happy',mouth:'laugh'})+tortoise({x:500,y:545,s:.9,scarf:1,eyes:'happy'})),last:true,start:()=>FX.end(),
 then:me=>ending(me,{wrong:['The hare','-80 -262 160 262',hareSit({x:0,y:0,s:1.05,air:1})],right:['The tortoise','-132 -180 300 220',tortoise({x:0,y:0,air:1,scarf:1})],at:[400,260]})}]}}
