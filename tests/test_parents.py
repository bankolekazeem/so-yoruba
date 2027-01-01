from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8126','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':810,'height':1080});er=[];g.on('pageerror',lambda e:er.append(str(e)))
 g.goto('http://localhost:8126/')
 P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
 P();g.set_input_files('#f_aja',TMP+'t.wav');g.wait_for_timeout(500);g.click('[data-voice=m]');g.set_input_files('#f_aja_m',TMP+'t2.wav');g.wait_for_timeout(500);print(g.inner_text('.row small'))
 g.click('.row[data-id=ologbo_m] [data-a=edit]');g.fill('#ed','ol');g.click('[data-c="ọ"]');g.click('[data-c="\u0301"]');g.keyboard.type('<b>');g.wait_for_timeout(100);g.screenshot(path=TMP+'i1.png');g.click('[data-a=ok]');g.wait_for_timeout(300);print(g.inner_text('#msg'))
 g.reload();g.wait_for_timeout(600);g.click('[data-v=animals]');print([x.inner_text() for x in g.query_selector_all('.card b')][:3])
 g.evaluate("window.L=[];const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){L.push(this.src.length);return o.call(this)};0")
 g.click('[data-id=aja]');g.wait_for_timeout(3500);print('voices heard',g.evaluate('L'))
 P();g.click('.row[data-id=ologbo] [data-a=edit]');g.click('[data-a=orig]');g.wait_for_timeout(300);print(g.inner_text('#msg'))
 for m in('watch','pop','find'):g.click('#done') if g.is_visible('#done') else 0;g.click(f'[data-v={m}]');g.wait_for_timeout(1500)
 g.set_viewport_size({'width':360,'height':740});P();g.wait_for_timeout(200);print(g.evaluate('document.documentElement.scrollWidth'),er);s.terminate()
