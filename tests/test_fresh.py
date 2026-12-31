# Delete our voices online and start a new code. Runs on made up tones and a pretend GitHub, never the real voices.
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,json,base64,hashlib
blobs={};trees={};commits={};st={'main':None,'page':{},'fail':'','lag':False,'calls':0}
def h(o):return hashlib.sha1(json.dumps(o,sort_keys=True).encode()).hexdigest()
def files(c=None):return trees[commits[c or st['main']]['tree']]
def publish():st['page']=dict(files())
def commit(f,parents):
 t=h(f);trees[t]=f;c=h([t,parents,len(commits)]);commits[c]={'tree':t,'parents':parents};return c
def blob(b):s=hashlib.sha1(b).hexdigest();blobs[s]=b;return s
def reset():
 st.update(main=commit({'README.md':blob(b'voices')},[]),fail='',lag=False);publish()
def api(rt):
 q=rt.request;u=q.url.split('so-yoruba-voices')[1].split('?')[0];m=q.method;d=q.post_data_json if m in('POST','PATCH') else {}
 H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
 def j(o,s=200):rt.fulfill(status=s,headers=H,body=json.dumps(o))
 if m=='OPTIONS':return rt.fulfill(status=204,headers=H)
 st['calls']+=1
 if q.headers.get('authorization')!='Bearer good':return j({},401)
 if '/git/ref/' in u:return j({'object':{'sha':st['main']}})
 if m=='GET' and '/git/commits/' in u:return j({'tree':{'sha':commits[u.split('/')[-1]]['tree']}})
 if m=='GET' and '/git/trees/' in u:
  f=trees[u.split('/')[-1]];top={}
  for p,s in f.items():top[p.split('/')[0]]={'path':p.split('/')[0],'mode':'100644','type':'tree' if '/' in p else 'blob','sha':s}
  return j({'tree':list(top.values())})
 if '/contents/' in u:
  p=u.split('/contents/')[1]
  if st['fail']=='clip' and p.startswith('v/'):return j({},500)
  return j({'content':base64.encodebytes(blobs[files()[p]]).decode()}) if p in files() else j({},404)
 if u.endswith('/git/blobs'):
  if st['fail']=='upload':return rt.abort()
  if st['fail']=='slow':st['fail']='';return j({'message':'You have exceeded a secondary rate limit'},403)
  return j({'sha':blob(base64.b64decode(d['content']))})
 if u.endswith('/git/trees'):
  f=dict(trees[d['base_tree']]) if 'base_tree' in d else {}
  for t in d['tree']:f[t['path']]=t['sha'] if 'sha' in t else blob(t['content'].encode())
  s=h(f);trees[s]=f;return j({'sha':s})
 if u.endswith('/git/commits'):
  c=h([d,len(commits)]);commits[c]={'tree':d['tree'],'parents':d['parents']};return j({'sha':c})
 if m=='PATCH':
  if st['fail']=='before':return rt.abort()
  if not d.get('force') and st['main'] not in commits[d['sha']]['parents']:return j({},422)
  st['main']=d['sha']
  if not st['lag']:publish()
  return rt.abort() if st['fail']=='after' else j({})
 j({},404)
def page(rt):
 p=rt.request.url.split('so-yoruba-voices/')[1].split('?')[0];f=st['page']
 rt.fulfill(status=200,body=blobs[f[p]]) if p in f else rt.fulfill(status=404,body='')
lst=lambda:json.loads(blobs[files()['list.json']])
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8151','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch();er=[];U='http://localhost:8151/'
  def dev(u=U):
   c=b.new_context(viewport={'width':390,'height':844},service_workers='block');c.route('http://localhost:8151/so-yoruba-voices/**',page);c.route('https://api.github.com/**',api)
   g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto(u);g.wait_for_timeout(500);return g
  def panel(g):
   if g.is_hidden('#panel'):g.focus('#parent');g.keyboard.press('Enter')
  state=lambda g:g.inner_text('#state')
  def until(g,t):
   try:g.wait_for_function('t=>document.querySelector("#state").textContent.includes(t)',arg=t,timeout=15000)
   except Exception:raise AssertionError(f'wanted {t!r}, got {state(g)!r}')
  def sync(g):g.evaluate("dispatchEvent(new Event('online'))")
  def saved(g):return g.evaluate("new Promise(r=>{const q=indexedDB.open('so-yoruba',1);q.onsuccess=()=>{const s=q.result.transaction('clips').objectStore('clips'),k=s.getAllKeys(),v=s.getAll();v.onsuccess=()=>r(Object.fromEntries(k.result.map((x,i)=>[x,v.result[i]])))}})")
  def record(g,i,f='t'):
   g.click(f"[data-voice={'m' if i.endswith('_m') else 'd'}]");g.set_input_files('#f_'+i,TMP+f+'.wav');g.wait_for_function("t=>document.querySelector('#msg').textContent.includes('is saved')",arg=0);g.wait_for_timeout(150)
  def turnon(g,code=''):
   panel(g);
   if code:g.fill('#code',code)
   if not g.is_visible('#gkey'):g.click('#off summary')
   g.fill('#gkey','good');g.click('#sender')
  def join(g,code):panel(g);g.fill('#code',code);g.click('#join')
  code=lambda g:g.inner_text('#mycode')
  def ask(g,which):
   if not g.is_visible('#'+which):g.click('#wipe summary')
   g.click('#'+which);g.wait_for_selector('#yes',state='visible',timeout=15000)

  # 1. a code change keeps every voice and spelling, and drops the history
  reset();a=dev();panel(a);record(a,'aja');record(a,'eja_m','t2');a.click('.row[data-id=omi_m] [data-a=edit]');a.fill('#ed','omi tútù');a.click('[data-a=ok]')
  turnon(a);until(a,'Sent');c1=code(a);first=st['main'];was=saved(a)
  i=dev();assert i.is_hidden('#wipe');join(i,c1);until(i,'arrived');assert i.is_hidden('#wipe'),'only a recording phone may delete'
  assert set(saved(i))=={'aja','eja_m','t_omi'}
  old=dict(st['page']);st['lag']=True
  ask(a,'fresh');assert '2 recordings are safe' in a.inner_text('#sureT');a.screenshot(path=TMP+'sure.png');assert st['main']==first,'asking must change nothing'
  a.click('#no');assert a.is_hidden('#sure');ask(a,'fresh');a.click('#yes');until(a,'Done. Your new family code is');c2=code(a)
  assert c2!=c1 and c2 in state(a) and saved(a)==was
  assert commits[st['main']]['parents']==[],'old history must not be linked'
  assert not set(old.values())&{v for k,v in files().items() if k.startswith('v/')} and 'README.md' in files()
  assert set(lst()['items'])=={'aja','eja_m','t_omi'} and c1 not in json.dumps(lst()) and c2 not in json.dumps(lst())
  # while the public page still shows the old list, the phone must not call its own new code wrong
  sync(a);until(a,'Up to date');publish();st['lag']=False
  sync(i);until(i,'The family code changed');assert set(saved(i))=={'aja','eja_m','t_omi'},'other device lost voices'
  i.click('#leave');join(i,c1);until(i,'does not match');i.click('#leave');join(i,c2);until(i,'arrived');assert saved(i)['aja']==was['aja']
  n=dev(U+'#family='+c2);panel(n);until(n,'arrived');assert saved(n)==was
  print('code change ok')

  # 2. a link with a different code asks first
  o=dev();join(o,c1);until(o,'does not match');o.goto('about:blank');o.goto(U+'#family='+c2);o.wait_for_selector('#useNew',state='visible');assert code(o)==c1
  # an older sync is still checking the old code when the new one is chosen; it must not win
  SLOW="(()=>{const o=SubtleCrypto.prototype.deriveKey;let n=0;SubtleCrypto.prototype.deriveKey=async function(...a){if(!n++)await new Promise(r=>setTimeout(r,1500));return o.apply(this,a)}})()"
  until(o,'does not match');o.evaluate(SLOW);sync(o);o.wait_for_timeout(300)
  o.click('#useNew');until(o,'arrived');assert code(o)==c2;o.wait_for_timeout(1500);assert 'does not match' not in state(o)
  o.reload();o.wait_for_timeout(200);panel(o);until(o,'Up to date');o.reload();o.evaluate(SLOW);sync(o);o.wait_for_timeout(300);panel(o);o.click('#leave');join(o,c1);until(o,'does not match')
  print('new link ok')

  # 3. trouble on the way loses nothing
  main=st['main']
  a.evaluate("localStorage.setItem('sy_seen','{}')");st['fail']='clip';a.click('#fresh');until(a,'could not be copied to this phone: ');assert st['main']==main and a.is_hidden('#sure');st['fail']=''
  for f in('upload','before'):
   ask(a,'fresh');st['fail']=f;a.click('#yes');until(a,'Nothing was changed' if f=='upload' else 'connection dropped');assert st['main']==main and code(a)==c2 and saved(a)==was;st['fail']='';sync(a);until(a,'Up to date')
  ask(a,'fresh');st['fail']='after';a.click('#yes');until(a,'connection dropped');assert st['main']!=main;st['fail']='';sync(a);until(a,'Up to date');c3=code(a)
  assert c3 not in(c1,c2) and saved(a)==was,'the new code was lost with the connection'
  i.click('#leave');join(i,c3);until(i,'arrived')
  a.evaluate("(()=>{const o=setTimeout;window.setTimeout=(f,t)=>o(f,t==60000?300:t)})()");ask(a,'fresh');st['fail']='slow';a.click('#yes');until(a,'short break');until(a,'Done.');c3=code(a);assert saved(a)==was;i.click('#leave');join(i,c3);until(i,'arrived')
  print('dropped connection ok')

  # 4. delete online: page empty, devices keep voices, an old phone cannot bring the old code back
  m=dev();turnon(m,c3);until(m,'Up to date');sync(m);record(m,'eye')
  ask(a,'gone');assert 'Family voices will turn off' in a.inner_text('#sureT');a.click('#yes');until(a,'online voices are deleted')
  assert lst()['items']=={} and not [f for f in files() if f.startswith('v/')] and commits[st['main']]['parents']==[]
  assert saved(a)==was and a.is_visible('#off')
  main=st['main'];sync(m);until(m,'online voices were deleted');assert st['main']==main and 'eye' in saved(m)
  sync(i);until(i,'online voices were deleted');assert 'aja' in saved(i)
  m.click('#leave');turnon(m,c1);until(m,'online voices were deleted');assert st['main']==main,'a retired code came back'
  turnon2=dev();panel(turnon2);record(turnon2,'aja');turnon(turnon2);until(turnon2,'Sent');assert set(lst()['items'])=={'aja'} and code(turnon2) not in(c1,c2,c3)
  print('delete online ok')
  assert not er,er
  assert a.evaluate('document.documentElement.scrollWidth')<=390
 finally:s.terminate()
