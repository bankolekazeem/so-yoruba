# plays the two maths and science games with a mouse, the way a child would with a finger
XY="""([x,y])=>{const s=document.querySelector('#stage svg'),r=s.getBoundingClientRect(),v=s.viewBox.baseVal;return[r.x+x/v.width*r.width,r.y+y/v.height*r.height]}"""
class Kid:
 def __init__(s,g):s.g=g;s.snap=lambda n:None
 def size(s):return s.g.evaluate("(()=>{const v=document.querySelector('#stage svg').viewBox.baseVal;return[v.width,v.height]})()")
 def at(s,q):return s.g.evaluate("q=>{const m=new DOMMatrix(getComputedStyle(document.querySelector(q)).transform);return[m.e,m.f]}",q)
 def drag(s,a,b,up=True):
  m=s.g.mouse;m.move(*s.g.evaluate(XY,a));m.down();m.move(*s.g.evaluate(XY,b),steps=6)
  if up:m.up()
 def tap(s,x,y):s.g.mouse.click(*s.g.evaluate(XY,[x,y]))
 def stars(s):return s.g.locator('#goal .on').count()
 def until(s,js,t=12000):s.g.wait_for_function(js,timeout=t)
 def start(s,k):s.g.click(f'[data-go={k}]');s.g.wait_for_selector('#stage svg')
 def end(s,t=12000):s.g.wait_for_selector('#after:not([hidden])',timeout=t)
 def asked(s):s.until("(()=>{const w=document.querySelector('#want');return w&&new DOMMatrix(getComputedStyle(w).transform).a>.98&&document.querySelector('#f0')})()");s.g.wait_for_timeout(350);return int(s.g.evaluate("document.querySelector('#want text').textContent"))
 def inside(s):return s.g.locator('#loads > g').count()
 def pick(s,tap=False):
  i=s.g.evaluate("document.querySelector('#loose > g[id^=f]').id");a=s.at('#'+i);n=s.inside()
  if tap:s.tap(*a)
  else:B=s.at('#bask');s.drag(a,[B[0],B[1]-30])
  assert s.inside()==n+1,'orange did not go in';s.g.wait_for_timeout(260)
 def give(s):B=s.at('#bask');P=s.at('#pal');s.drag([B[0],B[1]+10],[P[0]-10,B[1]])
 def basket(s,mistakes=False):
  s.start('basket');seen=[]
  for r in range(3):
   n=s.asked();seen.append(n)
   if r==0:s.snap('ask')
   if mistakes and r==1:
    s.give();s.g.wait_for_timeout(1300);assert s.stars()==1 and s.inside()==0,'an empty basket was accepted'
    for i in range(n+1):s.pick(tap=i%2)
    s.give();s.g.wait_for_timeout(1500);assert s.stars()==1 and s.inside()==n,'the extra orange did not roll out'
   else:
    if mistakes and r==0:
     f=s.at('#f0');s.drag(f,[s.size()[0]*.56,s.size()[1]*.6]);s.g.wait_for_timeout(800);assert s.inside()==0;y=s.at('#f0')[1];assert y>s.size()[1]*.75,'a dropped orange should land on the grass'
    for i in range(n):s.pick(tap=i%2)
   if r==2:s.snap('full')
   s.give()
   if r==2:
    s.g.wait_for_timeout(700+n*1000+300);s.snap('count');left=s.g.evaluate("[...document.querySelectorAll('#art g[id^=f]')].filter(e=>e.style.opacity!=='0').length");assert left==n,f'{left} oranges in sight while counting {n}'
   s.until(f'document.querySelectorAll("#goal .on").length=={r+1}',14000)
   if r<2:s.until("!document.querySelector('#loads > g')&&new DOMMatrix(document.querySelector('#want').style.transform).a==0||!document.querySelector('#f0')");s.g.wait_for_timeout(2300)
  s.end();s.snap('end');return seen
 def splash(s,close=False):
  s.start('splash');W,H=s.size();s.g.wait_for_timeout(300);s.snap('shelf');surf=s.at('#duck')[1]+14
  for i in range(6):
   a=s.at(f'#o{i}');s.drag(a,[a[0],a[1]+34]);s.g.wait_for_timeout(330)
   if i==2:s.snap('drop')
  s.until("document.querySelectorAll('#goal .on').length==6",9000);s.g.wait_for_timeout(1300);s.snap('all in')
  ys=[s.at(f'#o{i}')[1] for i in range(6)];up=[i for i in range(6) if abs(ys[i]-surf)<26];down=[i for i in range(6) if ys[i]>H-70];assert len(up)==3 and len(down)==3,(ys,surf,H)
  # push a floating thing under: it pops back up. Lift a sunk one: it sinks again.
  a=s.at(f'#o{up[0]}');s.drag(a,[W/2,H-110]);s.g.wait_for_timeout(1500);assert abs(s.at(f'#o{up[0]}')[1]-surf)<40,'floating thing stayed under'
  if not s.g.is_visible('#after'):s.end(9000)
  s.snap('end')
