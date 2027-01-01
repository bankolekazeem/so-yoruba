// Kind hands, part 6: the parents page and the start of the game
// ---------- parents: press and hold for one second, or use the keyboard ----------
let hold;const label='Hold for parents',openParents=()=>{letGo();hush();ac?.suspend();session('auto');$('game').hidden=true;$('panel').hidden=false;$('name').value=name;msg('');rows();scrollTo(0,0)},msg=t=>$('msg').textContent=t;
$('parent').onpointerdown=()=>{$('parent').textContent='Keep holding';clearTimeout(hold);hold=setTimeout(openParents,1000)};
for(const x of ['pointerup','pointerleave','pointercancel'])$('parent').addEventListener(x,()=>{clearTimeout(hold);$('parent').textContent=label});
$('parent').onclick=e=>{if(e.detail==0)openParents()};$('parent').oncontextmenu=e=>e.preventDefault();
$('done').onclick=()=>{rec?.stop();editing=null;hush();session('playback');$('panel').hidden=true;$('game').hidden=false;$('parent').textContent=label;AC();fit();enter(sceneName=='bed'?'bed':'title')};
$('saveName').onclick=()=>{name=$('name').value.normalize('NFC').trim().slice(0,24);ls.set('name',name);msg(name?name+' is saved on this device.':'The name is removed.')};
$('panel').addEventListener('click',e=>{const d=e.target.dataset;if(rec||asking)return;if(d.music){quiet=d.music=='off';ls.set('music',d.music);rows()}if(d.accent){accent=d.accent;ls.set('voice',accent);rows();loadVoice().then(()=>{const v=talk[accent]?.hello;if(v)play('data:audio/mpeg;base64,'+v)})}if(d.voice){voice=d.voice;rows()}});
function rows(){for(const [a,v] of [['music',quiet?'off':'on'],['accent',accent],['voice',voice]])document.querySelectorAll(`[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]==v));
 const row=id=>{const k0=lang+'_'+id,k=k0+(voice=='m'?'_m':''),t=words(k0),other=lang=='yo'?X[id][0]:'',who=[clips[k0]&&'Dad',clips[k0+'_m']&&'Mom'].filter(Boolean).join(' and ');
  if(editing==k0)return `<div class="row ed" data-id="${k}"><input id="ed" maxlength="${id=='song'?200:60}" lang="${lang}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Words for ${esc(X[id][0])}" value="${esc(t)}">${lang=='yo'?`<div>${['ẹ','ọ','ṣ','\u0301','\u0300'].map(c=>`<button data-c="${c}">${c=='\u0301'?'High tone ´':c=='\u0300'?'Low tone `':c}</button>`).join('')}</div>`:''}<div><button data-a="ok" class="main">Save</button><button data-a="no">Cancel</button><button data-a="orig">Use original</button></div></div>`;
  return `<div class="row" data-id="${k}"><span><b lang="${lang}">${t?esc(t):'Add your own words'}</b><small>${[other,X[id][2],who].filter(Boolean).map(esc).join(', ')}</small></span><button data-a="edit">Edit</button>${clips[k]?'<button data-a="play">Play</button>':''}<button data-a="rec">Record</button><label class="file">Add file<input type="file" id="f_${k}" accept="audio/*,video/mp4,video/webm,.m4a,.mp3,.wav,.ogg"></label></div>`},ids=Object.keys(X).filter(i=>!X[i][3]);
 $('rows').innerHTML='<h3>Phrases</h3>'+ids.filter(i=>i!='song').map(row).join('')+'<h3>Your song</h3>'+row('song')+`<details id="gs"${$('gs')?.open?' open':''}><summary>Lines of the little songs</summary>${Object.keys(X).filter(i=>/^s\d[a-d]$/.test(i)).map(row).join('')}</details>`+[[2,'Helping lines'],[3,'Names of things']].map(([g,h])=>{const o=$('g'+g)?.open;return `<details id="g${g}"${o?' open':''}><summary>${h}</summary>${Object.keys(X).filter(i=>X[i][3]==g&&!/^s\d[a-d]$/.test(i)).map(row).join('')}</details>`}).join('')}
// every clip becomes a short trimmed WAV, so it plays on iPhone and Android alike
async function toWav(blob,max=6){ac=ac||new AudioContext();const b=await ac.decodeAudioData(await blob.arrayBuffer()),R=16000,off=new OfflineAudioContext(1,Math.ceil(Math.min(b.duration,30)*R),R),s=off.createBufferSource();s.buffer=b;s.connect(off.destination);s.start();
 const d=(await off.startRendering()).getChannelData(0);let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v));if(pk<.005)throw Error('silent');
 let a=0,z=d.length-1;while(Math.abs(d[a])<pk*.06)a++;while(Math.abs(d[z])<pk*.06)z--;a=Math.max(0,a-1200);z=Math.min(d.length,z+2400,a+max*R);
 const u=new DataView(new ArrayBuffer(44+(z-a)*2)),t=(o,x)=>[...x].forEach((c,i)=>u.setUint8(o+i,c.charCodeAt(0)));
 t(0,'RIFF');u.setUint32(4,36+(z-a)*2,true);t(8,'WAVEfmt ');u.setUint32(16,16,true);u.setUint16(20,1,true);u.setUint16(22,1,true);u.setUint32(24,R,true);u.setUint32(28,R*2,true);u.setUint16(32,2,true);u.setUint16(34,16,true);t(36,'data');u.setUint32(40,(z-a)*2,true);
 for(let i=a;i<z;i++)u.setInt16(44+(i-a)*2,Math.max(-1,Math.min(1,d[i]*.9/pk))*32767,true);
 return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([u.buffer],{type:'audio/wav'}))})}
const called=k=>words(base(k))||X[base(k).slice(3)][0];
async function save(k,blob){msg('Saving…');let wav;try{wav=await toWav(blob,/_song/.test(k)?25:6)}catch(e){return msg(e.message=='silent'?'That recording was silent. Please try again.':'That file could not be read as sound. Try an MP3, M4A or WAV.')}
 clips[k]=wav;if(!$('panel').hidden){if(!editing)rows();play(wav)}try{await keep(k,wav);msg(called(k)+' is saved.')}catch{msg(called(k)+' plays now but could not be saved. It will be gone when you close this page.')}}
$('rows').onchange=e=>{const f=e.target.files?.[0];if(f)save(e.target.closest('.row').dataset.id,f)};
$('rows').onpointerdown=e=>{if(e.target.dataset.c)e.preventDefault()};
$('rows').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.row').dataset.id,k0=base(id),a=b.dataset.a,ed=$('ed');
 if(b.dataset.c){ed.setRangeText(b.dataset.c,ed.selectionStart,ed.selectionEnd,'end');ed.focus();return}
 if(rec&&a!='rec')return;
 if(a=='edit'){editing=k0;rows();$('ed').focus();return}
 if(a=='no'){editing=null;rows();return}
 if(a=='ok'||a=='orig'){const v=a=='orig'?'':ed.value.normalize('NFC').trim();text[k0]=v||ORIG[k0];editing=null;rows();try{await keep('t_'+k0,v);msg(called(k0)+' is saved.')}catch{msg('Changed for now, but it could not be saved.')}return}
 if(a=='play')return play(clips[id]);
 if(rec){rec.stop();return}
 if(asking)return;asking=true;hush();let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true});if($('panel').hidden){st.getTracks().forEach(t=>t.stop());return}rec=new MediaRecorder(st)}catch{st?.getTracks().forEach(t=>t.stop());rec=null;msg('The microphone is not available here. Allow the microphone for this app in Settings, or record in your voice recorder app and tap Add file.');return}finally{asking=false}
 const parts=[];rec.ondataavailable=x=>parts.push(x.data);const lim=setTimeout(()=>rec?.stop(),/_song/.test(id)?25000:6000);
 rec.onstop=()=>{clearTimeout(lim);st.getTracks().forEach(t=>t.stop());const type=rec.mimeType;rec=null;b.className='';b.textContent='Record';save(id,new Blob(parts,{type}))};
 rec.start();b.className='live';b.textContent='Stop';msg('Recording. Say it now.')};
// move voices and spelling fixes between a family's own devices as one file; nothing is uploaded, and the child's name is not included
$('send').onclick=async()=>{const items={...clips};for(const k in ORIG)if(text[k]!=ORIG[k])items['t_'+k]=text[k];if(!Object.keys(items).length)return msg('There is nothing to send yet. Record a phrase first.');
 const f=new File([JSON.stringify({app:'kind-hands',items})],'kind-hands-voices.txt',{type:'text/plain'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});msg('Voices sent. On the other device, tap Get voices and pick the file.');return}catch(e){if(e.name=='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);msg('Saved as kind-hands-voices.txt in your downloads.')};
$('get').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d;try{d=JSON.parse(await f.text());if(d.app!='kind-hands')throw 0}catch{return msg('That is not a Kind hands voices file. Look for kind-hands-voices.txt.')}
 let n=0,bad=0;for(const [k,v] of Object.entries(d.items||{})){if(!take(k,v))continue;n++;try{await keep(k,v)}catch{bad++}}rows();msg(bad?'Some items play now but could not be saved. Please try again.':n+' items added to this device.')};
// ---------- start ----------
$('home').onclick=()=>{if(!swap)scene.exit?scene.exit():go('village')};
document.addEventListener('visibilitychange',()=>{if(document.hidden){letGo();hush();rec?.stop();ac?.suspend()}else if($('panel').hidden)ac?.resume().catch(()=>{})});
let turnT=0;addEventListener('resize',()=>{clearTimeout(turnT);turnT=setTimeout(()=>{if($('panel').hidden){letGo();fit()}},120)});
cv.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('touchmove',e=>{if($('panel').hidden)e.preventDefault()},{passive:false});
fit();enter('title');ready=true;requestAnimationFrame(frame);
(async()=>{try{const s=await store('readonly'),k=await ask(s.getAllKeys()),v=await ask((await store('readonly')).getAll());k.forEach((id,i)=>{if(!clips[id])take(id,v[i])});if(!$('panel').hidden&&!rec&&!editing)rows()}catch{msg('Saved recordings could not load. Close the app and open it again.')}})();
navigator.serviceWorker?.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active?.postMessage('fill')).catch(()=>{});
