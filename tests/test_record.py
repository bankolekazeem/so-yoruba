# recording: the 10 second limit is announced, a finished clip is never replaced without asking, Undo swaps back,
# a knock cannot make the voice quiet, quiet endings stay, Stop never disappears, and a listening device says it does not send
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,wave,struct,math,random
random.seed(1)
def wav(n,parts,noise=0,R=44100):
 o=[]
 for d,a,f in parts:o+=[a*math.sin(2*math.pi*f*i/R)+random.uniform(-noise,noise) for i in range(int(d*R))]
 w=wave.open(TMP+n+'.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes(struct.pack('<%dh'%len(o),*map(int,o)));w.close()
Q=(.4,0,1)
wav('word',[Q,(.6,9000,220),Q]);wav('six',[Q,(6,9000,220),Q]);wav('long',[Q,(12,9000,220),Q]);wav('silent',[(1,0,1)])
wav('onlyknock',[Q,(.02,20000,90),Q]);wav('knock',[Q,(.6,3000,220),(.5,0,1),(.03,30000,90),(.1,0,1)]);wav('touching',[Q,(.6,3000,220),(.03,30000,90),(.1,0,1)])
wav('soft',[Q,(.5,12000,220),(.4,1000,180),Q]);wav('noisy',[(1.5,0,1),(.5,6000,220),(1.2,0,1)],400);wav('high',[Q,(.6,9000,11000),Q]);wav('two',[Q,(.3,9000,220),(.4,0,1),(.3,9000,220),Q]);wav('mic',[(3,9000,220)])
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8183','-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 try:
  b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture='+TMP+'mic.wav'])
  c=b.new_context(permissions=['microphone'],viewport={'width':390,'height':844});g=c.new_page();g.set_default_timeout(9000);er=[];g.on('pageerror',lambda e:er.append(str(e)));c.route('**/so-yoruba-voices/**',lambda r:r.fulfill(status=404,body=''))
  g.goto('http://localhost:8183/');g.wait_for_timeout(400);P=lambda:(g.focus('#parent'),g.keyboard.press('Enter'));P()
  msg=lambda:g.inner_text('#msg');row=lambda a,k='aja':f'.row[data-id={k}] [data-a={a}]'
  until=lambda t:g.wait_for_function("t=>document.querySelector('#msg').textContent.includes(t)",arg=t)
  def clip(k='aja'):return g.evaluate("k=>new Promise(r=>{const q=indexedDB.open('so-yoruba',1);q.onsuccess=()=>{const t=q.result.transaction('clips').objectStore('clips').get(k);t.onsuccess=()=>r(t.result||null)}})",k)
  def add(f,k='aja'):
   g.evaluate("document.querySelector('#msg').textContent=''");g.set_input_files('#f_'+k,TMP+f+'.wav');g.wait_for_function("/saved|silent/.test(document.querySelector('#msg').textContent)");return msg()
  # seconds, then the loudest level in the first 40% and in the last 30%
  look=lambda:g.evaluate("async u=>{const d=(await new OfflineAudioContext(1,1,32000).decodeAudioData(await (await fetch(u)).arrayBuffer())).getChannelData(0),m=(a,b)=>d.slice(a*d.length,b*d.length).reduce((x,v)=>Math.max(x,Math.abs(v)),0);return [d.length/32000,m(0,.4),m(.7,1)]}",clip())
  assert 'silent' in add('silent') and 'silent' in add('onlyknock') and clip() is None
  add('word');n,l,_=look();assert .6<n<1 and .6<l<.95,(n,l)
  assert 'stopped at' not in add('six');assert look()[0]>6
  assert 'stopped at 10 seconds' in add('long');assert 9.9<look()[0]<=10.01 and len(clip())<1_000_000
  add('knock');n,l,_=look();assert n<1 and l>.6,('knock',n,l)
  add('touching');n,l,_=look();assert l>.6,('knock right after the voice',n,l)
  add('soft');n,_,e=look();assert n>.9 and e>.03,('ending lost',n,e)
  add('noisy');n,*_=look();assert n<1,('room noise kept',n)
  add('two');n,*_=look();assert n>1,('second half lost',n)
  add('high');n,l,_=look();assert l>.5,('high sounds lost',l)
  # Record on a finished clip asks first; Keep it changes nothing; Undo swaps back and forth and is what stays after a restart
  add('word');was=clip();g.click(row('rec'));assert 'Record over Dad' in g.inner_text('.row[data-id=aja]') and not g.query_selector('.live');g.click(row('keep'));assert clip()==was
  g.click(row('rec'));g.click('[data-voice=m]');assert not g.query_selector('[data-sure]');g.click('[data-voice=d]')
  g.click(row('rec'));g.click(row('rec'));g.wait_for_selector('.live')
  # nothing on the page can take the Stop button away
  g.click('[data-n="4"]');g.click('[data-voice=m]');assert g.inner_text('.live')=='Stop';g.wait_for_timeout(900);g.click('.live');until('is saved');new=clip();assert new!=was and not g.query_selector('.live')
  g.click(row('undo'));until('Undo');assert clip()==was;g.click(row('undo'));g.wait_for_timeout(300);assert clip()==new;g.click(row('undo'));g.wait_for_timeout(300)
  # a real recording that runs to the limit
  g.click(row('rec','eja'));g.wait_for_selector('.live');t=time.time();g.wait_for_function("document.querySelector('#msg').textContent.includes('stopped at 10 seconds')",timeout=15000);assert time.time()-t>9 and not g.query_selector('.live')
  # closing the parents page while the microphone is still opening records nothing
  g.evaluate("window.T=0;const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async x=>{await new Promise(r=>setTimeout(r,400));const s=await o(x);window.ST=s;return s};0")
  g.click(row('rec','erin'));g.click('#done');g.wait_for_timeout(1200);assert clip('erin') is None and g.evaluate("ST.getTracks().every(t=>t.readyState=='ended')");P()
  # a device that only joined
  assert not g.is_visible('#only');g.fill('#code','AAAA-BBBB-CCCC-DDDD');g.click('#join');assert g.is_visible('#only') and 'on this device only' in add('word','omi');g.click('#leave');assert not g.is_visible('#only') and 'only' not in add('word','omi')
  assert g.evaluate('document.documentElement.scrollWidth')==390
  g.reload();g.wait_for_timeout(500);P();assert clip()==was and not g.query_selector(row('undo'));assert not er,er;print('record ok')
 finally:s.terminate()
