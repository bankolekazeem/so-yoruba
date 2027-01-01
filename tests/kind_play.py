# Plays Kind hands the way a child would: it does whatever the hand on the screen is showing, and nothing else
import math
class Kid:
 def __init__(s,g):s.g=g;s.log=[]
 # where the hand points, in screen pixels
 def hint(s):return s.g.evaluate("""()=>{if(swap)return null;const h=scene.hint?.();if(!h)return null;const q=p=>p&&[p.x*S,p.y*S];return{k:h.k,a:q(h.a),b:q(h.b||h.a),rub:!!h.rub,stay:!!h.stay}}""")
 def place(s):return s.g.evaluate("swap?'':sceneName")
 def do(s,h):
  m=s.g.mouse;(x,y),(u,v)=h['a'],h['b'];k=h['k']
  if k=='tap':m.click(x,y);return
  m.move(x,y);m.down()
  if k=='hold':s.g.wait_for_timeout(2650)
  if k=='rub':
   for i in range(1,29):m.move(x+math.sin(i*.8)*26,y+math.cos(i*.8)*9);s.g.wait_for_timeout(18)
  if k in('drag','swipe'):
   for i in range(1,11):m.move(x+(u-x)*i/10,y+(v-y)*i/10);s.g.wait_for_timeout(14)
   if h['rub']:
    for i in range(1,26):m.move(u+math.sin(i*1.7)*24,v+math.cos(i*1.7)*9);s.g.wait_for_timeout(14)
   if h['stay']:s.g.wait_for_timeout(2300)
  m.up()
 # run the game's clock faster than real time
 def rush(s,on=True):s.g.evaluate("clearInterval(window.R)"+(";R=setInterval(()=>{if($('panel').hidden)tickOnce(.05)},25)" if on else ''))
 # play until another place opens
 # the page itself notes the first place that opens, because the hand may already have touched something there before this loop looks
 def play(s,name,secs=90):
  s.g.evaluate(f"clearInterval(window.PW);window.NEXT='';PW=setInterval(()=>{{if(!NEXT&&!swap&&sceneName!='{name}')NEXT=sceneName}},4)")
  for i in range(int(secs/.12)):
   to=s.g.evaluate('NEXT')
   if to:return to
   h=s.hint()
   if h:s.do(h)
   s.g.wait_for_timeout(120)
  raise AssertionError(name+' never finished: '+str(s.hint()))
 def jump(s,name,turn=None):
  if turn is not None:s.g.evaluate(f"world.turns['{name}']={turn}")
  s.g.evaluate(f"swap=null;enter('{name}',{{}})");s.g.wait_for_timeout(300)
