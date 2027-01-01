# Kind hands: all six games can be won, rough hands and fidgeting do not win, words and recordings are kept, and Sọ Yorùbá is never touched
from common import ROOT,TMP
from kind_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time,json,sys
PORT='8191';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);U=f'http://localhost:{PORT}/'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':810,'height':1000},permissions=['microphone']);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
  g.goto(U);g.wait_for_timeout(600);g.focus('#parent');g.keyboard.press('Enter');g.set_input_files('#f_aja',TMP+'t.wav');g.wait_for_timeout(700)
  READ="""()=>new Promise(r=>{const q=indexedDB.open('so-yoruba',1);q.onsuccess=()=>{const a=q.result.transaction('clips').objectStore('clips').getAllKeys();a.onsuccess=()=>{q.result.close();r(a.result)}}})"""
  before=g.evaluate(READ);assert 'aja' in before
  g.goto(U+'kind-hands/');g.wait_for_timeout(1000);k=Kid(g);P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
  # a recording from version 0.00 for words that are not used now must survive
  g.evaluate("()=>new Promise(r=>{const q=indexedDB.open('kind-hands',1);q.onsuccess=()=>{const t=q.result.transaction('clips','readwrite');t.objectStore('clips').put('data:audio/wav;base64,AAAA','en_help');t.oncomplete=()=>{q.result.close();r()}}})")
  P();g.click('[data-lang=yo]');g.fill('#name','Adé <b>');g.click('#saveName');g.set_input_files('#f_yo_kare',TMP+'t.wav');g.wait_for_timeout(500);g.click('[data-voice=m]');g.set_input_files('#f_yo_kare_m',TMP+'t2.wav');g.wait_for_timeout(500);assert 'Dad and Mom' in g.inner_text('[data-id=yo_kare_m] small')
  assert not g.query_selector('[data-id=yo_help_m]') and g.query_selector('[data-id=yo_song_m]')
  g.click('[data-id=yo_stop_m] [data-a=edit]');g.fill('#ed','<i>Dúró</i>');g.click('[data-a=ok]');g.wait_for_timeout(300);assert g.inner_text('[data-id=yo_stop_m] b')=='<i>Dúró</i>'
  g.click('[data-id=yo_stop_m] [data-a=edit]');g.click('[data-a=orig]');g.wait_for_timeout(300);assert g.inner_text('[data-id=yo_stop_m] b')=='Dúró!'
  g.evaluate("window.M=0;const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async x=>{M++;await new Promise(r=>setTimeout(r,200));return o(x)};const q=document.querySelector('[data-id=yo_stop_m] [data-a=rec]');q.click();q.click()")
  g.wait_for_timeout(1300);assert g.evaluate('M')==1;g.click('[data-id=yo_stop_m] [data-a=rec]');g.wait_for_timeout(900);assert 'saved' in g.inner_text('#msg'),g.inner_text('#msg')
  g.reload();g.wait_for_timeout(700);P()
  with g.expect_download() as d:g.click('#send')
  d.value.save_as(TMP+'kh.txt');f=json.load(open(TMP+'kh.txt'));assert set(f['items'])=={'yo_kare','yo_kare_m','yo_stop_m','en_help'},set(f['items']);assert 'Adé' not in json.dumps(f,ensure_ascii=False)
  g.click('#done');assert g.inner_text('#line')=='Adé <b>' and 'Jẹ́jẹ́' in g.inner_text('#menu')
  k.gentle(rough=True);g.wait_for_timeout(300);assert g.inner_text('#line')=='Káre! Adé <b>';g.click('#again');g.wait_for_timeout(500);assert g.is_hidden('#after');g.click('#home')
  k.stop(fidget=True);g.click('#out')
  # going home or leaving the app stops the game; turning the device starts it again
  g.click('[data-go=stop]');g.wait_for_timeout(500);g.click('#home');g.wait_for_timeout(1500);assert g.is_visible('#menu') and g.is_hidden('#stage')
  g.click('[data-go=thanks]');g.set_viewport_size({'width':1000,'height':740});g.wait_for_timeout(700);W,H=k.size();assert abs(W/H-g.evaluate("(()=>{const r=document.querySelector('#stage').getBoundingClientRect();return r.width/r.height})()"))<.02;g.click('#home')
  g.set_viewport_size({'width':360,'height':700});P();assert g.evaluate('document.documentElement.scrollWidth')<=360;g.click('#done')
  h=b.new_context().new_page();h.goto(U+'kind-hands/');h.focus('#parent');h.keyboard.press('Enter');h.set_input_files('#get',TMP+'t.wav');h.wait_for_timeout(300);assert 'not a Kind hands' in h.inner_text('#msg');h.set_input_files('#get',TMP+'kh.txt');h.wait_for_timeout(500);assert h.inner_text('#msg').startswith('4 items')
  # offline still opens after the other game clears this game's cache, and the other cache survives
  g.evaluate("caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kind-hands')).map(x=>caches.delete(x))))");g.goto(U+'kind-hands/');g.wait_for_timeout(1500);n=g.evaluate("caches.keys().then(k=>k.sort())");assert n==['kind-hands-2','so-yoruba-1'],n
  assert g.evaluate("caches.open('kind-hands-2').then(c=>c.keys()).then(k=>k.length)")>=12
  s.terminate();s.wait();g.reload();g.wait_for_timeout(3000);assert g.locator('.card').count()==6,'offline'
  assert g.evaluate(READ)==before,'Sọ Yorùbá recordings changed';assert not er,er
finally:s.terminate()
print('kind ok')
