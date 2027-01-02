// Stories: Family voices. Record on one phone and the other devices get the recordings by themselves, as in Sọ Yorùbá.
// It uses the same family code and the same separate voices page, and keeps its own list there, so the Sọ Yorùbá recordings are never touched.
// Everything is locked with the family code on this device before it leaves. list.json belongs to Sọ Yorùbá: its salt says which family code is in use, and it is only written here when it does not exist yet.
const OWNER=location.hostname.endsWith('.github.io')?location.hostname.split('.')[0]:'test',VR='so-yoruba-voices',API='https://api.github.com/repos/'+OWNER+'/'+VR,PUB='../../'+VR+'/',LIST='stories.json',DIR='stories/';
const sy=k=>{try{return localStorage.getItem('sy_'+k)}catch{return null}},unset=k=>{try{localStorage.removeItem('st_'+k)}catch{}},js=(k,d)=>{try{return JSON.parse(ls.get(k))||d}catch{return d}};
// on the same phone and browser the code and key from Sọ Yorùbá are used, so nothing has to be typed again
const famCode=()=>ls.get('off')?null:sy('code')||ls.get('code'),famToken=()=>famCode()?sy('token')||ls.get('token'):null;
const enc=new TextEncoder(),dec=new TextDecoder(),b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un64=s=>Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)),rand=n=>crypto.getRandomValues(new Uint8Array(n));
const cleanCode=s=>{s=s.toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length==16?s.match(/.{4}/g).join('-'):''},newCode=()=>cleanCode([...rand(16)].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x&31]).join(''));
const mkKey=async(code,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un64(salt),iterations:300000},await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const lock=async(k,s)=>{const iv=rand(12),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,enc.encode(s))),o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);return o},unlock=async(k,u)=>dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},k,u.slice(12)));
let famKey=null,famFor='',syncing=false,pushT=0;const stat=t=>$('state').textContent=t;
const getKey=async(l,code)=>{const id=l.salt+code;if(famFor==id)return famKey;const k=await mkKey(code,l.salt);if(await unlock(k,un64(l.check)).catch(()=>'')!='so-yoruba')throw Error('code');famKey=k;famFor=id;return k};
const gh=async(p,o={})=>{const x=await fetch(API+p,{...o,cache:'no-store',headers:{Authorization:'Bearer '+famToken(),Accept:'application/vnd.github+json'}});if(!x.ok){const e=Error('github');e.status=x.status;throw e}return x.json()};
// seen: which online file each recording on this device matches, for one salt. A new family code has a new salt, so then everything is sent again
const seenFor=salt=>{const s=js('seen',{});return s.salt==salt?s.items:{}},saveSeen=(salt,items)=>ls.set('seen',JSON.stringify({salt,items}));
const page1=async f=>{const x=await fetch(PUB+f+'?t='+Date.now(),{cache:'no-store'});if(x.status==404)return null;if(!x.ok)throw Error('net');return x.json()};
async function pull(code){const l=await page1('list.json');if(!l)throw Error('empty');if(l.gone)throw Error('gone');const k=await getKey(l,code),mine=await page1(LIST);if(!mine||mine.salt!=l.salt)return 0;
 const seen=seenFor(l.salt),dirty=js('dirty',{}),send=!!famToken();let n=0,missed=0;
 for(const[id,f]of Object.entries(mine.items)){const t=id.startsWith('t_'),here=t?text[id.slice(2)]!=null:!!clips[id];if(seen[id]==f&&here||dirty[id]||send&&here&&!seen[id]||!/^[a-f0-9]{24}$/.test(f))continue;
  let v;try{const y=await fetch(PUB+DIR+f);if(!y.ok)throw 0;v=await unlock(k,new Uint8Array(await y.arrayBuffer()))}catch{missed++;continue}
  if(famCode()!=code)return n;if(js('dirty',{})[id])continue;const old=t?null:clips[id];if(!take(id,v))continue; // a page this version does not know yet is fetched again after an update
  try{if(old&&!seen[id]&&old!=v)await keep('old_'+id,old);await keep(id,v)}catch{missed++;continue}seen[id]=f;saveSeen(l.salt,seen);n++}
 if(n){if(!$('panel').hidden){if(!rec&&!asking&&!editing)rows()}else if(!story)shelf()}if(missed)throw Error('some');return n}
const readFile=async(f,top)=>{try{return JSON.parse(dec.decode(un64((await gh('/contents/'+f+'?ref='+top)).content)))}catch(e){if(e.status!=404)throw e;return null}};
async function push(code){for(let go=0;go<3;go++){const top=(await gh('/git/ref/heads/main')).object.sha,tree=[],add=(path,content)=>tree.push({path,mode:'100644',type:'blob',content});let l=await readFile('list.json',top);
  if(l?.gone)throw Error('gone');if(!l){const salt=b64(rand(16));l={v:1,salt,check:b64(await lock(await mkKey(code,salt),'so-yoruba')),items:{}};add('list.json',JSON.stringify(l));add('.nojekyll','')}
  const k=await getKey(l,code),was=await readFile(LIST,top),mine=was?.salt==l.salt?was:{v:1,salt:l.salt,items:{}},seen=seenFor(l.salt),sent=js('dirty',{});
  const ids=[...Object.keys(clips),...Object.keys(text).map(x=>'t_'+x)].filter(id=>sent[id]||!seen[id]).slice(0,12);if(!ids.length)return 0;
  let i=0;for(const id of ids){stat('Sending '+ ++i+' of '+ids.length+'…');const v=id.startsWith('t_')?text[id.slice(2)]:clips[id],f=[...rand(12)].map(x=>x.toString(16).padStart(2,'0')).join(''),b=await gh('/git/blobs',{method:'POST',body:JSON.stringify({content:b64(await lock(k,v)),encoding:'base64'})});tree.push({path:DIR+f,mode:'100644',type:'blob',sha:b.sha});mine.items[id]=f;seen[id]=f}
  add(LIST,JSON.stringify(mine));const com=await gh('/git/commits/'+top),t=await gh('/git/trees',{method:'POST',body:JSON.stringify({base_tree:com.tree.sha,tree})}),c=await gh('/git/commits',{method:'POST',body:JSON.stringify({message:'Update story voices',tree:t.sha,parents:[top]})});
  if(famCode()!=code)throw Error('code');
  try{await gh('/git/refs/heads/main',{method:'PATCH',body:JSON.stringify({sha:c.sha})})}catch(e){if(e.status==422||e.status==409)continue;throw e}
  const now=js('dirty',{});for(const id of ids)if(now[id]==sent[id])delete now[id];ls.set('dirty',JSON.stringify(now));saveSeen(l.salt,seen);return ids.length}
 throw Error('busy')}
let syncAgain=false;
async function sync(){const code=famCode();if(!code)return;if(syncing){syncAgain=true;return}syncing=true;try{let got=0;try{got=await pull(code)}catch(e){if(!famToken())throw e}
  if(famToken()){let n=0,m;while(m=await push(code))n+=m;stat(n?'Sent. The other devices get them in a few minutes.':'Up to date. New recordings send by themselves.')}else stat(got?got+(got==1?' new recording arrived.':' new recordings arrived.'):'Up to date.')
 }catch(e){const s=e.status;stat(e.message=='empty'?'Waiting for the first recording.':e.message=='gone'?'The online voices were deleted. The voices on this device stay.':e.message=='code'?'That family code does not match. If it was just changed, wait 10 minutes. If not, turn off and enter it again.':s==401?'The GitHub key has expired or is wrong. Set up the recording phone again in Sọ Yorùbá, or turn off and set it up here.':s==403||s==404?'The GitHub key cannot open so-yoruba-voices. Check the setup.':'Not finished. It will try again by itself.')}
 finally{syncing=false;if(syncAgain){syncAgain=false;sync()}}}
const changed=id=>{if(!famToken())return;const d=js('dirty',{});d[id]=Date.now()+Math.random();ls.set('dirty',JSON.stringify(d));stat('Waiting to send…');clearTimeout(pushT);pushT=setTimeout(sync,4000)};
const famUI=()=>{const c=famCode(),s=!!famToken();$('off').hidden=!!c;$('on').hidden=!c;$('mycode').textContent=c||'';$('only').hidden=!c||s;$('sends').hidden=!s;$('code').placeholder=sy('code')?'Same code as Sọ Yorùbá':'Family code'};
const joined=()=>{unset('off');famFor='';famUI();stat('Getting the voices…');return sync()};
$('join').onclick=()=>{const t=$('code').value.trim();if(!t&&sy('code'))return joined();const c=cleanCode(t);if(!c)return stat('A family code has 16 letters and numbers.');if(sy('code')&&sy('code')!=c)return stat('Sọ Yorùbá on this device has a different family code. Change it there first.');ls.set('code',c);$('code').value='';joined()};
$('sender').onclick=()=>{const t=$('gkey').value.trim();if(!t)return stat('Paste the GitHub key first.');const typed=$('code').value.trim(),c=typed?cleanCode(typed):sy('code')||newCode();if(!c)return stat('A family code has 16 letters and numbers.');if(sy('code')&&sy('code')!=c)return stat('Sọ Yorùbá on this device has a different family code. Change it there first.');$('gkey').value=$('code').value='';ls.set('code',c);ls.set('token',t);joined()};
$('leave').onclick=()=>{for(const k of['code','token','seen','dirty'])unset(k);ls.set('off','1');famUI();stat('Turned off here. The voices already on this device stay.')};
document.addEventListener('visibilitychange',()=>{clearTimeout(pushT);sync()});addEventListener('online',sync);setInterval(()=>{if(!document.hidden&&!rec)sync()},120000);
