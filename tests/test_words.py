# the three texts Kazeem corrected are shown, and a sentence recorded before the correction is still attached to its word
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,sys
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8193','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8193/');g.wait_for_timeout(400)
  assert g.inner_text('[data-v=manners]').strip()=='Ìwà rere',g.inner_text('[data-v=manners]')
  assert g.evaluate('document.documentElement.scrollWidth')==360
  if len(sys.argv)>1:g.screenshot(path=sys.argv[1])
  def watch(set_,word):
   g.click(f'[data-v={set_}]');g.click('[data-v=watch]')
   for _ in range(12):
    if g.locator(f'.card[data-id={word}]').count():return g.inner_text('.card i')
    g.click('#next');g.wait_for_timeout(50)
  t=watch('animals','erin');assert t=='Erin tóbi gan',t
  t=watch('food','osan');assert t=='Mo fẹ́ mu ọsàn',t
  g.focus('#parent');g.keyboard.press('Enter')
  for k in('erin_s','osan_s'):g.set_input_files('#f_'+k,TMP+'t.wav');g.wait_for_timeout(350)
  g.reload();g.wait_for_timeout(400)
  keys=g.evaluate("new Promise(r=>{const q=indexedDB.open('so-yoruba');q.onsuccess=()=>{const k=q.result.transaction('clips').objectStore('clips').getAllKeys();k.onsuccess=()=>r(k.result)}})")
  assert {'erin_s','osan_s'}<=set(keys),keys
  assert not er,er;print('words ok')
 finally:s.terminate()
