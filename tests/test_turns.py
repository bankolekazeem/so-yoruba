from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time
Y=TMP
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8161','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page();g.goto('http://localhost:8161/')
 g.focus('#parent');g.keyboard.press('Enter');g.set_input_files('#f_aja',Y+'t.wav');g.wait_for_timeout(400);g.click('[data-voice=m]');g.set_input_files('#f_aja_m',Y+'t2.wav');g.wait_for_timeout(400);g.click('#done');g.click('[data-v=animals]')
 g.evaluate("window.L=[];const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){L.push(this.src.length>60000?'Dad':'Mom');return o.call(this)};0")
 for i in range(3):g.click('[data-id=aja]');g.wait_for_timeout(3400)
 L=g.evaluate('L');print(L);s.terminate();assert len(L)==6 and len(set(L))==2 and L[0]!=L[2],L
