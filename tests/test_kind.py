# Kind hands: every story and choice ends, both languages, recordings and name are kept, and Sọ Yorùbá's recordings are never touched
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,json
s=subprocess.Popen(['python3','-m','http.server','8191','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);U='http://localhost:8191/'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':1080,'height':810},permissions=['microphone']);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
  g.goto(U);g.wait_for_timeout(600);g.focus('#parent');g.keyboard.press('Enter');g.set_input_files('#f_aja',TMP+'t.wav');g.wait_for_timeout(700)
  READ="""()=>new Promise(r=>{const q=indexedDB.open('so-yoruba',1);q.onsuccess=()=>{const a=q.result.transaction('clips').objectStore('clips').getAllKeys();a.onsuccess=()=>{q.result.close();r(a.result)}}})"""
  before=g.evaluate(READ);assert 'aja' in before
  g.goto(U+'kind-hands/');g.wait_for_timeout(1200)
  P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
  def breathe():
   for _ in range(4):g.wait_for_selector('.wait circle',timeout=12000);g.locator('#blow').click(position={'x':150,'y':150})
  def play(k,i):
   g.click(f'[data-go={k}]')
   if k!='blocks':
    g.wait_for_selector('.ring',timeout=12000)
    for h in 'lr':g.click(f'[data-h={h}]',force=True)
   breathe();g.wait_for_selector('#picks:not([hidden])',timeout=9000);g.click(f'[data-p="{i}"]');g.wait_for_selector('#after:not([hidden])',timeout=12000)
   g.wait_for_timeout(300);t=g.inner_text('#line');g.screenshot(path=TMP+f'kh_{k}{i}.png');g.click('#out');return t
  assert play('toy',0).startswith('Well done!')
  P();g.click('[data-lang=yo]');g.fill('#name','Adé <b>');g.click('#saveName');g.set_input_files('#f_yo_kare',TMP+'t.wav');g.wait_for_timeout(500);g.click('[data-voice=m]');g.set_input_files('#f_yo_kare_m',TMP+'t2.wav');g.wait_for_timeout(500);assert 'Dad and Mom' in g.inner_text('[data-id=yo_kare_m] small')
  g.click('[data-id=yo_stop_m] [data-a=edit]');g.fill('#ed','<i>Dúró</i>');g.click('[data-a=ok]');g.wait_for_timeout(300);assert g.inner_text('[data-id=yo_stop_m] b')=='<i>Dúró</i>'
  g.click('[data-id=yo_stop_m] [data-a=edit]');g.click('[data-a=orig]');g.wait_for_timeout(300);assert g.inner_text('[data-id=yo_stop_m] b')=='Dúró!'
  g.evaluate("window.M=0;const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async x=>{M++;await new Promise(r=>setTimeout(r,200));return o(x)};const q=document.querySelector('[data-id=yo_stop_m] [data-a=rec]');q.click();q.click()")
  g.wait_for_timeout(1300);assert g.evaluate('M')==1;g.click('[data-id=yo_stop_m] [data-a=rec]');g.wait_for_timeout(900);assert 'saved' in g.inner_text('#msg'),g.inner_text('#msg')
  with g.expect_download() as d:g.click('#send')
  d.value.save_as(TMP+'kh.txt');f=json.load(open(TMP+'kh.txt'));assert set(f['items'])=={'yo_kare','yo_kare_m','yo_stop_m'} and 'Adé' not in json.dumps(f,ensure_ascii=False)
  g.reload();g.wait_for_timeout(700);assert g.inner_text('#line')=='Adé <b>'
  assert play('wild',0)=='Káre! Adé <b>'
  assert play('blocks',0).startswith('Káre!')
  # the other endings, on a phone, with reduced motion
  g.set_viewport_size({'width':360,'height':700});g.emulate_media(reduced_motion='reduce')
  for k in('toy','wild','blocks'):play(k,1)
  g.click('[data-go=breathe]');breathe();g.wait_for_selector('#after:not([hidden])',timeout=9000);g.click('#out')
  assert g.evaluate('document.documentElement.scrollWidth')<=360;P();assert g.evaluate('document.documentElement.scrollWidth')<=360;g.click('#done')
  # going home or leaving the app stops the story
  g.click('[data-go=toy]');g.wait_for_timeout(1000);g.click('#home');g.wait_for_timeout(5500);assert g.is_visible('#menu') and not g.is_visible('#stage')
  g.click('[data-go=blocks]');g.wait_for_timeout(800);g.evaluate("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))");g.wait_for_timeout(5500);assert not g.query_selector('#blow'),'story kept running'
  # voices file on a fresh device; a wrong file is refused
  h=b.new_context().new_page();h.goto(U+'kind-hands/');h.focus('#parent');h.keyboard.press('Enter');h.set_input_files('#get',TMP+'t.wav');h.wait_for_timeout(300);assert 'not a Kind hands' in h.inner_text('#msg');h.set_input_files('#get',TMP+'kh.txt');h.wait_for_timeout(500);assert h.inner_text('#msg').startswith('3 items')
  # offline still opens after the other game clears this game's cache, and the other cache survives
  g.evaluate("caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kind-hands')).map(x=>caches.delete(x))))");g.goto(U+'kind-hands/');g.wait_for_timeout(1500);n=g.evaluate("caches.keys().then(k=>k.sort())");assert n==['kind-hands-1','so-yoruba-1'],n
  assert g.evaluate("caches.open('kind-hands-1').then(c=>c.keys()).then(k=>k.length)")>=11
  s.terminate();s.wait();g.reload();g.wait_for_timeout(3000);assert g.locator('.card').count()==4,'offline'
  assert g.evaluate(READ)==before,'Sọ Yorùbá recordings changed';assert not er,er
finally:s.terminate()
print('kind ok')
