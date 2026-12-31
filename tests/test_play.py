from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8125','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 b=p.chromium.launch();g=b.new_page(viewport={'width':1080,'height':810});er=[];g.on('pageerror',lambda e:er.append(str(e)))
 g.goto('http://localhost:8125/');g.click('[data-v=pop]');g.wait_for_timeout(4300);g.screenshot(path=TMP+'h1.png')
 n=0
 for _ in range(80):
  if g.query_selector('.dance'):break
  q=g.evaluate("(()=>{const s=document.querySelector('.sky')?.getBoundingClientRect();if(!s)return;for(const b of document.querySelectorAll('.bub')){const r=b.getBoundingClientRect(),y=r.y+r.height/2;if(y<s.bottom-10&&y>s.top+10)return[r.x+r.width/2,y]}})()")
  if q:g.mouse.click(*q);n+=1
  g.wait_for_timeout(300)
 g.wait_for_timeout(1000);g.screenshot(path=TMP+'h2.png');print('taps',n,'dance',bool(g.query_selector('.dance')))
 g.click('#again');g.wait_for_timeout(1200);print('again',g.evaluate("document.querySelector('#grid').className"))
 g.click('[data-v=find]')
 for i in range(5):
  g.wait_for_timeout(150)
  for c in g.query_selector_all('.card'):c.click()
  g.wait_for_timeout(2750)
 print('find party',bool(g.query_selector('.dance')))
 g.click('[data-v=watch]');g.wait_for_timeout(400);g.screenshot(path=TMP+'h3.png')
 g.set_viewport_size({'width':360,'height':700});g.click('[data-v=pop]');g.wait_for_timeout(3500);g.screenshot(path=TMP+'h4.png');print(g.evaluate('document.documentElement.scrollWidth'),er);s.terminate()
