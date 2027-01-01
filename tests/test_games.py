# the new games: every round can be won by a child who listens, tapping everything does not win, a wrong tap names what was touched,
# help arrives after two misses, every round ends at a party, and the present moves into the home page and stays there
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,sys,random
FAST="""Object.defineProperty(navigator,"audioSession",{value:{type:""},configurable:true});const o=setTimeout;window.setTimeout=(f,m,...a)=>o(f,m/8,...a);const an=Element.prototype.animate;Element.prototype.animate=function(k,p){return an.call(this,k,typeof p=='number'?p/8:{...p,duration:(p.duration||0)/(this.classList.contains('bub')?2:8),delay:(p.delay||0)/8})};
window.L=[];const q=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){L.push(this.src.length);return q.call(this)}"""
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8186','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':1080,'height':810},has_touch=True);g=c.new_page();g.set_default_timeout(9000);er=[];g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script(FAST)
  g.goto('http://localhost:8186/');g.wait_for_timeout(300)
  party=lambda:bool(g.query_selector('.dance'));want=lambda:g.get_attribute('.target','data-for') if g.query_selector('.target') else None;praise=lambda:g.inner_text('#praise')
  def tap(sel):g.evaluate("""s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),o={bubbles:true,clientX:r.x+r.width/2,clientY:r.y+r.height/2};e.dispatchEvent(new MouseEvent('click',o))}""",sel)
  def until(f,ms=9000,why=''):
   t=time.time()
   while not f():
    assert time.time()-t<ms/1000,why or 'waited too long';g.wait_for_timeout(25)
  P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'))
  # home is the first page, with nothing recorded, and everything in it can be tapped
  assert g.query_selector('.it[data-do=house]') and g.get_attribute('#homeB','aria-pressed')=='true' and not g.query_selector('.res')
  for d in('sun','cloud','tree','house','pond','kid','fish','orange','bird'):tap(f'.it[data-do={d}]')
  # the first touch readies the sound, before any bubble is popped
  g.touchscreen.tap(540,760);assert 0<g.evaluate('L[0]')<200,g.evaluate('L')
  # a silenced iPad still plays, but the microphone needs the other setting
  assert g.evaluate('navigator.audioSession.type')=='playback';P();assert g.evaluate('navigator.audioSession.type')=='auto'
  for k in('aja','ologbo','eja','adiye','eyin','osan','ogede','omi','oju','eti','enu','owo','xkare','xnibo','eyin_s','oju_s','owo_s'):g.set_input_files('#f_'+k,TMP+('t2.wav' if k[-2:]=='_s' else 't.wav'));g.wait_for_function("k=>document.querySelector(`.row[data-id=${k}] [data-a=play]`)",arg=k)
  assert 'Hide and seek' in g.text_content('#games');g.click('#done');assert g.evaluate('navigator.audioSession.type')=='playback'
  # hide and seek: a wrong guess does not score, and only recorded friends are asked for
  g.click('[data-v=animals]');g.click('[data-v=hide]');asked=[]
  until(lambda:want())
  for _ in range(4):
   until(lambda:want() and want() not in asked or party());t=want();asked.append(t);assert t in('aja','ologbo','eja','adiye')
   n=g.evaluate("document.querySelectorAll('.spot').length");assert n==5
   for i in range(200):
    tap(f'.spot[data-i="{random.randrange(5)}"]');g.wait_for_timeout(90)
    if 'Káre' in praise():break
   else:raise AssertionError('never found '+t)
   until(lambda:not praise() or party())
  until(party);assert len(set(asked))==4,asked
  # the party: dancers say their names, the present opens once and moves in at home
  L0=g.evaluate('L.length');tap('.dancer');assert g.query_selector('.gift') and g.is_visible('#again');r=g.evaluate("(()=>{const r=document.querySelector('#again').getBoundingClientRect();return r.bottom<=innerHeight})()");assert r,'Play again is below the screen'
  tap('.gift');g.wait_for_timeout(300);assert not g.query_selector('.gift') and g.evaluate("localStorage.sy_home")=='1';g.click('#homeB');assert g.query_selector('.res[data-id=aja]');g.reload();g.wait_for_timeout(400);assert g.query_selector('.res[data-id=aja]'),'the present was forgotten'
  # home: only a clear picture of a word says it. Water, leaves, the house and the sky are silent, and a friend says the name and nothing else
  sizes=lambda:g.evaluate("(()=>{return L.slice(L0).filter(x=>x>1000)})()")
  for d in('pond','tree','house','sun','cloud'):g.evaluate("window.L0=L.length");tap(f'.it[data-do={d}]');g.wait_for_timeout(150);assert sizes()==[] and praise()=='',(d,praise())
  for sel,w in(('.it[data-do=fish]','ẹja'),('.it[data-do=orange]','ọsàn'),('.res[data-id=aja]','ajá')):g.evaluate("window.L0=L.length");tap(sel);assert praise()==w,(sel,praise());g.wait_for_timeout(1500);assert len(sizes())==1,(sel,sizes())
  tap('.it[data-do=bird]');assert praise()=='ẹyẹ'
  # the fish is in plain sight, out of the water, and nothing lies over it or over an orange
  for k in('fish','orange'):assert g.evaluate("k=>[...document.querySelectorAll(`[data-do=${k}]`)].every(e=>{const r=e.querySelector('.mid').getBoundingClientRect();return r.width>18&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.it')==e})",k),k
  # the child greets by the sky he can see: morning, moon, and only a wave in between
  for h,w in((9,'ẹ káàárọ̀'),(13,''),(17,''),(20,'ẹ káalẹ́')):
   g.evaluate("h=>{Date.prototype.getHours=()=>h;document.querySelector('#homeB').click()}",h);tap('.it[data-do=kid]');assert praise()==w,(h,praise());assert g.query_selector(f'.it[data-do=sun][aria-label={"Moon" if h==20 else "Sun"}]')
  g.reload();g.wait_for_timeout(300)
  # Listen shows what the sentence says while it is heard, then the face again
  g.click('[data-v=food]');g.click('[data-v=listen]');vb=lambda:g.get_attribute('.card[data-id=eyin] svg','viewBox');face=g.inner_html('.card[data-id=eyin] svg');g.click('.card[data-id=eyin]');until(lambda:vb()!='0 0 100 100');until(lambda:vb()=='0 0 100 100');assert g.inner_html('.card[data-id=eyin] svg')==face
  # feed: dragging and tapping both work, a wrong food is named and comes back, tapping everything at once does not win
  g.click('[data-v=food]');g.click('[data-v=feed]');until(want)
  mid=lambda s:g.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",s)
  poke=lambda i:(g.mouse.move(*mid(f'.food[data-id={i}]')),g.mouse.down(),g.mouse.up())
  t=want();wrong=[x for x in('eyin','osan','ogede','omi') if x!=t]
  for i in range(2):
   g.wait_for_timeout(1600);poke(wrong[i]);g.wait_for_timeout(60);assert praise()=='' and want()==t;until(lambda:g.evaluate("(()=>{const e=document.querySelectorAll('.glowing.mid');return e.length})()") or i==0)
  g.wait_for_timeout(1600);done=[]
  for n in range(4):
   until(lambda:want() and want() not in done and not praise());t=want();g.wait_for_timeout(150)
   x,y=mid(f'.food[data-id={t}]')
   if n%2:poke(t)
   else:
    g.mouse.move(x,y);g.mouse.down();m=mid('.friend');g.mouse.move((x+m[0])/2,(y+m[1])/2,steps=3);g.mouse.move(m[0],m[1]+20,steps=3);g.mouse.up()
   until(lambda:'Káre' in praise(),4000,'not eaten: '+t);done.append(t)
  until(party);assert len(set(done))==4
  # a food dropped far from the mouth goes back and nothing is scored
  g.click('#again');until(want);g.wait_for_timeout(200);t=want();x,y=mid(f'.food[data-id={t}]');g.mouse.move(x,y);g.mouse.down();g.mouse.move(150,360,steps=4);g.mouse.up();g.wait_for_timeout(150);x2,y2=mid(f'.food[data-id={t}]');assert abs(x-x2)<3 and abs(y-y2)<3 and praise()==''
  # touch: four parts, then clapping
  g.click('[data-v=body]');until(want)
  def at(part):
   x,y=g.evaluate("""p=>{const s=document.querySelector('.stage>svg'),m=s.getScreenCTM(),[W,H]=[s.viewBox.baseVal.width,s.viewBox.baseVal.height],f=document.querySelector('.friend').parentNode.transform.baseVal.consolidate().matrix,h=document.querySelector('.r').getBoundingClientRect();if(p=='owo')return[h.x+h.width/2,h.y+h.height/2];const [x,y]={oju:[40,46],eti:[79,50],enu:[50,63]}[p];return[(f.e+x*f.a)*m.a+m.e,(f.f+y*f.a)*m.d+m.f]}""",part);g.mouse.click(x,y)
  t=want();at('enu' if t!='enu' else 'oju');g.wait_for_timeout(50);assert praise()=='';g.wait_for_timeout(1600);done=[]
  for _ in range(4):
   until(lambda:want() not in done and not praise());t=want();done.append(t);g.wait_for_timeout(120)
   for _ in range(12):
    at(t);g.wait_for_timeout(80)
    if praise():break
   assert 'Káre' in praise(),t
  g.wait_for_timeout(300);until(lambda:not praise())
  for _ in range(30):
   if party():break
   g.mouse.click(540,500);g.wait_for_timeout(120)
  assert party(),'clapping did not end'
  # pop: free popping first, then the word he hears; wrong bubbles are harmless
  g.click('[data-v=animals]');g.click('[data-v=pop]');g.evaluate("window.W0={aja:'ajá',ologbo:'ológbò',adiye:'adìyẹ',ewure:'ewúrẹ́',eja:'ẹja',eye:'ẹyẹ',maluu:'màlúù',erin:'erin',ehoro:'ehoro',kinniun:'kìnnìún',ijapa:'ìjàpá',obo:'ọ̀bọ'}");POP="""w=>{const s=document.querySelector('.sky').getBoundingClientRect();for(const b of document.querySelectorAll('.bub:not(.gold)')){const r=b.getBoundingClientRect(),y=r.y+r.height/2;if(y<s.bottom&&y>s.top&&(!w||(w[0]=='!'?b.dataset.id!=w.slice(1):b.dataset.id==w))){b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));return true}}return false}"""
  # the word on the screen, the picture that stays in sight and the sound are always the same one, however fast he pops
  n=0
  while not want():
   n+=g.evaluate(POP,None);q=g.evaluate("[document.querySelector('#praise').textContent,[...document.querySelectorAll('.said')].map(e=>W0[e.dataset.id])]");assert not q[0] or q[1]==[q[0]],q
   g.wait_for_timeout(40);assert n<30
  assert n>=5;t=want();got=0
  while got<3:got+=g.evaluate(POP,'!'+t);g.wait_for_timeout(40)
  assert want()==t and praise()=='';seen=[]
  while not party():
   t=want()
   if t and not praise():
    k=g.evaluate("t=>{const ok=("+POP+")(t);return ok&&document.querySelector('#praise').textContent+(document.querySelector('.said')?.dataset.id||'')}",t)
    if k:seen.append(t);assert 'Káre' in k and k.endswith(t),k
   g.wait_for_timeout(40);assert len(seen)<9
  assert len(seen)==4==len(set(seen)),seen
  # Find it: tapping every card at once is one wrong guess, and points do not follow him to another set
  g.click('[data-v=find]');g.wait_for_timeout(150)
  ans=lambda:{'ajá':'aja','ológbò':'ologbo','ẹja':'eja','adìyẹ':'adiye','ẹyin':'eyin','ọsàn':'osan','ọ̀gẹ̀dẹ̀':'ogede','omi':'omi'}[g.inner_text('#q').split(',')[0]]
  a=ans();w=[x.get_attribute('data-id') for x in g.query_selector_all('.card') if x.get_attribute('data-id')!=a][0]
  g.evaluate("([w,a])=>{for(const i of [w,a])document.querySelector(`.card[data-id=${i}]`).click()}",[w,a]);assert praise()=='','tapping everything won';g.wait_for_timeout(1600);g.evaluate("w=>document.querySelector(`.card[data-id=${w}]`).click()",w);until(lambda:g.query_selector('.hint'));assert g.get_attribute('.hint','data-id')==a
  def win():
   q=g.inner_text('#q');g.wait_for_timeout(60);g.evaluate("a=>document.querySelector(`.card[data-id=${a}]`).click()",ans());until(lambda:praise());until(lambda:party() or not praise())
  until(lambda:g.evaluate("document.querySelector('.hint')!=null"));win();win();win();g.click('[data-v=food]');g.click('[data-v=find]');k=0
  while not party():win();k+=1;assert k<9
  assert k==5,k
  # Watch: the arrow after the last picture leads to the party
  g.click('[data-v=body]');g.click('[data-v=watch]');[g.click('#next') for _ in range(3)];assert not party();g.click('#next');assert party() and not g.is_visible('#ctl')
  # leaving in the middle and coming back never breaks, on every page and in every size
  hide=lambda v:g.evaluate("v=>{Object.defineProperty(document,'hidden',{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))}",v)
  for v in((1080,810),(810,1080),(390,760),(360,640)):
   g.set_viewport_size({'width':v[0],'height':v[1]})
   for st,ms in(('animals',('watch','listen','hide','find','pop')),('food',('feed',)),('body',('touch',))):
    for m in ms:
     g.click(f'[data-v={st}]');g.click(f'[data-v={m}]');g.wait_for_timeout(120);hide(True);hide(False);g.wait_for_timeout(60);assert g.evaluate('document.documentElement.scrollWidth')==v[0],(v,m)
   g.click('#homeB')
  g.emulate_media(reduced_motion='reduce');g.reload();g.wait_for_timeout(200);g.click('[data-v=food]');g.click('[data-v=feed]');until(want)
  assert not er,er;print('games ok')
 finally:s.terminate()
