# Watch stays put, moves with arrows and swipes, replays on tap, and Play all ends by itself
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,sys
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8175','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_context(viewport={'width':1080,'height':810},has_touch=True).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8175/')
 g.focus('#parent');g.keyboard.press('Enter');g.set_input_files('#f_oju',TMP+'t.wav');g.wait_for_timeout(500);g.click('#done')
 now=lambda:g.get_attribute('.solo .card','data-id')
 g.click('[data-v=body]');g.click('[data-v=watch]');g.wait_for_timeout(5500);assert now()=='oju','moved by itself'
 if len(sys.argv)>1:g.screenshot(path=sys.argv[1])
 g.evaluate("window.L=0;const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){L++;return o.call(this)};0")
 g.click('.solo .card');g.wait_for_timeout(400);assert g.evaluate('L')==1,'tap did not replay'
 assert g.is_disabled('#prev');g.click('#next');assert now()=='eti';g.click('#prev');assert now()=='oju'
 g.evaluate("(()=>{const el=document.querySelector('.solo .card'),t=x=>new Touch({identifier:1,target:el,clientX:x,clientY:300});el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[t(600)],changedTouches:[t(600)]}));el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,cancelable:true,touches:[],changedTouches:[t(300)]}))})()");assert now()=='eti','swipe failed'
 g.click('#prev');g.click('#play');g.wait_for_timeout(6500);assert now()!='oju','Play all did not move';g.click('#play');a=now();g.wait_for_timeout(5500);assert now()==a,'Stop did not stop'
 g.click('[data-v=body]');g.click('#play');g.wait_for_timeout(23000);assert now()=='owo' and g.get_attribute('#play','aria-label')=='Play all','did not end'
 g.click('[data-v=animals]');assert now()=='aja';g.click('[data-v=find]');assert not g.is_visible('#ctl')
 g.set_viewport_size({'width':360,'height':740});g.click('[data-v=watch]');assert g.evaluate('document.documentElement.scrollWidth')==360;assert not er,er;s.terminate();print('watch ok')
