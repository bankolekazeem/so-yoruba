# Kind hands: the spoken voice has every line in both accents, a parent's recording wins, and the school only rewards real waiting and hands kept home
from common import ROOT,TMP
from kind_play import Kid
from playwright.sync_api import sync_playwright
import subprocess,time,json,base64
us,gb=(json.load(open(f'{ROOT}/kind-hands/voice-{a}.json')) for a in('us','gb'))
PORT='8193';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);U=f'http://localhost:{PORT}/kind-hands/'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':810,'height':1000});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(700);k=Kid(g)
  ids=set(g.evaluate("Object.keys(X).filter(k=>X[k][3]!=1&&k!='song')"))
  for v in(us,gb):assert set(v)==ids,(ids-set(v),set(v)-ids)
  # every clip opens and is neither empty nor endless
  bad=g.evaluate("""async()=>{const A=new OfflineAudioContext(1,1,24000),bad=[];for(const a of['us','gb']){const v=await(await fetch(`voice-${a}.json`)).json();for(const k in v){const q=Uint8Array.from(atob(v[k]),c=>c.charCodeAt(0)),b=await A.decodeAudioData(q.buffer),d=b.getChannelData(0);let m=0;for(const x of d)m=Math.max(m,Math.abs(x));if(b.duration<.25||b.duration>5.5||m<.1)bad.push([a,k,b.duration,m])}}return bad}""");assert not bad,bad
  # American first, then British with its own words, then quiet
  S=lambda i:g.evaluate(f"spoken('en_{i}')?.slice(23)||null")
  assert S('pants')==us['pants'];P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'));P();g.click('[data-accent=gb]');g.wait_for_timeout(500);assert S('pants')==gb['pants'] and g.evaluate("words('en_pants')")=='Trousers' and g.evaluate("localStorage.kh_voice")=='gb'
  # a changed phrase is not spoken with the old words, and a parent's recording always wins
  g.click('[data-id=en_gentle] [data-a=edit]');g.fill('#ed','Softly');g.click('[data-a=ok]');g.wait_for_timeout(300);assert S('gentle') is None
  g.set_input_files('#f_en_kare',TMP+'t.wav');g.wait_for_timeout(600);assert g.evaluate("spoken('en_kare')==clips.en_kare")
  g.click('[data-accent=off]');assert S('pants') is None and g.evaluate("spoken('en_kare')==clips.en_kare");g.click('[data-accent=us]');g.wait_for_timeout(300);g.click('#done')
  # touching a thing says its name
  g.evaluate("window.V=[];const d=AudioContext.prototype.decodeAudioData;AudioContext.prototype.decodeAudioData=function(x){V.push(x.byteLength);return d.call(this,x)};enter('village',{});0");g.wait_for_timeout(500)
  g.evaluate("nameIt('tree')");g.wait_for_timeout(300);assert len(base64.b64decode(us['tree'])) in g.evaluate('V')
  # hands home: it is only won while no finger touches the screen
  k.jump('play',0);k.rush()
  for i in range(200):
   if g.evaluate("!!scene.hands"):break
   g.wait_for_timeout(50)
  g.evaluate("scene.hands.t=0");g.mouse.move(400,900);g.mouse.down();g.wait_for_timeout(2500);assert g.evaluate("scene.hands&&scene.hands.t")==0,'won with a finger down'
  g.mouse.up();g.wait_for_timeout(2500);assert not g.evaluate("!!scene.hands")
  # waiting: touching the slide while a friend goes does not bring the turn sooner
  k.rush(False);k.jump('wait',0);k.rush();g.wait_for_timeout(2600)
  for i in range(4):g.mouse.click(560,560);g.wait_for_timeout(60)
  assert g.evaluate("scene.prog")==0 and 'Not yet' in g.inner_text('#line'),g.inner_text('#line')
  # a school day ends after three moments and counts as one friend helped; the next one starts with new moments
  k.rush(False);g.evaluate("day.done=[];lesson={done:[]};world.turns.school=0;swap=null;enter('hall',{})");g.wait_for_timeout(300);k.rush();seen=[];at='hall'
  while at!='village':at=k.play(at,60);seen.append(at)
  assert seen==['line','hall','wait','hall','toy','hall','village'],seen
  assert g.evaluate("day.done.includes('school')") and g.evaluate("upNext()")=='circle'
  assert not er,er
finally:s.terminate()
print('kind voice ok')
