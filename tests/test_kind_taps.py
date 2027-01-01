# Kind hands: tapping the same thing again and again never chops the voice. Each word is finished, the newest other thing is named next, and helping lines still come first
from common import ROOT
from kind_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time
PORT='8196';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
# writes down every word the voice starts, and how much of it was heard
SPY="""(()=>{window.VW=[];const P=AudioBufferSourceNode.prototype,a=P.start,b=P.stop;P.start=function(...x){if(!this.loop){this.w={at:performance.now(),d:this.buffer.duration/this.playbackRate.value,cut:0};VW.push(this.w)}return a.apply(this,x)};P.stop=function(...x){if(this.w&&performance.now()-this.w.at<this.w.d*1000-60)this.w.cut=1;return b.apply(this,x)}})()"""
try:
 with sync_playwright() as p:
  g=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']).new_page(viewport={'width':1180,'height':820});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script(SPY);g.goto(f'http://localhost:{PORT}/kind-hands/');g.wait_for_function("talk.us");k=Kid(g)
  def fresh():g.wait_for_timeout(2400);g.evaluate("hush();lineOn=0;VW.length=0")
  def words():
   w=g.evaluate('VW');assert all(b['at']-a['at']>a['d']*1000-80 for a,b in zip(w,w[1:]) if not a['cut']),w;return w
  # the friend's picture is really wired to the voice
  k.jump('house');g.wait_for_timeout(3500);g.evaluate("hush();lineOn=0;named='';VW.length=0");g.mouse.click(700,620);g.wait_for_timeout(400);assert g.evaluate('named')=='friend' and len(g.evaluate('VW'))==1
  # the rest happens on the title, where no helping line comes in between
  g.evaluate("enter('title',{})")
  # thirty fast taps on one thing: its name, a kind line, three notes, its name again. Nothing is chopped or said twice in a row
  fresh();g.evaluate("window.HD=[];window.CP=new MutationObserver(()=>{const t=document.querySelector('#line').textContent;if(t)HD.push(t)});CP.observe(document.querySelector('#line'),{childList:true});0")
  for i in range(42):g.evaluate("nameIt('dog')");g.wait_for_timeout(110)
  g.wait_for_timeout(1500);w=words();h=g.evaluate('HD');assert len(w)>=3 and not any(x['cut'] for x in w),w;assert h[:3]==['Dog','Pet the dog gently.','Dog'],h;assert w[2]['at']-w[1]['at']>w[1]['d']*1000+450,w
  # after three quiet seconds it starts with the name again
  g.evaluate("HD.length=0;named='dog';turnN=0;namedAt=now-3.1;nameIt('dog')");g.wait_for_timeout(200);assert g.evaluate('HD')==['Dog']
  # the kind line gives way to another thing, with no wait
  g.wait_for_timeout(900);g.evaluate("nameIt('dog')");g.wait_for_timeout(500);g.evaluate("VW.length=0;nameIt('sun')");g.wait_for_timeout(200);assert g.evaluate('HD').pop()=='Sun' and len(g.evaluate('VW'))==1
  # different things quickly: the first is finished, then only the newest one
  fresh();g.evaluate("lineOn=0;named='';naming=null;nameIt('mango');nameIt('egg');nameIt('tomato')");g.wait_for_timeout(2200);w=words();assert len(w)==2 and not w[0]['cut'] and g.evaluate('named')=='tomato',w
  # a helping line stops a word, and the same line asked for twice is said once
  fresh();g.evaluate("lineOn=0;named='';naming=null;nameIt('mango')");g.wait_for_timeout(150);g.evaluate("nameIt('egg');say('wash');say('wash');0");g.wait_for_timeout(300);g.evaluate("say('wash');0");g.wait_for_timeout(1900);w=words();assert len(w)==2 and w[0]['cut'] and not w[1]['cut'] and g.evaluate('heard')=='wash',w
  # the parrot finishes copying
  fresh();g.evaluate("heard='yum';lineOn=0");
  for i in range(8):g.evaluate("squawk(900,600)");g.wait_for_timeout(100)
  g.wait_for_timeout(900);w=words();assert len(w)==1 and not w[0]['cut'],w
  # leaving a place clears everything
  g.evaluate("lineOn=0;named='';naming=null;nameIt('mango');nameIt('egg');enter('village',{})");g.wait_for_timeout(1200);assert g.evaluate('named')!='egg' and not er,er
finally:s.terminate()
print('kind taps ok')
