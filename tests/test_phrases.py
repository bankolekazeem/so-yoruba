# the cheer and the question are heard, in the same parent's voice as the word, and picture buttons work
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,sys
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8176','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':1080,'height':810});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8176/');g.wait_for_timeout(400)
 if len(sys.argv)>1:g.screenshot(path=sys.argv[1]+'1.png')
 g.focus('#parent');g.keyboard.press('Enter')
 for k in('xkare','xnibo','oju','eti','enu','owo'):g.set_input_files('#f_'+k,TMP+'t.wav');g.wait_for_timeout(350)
 g.click('[data-voice=m]')
 for k in('xkare_m','xnibo_m','oju_m','eti_m','enu_m','owo_m'):g.set_input_files('#f_'+k,TMP+'t2.wav');g.wait_for_timeout(350)
 g.click('.row[data-id=xnibo_m] [data-a=edit]');g.fill('#ed','Níbo ló wà o?');g.click('[data-a=ok]');g.wait_for_timeout(300);g.click('#done')
 g.evaluate("window.L=[];const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){L.push(this.src.length>60000?'Dad':'Mom');return o.call(this)};0")
 g.locator('[data-v=body] svg').dispatch_event('click') ;g.click('[data-v=find]');g.wait_for_timeout(2600);L=g.evaluate('L');assert len(L)==2 and L[0]==L[1],L;print(g.inner_text('#q'));assert 'wà o?' in g.inner_text('#q')
 g.evaluate('L.length=0');q=g.inner_text('#q').split(',')[0];i={'ojú':'oju','etí':'eti','ẹnu':'enu','ọwọ́':'owo'}[q];g.click(f'.card[data-id={i}]');g.wait_for_timeout(2600);L=g.evaluate('L');assert len(L)>=2 and L[0]==L[1],L
 g.click('[data-v=manners]');g.wait_for_timeout(300);print(g.inner_text('#q'))
 g.click('[data-v=listen]');g.wait_for_timeout(200)
 if len(sys.argv)>1:g.screenshot(path=sys.argv[1]+'2.png',full_page=True)
 g.set_viewport_size({'width':360,'height':740});g.wait_for_timeout(200);assert g.evaluate('document.documentElement.scrollWidth')==360
 if len(sys.argv)>1:g.screenshot(path=sys.argv[1]+'3.png')
 assert not er,er;s.terminate();print('phrases ok')
