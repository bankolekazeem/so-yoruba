# Count and splash: wrong amounts never win, guesses are free, words and recordings are kept, and the other games are never touched
from common import ROOT,TMP
from maths_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time,json
PORT='8193';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);U=f'http://localhost:{PORT}/'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':810,'height':1000},permissions=['microphone']);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
  g.goto(U);g.wait_for_timeout(600);g.focus('#parent');g.keyboard.press('Enter');g.set_input_files('#f_aja',TMP+'t.wav');g.wait_for_timeout(700)
  READ="""()=>new Promise(r=>{const q=indexedDB.open('so-yoruba',1);q.onsuccess=()=>{const a=q.result.transaction('clips').objectStore('clips').getAllKeys();a.onsuccess=()=>{q.result.close();r(a.result)}}})"""
  before=g.evaluate(READ);assert 'aja' in before
  g.goto(U+'maths-science/');g.wait_for_timeout(1000);k=Kid(g);P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
  # the words Kazeem checked
  P();g.click('[data-lang=yo]');t=g.inner_text('#rows')
  for w in 'ení,èjì,ẹ̀ta,ẹ̀rin,àrún,ọsàn kan,ọsàn méjì,ọsàn mẹ́ta,ọsàn mẹ́rin,ọsàn márùn-ún,Ó léfòó,Ó rì,Káre!'.split(','):assert w in t,w
  g.set_input_files('#f_yo_n1',TMP+'t.wav');g.wait_for_timeout(500);g.click('[data-voice=m]');g.set_input_files('#f_yo_n1_m',TMP+'t2.wav');g.wait_for_timeout(500);assert 'Dad and Mom' in g.inner_text('[data-id=yo_n1_m] small')
  g.click('[data-id=yo_sink_m] [data-a=edit]');g.fill('#ed','<i>x</i>');g.click('[data-a=ok]');g.wait_for_timeout(300);assert g.inner_text('[data-id=yo_sink_m] b')=='<i>x</i>'
  g.click('[data-id=yo_sink_m] [data-a=edit]');g.click('[data-a=orig]');g.wait_for_timeout(300);assert g.inner_text('[data-id=yo_sink_m] b')=='Ó rì'
  g.evaluate("window.M=0;const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async x=>{M++;await new Promise(r=>setTimeout(r,200));return o(x)};const q=document.querySelector('[data-id=yo_float_m] [data-a=rec]');q.click();q.click()")
  g.wait_for_timeout(1300);assert g.evaluate('M')==1;g.click('[data-id=yo_float_m] [data-a=rec]');g.wait_for_timeout(900);assert 'saved' in g.inner_text('#msg'),g.inner_text('#msg')
  g.reload();g.wait_for_timeout(700);P()
  with g.expect_download() as d:g.click('#send')
  d.value.save_as(TMP+'ms.txt');f=json.load(open(TMP+'ms.txt'));assert set(f['items'])=={'yo_n1','yo_n1_m','yo_float_m'},set(f['items'])
  g.click('[data-top="5"]');g.click('#done')
  # to five in Yoruba, with every kind of mistake along the way
  g.evaluate("window.L=[];new MutationObserver(()=>L.push(document.querySelector('#line').textContent)).observe(document.querySelector('#line'),{childList:true,characterData:true,subtree:true})")
  seen=k.basket(mistakes=True);assert seen[0]==2 and max(seen)>3 and len(set(seen))==3,seen
  said=g.evaluate('L');assert 'ọsàn méjì' in said and 'èjì' in said and 'Káre!' in said,said
  g.click('#again');g.wait_for_timeout(500);assert g.is_hidden('#after');g.click('#home')
  # a guess can be made, changed and wrong; the reasons have no Yoruba yet, so none is shown
  k.start('splash');k.tap(*k.at('#crab'));lit=lambda a:g.evaluate(f"document.querySelector('#{a} .ring').getAttribute('visibility')")=='visible';assert lit('crab');k.tap(*k.at('#duck'));assert lit('duck') and not lit('crab')
  g.evaluate('L.length=0');a=k.at('#o0');k.drag(a,[a[0],a[1]+34]);k.until("document.querySelectorAll('#goal .on').length==1",5000);assert not lit('duck');g.wait_for_timeout(1800);assert set(g.evaluate('L'))<={'Ó léfòó','Ó rì'},g.evaluate('L')
  # going home stops the game, and turning the device starts it again
  g.click('#home');g.wait_for_timeout(1200);assert g.is_visible('#menu') and g.is_hidden('#stage');assert 'Ó léfòó' in g.inner_text('#menu')
  k.start('basket');g.set_viewport_size({'width':1000,'height':740});g.wait_for_timeout(700);W,H=k.size();assert abs(W/H-g.evaluate("(()=>{const r=document.querySelector('#stage').getBoundingClientRect();return r.width/r.height})()"))<.02;assert k.at('#bask')[1]<H-60,'basket is off the screen';g.click('#home')
  g.set_viewport_size({'width':360,'height':700});P();assert g.evaluate('document.documentElement.scrollWidth')<=360;g.click('#done')
  h=b.new_context().new_page();h.goto(U+'maths-science/');h.focus('#parent');h.keyboard.press('Enter');h.set_input_files('#get',TMP+'t.wav');h.wait_for_timeout(300);assert 'not a Count' in h.inner_text('#msg');h.set_input_files('#get',TMP+'ms.txt');h.wait_for_timeout(500);assert h.inner_text('#msg').startswith('3 items')
  # opens offline, even after another game clears its saved files; the other game's files stay
  g.evaluate("caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maths')).map(x=>caches.delete(x))))");g.goto(U+'maths-science/');g.wait_for_timeout(1500);n=g.evaluate("caches.keys()");assert 'maths-science-1' in n and any(x.startswith('so-yoruba') for x in n),n
  s.terminate();s.wait();g.reload();g.wait_for_timeout(3000);assert g.locator('.card').count()==2,'offline'
  assert g.evaluate(READ)==before,'Sọ Yorùbá recordings changed';assert not er,er
finally:s.terminate()
print('maths ok')
