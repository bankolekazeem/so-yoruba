# Story time: every page can be finished by touch at four screen sizes, wild tapping breaks nothing, and bedtime mode runs alone and then stops
from common import ROOT
from story_kit import go,run,at,until,tap,read
import json,re,os
S=ROOT+'/stories/';lion=open(S+'lion.js',encoding='utf-8').read();ids={'lion_'+x for x in re.findall(r"\{id:'(\w+)',t:",lion)}
for a in('us','gb'):
 assert set(json.load(open(S+f'voice-{a}.json')))==ids,'every line needs a clip and every clip a line: '+a
sw=open(S+'sw.js').read()
for f in re.search(r"F=\['\./',(.*?),\.\.\.",sw)[1].replace("'",'').split(','):assert os.path.exists(S+f),f
assert "indexedDB.open('stories',1)" in open(S+'base.js').read() and "N='stories-'" in sw,'never rename the storage'
def play(k):
 # by touch, touching everything on each page too, at four sizes
 for w,h in((1024,768),(820,1180),(390,844),(844,390)):
  g=k.new(w,h);g.evaluate("accent='off'");g.click('.go')
  def each(i,g=g):
   c=g.evaluate("(()=>{const r=$('text').getBoundingClientRect(),n=$('next').getBoundingClientRect();return [r.left,r.right,r.top,r.bottom,n.right,n.bottom]})()");assert c[0]>=0 and c[1]<=w and c[2]>h*.3 and max(c[3],c[5])<=h and c[4]<=w,(w,h,i,c)
   # the heads of the friends are above the words and inside the screen
   for n in('mhead','head'):
    r=g.evaluate(f"(()=>{{const e=scene.querySelector('[data-p={n}]');if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]}})()")
    if r:assert 0<r[0]<w and 0<r[1]<c[2],(w,h,i,n,r,c)
   if w==1024:
    for n in g.evaluate("[...new Set([...scene.querySelectorAll('[data-tap]')].map(e=>e.dataset.p))].filter(n=>/^(lion|mouse|farlion|tree|bird|sun|cloud1|flower1)$/.test(n))"):tap(g,n);run(g,300)
    run(g,4000);assert g.evaluate("[...Object.values(parts)].every(p=>[p.x,p.y,p.r,p.sx,p.sy].every(Number.isFinite))")
  read(g,each);r=g.evaluate("[$('ends').getBoundingClientRect().bottom,$('text').getBoundingClientRect().top]");assert r[0]<=r[1],'the end buttons touch the words'
  g.click('#replay');run(g,200);assert at(g)==0;g.click('#home');assert g.is_visible('#shelf') and not g.evaluate('story');g.context.close()
 # wild tapping while the voice is talking changes nothing and breaks nothing
 g=k.new();g.evaluate("accent='off'");g.click('.go')
 for i in range(60):g.mouse.click(60+i*37%900,90+i*53%560);run(g,100)
 g.evaluate("if(!story)begin('lion','en')");until(g,'ready');assert at(g)==0
 # bedtime: nobody touches, the story reaches its end and stays there
 g.click('#home');g.click('#bed');g.click('.go');until(g,"pageAt==10&&!$('ends').hidden",400000);run(g,60000);assert at(g)==10 and g.is_visible('#ends') and not g.evaluate('resting');g.context.close()
go('8198',play)
print('stories ok')
