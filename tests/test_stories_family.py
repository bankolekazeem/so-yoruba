# Story time, Family voices: record on the phone, hear it on the iPad. GitHub here is a pretend one
from common import ROOT,TMP
from story_kit import RUN
from playwright.sync_api import sync_playwright
import subprocess,time,os,json,base64,hashlib,shutil
R='/tmp/site_st';V=R+'/so-yoruba-voices/';shutil.rmtree(R,1);os.makedirs(V);os.symlink(ROOT,R+'/so-yoruba')
blobs={};pend={};fail=[1]
def read(f):return open(V+f,'rb').read()
def api(rt):
 q=rt.request;u=q.url.split('so-yoruba-voices')[1];m=q.method;H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
 def j(o,s=200):rt.fulfill(status=s,headers=H,body=json.dumps(o))
 if m=='OPTIONS':return rt.fulfill(status=204,headers=H)
 if q.headers.get('authorization')!='Bearer good':return j({},401)
 if '/git/ref/' in u:return j({'object':{'sha':'top'}})
 if '/contents/' in u:
  f=u.split('/contents/')[1].split('?')[0];return j({'content':base64.encodebytes(read(f)).decode()}) if os.path.exists(V+f) else j({},404)
 if u.endswith('/git/blobs'):c=base64.b64decode(q.post_data_json['content']);s=hashlib.sha1(c).hexdigest();blobs[s]=c;return j({'sha':s})
 if u.endswith('/git/trees'):pend['t']=q.post_data_json;return j({'sha':'t'})
 if '/git/trees/' in u:return j({'tree':[{'path':f,'mode':'040000' if os.path.isdir(V+f) else '100644','type':'tree' if os.path.isdir(V+f) else 'blob','sha':'keep:'+f} for f in os.listdir(V)]})
 if m=='PATCH':
  if fail.pop() if fail else 0:return j({},422)
  t=pend['t']
  if 'base_tree' not in t: # a fresh start: only what is named stays
   kept={x['path'] for x in t['tree']}
   for f in os.listdir(V):
    if f not in kept:(shutil.rmtree if os.path.isdir(V+f) else os.remove)(V+f)
  for x in t['tree']:
   if str(x.get('sha')).startswith('keep:'):continue
   os.makedirs(os.path.dirname(V+x['path']),exist_ok=True);open(V+x['path'],'wb').write(blobs[x['sha']] if 'sha' in x else x['content'].encode())
  return j({})
 j({'sha':'c','tree':{'sha':'x'}})
WAV='data:audio/wav;base64,'
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8201','-d',R],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']);er=[];U='http://localhost:8201/so-yoruba/'
  def dev(w,h):
   c=b.new_context(viewport={'width':w,'height':h},permissions=['microphone']);c.route('https://api.github.com/**',api);return c
  def page(c,u):
   g=c.new_page();g.on('pageerror',lambda e:(er.append(str(e)),print(e)));g.goto(U+u);g.wait_for_timeout(600);return g
  def parents(g):g.focus('#parent');g.keyboard.press('Enter');g.wait_for_timeout(150)
  def says(g,t,ms=15000):g.wait_for_function("t=>$('state').textContent.includes(t)",arg=t,timeout=ms)
  # the phone: Sọ Yorùbá already records here. One voice of its own, then Story time needs no setup
  phone=dev(390,844);y=page(phone,'');parents(y);y.set_input_files('#f_aja',TMP+'t.wav');y.wait_for_timeout(400);y.click('#sync summary');y.fill('#gkey','good');y.click('#sender');y.wait_for_function("document.getElementById('state').textContent.startsWith('Sent')");code=y.inner_text('#mycode')
  before={f:read('v/'+f) for f in os.listdir(V+'v')};list0=json.loads(read('list.json'))
  a=page(phone,'stories/');parents(a);assert a.inner_text('#mycode')==code and a.is_visible('#sends') and not a.is_visible('#off');says(a,'Up to date')
  # a page that was recorded on the iPad before is there first
  ipad=dev(1080,810);i=page(ipad,'stories/');i.evaluate(f"async()=>{{clips.yo_lion_1=clips.yo_lion_2='{WAV}T0xE';await keep('yo_lion_1',clips.yo_lion_1);await keep('yo_lion_2',clips.yo_lion_2)}}")
  # a real recording with the microphone, and words, go out by themselves, also when GitHub says no the first time
  fail.append(1);a.click('[data-u="1"] [data-a=rec]');a.wait_for_selector('.live');a.wait_for_timeout(900);a.click('.live');a.wait_for_function("$('msg').textContent.includes('is saved')");a.click('[data-u="1"] [data-a=edit]');a.fill('#ed','Ìdánwò kan');a.click('[data-a=ok]');says(a,'Sent')
  st=json.loads(read('stories.json'));assert set(st['items'])=={'yo_lion_1','t_yo_lion_1'},st
  for f in os.listdir(V+'stories'):assert b'data:audio' not in read('stories/'+f) and 'Ìdánwò'.encode() not in read('stories/'+f),'must be locked'
  assert code.encode() not in read('stories.json')+read('list.json') and b'good' not in read('stories.json')
  # the iPad: a wrong code says so, the right one brings the page. It stays after a reload
  parents(i);assert i.is_visible('#off');i.fill('#code','AAAA-AAAA-AAAA-AAAA');i.click('#join');says(i,'does not match');i.click('#leave')
  i.fill('#code',code.lower().replace('-',' '));i.click('#join');says(i,'2 new recordings');sound=a.evaluate('clips.yo_lion_1');assert i.evaluate('clips.yo_lion_1')==sound and i.evaluate('text.yo_lion_1')=='Ìdánwò kan'
  assert i.evaluate('clips.yo_lion_2')==WAV+'T0xE','a page recorded here stays';assert i.evaluate("(async()=>ask((await store('readonly')).get('old_yo_lion_1')))()")==WAV+'T0xE','the page it replaced is kept too'
  i.reload();i.wait_for_timeout(900);assert i.evaluate('clips.yo_lion_1')==sound and i.evaluate('famCode()')==code and not i.evaluate('famToken()')
  # the other pages recorded while the iPad shows the shelf: the green button comes by itself
  a.evaluate(f"async()=>{{for(const u of STORIES.lion.units.filter(u=>u.need&&!clips['yo_lion_'+u.key])){{const k='yo_lion_'+u.key;clips[k]='{WAV}TkVX';await keep(k,clips[k]);changed(k)}}}}");says(a,'Waiting');says(a,'Sent')
  assert not i.is_visible('.yo');i.evaluate('sync()');i.wait_for_selector('.yo');assert i.evaluate('clips.yo_lion_2')==WAV+'TkVX'
  # nothing of Sọ Yorùbá was changed
  assert json.loads(read('list.json'))==list0 and all(read('v/'+f)==c for f,c in before.items())
  # a new code in Sọ Yorùbá: story voices are sent again under it, and the iPad gets them with the new code
  y.click('#wipe summary');y.click('#fresh');y.click('#yes',timeout=20000);y.wait_for_function("document.getElementById('state').textContent.startsWith('Done')".replace("$('state')","document.getElementById('state')"));assert not os.path.exists(V+'stories.json') and not os.path.exists(V+'stories');new=y.inner_text('#mycode');assert new!=code
  a.evaluate('sync()');a.wait_for_function("!syncing");assert json.loads(read('stories.json'))['salt']==json.loads(read('list.json'))['salt'] and len(json.loads(read('stories.json'))['items'])==11
  i.evaluate('sync()');i.wait_for_function("!syncing");parents(i);i.evaluate('sync()');says(i,'does not match');i.click('#leave');i.fill('#code',new);i.click('#join');says(i,'11 new');assert i.evaluate('clips.yo_lion_1')==sound
  # a second recording of the same page replaces the first everywhere
  a.evaluate(f"async()=>{{clips.yo_lion_1='{WAV}Tk8y';await keep('yo_lion_1',clips.yo_lion_1);changed('yo_lion_1')}}");says(a,'Waiting');says(a,'Sent');i.evaluate('sync()');i.wait_for_function(f"clips.yo_lion_1=='{WAV}Tk8y'")
  a.reload();a.wait_for_timeout(900);n=len(os.listdir(V+'stories'));a.evaluate('sync()');a.wait_for_function("!syncing");assert len(os.listdir(V+'stories'))==n,'nothing is sent twice'
  # deleted online from Sọ Yorùbá: gone online, kept on both devices, never sent back
  y.click('#gone');y.click('#yes',timeout=20000);y.wait_for_function("document.getElementById('state').textContent.startsWith('The online')");a.evaluate('sync()');i.evaluate('sync()');i.wait_for_timeout(900);assert not os.path.exists(V+'stories.json') and a.evaluate("Object.keys(clips).length")==10 and i.evaluate("Object.keys(clips).length")==10 and a.evaluate('famCode()') is None
  for g in(a,i):assert g.evaluate('document.documentElement.scrollWidth<=innerWidth')
  # turned off here leaves Sọ Yorùbá alone
  y.evaluate("localStorage.setItem('sy_code','AAAA-BBBB-CCCC-DDDD')");a.reload();a.wait_for_timeout(600);parents(a);a.click('#leave');assert a.evaluate('famCode()') is None and y.evaluate("localStorage.getItem('sy_code')")=='AAAA-BBBB-CCCC-DDDD';a.screenshot(path='/tmp/fam_off.png');a.evaluate("unset('off');famUI()");a.screenshot(path='/tmp/fam_on.png')
  assert not er,er
 finally:s.terminate()
print('stories family ok')
