# Say it: hidden until phrases are recorded, every scene plays and ends, wrong taps are gentle, early taps do nothing, and the round stops
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,sys
IDS='ese ejoo ekaaro ekaale epele mabinu odabo'.split()
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8179','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':1080,'height':810});er=[];g.on('pageerror',lambda e:er.append(str(e)))
  # waits run ten times faster, so whole rounds can be played
  g.add_init_script("const o=setTimeout;window.setTimeout=(f,m,...a)=>o(f,m/(window.SLOW||10),...a);window.L=[];const q=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){L.push([!!document.getElementById('praise').textContent,this.src.length]);return q.call(this)}")
  g.goto('http://localhost:8179/');g.wait_for_timeout(400)
  P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
  def add(k):g.set_input_files('#f_'+k,TMP+('t2.wav' if k=='ese_s' else 't.wav'));g.wait_for_function("k=>document.querySelector(`.row[data-id=${k}] [data-a=play]`)",arg=k)
  has=lambda:bool(g.query_selector('[data-v=say]'))
  # sounds since the last answer: praise is showing (1) or the scene is still being asked (0)
  heard=lambda x:[n for a,n in g.evaluate('L') if a==bool(x)]
  ready=lambda:g.wait_for_selector('.saying:not(.early)',timeout=15000)
  cards=lambda:[c.get_attribute('data-id') for c in g.query_selector_all('.saying .card')]
  scene=lambda:g.get_attribute('#scene','aria-label')
  RIGHT={'gift':'ese','thirsty':'ejoo','sun':'ekaaro','night':'ekaale','knee':'epele','spill':'mabinu','leaving':'odabo'}
  right=lambda:next(v for k,v in RIGHT.items() if k in scene())
  g.click('[data-v=manners]');assert not has(),'shown with nothing recorded'
  # two phrases that could both fit the same moment are not enough
  P();assert 'hidden until' in g.inner_text('#missing');add('ese');add('ejoo');g.click('#done');assert not has(),'shown with a confusing pair'
  P();add('ekaale');g.click('#done');assert has();g.click('[data-v=say]')
  for _ in range(3):
   ready();c=cards();assert right() in c and set(c)<={'ese','ejoo','ekaale'} and set(c)!={'ese','ejoo'},c
   g.click(f'.card[data-id={right()}]');g.wait_for_timeout(100);g.wait_for_function("!document.getElementById('praise').textContent||document.querySelector('.dance')",timeout=9000)
  assert g.query_selector('.dance'),'a short round must end too'
  g.click('[data-v=animals]');assert not has() and g.get_attribute('[data-v=hide]','aria-pressed')=='true' and not g.is_visible('#scene')
  P();[add(k) for k in('ekaaro','epele','mabinu','odabo','xsay','xkare','ese_s')];assert 'Say it is on in Ìwà' in g.inner_text('#missing');g.click('#done')
  # taps before the question has been asked are ignored; one miss asks again, a second miss makes the right card glow
  g.evaluate('window.SLOW=1');g.click('[data-v=manners]');g.click('[data-v=say]');assert g.inner_text('#q')=='Kí la máa ń sọ?'
  r=right();w=[c for c in cards() if c!=r][0];g.click(f'.card[data-id={r}]');g.wait_for_timeout(200);assert g.inner_text('#praise')=='' and g.query_selector('.early')
  g.evaluate('window.SLOW=10');ready();g.click(f'.card[data-id={w}]');assert not g.query_selector('.glow');assert g.inner_text('#praise')==''
  g.click(f'.card[data-id={w}]');assert g.get_attribute('.glow','data-id')==r;g.wait_for_timeout(400)
  # going away and back keeps the place in the round
  hide=lambda v:g.evaluate("v=>{Object.defineProperty(document,'hidden',{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))}",v)
  hide(True);g.wait_for_timeout(300);g.evaluate('L.length=0');hide(False);assert right()==r
  # rounds: five different scenes, never a confusing pair, then a party that waits; after three rounds nearly all scenes are seen
  seen=set();BAD=[{'ese','ejoo'},{'epele','mabinu'},{'ekaaro','ekaale'},{'odabo','ekaaro'},{'mabinu','ejoo'}]
  for _ in range(3):
   n=[]
   while not g.query_selector('.dance'):
    ready();c=cards();r=right();assert len(c)==2 and r in c and set(c) not in BAD,c;n.append(r)
    # the question, then both cards; the everyday sentence closes the scene (only the gift one is recorded, as a shorter clip)
    g.wait_for_function("L.filter(x=>!x[0]).length>=3",timeout=9000);assert len(heard(0))==3,g.evaluate('L')
    g.evaluate('L.length=0');old=g.inner_html('#scene');g.click(f'.card[data-id={r}]');assert 'Káre!' in g.inner_text('#praise') and g.inner_html('#scene')!=old
    g.click(f'.card[data-id={r}]');g.wait_for_function("!document.getElementById('praise').textContent||document.querySelector('.dance')",timeout=9000)
    L=heard(1);assert len(L)>=2 and (L[1]<L[0])==(r=='ese'),(r,L)
   assert len(n)==5==len(set(n)),n;seen|=set(n);g.wait_for_timeout(1500);assert g.query_selector('.dance'),'started by itself';g.click('#again')
  assert len(seen)>=6,seen
  for v in((1080,810),(810,1080),(360,740)):
   g.set_viewport_size({'width':v[0],'height':v[1]});assert g.evaluate('document.documentElement.scrollWidth')==v[0],v
   if len(sys.argv)>1:ready();g.wait_for_timeout(300);g.screenshot(path=sys.argv[1]+f'say{v[0]}.png',full_page=True)
  # find still works in this set
  g.click('[data-v=find]');assert not g.is_visible('#scene') and len(g.query_selector_all('.card'))==2
  g.reload();g.wait_for_timeout(500);g.click('[data-v=manners]');assert has()
  assert not er,er;print('say ok')
 finally:s.terminate()
