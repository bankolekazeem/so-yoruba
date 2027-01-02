# Kind hands play house: everyone can be picked up and always lands in a room, foods get the right answer, the baby needs gentle hands, and the garden remembers
from common import ROOT
from kind_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time,json
PORT='8194';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
# the scene keeps its own things, so the test reads where everyone is from what the house remembers
AT="k=>{const q=HOME.at[k];return q}"
try:
 with sync_playwright() as p:
  g=p.chromium.launch().new_page(viewport={'width':1180,'height':820});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(f'http://localhost:{PORT}/kind-hands/');g.wait_for_timeout(600);k=Kid(g);k.jump('house');g.wait_for_timeout(900);m=g.mouse
  at=lambda a:g.evaluate(AT,a)
  line=lambda:g.inner_text('#line')
  def drag(a,b,n=12):
   m.move(*a);m.down()
   for i in range(1,n+1):m.move(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);g.wait_for_timeout(12)
   m.up()
  assert at('me')[3]=='table'
  # hero from the table into the bath, then dropped outside the house: still lands in a room
  me=(408,690);drag(me,(700,390));g.wait_for_timeout(300);assert at('me')[:1]==[1] and at('me')[3]=='tub',at('me')
  drag((700,400),(520,15));g.wait_for_timeout(500);q=at('me');assert q[0]==0 and 30<q[1]<430 and q[3] is None,q
  # a tap is not a drag: nobody moves
  b=at('mama');g.mouse.click(310,690);g.wait_for_timeout(200);assert at('mama')==b
  # pepper is hot, and water helps
  drag((383,536),(312,650));seen=''
  for i in range(60):
   seen+=line()+'|';g.wait_for_timeout(100)
   if 'Some water' in seen:break
  assert 'Hot, hot, hot!' in seen and 'Some water' in seen,seen
  h=k.hint();assert h['k']=='drag';k.do(h);g.wait_for_timeout(900);assert "That's better" in line(),line()
  # leaving the house and coming back keeps dinner and everyone's place
  k.rush()
  while g.evaluate("HOME.stage")=='cook':
   h=k.hint()
   if h:k.do(h)
   g.wait_for_timeout(100)
  k.rush(False);pot=g.evaluate("JSON.stringify(HOME.pot)");g.click('#home');g.wait_for_timeout(1000);assert k.place()=='village';k.jump('house');g.wait_for_timeout(500);assert g.evaluate("JSON.stringify(HOME.pot)")==pot and g.evaluate("HOME.stage")=='stir' and at('mama')==b
  # turning the device keeps everyone inside the house
  for w,h in((390,760),(844,390),(820,1180)):
   g.set_viewport_size({'width':w,'height':h});g.wait_for_timeout(300);q=k.hint();assert 0<q['a'][0]<w and 0<q['a'][1]<h,(w,q)
  # the baby: fast hands do not help, slow gentle hands do
  g.set_viewport_size({'width':1180,'height':820});g.evaluate("homeReset()");k.jump('house');g.evaluate("window.L=[];new MutationObserver(()=>L.push(document.querySelector('#line').textContent)).observe(document.querySelector('#line'),{childList:true,characterData:true,subtree:true})")
  for i in range(200):
   q=k.hint()
   if q and q['k']=='rub':break
   g.wait_for_timeout(200)
  assert q['k']=='rub' and 'The baby is crying' in g.evaluate('L')
  x,y=q['a'];m.move(x,y);m.down()
  for i in range(30):m.move(x+(170 if i%2 else -170),y);g.wait_for_timeout(8)
  m.up();q=k.hint();assert q['k']=='rub','rough hands must not calm the baby';g.wait_for_timeout(2500);q=k.hint();x,y=q['a'];m.move(x,y);m.down()
  for i in range(160):
   m.move(x+(i%16-8 if i//16%2 else 8-i%16)*4,y);g.wait_for_timeout(20)
  m.up();L=g.evaluate('L');assert any(t.startswith('Gently') for t in L) and 'All better!' in L,L
  # the garden: seed, water, and nothing more until a new day; never lost, never in a hurry
  g.set_viewport_size({'width':1180,'height':820});G=lambda:g.evaluate("JSON.parse(localStorage.kh_world||'{}').garden")
  def tend():g.evaluate("lineOn=0;day.hx=330");g.wait_for_timeout(100);g.mouse.click(256,690)
  def until(f):
   for i in range(60):
    if f():return
    if i%4==0:tend()
    g.wait_for_timeout(250)
   raise AssertionError(G())
  k.jump('village');g.wait_for_timeout(700);k.rush();until(lambda:(G()or{}).get('s')==1);until(lambda:G()['w']==1);g.wait_for_timeout(4000);tend();g.wait_for_timeout(1500);assert G()['s']==1 and G()['w']==1,G()
  for want in(2,3):
   g.evaluate("world.day++;saveWorld()");k.jump('village');g.wait_for_timeout(600);assert G()['s']==want,(want,G())
   if want==2:until(lambda:G()['w']==1)
  until(lambda:G()['s']==0)
  g.evaluate("localStorage.kh_world='{\"garden\":{\"s\":99,\"d\":\"x\"}}'");g.reload();g.wait_for_timeout(600);assert g.evaluate("world.garden.s")<=3 and g.evaluate("sceneName")=='title'
  # the parrot copies the last words
  k.jump('village');g.wait_for_timeout(3500);g.evaluate("heard='yum';lineOn=0;squawk(300,300)");g.wait_for_function("document.querySelector('#line').innerText=='Yummy!'",timeout=5000)
  assert not er,er
finally:s.terminate()
print('kind house ok')
