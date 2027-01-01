# Kind hands recording on iPhone and iPad: the microphone ends at once while the page's sound is set to 'playback', so parents mode must use 'auto' and the game must go back
from common import ROOT
from playwright.sync_api import sync_playwright
import subprocess,time
PORT='8195';s=subprocess.Popen(['python3','-m','http.server',PORT,'-d',ROOT],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
# acts like the Audio Session rules: a live microphone is ended when the type does not allow it
FAKE="""(()=>{let type='auto',live=[];window.ENDED=0;const ok=()=>['auto','play-and-record'].includes(type),cut=()=>{if(!ok())for(const t of live)if(t.readyState=='live'){t.stop();ENDED++}};
Object.defineProperty(navigator,'audioSession',{value:{get type(){return type},set type(v){type=v;cut()}}});const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);window.WAIT=0;
navigator.mediaDevices.getUserMedia=async x=>{if(WAIT)await new Promise(r=>setTimeout(r,WAIT));const m=await o(x);window.LAST=m;live.push(...m.getTracks());cut();return m}})()"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);c=b.new_context(viewport={'width':820,'height':1180},permissions=['microphone']);c.add_init_script(FAKE);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
  g.goto(f'http://localhost:{PORT}/kind-hands/');g.wait_for_timeout(600);T=lambda:g.evaluate('navigator.audioSession.type');assert T()=='playback'
  g.evaluate('openParents()');assert T()=='auto';r=g.locator('[data-id^=en_stop] [data-a=rec]').first
  r.click();g.wait_for_timeout(900);assert g.evaluate("LAST.getTracks()[0].readyState")=='live' and g.evaluate('ENDED')==0;r.click();g.wait_for_timeout(700);assert 'saved' in g.inner_text('#msg'),g.inner_text('#msg')
  # leaving while the microphone is still opening: it is switched off, and nothing keeps listening in the game
  g.evaluate('WAIT=500');r.click();g.click('#done');assert T()=='playback';g.wait_for_timeout(1000);assert g.evaluate("LAST.getTracks()[0].readyState")=='ended' and g.evaluate('rec')is None
  g.evaluate('openParents()');assert T()=='auto';assert not er,er
finally:s.terminate()
print('kind mic ok')
