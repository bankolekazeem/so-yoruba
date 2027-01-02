# Kind hands: every game, with every friend and food, can be finished on phones and iPads, both ways up, by doing only what the hand shows
from common import ROOT
from kind_play import Kid
from playwright.sync_api import sync_playwright
from concurrent.futures import ProcessPoolExecutor
import subprocess,time
PORT='8192';JOBS=[(390,760,0,['bath:0','food:0','tower:0','care:0','sky:0','bye:0','wait:0','house:0']),(390,760,0,['bath:3','food:1','tower:1','care:1','drum:0','play:0','circle:0','doc:0']),(810,1080,0,['bath:1','food:2','tower:2','care:2','drum:1','line:0','play:1','house:0','doc:1']),(1080,740,1,['bath:2','food:3','tower:0','care:0','sky:0','toy:0','circle:0','feel:0','doc:2']),(844,390,0,['bath:0','food:4','tower:2','care:1','drum:0','line:0','toy:0','wait:0','house:0','feel:1','doc:3'])]
SCHOOL=('bye','line','wait','circle','toy','play')
def one(a):
 w,h,calm,games=a
 with sync_playwright() as p:
  g=p.chromium.launch().new_page(viewport={'width':w,'height':h},reduced_motion='reduce' if calm else 'no-preference');er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:'+PORT+'/kind-hands/');g.wait_for_timeout(500);k=Kid(g);k.rush()
  for q in games:
   n,v=q.split(':');g.evaluate('homeReset()');k.jump(n,int(v))
   # nothing a child needs to touch may be off the screen
   x=k.hint();assert not x or 0<=x['a'][0]<=w and 0<=x['a'][1]<=h,(q,x)
   to=k.play(n,60);assert to==('hall' if n in SCHOOL else {'house':'bed','feel':'house'}.get(n,'village')),(q,to,g.evaluate('[resting,day.done,ticket]'))
  assert not er,er
 return f'{w}x{h} ok: '+' '.join(games)
def run(jobs):
 s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  with ProcessPoolExecutor(5) as x:print(*x.map(one,jobs),sep='\n')
 finally:s.terminate()
if __name__=='__main__':run(JOBS)
