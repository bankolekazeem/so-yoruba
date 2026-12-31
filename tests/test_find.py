# Find it asks only about recorded words; with none it shows the picture to match; parents see what is missing
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,sys
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8177','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':810,'height':1080});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8177/');g.wait_for_timeout(400)
  shot=lambda n:g.screenshot(path=sys.argv[1]+n+'.png') if len(sys.argv)>1 else None
  P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
  def add(k):g.set_input_files('#f_'+k,TMP+'t.wav');g.wait_for_function("k=>document.querySelector(`.row[data-id=${k}] [data-a=play]`)",arg=k)
  # tapping Find it again asks a new question
  def asked(n):
   out=[]
   for _ in range(n):g.click('[data-v=find]');out.append(g.inner_text('#q').split(',')[0].strip());assert len(g.query_selector_all('.card'))==2
   return out
  # nothing recorded: the question carries the picture, and it matches exactly one card, the right one
  g.click('[data-v=body]')
  for _ in range(4):
   g.click('[data-v=find]');m=g.evaluate("(()=>{const q=document.querySelector('#q svg').innerHTML;return[...document.querySelectorAll('.card')].filter(c=>c.querySelector('svg').innerHTML==q).map(c=>c.dataset.id)})()");assert len(m)==1,m
  shot('match');g.click(f'.card[data-id={m[0]}]');assert 'Káre' in g.inner_text('#praise')
  P();t=g.inner_text('#missing');assert 'Ara (body): 4 of 4 missing: ojú, etí, ẹnu, ọwọ́' in t,t;assert 'Everyday sentences: 27 of 27 missing' in t,t
  # a sentence alone is not enough to ask about a word
  add('eti_s');g.click('#done');assert g.query_selector('#q svg');P()
  # one word recorded: always that word, never a crash
  add('oju');assert '3 of 4 missing: etí, ẹnu, ọwọ́' in g.inner_text('#missing');assert 'not recorded yet' in g.inner_text('.row[data-id=enu] small');shot('missing')
  g.click('#done');assert set(asked(6))=={'ojú'};assert not g.query_selector('#q svg')
  # Mom's voice counts too, and the same word is not asked twice in a row
  P();g.click('[data-voice=m]');add('enu_m');g.click('#done');a=asked(8);assert set(a)=={'ojú','ẹnu'} and all(x!=y for x,y in zip(a,a[1:])),a
  # still right after a reload, and other sets without recordings still show pictures
  g.reload();g.wait_for_timeout(600);g.click('[data-v=body]');assert set(asked(6))=={'ojú','ẹnu'};g.click('[data-v=food]');assert g.query_selector('#q svg')
  # everything in a set recorded
  P();[add(k) for k in('eti','owo')];assert 'Ara (body): all recorded' in g.inner_text('#missing')
  g.set_viewport_size({'width':360,'height':740});assert g.evaluate('document.documentElement.scrollWidth')==360;g.click('#done');assert g.evaluate('document.documentElement.scrollWidth')==360
  assert not er,er;print('find ok')
 finally:s.terminate()
