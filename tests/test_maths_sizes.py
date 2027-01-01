# Count and splash: both games can be played to the end on an iPhone, and on an iPad both ways up
from common import ROOT
from maths_play import Kid
from playwright.sync_api import sync_playwright
from concurrent.futures import ProcessPoolExecutor
import subprocess,time,os
def one(a):
 w,h,calm=a
 with sync_playwright() as p:
  g=p.chromium.launch().new_page(viewport={'width':w,'height':h},reduced_motion='reduce' if calm else 'no-preference');er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8194/maths-science/');k=Kid(g);n=[0];out=os.environ.get('SHOTS')
  if out:
   def snap(x):n[0]+=1;g.screenshot(path=f'{out}/{w}x{h}_{n[0]:02}_{x}.png')
   k.snap=snap;snap('menu')
  assert g.evaluate("[...document.querySelectorAll('.card')].every(c=>c.getBoundingClientRect().bottom<=innerHeight+1)"),'menu does not fit'
  seen=k.basket();assert sorted(seen)==[1,2,3] and seen[0]==1,seen;g.click('#out');k.splash();assert not er,er
 return f'{w}x{h} ok'
if __name__=='__main__':
 s=subprocess.Popen(['python3','-m','http.server','8194','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  with ProcessPoolExecutor(4) as x:print(*x.map(one,[(390,700,0),(810,1000,0),(1080,740,1),(844,360,0)]),sep='\n')
 finally:s.terminate()
