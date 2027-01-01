# Kind hands goes quiet when nobody is playing, such as under the Screen Time screen, which may not tell the page anything. Only a touch brings it back
from common import ROOT
from kind_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time
PORT='8197';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
# the test can move the clock for 'when was the last touch', and stop the drawing
SPY="""(()=>{window.ON=0;for(const C of[OscillatorNode,AudioBufferSourceNode]){const a=C.prototype.start;C.prototype.start=function(...x){ON++;return a.apply(this,x)}}
const r=requestAnimationFrame.bind(window);window.NOFRAMES=false;let q=[];window.requestAnimationFrame=f=>r(t=>NOFRAMES?q.push(f):f(t));window.GO=()=>{NOFRAMES=false;const a=q;q=[];a.forEach(f=>requestAnimationFrame(f))}})()"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':820,'height':1180},has_touch=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script(SPY);g.goto(f'http://localhost:{PORT}/kind-hands/');g.wait_for_timeout(700);k=Kid(g)
  state=lambda:g.evaluate("ac.state")
  def quiet(why):
   g.wait_for_timeout(300);assert g.evaluate('resting') and g.is_visible('#rest') and state()=='suspended',why
   # nothing starts by itself: no timer, no line, no return of focus
   n,t=g.evaluate('[ON,now]');g.evaluate("FX.baby;dispatchEvent(new Event('focus'));document.dispatchEvent(new Event('visibilitychange'));AC();0");g.wait_for_timeout(1300);assert state()=='suspended' and g.evaluate('[ON,now]')==[n,t],why
  def back():
   at=k.place();g.touchscreen.tap(42,40);g.wait_for_timeout(700);assert not g.evaluate('resting') and not g.is_visible('#rest') and state()=='running' and k.place()==at,'the waking touch must only wake'
   n=g.evaluate('ON');g.wait_for_timeout(1500);assert g.evaluate('ON')>n,'the music comes back'
  k.jump('house');g.touchscreen.tap(400,900);g.wait_for_timeout(1500);assert state()=='running' and g.evaluate('ON')>0
  g.evaluate("dispatchEvent(new Event('blur'))");quiet('covered: lost focus');back()
  g.evaluate("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden");quiet('hidden, then visible under the cover');back()
  g.evaluate('NOFRAMES=true');g.wait_for_timeout(5500);quiet('no pictures drawn');g.evaluate('GO()');quiet('drawing again is not a touch');back()
  # no signal at all: the tune ends by itself after 30 seconds, and everything rests after 45
  g.evaluate("touchAt=performance.now()-31000;at=32;nx=0");g.wait_for_timeout(300);a=g.evaluate('at');g.wait_for_timeout(1000);assert g.evaluate('at')==a==32 and not g.evaluate('resting')
  g.evaluate("touchAt=performance.now()-45500");g.wait_for_timeout(1200);quiet('nobody touches');back()
  # touching keeps it awake, and the parents page never rests
  g.evaluate("touchAt=performance.now()-44000");g.touchscreen.tap(400,900);g.wait_for_timeout(2200);assert not g.evaluate('resting')
  g.evaluate("openParents();touchAt=performance.now()-90000;dispatchEvent(new Event('blur'))");g.wait_for_timeout(1300);assert not g.evaluate('resting');g.click('#done');g.wait_for_timeout(1500);assert not g.evaluate('resting') and state()=='running'
  assert not er,er
finally:s.terminate()
print('kind rest ok')
