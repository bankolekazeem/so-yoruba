// Stories, part 2: the drawings. Everything is a drawn shape, so it stays sharp on every screen. There are no picture files.
// A part is a group that can move, turn and stretch around its own point. hold = its name in the page's list of parts.
const part=(name,x,y,inner,o='')=>`<g data-p="${name}" data-x="${x}" data-y="${y}" ${o}>${inner}</g>`;
const face=(name,on,inner)=>`<g data-f="${name}"${on?'':' display="none"'}>${inner}</g>`; // one look out of several: eyes or mouths
const ell=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,L=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const shade=(x,y,a,b=12)=>ell(x,y,a,b,'#1d3a24','opacity=".2"');
const stops=a=>a.map(([o,c,p])=>`<stop offset="${o}" stop-color="${c}"${p==null?'':` stop-opacity="${p}"`}/>`).join('');
const DEFS=`<defs>
<radialGradient id="fur" cx=".42" cy=".3" r=".8">${stops([[0,'#ffd377'],[.6,'#f8b94c'],[1,'#e79a33']])}</radialGradient>
<linearGradient id="bodyL" x1="0" y1="0" x2="0" y2="1">${stops([[0,'#fbc45b'],[1,'#e89d37']])}</linearGradient>
<radialGradient id="mane" cx=".5" cy=".4" r=".65">${stops([[0,'#c9652a'],[1,'#a04618']])}</radialGradient>
<radialGradient id="mane2" cx=".5" cy=".4" r=".65">${stops([[0,'#ea8b3c'],[1,'#d06f27']])}</radialGradient>
<radialGradient id="mou" cx=".4" cy=".28" r=".85">${stops([[0,'#c3cbe0'],[.6,'#a3aecb'],[1,'#8490b3']])}</radialGradient>
<radialGradient id="leaf" cx=".4" cy=".25" r=".9">${stops([[0,'#7fd069'],[.6,'#4fae55'],[1,'#33904c']])}</radialGradient>
<linearGradient id="bark" x1="0" y1="0" x2="1" y2="0">${stops([[0,'#a8693d'],[.5,'#8d5430'],[1,'#6f3f23']])}</linearGradient>
<radialGradient id="glow">${stops([[0,'#fff6c9',.95],[.35,'#ffe89a',.5],[1,'#ffe89a',0]])}</radialGradient>
</defs>`;
const eye=(x,y,k=1,look=0)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="15" ry="17" fill="#fff"/><circle cx="${look}" cy="1" r="11.5" fill="#3a2417"/><circle cx="${look-4}" cy="-4" r="4.4" fill="#fff"/><circle cx="${look+4}" cy="5" r="2" fill="#fff" opacity=".8"/></g>`;
const shut=(x,y,k=1,up=0)=>L(up?`M${x-13*k} ${y+4*k}Q${x} ${y-13*k} ${x+13*k} ${y+4*k}`:`M${x-13*k} ${y-1}Q${x} ${y+11*k} ${x+13*k} ${y-1}`,'#4a2c18',5*k);
const ring=(n,R,r,f)=>{let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2;s+=`<circle cx="${(Math.cos(a)*R).toFixed(1)}" cy="${(Math.sin(a)*R).toFixed(1)}" r="${r}"/>`}return `<g fill="${f}">${s}</g>`};
// ---------- the lion's head: x and y are the middle of the face ----------
const LINE='#6b3515';
function lionHead(x,y,{eyes='open',mouth='calm',p='head',k=1,r=0,extra}={}){return part(p,x,y,`<g transform="scale(${k})">
${part('mane',0,6,ring(15,86,29,'#a04618')+ell(0,0,96,94,'#a04618')+ring(13,66,27,'#dd7c31')+ell(0,0,76,74,'#dd7c31'))}
<g fill="#f3b04a"><circle cx="-62" cy="-56" r="23"/><circle cx="62" cy="-56" r="23"/></g><g fill="#e88f6c"><circle cx="-62" cy="-54" r="12"/><circle cx="62" cy="-54" r="12"/></g>
${ell(0,4,75,68,'url(#fur)')}
${P('M-12 -60Q0 -82 14 -60Q6 -52 0 -52Q-6 -52 -12 -60Z','#dd7c31')}
${ell(-46,26,13,9,'#f58d6a','opacity=".55"')}${ell(46,26,13,9,'#f58d6a','opacity=".55"')}
${part('eyes',0,-10,face('eyes:open',eyes=='open',eye(-29,0)+eye(29,0))+face('eyes:sleep',eyes=='sleep',shut(-29,2)+shut(29,2))+face('eyes:happy',eyes=='happy',shut(-29,0,1,1)+shut(29,0,1,1))+face('eyes:side',eyes=='side',eye(-29,0,1,4)+eye(29,0,1,4))+face('eyes:down',eyes=='down',eye(-29,0,1,4)+eye(29,0,1,-4)))}
${part('brows',0,-36,L('M-42 2Q-30 -7 -17 -1M42 2Q30 -7 17 -1',LINE,5))}
${face('mouth:roar',mouth=='roar',P('M-33 34Q0 18 33 34Q38 84 0 88Q-38 84 -33 34Z','#8c2430')+ell(0,74,20,12,'#f2707a')+P('M-24 33L-17 46L-10 30ZM24 33L17 46L10 30Z','#fff'))}
${face('mouth:laugh',mouth=='laugh',P('M-30 38Q0 50 30 38Q26 76 0 77Q-26 76 -30 38Z','#8c2430')+ell(0,69,15,8,'#f2707a'))}
${face('mouth:talk',mouth=='talk',ell(0,52,14,11,'#8c2430')+ell(0,57,9,5,'#f2707a'))}
${ell(-19,29,27,20,'#ffe9bd')}${ell(19,29,27,20,'#ffe9bd')}
${part('nose',0,11,P('M-17 -7Q0 -14 17 -7Q16 6 0 13Q-16 6 -17 -7Z','#6b3515')+ell(-5,-5,5,2.6,'#fff','opacity=".45"'))}
${L('M0 24V33',LINE,4)}${face('mouth:calm',mouth=='calm',L('M0 34Q-9 45 -21 38M0 34Q9 45 21 38',LINE,4))}${face('mouth:sad',mouth=='sad',L('M-17 48Q0 34 17 48',LINE,4.5))}
<g fill="#c98d3f"><circle cx="-26" cy="27" r="2.4"/><circle cx="-34" cy="32" r="2.4"/><circle cx="26" cy="27" r="2.4"/><circle cx="34" cy="32" r="2.4"/></g>${extra||''}</g>`,`data-r="${r}"`)}
const paw=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${ell(0,0,36,22,'#fbc45b')}${L('M-12 4V16M4 5V17','#c98432',4)}</g>`;
const tuft=P('M0 0Q-26 -6 -26 -34Q-6 -52 10 -38Q26 -16 0 0Z','#a04618');
// lying down, with his head on his paws. 0,0 is the ground in the middle
function lionLie(o={}){const s=o.s||1;return part(o.p||'lion',o.x,o.y,`<g transform="scale(${s})">${shade(30,2,270,18)}
${part('tail',232,-26,L('M0 0Q66 6 70 -38Q72 -62 52 -72','#efa940',20)+`<g transform="translate(52 -72) rotate(-60)">${tuft}</g>`)}
${part('belly',70,0,P('M-190 2C-206 -120 -60 -172 60 -160C160 -150 192 -70 178 2Z','url(#bodyL)'))}
${ell(168,-56,80,62,'#f2ad45')}${ell(168,-58,80,62,'url(#bodyL)')}${paw(112,-16,1.15)}
${paw(-196,-14,1.25)}${paw(-36,-14,1.25)}
${lionHead(-116,-98,{k:1.12,...o})}</g>`,'data-tap="lion"')}
// sitting, seen from the front. 0,0 is the ground between his feet
function lionSit(o={}){const s=o.s||1;return part(o.p||'lion',o.x,o.y,`<g transform="scale(${s})">${shade(0,2,170,16)}
${part('tail',96,-30,L('M0 0Q70 10 76 -44Q78 -66 62 -84','#efa940',18)+`<g transform="translate(62 -84) rotate(-40)">${tuft}</g>`)}
${ell(-84,-46,54,48,'#eaa23c')}${ell(84,-46,54,48,'#eaa23c')}
${P('M-84 -4C-104 -130 -70 -210 0 -210C70 -210 104 -130 84 -4Q0 12 -84 -4Z','url(#bodyL)')}
${P('M-46 -8C-58 -110 -40 -160 0 -160C40 -160 58 -110 46 -8Q0 2 -46 -8Z','#ffe3a6')}
${paw(-96,-13,1)}${paw(96,-13,1)}
${part('armL',-62,-130,L('M0 0L8 104','#f0ac44',40)+paw(8,116,.9))}
${o.hand?'':part('armR',62,-130,L('M0 0L-8 104','#f0ac44',40)+paw(-8,116,.9))}
${lionHead(0,-236,{k:1.1,...o})}
${o.hand?part('armR',58,-118,L('M4 8Q62 40 108 -24','#d99238',50)+L('M0 4Q62 36 106 -28','#f3b04a',46)+`<g transform="translate(124 -46)">${ell(0,5,50,25,'#d99238')}${ell(0,0,50,24,'#fbc45b')}${ell(0,-5,32,11,'#ffe3a6')}</g>`):''}</g>`,'data-tap="lion"')}
// walking, body from the side and face to the front. He faces left; data-flip turns him round
const leg=(n,x,f)=>part(n,x,-96,L('M0 0V76',f,40)+`<g transform="translate(-6 82) scale(.95 .8)">${ell(0,0,34,20,f)}${L('M-14 4V14M0 5V15','#c98432',4)}</g>`);
function lionWalk(o={}){const s=o.s||1;return part(o.p||'lion',o.x,o.y,`<g transform="scale(${o.flip?-s:s} ${s})">${shade(0,2,190,15)}
${part('tail',142,-150,L('M0 0Q62 -6 62 -62Q62 -84 46 -96','#efa940',18)+`<g transform="translate(46 -96) rotate(-44)">${tuft}</g>`)}
${leg('leg2',-62,'#e09a38')}${leg('leg4',122,'#e09a38')}
${P('M-130 -130C-130 -210 -60 -214 20 -208C110 -206 160 -190 158 -126C156 -70 100 -66 20 -64C-70 -62 -130 -70 -130 -130Z','url(#bodyL)')}
${leg('leg1',-92,'#f0ac44')}${leg('leg3',92,'#f0ac44')}
${lionHead(-116,-204,{k:.98,...o})}</g>`,'data-tap="lion"')}
// ---------- the mouse, always with the red scarf. 0,0 is the ground between the feet ----------
const ear=(x,y)=>`<circle cx="${x}" cy="${y}" r="24" fill="#8c98ba"/><circle cx="${x}" cy="${y+1}" r="23" fill="url(#mou)"/><circle cx="${x}" cy="${y+3}" r="14.5" fill="#f5b3be"/>`;
const mouseFace=(eyes,mouth)=>`${part('meyes',0,-4,face('meyes:open',eyes=='open',eye(-13,0,.62)+eye(13,0,.62))+face('meyes:happy',eyes=='happy',shut(-13,0,.62,1)+shut(13,0,.62,1))+face('meyes:up',eyes=='up',`<g transform="translate(0 -1)">${eye(-13,0,.66,0)+eye(13,0,.66,0)}</g>`+L('M-22 -15L-10 -19M22 -15L10 -19','#56607f',3)))}
${ell(-20,10,6,4,'#f08c9c','opacity=".6"')}${ell(20,10,6,4,'#f08c9c','opacity=".6"')}
${L('M-16 12L-36 8M-16 16L-35 20M16 12L36 8M16 16L35 20','#6f7a9c',2)}
${face('mmouth:talk',mouth=='talk',ell(0,20,5.5,5.5,'#8c2430'))}${face('mmouth:calm',mouth=='calm',P('M-3.6 15H3.6V22H-3.6Z','#fff')+L('M0 12V15M0 15Q-5 20 -10 16M0 15Q5 20 10 16','#56607f',2.6))}
${ell(0,9,6,4.6,'#e5677c')}`;
const scarf=(x=0,y=0)=>`<g transform="translate(${x} ${y})">${P('M10 2L24 24L8 22Z','#c92f3c')}${P('M-21 -5Q0 7 21 -5L20 6Q0 18 -20 6Z','#ea4351')}</g>`;
function mouse(o={}){const s=o.s||1;return part(o.p||'mouse',o.x,o.y,`<g transform="scale(${s})">${o.air?'':shade(0,1,34,6)}
${part('mtail',16,-14,L('M0 0Q34 8 38 -16Q40 -34 54 -32','#e79aa8',6))}
${ell(-13,-3,13,7,'#f1a9b5')}${ell(13,-3,13,7,'#f1a9b5')}${ell(0,-30,25,29,'url(#mou)')}${ell(0,-26,15,21,'#eef1f9')}
${part('marmL',-20,-42,L('M0 0Q-9 12 0 20','#8c98ba',9)+'<circle cx="1" cy="21" r="5.5" fill="#f1a9b5"/>')}${part('marmR',20,-42,L('M0 0Q9 12 0 20','#8c98ba',9)+'<circle cx="-1" cy="21" r="5.5" fill="#f1a9b5"/>')}
${scarf(0,-54)}${part('mhead',0,-62,`<g transform="translate(0 -22)">${ear(-28,-24)+ear(28,-24)+ell(0,0,34,30,'url(#mou)')+mouseFace(o.eyes||'open',o.mouth||'calm')}</g>`)}</g>`,'data-tap="mouse"')}
// running, body from the side. He faces right
function mouseRun(o={}){const s=o.s||1,l=(n,x,c)=>part(n,x,-20,L('M0 0V13',c,8)+ell(3,17,9,5,'#f1a9b5'));return part(o.p||'mouse',o.x,o.y,`<g transform="scale(${o.flip?-s:s} ${s})">${o.air?'':shade(0,1,46,6)}
${part('mtail',-38,-30,L('M0 0Q-30 10 -44 -10Q-54 -26 -70 -18','#e79aa8',6))}
${l('ml2',-16,'#8490b3')}${l('ml4',20,'#8490b3')}${ell(-4,-34,42,25,'url(#mou)')}${ell(0,-24,28,12,'#eef1f9')}${l('ml1',-26,'#a3aecb')}${l('ml3',12,'#a3aecb')}
<g transform="translate(26 -44) rotate(24)">${scarf(0,0)}</g>${part('mhead',34,-50,`<g transform="translate(6 -18)">${ear(-26,-24)+ear(24,-26)+ell(0,0,33,29,'url(#mou)')+mouseFace(o.eyes||'open',o.mouth||'calm')}</g>`)}</g>`,'data-tap="mouse"')}
// ---------- the place ----------
const SKY={day:['#58b8f5','#d6f1ff'],morning:['#68c3f4','#e6f7ef'],noon:['#45aef2','#c4ecff'],dusk:['#f58a5b','#ffe2a0']};
const LAND={day:['#b9e38d','#93d275','#74c063'],morning:['#c6e597','#9dd67b','#7ac568'],noon:['#b1e085','#88cd6c','#68b85c'],dusk:['#d7c36f','#b1b45b','#8a9f4f']};
const cloud=(n,x,y,k=1)=>part(n,x,y,`<g transform="scale(${k})" fill="#fff" opacity=".93"><ellipse cx="0" cy="0" rx="78" ry="24"/><circle cx="-34" cy="-14" r="28"/><circle cx="8" cy="-26" r="37"/><circle cx="44" cy="-10" r="24"/></g>`,'data-tap="cloud"');
const grass=(x,y,k=1,c='#4fa34f')=>`<g transform="translate(${x} ${y}) scale(${k})">${P('M-26 2Q-24 -18 -36 -30Q-16 -24 -12 -6Q-12 -32 0 -46Q8 -28 8 -6Q14 -24 32 -32Q22 -14 24 2Z',c)}</g>`;
const flower=(n,x,y,c,k=1)=>part(n,x,y,`<g transform="scale(${k})">${L('M0 0Q3 -18 0 -36','#3f9450',5)}${P('M1 -12Q16 -26 20 -12Q12 -4 1 -12Z','#4fae55')}<g fill="${c}" transform="translate(0 -42)">${[0,72,144,216,288].map(a=>`<circle cx="${(Math.sin(a/57.3)*11).toFixed(1)}" cy="${(-Math.cos(a/57.3)*11).toFixed(1)}" r="9.5"/>`).join('')}<circle r="7.5" fill="#ffd23f"/></g></g>`,'data-tap="flower"');
function place(t,{sun=[690,90],hill=400}={}){const s=SKY[t],l=LAND[t],h=hill;return `<linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-460" x2="0" y2="${h}">${stops([[0,s[0]],[1,s[1]]])}</linearGradient><linearGradient id="near" gradientUnits="userSpaceOnUse" x1="0" y1="${h}" x2="0" y2="${h+560}">${stops([[0,l[1]],[1,l[2]]])}</linearGradient>
<rect x="-2500" y="-4000" width="5800" height="6500" fill="url(#sky)"/>${part('sun',...sun,`<circle r="150" fill="url(#glow)"/><circle r="46" fill="#ffd54a"/><circle cx="-6" cy="-7" r="36" fill="#ffe27a"/>`,'data-tap="sun"')}
${P(`M-1500 ${h-10}Q-700 ${h-110} -160 ${h-34}T560 ${h-50}T1300 ${h-64}T2300 ${h-20}V${h+300}H-1500Z`,l[0])}${P(`M-1500 ${h+40}Q-400 ${h-34} 240 ${h+26}T1200 ${h+10}T2300 ${h+40}V2300H-1500Z`,'url(#near)')}`}
function tree(x,y,k=1){return part('tree',x,y,`<g transform="scale(${k})">${shade(0,4,120,14)}${P('M-34 4Q-18 -60 -26 -150Q-30 -210 -70 -236L-52 -250Q-22 -230 -6 -206Q8 -240 52 -262L66 -246Q26 -214 24 -150Q20 -60 40 4Q0 14 -34 4Z','url(#bark)')}${L('M-4 -40Q-8 -90 -4 -130M10 -70Q6 -110 10 -150','#6f3f23',4,'opacity=".5"')}
${part('crown',0,-240,`<g fill="#33904c"><circle cx="-112" cy="-14" r="70"/><circle cx="112" cy="-14" r="70"/><circle cx="0" cy="-20" r="92"/></g><circle cx="-96" cy="-44" r="74" fill="url(#leaf)"/><circle cx="96" cy="-44" r="74" fill="url(#leaf)"/><circle cx="0" cy="-92" r="92" fill="url(#leaf)"/>${L('M-118 -62q12 -14 26 -6M-20 -124q14 -14 30 -4M76 -66q12 -14 26 -6M22 -66q12 -12 24 -4M-52 -34q12 -12 24 -4','#a5e28a',5,'opacity=".7"')}`)}</g>`,'data-tap="tree"')}
const bird=(x,y,k=1)=>part('bird',x,y,`<g transform="scale(${k})">${P('M14 -12L44 -20L40 -4Z','#2f74c9')}${L('M-6 4V14M4 4V14','#e58a2b',3.5)}${ell(0,-12,24,18,'#4a97ea')}${ell(-6,-7,13,11,'#d9ecff')}${part('wing',4,-18,P('M0 0Q20 -2 26 14Q6 18 0 0Z','#2f74c9'))}<circle cx="-16" cy="-30" r="14" fill="#4a97ea"/><circle cx="-20" cy="-33" r="4.2" fill="#22304f"/><circle cx="-21.4" cy="-34.6" r="1.5" fill="#fff"/>${P('M-29 -31L-42 -26L-28 -23Z','#ffb02e')}</g>`,'data-tap="bird"');
const butterfly=(n,x,y,c='#ff8fb3',k=1)=>part(n,x,y,`<g transform="scale(${k})">${part('w'+n,0,0,`<g fill="${c}"><ellipse cx="-13" cy="-8" rx="13" ry="11"/><ellipse cx="13" cy="-8" rx="13" ry="11"/><ellipse cx="-9" cy="8" rx="9" ry="8"/><ellipse cx="9" cy="8" rx="9" ry="8"/></g><g fill="#fff" opacity=".65"><circle cx="-14" cy="-9" r="4"/><circle cx="14" cy="-9" r="4"/></g>`)}${L('M0 -11V12','#4b3350',5)}${L('M0 -12Q-3 -20 -8 -21M0 -12Q3 -20 8 -21','#4b3350',2)}</g>`,'data-tap="butterfly"');
const star=(r=20,c='#ffd23f')=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+(Math.sin(a)*q).toFixed(1)+' '+(-Math.cos(a)*q).toFixed(1)}return `<path d="${d}Z" fill="${c}" stroke="${c}" stroke-width="${r*.3}" stroke-linejoin="round"/>`};
const heart=(k=1)=>P('M0 14C-30 -6 -18 -28 0 -12C18 -28 30 -6 0 14Z','#ff5f7e',`transform="scale(${k})"`);
// ---------- the net: two halves, held together by four ropes that can be bitten through. 0,0 is the ground in the middle ----------
const NET='M3 -366C80 -372 150 -330 178 -232C204 -140 214 -70 246 -4Q226 8 205 -1Q184 9 163 0Q142 9 121 0Q100 9 79 0Q58 9 37 0Q20 7 3 0Z';
function net(x,y,{s=1,ties=true}={}){const half=(n,q)=>{let g='';for(let c=-420;c<700;c+=66)g+=`M0 ${c-420}Q140 ${c-262} 280 ${c-140}M0 ${c}Q140 ${c-122} 280 ${c-280}`;const rope=(d,w)=>L(d,'#9a6b35',w+3.5)+L(d,'#f4e0b0',w);
 return part(n,0,0,`<g transform="scale(${q} 1)"><g clip-path="url(#half)">${rope(g,3.4)}</g>${rope(NET,5)}</g>`)};
 const tie=i=>part('tie'+i,0,-54-i*64,`<rect x="-62" y="-32" width="124" height="64" fill="#fff" opacity="0"/>${L('M-20 0Q0 9 20 0','#a82433',19)}${L('M-20 0Q0 9 20 0','#ef5a5f',12)}<circle cx="-20" cy="0" r="12" fill="#a82433"/><circle cx="20" cy="0" r="12" fill="#a82433"/><circle cx="-20" cy="-1" r="8" fill="#ef5a5f"/><circle cx="20" cy="-1" r="8" fill="#ef5a5f"/>`,`data-tap="tie${i}"`);
 return `<clipPath id="half"><path d="${NET}"/></clipPath>`+part('net',x,y,`<g transform="scale(${s})">${half('netL',-1)}${half('netR',1)}${ties?[0,1,2].map(tie).join(''):''}</g>`)}
