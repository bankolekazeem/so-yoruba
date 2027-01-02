# Story time: each of the other five stories can be told to the end by touch, fits on an iPad and a phone, and tells itself at bedtime
from common import ROOT
from story_kit import go,run,at,until,tap,read
import json,sys
S=ROOT+'/stories/';ALL='hare turnip bears anansi ijapa'.split()
def one(k,s):
 for w,h in((1024,768),(390,844)):
  g=k.new(w,h);g.evaluate("accent='off'")
  if w==1024:
   # every line has a clip in both voices, every clip a line, and every page that is not there only as help must be recorded
   ids=set(g.evaluate(f"STORIES.{s}.units.flatMap(u=>u.say.map(l=>'{s}_'+l.id))"))
   for a in('us','gb'):assert set(json.load(open(S+f'voice-{a}-{s}.json')))==ids,(s,a)
   assert g.evaluate(f"STORIES.{s}.pages.every(p=>STORIES.{s}.units.some(u=>u.key==p.unit))")
  g.click(f'.go[data-open={s}]')
  def each(i,g=g):
   assert g.evaluate(MOUTHS)==[],('a friend has no mouth',s,i,g.evaluate(MOUTHS))
   c=g.evaluate("$('text').getBoundingClientRect().top");n=g.evaluate("$('next').getBoundingClientRect().right");assert h*.3<c<h and n<=w,(s,w,i,c)
   # every friend's face is inside the screen and above the words
   for n,x,y in g.evaluate("[...scene.querySelectorAll('[data-p$=_eyes],[data-p=meyes]')].filter(e=>!e.closest('[opacity=\"0\"]')).map(e=>{const r=e.getBoundingClientRect();return [e.dataset.p,r.left+r.width/2,r.top+r.height/2]})"):
    if not(s=='bears' and i in(2,)):assert 0<x<w and 0<y<c,(s,w,i,n,x,y,c)
   if w==1024:
    for n in g.evaluate("[...new Set([...scene.querySelectorAll('[data-tap]')].map(e=>e.dataset.p))]"):
     if g.evaluate("n=>!!parts[n]&&(r=>r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<$('text').getBoundingClientRect().top)(parts[n].el.getBoundingClientRect())",n):tap(g,n);run(g,150)
    run(g,4500);assert at(g)==i and g.evaluate("[...Object.values(parts)].every(p=>[p.x,p.y,p.r,p.sx,p.sy].every(Number.isFinite))")
  read(g,each);r=g.evaluate("[$('ends').getBoundingClientRect().bottom,$('text').getBoundingClientRect().top]");assert r[0]<=r[1];g.context.close()
 g=k.new();g.evaluate("accent='off'");g.click('#bed');g.click(f'.go[data-open={s}]');until(g,"pageAt==story.pages.length-1&&!$('ends').hidden",500000);g.context.close();print(s,'ok',flush=True)
MOUTHS='''(()=>{const m={};scene.querySelectorAll('[data-f*="mouth:"]').forEach(e=>{const k=e.dataset.f.split(':')[0];m[k]=m[k]||!e.hasAttribute('display')});return Object.keys(m).filter(k=>!m[k])})()'''
if len(sys.argv)>1:go(str(8210+ALL.index(sys.argv[1])),lambda k:one(k,sys.argv[1]))
else:
 # two at a time keeps it short
 import subprocess
 for i in range(0,5,2):
  ps=[subprocess.Popen([sys.executable,__file__,s]) for s in ALL[i:i+2]];assert not any([p.wait() for p in ps])
 print('stories more ok')
