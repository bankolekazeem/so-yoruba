# Story time: the voice, resting when covered, recording a story page by page, and hearing it in Yoruba
from common import ROOT
from story_kit import go,run,at,until,tap,read
import json
def voice(k):
 # the real voice: a whole page is heard and the page then waits
 g=k.new();g.evaluate("window.HEARD=0;const a=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...x){if(!this.loop)HEARD++;return a.apply(this,x)};0");g.click('.go');g.wait_for_function('ready',timeout=9000);g.click('#next');g.wait_for_function('ready',timeout=16000);assert g.evaluate('HEARD')==4,g.evaluate('HEARD')
 # covered: silent at once, and only a touch goes on, with the same page
 g.click('#next');g.wait_for_timeout(900);g.evaluate("dispatchEvent(new Event('blur'))");g.wait_for_timeout(300);assert g.evaluate("resting&&ac.state=='suspended'&&!voiceOn");g.evaluate("dispatchEvent(new Event('focus'));document.dispatchEvent(new Event('visibilitychange'))");n=g.evaluate('HEARD');g.wait_for_timeout(1200);assert g.evaluate('HEARD')==n;g.click('#rest');g.wait_for_timeout(1500);assert at(g)==2 and g.evaluate("ac.state")=='running' and g.evaluate('HEARD')>n
 # a story being told is not stopped after 45 seconds, a page that waits is
 g.evaluate('touchAt=-1e6');g.wait_for_timeout(1300);assert not g.evaluate('resting||ready');g.wait_for_function('ready',timeout=16000);g.evaluate('touchAt=-1e6');g.wait_for_timeout(1400);assert g.evaluate('resting');g.context.close()
 # recording: no Yoruba button until every needed page is there
 g=k.new(820,1180);assert g.locator('.yo').count()==0;g.evaluate('openParents()');r=g.locator('[data-u="1"] [data-a=rec]');r.click();g.wait_for_timeout(900);assert r.inner_text()=='Stop' or g.locator('.live').count()==1;g.locator('.live').click();g.wait_for_function("/is saved/.test($('msg').textContent)");assert g.evaluate("isClip(clips.yo_lion_1)")
 g.locator('[data-u="1"] [data-a=rec]').click();assert 'replace' in g.locator('[data-u="1"] [data-a=rec]').inner_text() and not g.evaluate('rec||asking'),'ask before replacing'
 g.locator('[data-u="1"] [data-a=edit]').click();g.fill('#ed','Ọ̀rọ̀ <b>1</b>');g.click('[data-a=ok]');g.wait_for_function("/words are saved/.test($('msg').textContent)")
 g.evaluate("(async()=>{for(const u of STORIES.lion.units)if(u.need&&u.key!='1'&&u.key!='9')await keep('yo_lion_'+u.key,clips.yo_lion_1)})()")
 g.reload();g.wait_for_function("clips.yo_lion_8b");assert g.locator('.yo').count()==0,'page 9 is missing'
 # another story is recorded in its own place, and its voice file loads when it is opened
 g.evaluate('openParents()');g.click('[data-st=ijapa]');assert g.locator('#rows .row').count()==g.evaluate('STORIES.ijapa.units.length');g.locator('[data-u="1"] [data-a=rec]').click();g.wait_for_timeout(700);g.locator('.live').click();g.wait_for_function("/is saved/.test($('msg').textContent)");assert g.evaluate('isClip(clips.yo_ijapa_1)');g.click('[data-st=lion]');g.click('#done');g.click('.go[data-open=ijapa]');g.wait_for_function('talk.us.ijapa_1a');g.click('#home')
 # a file from the other device brings the last page, and nothing unknown
 clip=g.evaluate('clips.yo_lion_1');g.evaluate('openParents()');g.set_input_files('#get',{'name':'story-voices.txt','mimeType':'text/plain','buffer':json.dumps({'app':'stories','items':{'yo_lion_9_m':clip,'yo_bad_1':clip,'yo_lion_2':'data:text/html,x'}}).encode()});g.wait_for_function("/^1 items added/.test($('msg').textContent)")
 g.click('#done');assert g.locator('.yo').count()==1;g.click('.yo');g.wait_for_function('ready',timeout=9000);g.click('#next');g.wait_for_function("$('text').textContent.includes('<b>1</b>')");assert g.evaluate('lang')=='yo';g.wait_for_function('ready',timeout=9000);assert g.evaluate("$('text').querySelector('b')")is None
 # the whole story in Yoruba has no English words on the screen
 for i in range(1,10):
  if i==8:
   until(g,"!!page.tap.tie0")
   # a rope touched while the mouse is busy is remembered
   tap(g,'tie0');g.wait_for_timeout(1400);tap(g,'tie1');g.wait_for_timeout(150);tap(g,'tie2');g.wait_for_function('bitten==3',timeout=8000)
  g.wait_for_function('ready',timeout=12000);assert g.evaluate('speaking')is None;t=g.evaluate("$('text').textContent");assert i==1 or t=='',t;assert g.evaluate('''!scene.querySelector('[data-f$=":talk"]:not([display])')'''),('the mouth is closed after the last word',i);g.click('#next')
 g.wait_for_function("!$('ends').hidden",timeout=12000);assert g.evaluate("$('text').textContent")=='';
go('8199',voice)
print('stories voice ok')
