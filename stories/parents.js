// Stories, part 5: the parents page and the start
let hold,voice='d',recLang='yo',editing=null,sure=null,S=STORIES.lion;const label='Hold for parents',msg=t=>$('msg').textContent=t;
const openParents=()=>{turn++;hush();ac?.suspend().catch(()=>{});session('auto');$('app').hidden=true;$('panel').hidden=false;document.body.classList.add('read');msg('');editing=sure=null;famUI();rows();scrollTo(0,0);sync()};
$('parent').onpointerdown=()=>{$('parent').textContent='Keep holding';clearTimeout(hold);hold=setTimeout(openParents,1000)};
for(const x of['pointerup','pointerleave','pointercancel'])$('parent').addEventListener(x,()=>{clearTimeout(hold);$('parent').textContent=label});$('parent').onclick=e=>{if(e.detail==0)openParents()};
$('done').onclick=()=>{rec?.stop();hush();session('playback');$('panel').hidden=true;$('app').hidden=false;document.body.classList.remove('read');$('parent').textContent=label;touchAt=frameAt=performance.now();AC();shelf()};
const idOf=u=>`${recLang}_${S.id}_${u.key}`,slot=u=>idOf(u)+(voice=='m'?'_m':'');
let thumbs={};const thumb=u=>{const s=S,i=s.pages.findIndex(p=>p.unit==u.key);if(i<0)return '';return thumbs[s.id+u.key]??=`<svg viewBox="0 0 800 600" aria-hidden="true">${still1(DEFS+s.pages[i].draw(),'th'+s.id+u.key)}</svg>`};
function rows(){for(const[a,v]of[['accent',accent],['voice',voice],['rl',recLang]])document.querySelectorAll(`[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]==v));
 const L=S,left=L.units.filter(u=>u.need&&!recorded(`yo_${S.id}_${u.key}`)).length,row=u=>{const k=idOf(u),who=[clips[k]&&'Dad',clips[k+'_m']&&'Mom'].filter(Boolean).join(' and '),mine=clips[slot(u)],t=text[`yo_${S.id}_${u.key}`];
  return `<div class="row" data-u="${u.key}">${thumb(u)}<span><small>${esc(u.name)}${u.need?'':', if you like'}</small><b>${esc(u.say.map(s=>s.t).join(' '))}</b>${u.see?`<small>${esc(u.see)}</small>`:''}${t&&recLang=='yo'?`<b lang="yo">${esc(t)}</b>`:''}${who?`<small class="has">Recorded by ${who}</small>`:''}</span><button data-a="rec">${sure==u.key?'Tap again to replace':'Record'}</button>${mine?'<button data-a="play">Play</button>':''}${recLang=='yo'?`<button data-a="edit">${t?'Change words':'Add words'}</button>`:''}${editing==u.key?`<textarea id="ed" lang="yo" maxlength="400" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Yorùbá words for ${esc(u.name)}">${esc(t||'')}</textarea><button data-a="ok" class="main">Save words</button><button data-a="no">Cancel</button>`:''}</div>`};
 $('which').innerHTML=Object.values(STORIES).map(s=>`<button data-st="${s.id}" aria-pressed="${s==S}">${canYo(s.id)?'✓ ':''}${esc(s.title)}</button>`).join('');
 $('rows').innerHTML=`<h3>${esc(L.title)}</h3><p>${left?`Yorùbá: ${left} of ${L.units.filter(u=>u.need).length} recordings still needed.`:'Yorùbá: ready. The green button is on the shelf.'}</p>`+L.units.map(row).join('')}
$('panel').addEventListener('click',e=>{const d=e.target.dataset;if(rec||asking||!d)return;if(d.accent){accent=d.accent;ls.set('voice',accent);rows();loadVoice().then(()=>{const s=line('lion_t');if(s&&accent==d.accent&&!$('panel').hidden)play(s)});AC()}if(d.voice){voice=d.voice;sure=null;rows()}if(d.st){S=STORIES[d.st];sure=editing=null;rows()}if(d.rl){recLang=d.rl;sure=editing=null;rows()}});
async function toWav(blob,max=6){ac=ac||new AudioContext();const b=await ac.decodeAudioData(await blob.arrayBuffer()),R=16000,off=new OfflineAudioContext(1,Math.ceil(Math.min(b.duration,30)*R),R),s=off.createBufferSource();s.buffer=b;s.connect(off.destination);s.start();
 const d=(await off.startRendering()).getChannelData(0);let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v));if(pk<.005)throw Error('silent');
 let a=0,z=d.length-1;while(Math.abs(d[a])<pk*.06)a++;while(Math.abs(d[z])<pk*.06)z--;a=Math.max(0,a-1200);z=Math.min(d.length,z+2400,a+max*R);
 const u=new DataView(new ArrayBuffer(44+(z-a)*2)),t=(o,x)=>[...x].forEach((c,i)=>u.setUint8(o+i,c.charCodeAt(0)));
 t(0,'RIFF');u.setUint32(4,36+(z-a)*2,true);t(8,'WAVEfmt ');u.setUint32(16,16,true);u.setUint16(20,1,true);u.setUint16(22,1,true);u.setUint32(24,R,true);u.setUint32(28,R*2,true);u.setUint16(32,2,true);u.setUint16(34,16,true);t(36,'data');u.setUint32(40,(z-a)*2,true);
 for(let i=a;i<z;i++)u.setInt16(44+(i-a)*2,Math.max(-1,Math.min(1,d[i]*.9/pk))*32767,true);
 return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([u.buffer],{type:'audio/wav'}))})}
async function save(u,key,blob){msg('Saving…');let wav;try{wav=await toWav(blob,30)}catch(e){return msg(e.message=='silent'?'That recording was silent. Please try again.':'That recording could not be read. Please try again.')}
 clips[key]=wav;rows();if(!$('panel').hidden)play(wav);try{await keep(key,wav);msg(u.name+' is saved.')}catch{msg(u.name+' plays now but could not be saved. It will be gone when you close this page.')}changed(key)}
$('rows').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,u=S.units.find(q=>q.key==b.closest('.row').dataset.u),key=slot(u);
 if(rec){if(a=='rec'&&b.classList.contains('live'))rec.stop();return}if(asking)return;
 if(a=='edit'){editing=u.key;rows();$('ed').focus();return}if(a=='no'){editing=null;rows();return}
 if(a=='ok'){const v=$('ed').value.normalize('NFC').trim(),k=`yo_${S.id}_${u.key}`;text[k]=v;editing=null;rows();try{await keep('t_'+k,v);msg('The words are saved.')}catch{msg('Changed for now, but it could not be saved.')}changed('t_'+k);return}
 if(a=='play'){AC();return play(clips[key])}
 if(a!='rec')return;if(clips[key]&&sure!=u.key){sure=u.key;rows();return}
 sure=null;asking=true;hush();session('auto');let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true});if($('panel').hidden){st.getTracks().forEach(t=>t.stop());asking=false;return}rec=new MediaRecorder(st,{audioBitsPerSecond:128000})}catch{st?.getTracks().forEach(t=>t.stop());asking=false;rec=null;return msg('The microphone did not open. Allow the microphone for this website, then try again.')}
 asking=false;const parts=[],r=rec;r.ondataavailable=x=>parts.push(x.data);let full=false;const lim=setTimeout(()=>{full=true;if(r.state!='inactive')r.stop()},30000);
 r.onstop=async()=>{clearTimeout(lim);st.getTracks().forEach(t=>t.stop());rec=null;rows();await save(u,key,new Blob(parts,{type:r.mimeType}));if(full)msg('That page reached 30 seconds and is saved. Play it to check that the end is there.')};
 r.start();b.className='live';b.textContent='Stop';msg('Recording '+u.name+'. Tell it slowly, then tap Stop.')};
// move voices between a family's own devices as one file. This one uploads nothing
$('send').onclick=async()=>{if(rec||asking)return;const items={...clips};for(const k in text)if(text[k])items['t_'+k]=text[k];if(!Object.keys(items).length)return msg('There is nothing to send yet. Record a page first.');
 const f=new File([JSON.stringify({app:'stories',items})],'story-voices.txt',{type:'text/plain'});if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});msg('Voices sent. On the other device, tap Get voices and pick the file.');return}catch(e){if(e.name=='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);msg('Saved as story-voices.txt in your downloads.')};
$('get').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||rec||asking)return;let d;try{d=JSON.parse(await f.text());if(d.app!='stories')throw 0}catch{return msg('That is not a story voices file. Look for story-voices.txt.')}
 let n=0,bad=0;for(const[k,v]of Object.entries(d.items||{})){if(!take(k,v))continue;n++;try{await keep(k,v)}catch{bad++}changed(k)}rows();msg(bad?'Some items play now but could not be saved. Please try again.':n+' items added to this device.')};
// ---------- start ----------
shelf();requestAnimationFrame(frame);
(async()=>{try{const s=await store('readonly'),[k,v]=await Promise.all([ask(s.getAllKeys()),ask(s.getAll())]);k.forEach((id,i)=>{if(!clips[id])take(id,v[i])});if(!story&&$('panel').hidden)shelf();else if(!$('panel').hidden&&!rec&&!editing)rows()}catch{}famUI();sync()})();
navigator.serviceWorker?.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active?.postMessage('fill')).catch(()=>{});
