# plays the six games with a mouse, the way a child would with a finger
XY="""([x,y])=>{const s=document.querySelector('#stage svg'),r=s.getBoundingClientRect(),v=s.viewBox.baseVal;return[r.x+x/v.width*r.width,r.y+y/v.height*r.height]}"""
class Kid:
 def __init__(s,g):s.g=g;s.snap=lambda n:None
 def size(s):return s.g.evaluate("(()=>{const v=document.querySelector('#stage svg').viewBox.baseVal;return[v.width,v.height]})()")
 def at(s,q):return s.g.evaluate("q=>{const m=new DOMMatrix(getComputedStyle(document.querySelector(q)).transform);return[m.e,m.f]}",q)
 def px(s,x,y):return s.g.evaluate(XY,[x,y])
 def drag(s,a,b,n=8,up=True):
  m=s.g.mouse;m.move(*s.px(*a));m.down();x,y=s.px(*b);m.move(x,y,steps=n)
  if up:m.up()
 def hearts(s):return s.g.locator('#goal .on').count()
 def until(s,js,t=12000):s.g.wait_for_function(js,timeout=t)
 def start(s,k):s.g.click(f'[data-go={k}]');s.g.wait_for_selector('#stage svg')
 def end(s,t=12000):s.g.wait_for_selector('#after:not([hidden])',timeout=t)
 def gentle(s,rough=False):
  s.start('gentle');W,H=s.size();y=None
  up="(()=>{const e=document.querySelector('#pet'),m=new DOMMatrix(getComputedStyle(e).transform),v=document.querySelector('#stage svg').viewBox.baseVal;return e.innerHTML&&new DOMMatrix(e.style.transform).f<v.height})()"
  if rough:
   s.until(up);s.g.wait_for_timeout(900);x,y=s.at('#pet');s.g.mouse.move(*s.px(x-60,y));s.g.mouse.down()
   for i in range(14):s.g.mouse.move(*s.px(x+(60 if i%2 else -60),y))
   s.g.mouse.up();assert s.g.evaluate("new DOMMatrix(document.querySelector('#pet').style.transform).f>document.querySelector('#stage svg').viewBox.baseVal.height"),'rough hands did not make it hide';assert s.hearts()==0
   s.g.wait_for_timeout(2300)
  for n in range(4):
   s.until(up);s.g.wait_for_timeout(850);x,y=s.at('#pet');s.g.mouse.move(*s.px(x-40,y));s.g.mouse.down();i=0
   if n==0:s.snap('gentle')
   while s.hearts()==n and i<400:
    t=i%40;s.g.mouse.move(*s.px(x-40+(t if t<20 else 40-t)*4,y));s.g.wait_for_timeout(20);i+=1
    if i==60 and n==0:s.snap('gentle')
   s.g.mouse.up();assert s.hearts()==n+1,'stroking did not count';s.g.wait_for_timeout(1500)
  s.end()
 def stop(s,fidget=False):
  s.start('stop');W,H=s.size();sign="(()=>{const e=document.querySelector('#sign');return !!e&&new DOMMatrix(e.style.transform).a>.5})()"
  for n in range(4):
   for i in range(40):
    if s.g.evaluate(sign):break
    s.g.mouse.click(*s.px(W/2,H-100));s.g.wait_for_timeout(230)
    if i==4 and n==0:s.snap('stop')
   if n==0:
    s.g.wait_for_timeout(1500);s.snap('stop')
    if fidget:
     for _ in range(3):s.g.mouse.click(*s.px(W/2,H-100));s.g.wait_for_timeout(1300);assert s.hearts()==0,'touching during stop still counted'
   s.until(f'document.querySelectorAll("#goal .on").length=={n+1}',6000);s.until('!('+sign+')||!document.querySelector("#after").hidden')
  s.end()
 def breathe(s):
  s.start('breathe');W,H=s.size();s.g.wait_for_timeout(300);s.g.mouse.click(*s.px(W/2,H*.6));s.g.wait_for_timeout(700);assert s.hearts()==0,'a tiny breath counted'
  for n in range(4):
   s.g.wait_for_timeout(400);s.g.mouse.move(*s.px(W/2,H*.6));s.g.mouse.down();s.g.wait_for_timeout(2400)
   if n==1:s.snap('breathe')
   s.g.mouse.up();s.g.wait_for_timeout(1500)
   if n==1:s.snap('breathe')
   s.until(f'document.querySelectorAll("#goal .on").length=={n+1}',5000)
  s.g.wait_for_timeout(1300)
  for i in range(4):s.g.mouse.click(*s.px(W*(.16+.225*i),118+(i%2)*46));s.g.wait_for_timeout(100)
  s.end()
 def thanks(s):
  s.start('thanks');W,H=s.size();xs=[W*.18,W*.5,W*.83]
  for r in range(2):
   s.g.wait_for_timeout(900)
   if r==0:s.snap('thanks')
   for f in range(3):
    for x in xs:
     if s.g.evaluate(f"!document.querySelector('#f{f}')"):break
     b=s.hearts();s.drag(s.at(f'#f{f}'),(x,H-190));s.g.wait_for_timeout(100)
     if s.hearts()>b:s.g.wait_for_timeout(600);break
     s.g.wait_for_timeout(950)
   if r==0:s.snap('thanks');s.g.wait_for_timeout(1700)
  assert s.hearts()==6;s.end()
 def fault(s):
  s.start('fault');s.g.wait_for_selector('[data-slot]',state='attached',timeout=9000);s.g.wait_for_timeout(500);s.snap('fault')
  N=s.g.locator('[data-slot]').count()
  for i in range(N):
   c=s.g.evaluate("i=>{const r=document.querySelector(`[data-slot='${i}']`);return[+r.getAttribute('x')+r.getAttribute('width')/2,+r.getAttribute('y')+r.getAttribute('height')/2]}",i);s.drag(s.at(f'#k{i}'),c);assert s.hearts()==i+1,'block did not snap'
   if i==N-2:s.g.wait_for_timeout(300);s.snap('fault')
  s.end()
 def comfort(s):
  s.start('comfort');W,H=s.size();s.g.wait_for_timeout(700);s.snap('comfort');f=s.at('#tears');s.drag(s.at('#tis'),f,up=False)
  for i in range(14):s.g.mouse.move(*s.px(f[0]+(25 if i%2 else -25),f[1]),steps=3)
  s.g.mouse.up();assert s.hearts()==1,'tears not wiped';s.g.wait_for_selector('#pl1',state='attached');s.g.wait_for_timeout(300);s.snap('comfort');s.drag(s.at('#pl1'),s.at('#sore'));assert s.hearts()==2,'plaster missed'
  s.g.wait_for_timeout(2700);x,y=s.at('#me');s.drag((x,y-60),(W/2,y-60));s.g.wait_for_timeout(1100);s.snap('comfort');assert s.hearts()==3,'no hug';s.end()
 def all(s):
  for k in('gentle','stop','breathe','thanks','fault','comfort'):getattr(s,k)();s.g.click('#out')
