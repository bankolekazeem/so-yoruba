# Kind hands, kind words: a blunt choice is never scolded and can be tried again, the game waits while the child speaks without using the microphone,
# the special car is never given away, sharing and keeping both work, and wild tapping or turning the device never gets stuck
from common import ROOT
from kind_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time,random
PORT='8198';SPY="window.L=[];new MutationObserver(()=>{const t=document.querySelector('#line').textContent;if(t)L.push(t)}).observe(document.querySelector('#line'),{childList:true});window.MIC=0;navigator.mediaDevices.getUserMedia=async()=>{MIC++;throw 0};0"
def page(p,w,h):
 g=p.chromium.launch().new_page(viewport={'width':w,'height':h});g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)));g.goto(f'http://localhost:{PORT}/kind-hands/');g.wait_for_timeout(600);g.evaluate(SPY);return g,Kid(g)
def until(g,k,f,act=True,n=900):
 for i in range(n):
  if f():return
  # when a real choice is on the screen, the test makes it itself
  h=k.hint() if act and not(act=='choose' and g.evaluate('!!scene.picks')) else None
  if h and not(act=='choose' and g.evaluate('!!scene.picks')):k.do(h)
  g.wait_for_timeout(60)
 raise AssertionError(('never',g.evaluate('L.slice(-8)')))
def blunt(_):
 with sync_playwright() as p:
  g,k=page(p,810,1080);k.jump('gran',0);k.rush();last=lambda:(g.evaluate('L')or[''])[-1]
  # both lines are read out before the choice, the blunt one puzzles Grandma, and the same question is still there
  seen=lambda t:t in g.evaluate('L')
  until(g,k,lambda:g.evaluate('scene.prog')==3);until(g,k,lambda:seen('Can I have some, please?') and seen('I want food!'),False)
  h=k.hint();x,y=h['a'];g.evaluate('L.length=0');g.mouse.click(810-x,y);until(g,k,lambda:seen("Let's try kind words"),False);until(g,k,lambda:k.hint(),False);assert g.evaluate('scene.prog')==3
  assert not [t for t in g.evaluate('L') if any(b in t.lower() for b in('bad','wrong','no!','naughty'))]
  # the kind words bring the food, and the turn to speak lasts long enough to say them
  k.do(k.hint());until(g,k,lambda:seen('Of course! Here you are'),False);assert g.evaluate('MIC')==0
  assert k.play('gran',60)=='village' and g.evaluate("day.done.includes('gran')");assert not g.er,g.er
 return 'blunt ok'
def share(_):
 with sync_playwright() as p:
  g,k=page(p,1080,740);say=lambda t:t in g.evaluate('L')
  # he may finish playing first, and then he shares more than one
  k.jump('bro',0);k.rush();until(g,k,lambda:g.evaluate("!!scene.picks"),'choose');x=g.evaluate("(()=>{const q=scene.pickAt(1);return[q.x*S,q.y*S]})()");g.mouse.click(*x);until(g,k,lambda:say("Yes, when I'm done"),False);until(g,k,lambda:say('Give him one, or more!'))
  assert say("I'm done. Here you go!");k.rush(False)
  cars=lambda:g.evaluate('scene.cars().map(q=>[q.x*S,q.y*S,q.own||"",q.keep])')
  g.wait_for_timeout(500)
  for i in range(4):
   q=[c for c in cars() if c[2]!='bro' and not c[3]][0];g.mouse.move(q[0],q[1]-12);g.mouse.down();g.mouse.move(700,600,steps=6);g.mouse.move(820,600,steps=6);g.mouse.up();g.wait_for_timeout(450)
  # the special one stays his: it cannot be picked up
  q=[c for c in cars() if c[3]][0];assert len([c for c in cars() if c[2]=='bro'])==4;g.mouse.move(q[0],q[1]-12);g.mouse.down();g.mouse.move(820,600,steps=6);g.mouse.up();assert not [c for c in cars() if c[3]][0][2]
  k.rush();assert k.play('bro',60)=='village';assert say('Thank you! You shared with me.')
  # at bedtime the tortoise asks about today, and the parent gets one thing to try
  g.evaluate("day.done=['gran','bro','pal'];swap=null;enter('bed',{});0");g.wait_for_timeout(300);until(g,k,lambda:say('What kind thing did you do today?'));assert g.inner_text('#real')=='';g.wait_for_timeout(500);x=g.evaluate("(()=>{const q=scene.spotOf(1);return[q.x*S,q.y*S]})()");g.mouse.click(*x);until(g,k,lambda:say('You shared with your brother.'),False);until(g,k,lambda:g.inner_text('#real').startswith('Tomorrow'));assert 'special toy' in g.inner_text('#real')
  # not sharing the bus is fine too
  k.jump('pal',0);until(g,k,lambda:g.evaluate("!!scene.picks"),'choose');k.do(k.hint());g.wait_for_timeout(200);until(g,k,lambda:g.evaluate("!!scene.picks&&scene.prog==4"),'choose');x=g.evaluate("(()=>{const q=scene.pickAt(1);return[q.x*S,q.y*S]})()");g.mouse.click(*x);until(g,k,lambda:say("That's okay!"),False);assert k.play('pal',60)=='village';assert not g.er,g.er
 return 'share ok'
def wild(n):
 with sync_playwright() as p:
  g,k=page(p,1080,740);r=random.Random(n);k.jump(n,1);k.rush();t=time.time();i=0
  while time.time()-t<14 and g.evaluate('sceneName')==n:
   i+=1;v=g.viewport_size;x,y=r.random()*v['width'],90+r.random()*(v['height']-90)
   if r.random()<.5:g.mouse.click(x,y)
   else:g.mouse.move(x,y);g.mouse.down();g.mouse.move(r.random()*v['width'],90+r.random()*(v['height']-90),steps=3);g.mouse.up()
   if i%25==0:g.set_viewport_size([{'width':390,'height':760},{'width':844,'height':390},{'width':1080,'height':740}][i//25%3])
  # however it was poked, following the hand still gets to the end
  if g.evaluate('sceneName')==n and not g.evaluate('!!swap'):assert k.play(n,45)=='village'
  assert not g.er,(n,g.er)
 return n+' wild ok'
if __name__=='__main__':
 s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  from concurrent.futures import ProcessPoolExecutor
  with ProcessPoolExecutor(4) as x:
   j=[x.submit(blunt,0),x.submit(share,0),*[x.submit(wild,n) for n in('gran','market','pal','bro')]];print(*[q.result() for q in j],sep='\n')
 finally:s.terminate()
