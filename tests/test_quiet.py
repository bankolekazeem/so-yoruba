# the sound stops when Screen Time covers the game: when the page loses the screen, and when nobody touches it. Recording goes on
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time
SPY="""window.A=[];window.L=0;const C=AudioContext;window.AudioContext=class extends C{constructor(...a){super(...a);A.push(this)}};const q=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this.src.length>1000){L++;window.E=this}return q.call(this)};
window.T0=0;const now=Date.now;Date.now=()=>now()+T0"""
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8189','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']);g=b.new_context(viewport={'width':1080,'height':810},permissions=['microphone']).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script(SPY);g.goto('http://localhost:8189/')
  P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'));P()
  for k in('aja','ologbo','eja','adiye'):g.set_input_files('#f_'+k,TMP+'t.wav');g.wait_for_function("k=>document.querySelector(`.row[data-id=${k}] [data-a=play]`)",arg=k)
  g.click('#done');on=lambda:g.evaluate("A.some(a=>a.state=='running')");quiet=lambda:g.wait_for_function("A.length&&A.every(a=>a.state!='running')&&(!window.E||E.paused)",timeout=5000)
  lose=lambda e:g.evaluate("e=>(e=='freeze'?document:window).dispatchEvent(new Event(e))",e)
  party=lambda:(g.click('[data-v=animals]'),g.click('[data-v=watch]'),[g.click('#next') for _ in range(12)],g.wait_for_selector('.dance'))
  # the party tune stops for each way of losing the screen, and a touch brings the sound back
  for e in('blur','pagehide','freeze'):party();g.wait_for_timeout(300);assert on();lose(e);quiet();n=g.evaluate('L');g.wait_for_timeout(700);assert g.evaluate('L')==n;g.mouse.click(540,420);g.wait_for_function("A.some(a=>a.state=='running')")
  # leaving the app and coming back plays on without a touch
  hide=lambda v:g.evaluate("v=>{Object.defineProperty(document,'hidden',{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))}",v)
  g.click('[data-v=hide]');g.wait_for_selector('.target');lose('blur');hide(True);quiet();n=g.evaluate('L');hide(False);g.wait_for_function('n=>L>n',arg=n)
  # a voice in the middle of a word stops, and the game does not get stuck on it
  g.click('[data-v=hide]');g.wait_for_selector('.target');g.wait_for_function("window.E&&!E.paused");lose('blur');quiet();n=g.evaluate('L');g.click('.target');g.wait_for_function('n=>L>n',arg=n)
  # no touch and no message at all: everything is quiet after 45 seconds, and Pop! stops asking before that
  party();g.wait_for_timeout(300);assert on();g.evaluate('T0+=46000');quiet()
  g.click('[data-v=pop]')
  for _ in range(400):
   if g.query_selector('.target'):break
   g.evaluate("(()=>{const q=document.querySelector('.sky').getBoundingClientRect(),b=[...document.querySelectorAll('.bub:not(.gold)')].find(b=>b.getBoundingClientRect().y<q.bottom-20);b?.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))})()");g.wait_for_timeout(150)
  g.wait_for_function("window.E&&E.ended");n=g.evaluate('L');g.evaluate('T0+=8000');g.wait_for_function('n=>L>n',arg=n,timeout=5000);g.wait_for_function("E.ended");g.evaluate('T0+=20000');g.wait_for_timeout(300);n=g.evaluate('L');g.wait_for_timeout(2500);assert g.evaluate('L')==n,'Pop! keeps asking'
  # recording is left alone
  P();g.click('.row[data-id=erin] [data-a=rec]');g.wait_for_selector('.live');lose('blur');g.evaluate('T0+=46000');g.wait_for_timeout(2500);assert g.query_selector('.live'),'recording was stopped'
  g.click('.live');g.wait_for_selector('.row[data-id=erin] [data-a=play]')
  assert not er,er;print('quiet ok')
 finally:s.kill()
