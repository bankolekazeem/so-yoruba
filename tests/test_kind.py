# Kind hands: a whole day ends in bed, rough hands and fidgeting do not win, words and recordings are kept, and Sọ Yorùbá is never touched
from common import ROOT,TMP
from kind_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time,json
PORT='8191';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);U=f'http://localhost:{PORT}/'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':810,'height':1000},permissions=['microphone']);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
  g.goto(U);g.wait_for_timeout(600);g.focus('#parent');g.keyboard.press('Enter');g.set_input_files('#f_aja',TMP+'t.wav');g.wait_for_timeout(700)
  READ="""()=>new Promise(r=>{const q=indexedDB.open('so-yoruba',1);q.onsuccess=()=>{const a=q.result.transaction('clips').objectStore('clips').getAllKeys();a.onsuccess=()=>{q.result.close();r(a.result)}}})"""
  before=g.evaluate(READ);assert 'aja' in before
  g.goto(U+'kind-hands/');g.wait_for_timeout(700);k=Kid(g);P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
  # things saved by older versions survive: words not used now, Yoruba recordings and spellings, and the chosen language. A damaged saved day does not stop the game
  g.evaluate("""()=>new Promise(r=>{localStorage.kh_lang='yo';localStorage.kh_world='{"day":"x","hats":-4,"wear":7';const q=indexedDB.open('kind-hands',1);q.onsuccess=()=>{const t=q.result.transaction('clips','readwrite'),o=t.objectStore('clips');for(const k of ['en_help','yo_stop','yo_kare_m'])o.put('data:audio/wav;base64,AAAA',k);o.put('Dúró o!','t_yo_stop');t.oncomplete=()=>{q.result.close();r()}}})""")
  g.reload();g.wait_for_timeout(700);P();assert not g.query_selector('[data-id^=yo_]') and not g.query_selector('[data-id=en_help]') and g.query_selector('[data-id=en_song]') and 'Yor' not in g.inner_text('#panel')
  g.fill('#name','Adé <b>');g.click('#saveName');g.set_input_files('#f_en_kare',TMP+'t.wav');g.wait_for_timeout(500);g.click('[data-voice=m]');g.set_input_files('#f_en_kare_m',TMP+'t2.wav');g.wait_for_timeout(500);assert 'Dad and Mom' in g.inner_text('[data-id=en_kare_m] small')
  g.click('[data-id=en_gentle_m] [data-a=edit]');g.fill('#ed','<i>Soft</i>');g.click('[data-a=ok]');g.wait_for_timeout(300);assert g.inner_text('[data-id=en_gentle_m] b')=='<i>Soft</i>'
  g.evaluate("window.M=0;const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async x=>{M++;await new Promise(r=>setTimeout(r,200));return o(x)};const q=document.querySelector('[data-id=en_stop_m] [data-a=rec]');q.click();q.click()")
  g.wait_for_timeout(1300);assert g.evaluate('M')==1;g.click('[data-id=en_stop_m] [data-a=rec]');g.wait_for_timeout(900);assert 'saved' in g.inner_text('#msg'),g.inner_text('#msg')
  g.click('[data-music=off]');assert g.evaluate("localStorage.kh_music")=='off'
  g.reload();g.wait_for_timeout(700);P();assert g.get_attribute('[data-music=off]','aria-pressed')=='true'
  with g.expect_download() as d:g.click('#send')
  d.value.save_as(TMP+'kh.txt');f=json.load(open(TMP+'kh.txt'));assert set(f['items'])=={'en_kare','en_kare_m','en_stop_m','t_en_gentle','en_help','yo_stop','yo_kare_m','t_yo_stop'},set(f['items']);assert 'Adé' not in json.dumps(f,ensure_ascii=False)
  assert g.evaluate('localStorage.kh_lang')=='yo'
  g.click('#done');assert g.inner_text('#who')=='Adé <b>'
  # recordings are played, in turns
  g.evaluate("window.V=[];const o=pick;const d=AudioContext.prototype.decodeAudioData;AudioContext.prototype.decodeAudioData=function(x){V.push(x.byteLength);return d.call(this,x)};0")
  # a whole day: three friends, the party, a present, bed, and it stops there until the sun is touched
  k.rush();at='title';seen=[]
  while at!='bed':at=k.play(at,60);seen.append(at)
  assert seen.count('village')==4 and seen[-2:]==['party','bed'],seen
  for i in range(100):
   h=k.hint()
   if h:k.do(h)
   g.wait_for_timeout(100)
   if g.evaluate("$('line').textContent")=='Good night Adé <b>':break
  else:raise AssertionError('no good night')
  g.wait_for_timeout(5500);assert k.place()=='bed' and not k.hint();w=json.loads(g.evaluate('localStorage.kh_world'));assert w['day']==2 and w['hats']==4 and w['flowers']==15 and w['wear']['hat'],w
  assert len(set(g.evaluate('V')))>1,'both voices'
  g.mouse.click(810*.84,900);g.wait_for_timeout(600);assert k.place()=='title'
  # rough rubbing washes nothing
  k.rush(False);k.jump('bath',0);g.wait_for_timeout(900);x,y=g.evaluate("(()=>{const h=scene.hint().a;return[h.x*S,h.y*S]})()");g.mouse.move(x-60,y);g.mouse.down()
  for i in range(40):g.mouse.move(x+(150 if i%2 else -60),y+i%3*20)
  g.mouse.up();assert g.inner_text('#line')=='<i>Soft</i>';m=g.evaluate("(()=>{const h=scene.hint();return h.k})()");assert m=='rub'
  # touching during the stop starts the wait again; keeping still wins it
  k.jump('drum',0);k.rush()
  while k.hint():k.do(k.hint())
  for i in range(12):g.mouse.click(400,900);g.wait_for_timeout(120);assert not k.hint(),'fidgeting won'
  g.wait_for_timeout(2500);assert k.hint()
  # a resting palm does not block the other hand
  k.rush(False);k.jump('food',0);g.wait_for_timeout(700)
  g.evaluate("cv.dispatchEvent(new PointerEvent('pointerdown',{pointerId:77,clientX:40,clientY:960}))");n=0
  while g.evaluate("scene.hint()?.k")!='drag' and n<20:
   h=k.hint();n+=1
   if h:k.do(h)
   g.wait_for_timeout(200)
  assert n<20,'palm blocked the game'
  # home, turning the device, and hiding the app
  g.set_viewport_size({'width':1000,'height':640});g.wait_for_timeout(400);h=k.hint();assert 0<h['a'][0]<1000 and 0<h['a'][1]<640 and g.evaluate("cv.width/cv.height>1.5")
  g.click('#home');g.wait_for_timeout(1000);assert k.place()=='village'
  g.evaluate("Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))");a=g.evaluate('now');g.wait_for_timeout(300);assert g.evaluate('now')==a and g.evaluate('ac.state')=='suspended';g.evaluate("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))");g.wait_for_timeout(300);assert g.evaluate('now')==a;g.mouse.click(20,500);g.wait_for_timeout(300);assert g.evaluate('now')>a and g.evaluate('ac.state')=='running'
  # every toy in the village can be poked
  for x in range(40,1000,60):
   for y in (90,200,330,420,500,560):g.mouse.click(x,y)
   g.evaluate("if(sceneName!='village'||swap){swap=null;enter('village',{})}")
  g.set_viewport_size({'width':360,'height':700});g.evaluate("swap=null;enter('title',{})");P();assert g.evaluate('document.documentElement.scrollWidth')<=360;g.click('#done')
  h=b.new_context().new_page();h.goto(U+'kind-hands/');h.focus('#parent');h.keyboard.press('Enter');h.set_input_files('#get',TMP+'t.wav');h.wait_for_timeout(300);assert 'not a Kind hands' in h.inner_text('#msg');h.set_input_files('#get',TMP+'kh.txt');h.wait_for_timeout(500);assert h.inner_text('#msg').startswith('8 items')
  # offline still opens after the other game clears this game's cache, and the other cache survives
  g.evaluate("caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kind-hands')).map(x=>caches.delete(x))))");g.goto(U+'kind-hands/');g.wait_for_timeout(1500);n=g.evaluate("caches.keys().then(k=>k.sort())");assert n==['kind-hands-8','so-yoruba-1'],n
  s.terminate();s.wait();g.reload();g.wait_for_timeout(3500);assert g.evaluate('sceneName')=='title','offline'
  assert g.evaluate(READ)==before,'Sọ Yorùbá recordings changed';assert not er,er
finally:s.terminate()
print('kind ok')
