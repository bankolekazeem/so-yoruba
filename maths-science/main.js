// ---------- the page around the picture: buttons, the end of a round, and the parents' page ----------
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const ui=name=>{const home=name=='home';$('home').hidden=home;$('title').hidden=$('parent').hidden=!home;$('after').hidden=true};
// the end of a round: something to try for real, and a way on
let lastGame='';const ending=(from,k)=>{lastGame=from;$('real').textContent=REAL[from];$('after').dataset.born=k||'';$('after').hidden=false};
$('again').onclick=()=>{wake();go(lastGame)};$('out').onclick=()=>{wake();go('home',{fresh:$('after').dataset.born})};$('home').onclick=()=>{wake();go('home')};
// the balloon the child painted keeps flying over the land
let balloon=null;const loadBalloon=()=>{const s=ls.get('balloon');balloon=null;if(s?.startsWith('data:image/png;base64,')){const i=new Image();i.onload=()=>balloon=i;i.src=s}};loadBalloon();
musicOn=ls.get('music')!='off';loadVoice();
// ---------- parents: press and hold for one second, or use the keyboard ----------
let hold;const label='Hold for parents',msg=t=>$('msg').textContent=t,open=()=>{clearTimeout(hold);say0();rest();$('game').hidden=true;$('panel').hidden=false;document.body.classList.add('read');msg('');rows();scrollTo(0,0)};
$('parent').onpointerdown=()=>{$('parent').textContent='Keep holding';clearTimeout(hold);hold=setTimeout(open,1000)};
for(const x of ['pointerup','pointerleave','pointercancel'])$('parent').addEventListener(x,()=>{clearTimeout(hold);$('parent').textContent=label});
$('parent').onclick=e=>{if(e.detail==0)open()};$('parent').oncontextmenu=e=>e.preventDefault();
$('done').onclick=()=>{rec?.stop();editing=null;voiceEl.pause();cut?.();$('panel').hidden=true;$('game').hidden=false;document.body.classList.remove('read');$('parent').textContent=label;wake();start('home')};
let sure=0;$('panel').addEventListener('click',e=>{const d=e.target.dataset;if(rec||asking)return;if(d.top){most=+d.top;ls.set('top',most);rows()}if(d.upto){upTo=+d.upto;ls.set('upto',upTo);rows()}if(d.voice){voice=d.voice;rows()}if(d.accent){accent=d.accent;ls.set('voice',accent);loadVoice();rows();wake();const t=Date.now(),go=()=>{if($('panel').hidden||rec)return;if(ready('tri')&&ac?.state=='running')playReady('tri');else if(Date.now()-t<4000)setTimeout(go,100)};go()}if(d.music){musicOn=d.music=='on';ls.set('music',d.music);rows()}
 if(d.eggs){if(Date.now()-sure>6000){sure=Date.now();msg('This sends the hatched babies, the flowers, the butterflies and the painted balloon away so he can find them again. Recordings stay. Tap again to do it.')}else{sure=0;born=[];ls.set('born','[]');ls.set('balloon','');ls.set('garden','');ls.set('flies','');loadBalloon();msg('The eggs are ready to hatch again.')}}});
function rows(){for(const [a,v] of [['top',most],['upto',upTo],['voice',voice],['music',musicOn?'on':'off'],['accent',accent]])document.querySelectorAll(`[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]==v));
 const row=id=>{const k0=lang+'_'+id,k=k0+(voice=='m'?'_m':''),t=text[k0],who=[clips[k0]&&'Dad',clips[k0+'_m']&&'Mom'].filter(Boolean).join(' and ');
  if(editing==k0)return `<div class="row ed" data-id="${k}"><input id="ed" maxlength="60" lang="${lang}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Words for ${esc(X[id][0])}" value="${esc(t)}"><div><button data-a="ok" class="main">Save</button><button data-a="no">Cancel</button><button data-a="orig">Use original</button></div></div>`;
  return `<div class="row" data-id="${k}"><span><b lang="${lang}">${t?esc(t):'Add your own words'}</b><small>${who?'Recorded by '+who:ready(id)?'The ready voice says it':'No recording yet'}</small></span><button data-a="edit">Edit</button>${clips[k]?'<button data-a="play">Play</button>':''}<button data-a="rec">Record</button><label class="file">Add file<input type="file" id="f_${k}" accept="audio/*,video/mp4,video/webm,.m4a,.mp3,.wav,.ogg"></label></div>`};
 let was='';$('rows').innerHTML=Object.keys(X).map(k=>{const h=X[k][2]==was?'':`${was=='Sums'?'</details>':''}${(was=X[k][2])=='Sums'?'<details><summary>Sums, in words</summary>':`<h3>${was}</h3>`}`;return h+row(k)}).join('')}
// every clip becomes a short trimmed WAV, so it plays on iPhone and Android alike
async function toWav(blob,max=6){wake();const b=await ac.decodeAudioData(await blob.arrayBuffer()),R=16000,off=new OfflineAudioContext(1,Math.ceil(Math.min(b.duration,30)*R),R),s=off.createBufferSource();s.buffer=b;s.connect(off.destination);s.start();
 const d=(await off.startRendering()).getChannelData(0);let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v));if(pk<.005)throw Error('silent');
 let a=0,z=d.length-1;while(Math.abs(d[a])<pk*.06)a++;while(Math.abs(d[z])<pk*.06)z--;a=Math.max(0,a-1200);z=Math.min(d.length,z+2400,a+max*R);
 const u=new DataView(new ArrayBuffer(44+(z-a)*2)),t=(o,x)=>[...x].forEach((c,i)=>u.setUint8(o+i,c.charCodeAt(0)));
 t(0,'RIFF');u.setUint32(4,36+(z-a)*2,true);t(8,'WAVEfmt ');u.setUint32(16,16,true);u.setUint16(20,1,true);u.setUint16(22,1,true);u.setUint32(24,R,true);u.setUint32(28,R*2,true);u.setUint16(32,2,true);u.setUint16(34,16,true);t(36,'data');u.setUint32(40,(z-a)*2,true);
 for(let i=a;i<z;i++)u.setInt16(44+(i-a)*2,Math.max(-1,Math.min(1,d[i]*.9/pk))*32767,true);
 return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([u.buffer],{type:'audio/wav'}))})}
const called=k=>text[base(k)]||X[base(k).slice(3)][0];
async function save(k,blob){msg('Saving…');let wav;try{wav=await toWav(blob,6)}catch(e){return msg(e.message=='silent'?'That recording was silent. Please try again.':'That file could not be read as sound. Try an MP3, M4A or WAV.')}
 clips[k]=wav;if(!$('panel').hidden){if(!editing)rows();play(wav)}try{await keep(k,wav);msg(called(k)+' is saved.')}catch{msg(called(k)+' plays now but could not be saved. It will be gone when you close this page.')}}
$('rows').onchange=e=>{const f=e.target.files?.[0];if(f)save(e.target.closest('.row').dataset.id,f)};
$('rows').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.row').dataset.id,k0=base(id),a=b.dataset.a,ed=$('ed');
 if(rec&&a!='rec')return;
 if(a=='edit'){editing=k0;rows();$('ed').focus();return}
 if(a=='no'){editing=null;rows();return}
 if(a=='ok'||a=='orig'){const v=a=='orig'?'':ed.value.normalize('NFC').trim();text[k0]=v||ORIG[k0];editing=null;rows();try{await keep('t_'+k0,v);msg(called(k0)+' is saved.')}catch{msg('Changed for now, but it could not be saved.')}return}
 if(a=='play')return play(clips[id]);
 if(rec){rec.stop();return}
 if(asking)return;asking=true;voiceEl.pause();session('auto');let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(st)}catch{st?.getTracks().forEach(t=>t.stop());rec=null;session('playback');msg('The microphone is not available here. Allow the microphone for this app in Settings, or record in your voice recorder app and tap Add file.');return}finally{asking=false}
 const parts=[];rec.ondataavailable=x=>parts.push(x.data);const lim=setTimeout(()=>rec?.stop(),6000);
 rec.onstop=()=>{clearTimeout(lim);st.getTracks().forEach(t=>t.stop());session('playback');const type=rec.mimeType;rec=null;b.className='';b.textContent='Record';save(id,new Blob(parts,{type}))};
 rec.start();b.className='live';b.textContent='Stop';msg('Recording. Say it now.')};
// move voices and spelling fixes between a family's own devices as one file; nothing is uploaded
$('send').onclick=async()=>{const items={...clips};for(const k in ORIG)if(text[k]!=ORIG[k])items['t_'+k]=text[k];if(!Object.keys(items).length)return msg('There is nothing to send yet. Record a word first.');
 const f=new File([JSON.stringify({app:'maths-science',items})],'count-and-splash-voices.txt',{type:'text/plain'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});msg('Voices sent. On the other device, tap Get voices and pick the file.');return}catch(e){if(e.name=='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);msg('Saved as count-and-splash-voices.txt in your downloads.')};
$('get').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(d.app!='maths-science')throw 0}catch{return msg('That is not a Count and splash voices file. Look for count-and-splash-voices.txt.')}
 let n=0,bad=0;for(const [k,v] of Object.entries(d.items||{})){if(!take(k,v))continue;n++;try{await keep(k,v)}catch{bad++}}rows();msg(bad?'Some items play now but could not be saved. Please try again.':n+' items added to this device.')};
(async()=>{try{const s=await store('readonly'),k=await ask(s.getAllKeys()),v=await ask((await store('readonly')).getAll());k.forEach((id,i)=>{if(!clips[id])take(id,v[i])});if(!$('panel').hidden&&!rec&&!editing)rows()}catch{msg('Saved recordings could not load. Close the app and open it again.')}})();
// ---------- begin ----------
const start=(name,arg)=>{iris=1;busy=false;swipe=null;enter(name,arg);resume()};
// turning the device starts the same place again at the new shape; a finished round is not lost
let shape='';const sized=()=>{if($('game').hidden)return;const r=cv.getBoundingClientRect(),s=Math.round(r.width)+'x'+Math.round(r.height);if(s==shape||!r.width)return;const first=!shape;shape=s;SAFE=0;fit();SAFE=Math.round($('safe').getBoundingClientRect().height*W/r.width);if(!first&&nowName=='egg'&&!$('after').hidden)start('home',{fresh:$('after').dataset.born});else start(nowName||'home',nowArg)};
let sizeT;addEventListener('resize',()=>{clearTimeout(sizeT);sizeT=setTimeout(sized,120)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)rest();else if(!$('game').hidden)resume()});
addEventListener('blur',()=>{if(!$('game').hidden)quiet()});
sized();document.fonts?.ready.then(()=>{});
navigator.serviceWorker?.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active?.postMessage('fill')).catch(()=>{});
