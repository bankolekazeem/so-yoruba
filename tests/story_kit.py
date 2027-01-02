# helpers for the Story time tests
from common import ROOT
from playwright.sync_api import sync_playwright
import subprocess,time
# runs the page's own clock faster than real time
RUN="""async ms=>{for(let t=0;t<ms;t+=50){if(!resting)step(50);if(t%100==0)await new Promise(r=>setTimeout(r,0))}}"""
def go(port,body):
 s=subprocess.Popen(['python3','-m','http.server',port,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  with sync_playwright() as p:
   b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);k=Kit(b,port);body(k);assert not k.er,k.er[:5]
 finally:s.terminate()
class Kit:
 def __init__(k,b,port):k.b=b;k.port=port;k.er=[]
 def new(k,w=1024,h=768):
  c=k.b.new_context(viewport={'width':w,'height':h},permissions=['microphone'],reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:k.er.append(str(e)));g.on('console',lambda m:k.er.append(m.text) if m.type=='error' else None);g.goto(f'http://localhost:{k.port}/stories/');g.wait_for_function("page&&!story&&talk.us.lion_t");return g
def run(g,ms):return g.evaluate(RUN,ms)
def at(g):return g.evaluate('pageAt')
def until(g,js,ms=40000):
 for _ in range(ms//1000):
  if g.evaluate(js):return
  run(g,1000)
 raise AssertionError('never happened: '+js+' on page '+str(at(g)))
def tap(g,name):g.mouse.click(*g.evaluate(f"(()=>{{const q=scene.querySelector('[data-p={name}]').getBoundingClientRect();return [q.x+q.width/2,q.y+q.height/2]}})()"))
def read(g,each=None):
 """tells the whole story by touch, helps where help is asked, and answers the question"""
 n=g.evaluate('story.pages.length')
 for i in range(n-1):
  assert at(g)==i
  until(g,"ready||!!page.work||!!page.early&&!!page.tap.tie0")
  if g.evaluate('!ready&&!!page.early&&!!page.tap.tie0'):
   assert not g.is_visible('#next'),'the lion is not free yet'
   for t in('tie0','tie2','tie1'):tap(g,t);run(g,1500)
   until(g,'bitten==3')
  while g.evaluate('!!page.work&&!ready'):
   j=g.evaluate('page.jobs()');assert not g.is_visible('#next')
   if j:tap(g,j[0])
   run(g,900)
  until(g,'ready');assert g.evaluate('speaking')is None
  if each:each(i)
  g.click('#next')
 until(g,"!$('choices').hidden");run(g,2500)
 g.click('[data-who=wrong]');run(g,500);assert g.evaluate("$('ends').hidden"),'that was not the answer';g.click('[data-who=right]');until(g,"!$('ends').hidden")
