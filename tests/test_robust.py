# leaving the app stops everything; slow internet opens the saved copy; double tap on Record opens one microphone
from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import threading,time,http.server,functools
slow=[0]
class H(http.server.SimpleHTTPRequestHandler):
 def do_GET(s):time.sleep(slow[0]);super().do_GET()
 def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('',8170),functools.partial(H,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);c=b.new_context(permissions=['microphone']);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8170/');g.wait_for_timeout(1200)
 hide=lambda v:g.evaluate("v=>{Object.defineProperty(document,'hidden',{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))}",v)
 g.click('[data-v=pop]');g.wait_for_timeout(2500);hide(True);n=g.locator('.bub').count();g.wait_for_timeout(2500);assert g.locator('.bub').count()<=n,'pop kept running'
 hide(False);g.wait_for_timeout(1500);assert g.locator('.bub').count()>0,'pop did not restart'
 g.focus('#parent');g.keyboard.press('Enter')
 g.evaluate("window.M=0;const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async x=>{M++;await new Promise(r=>setTimeout(r,300));return o(x)};const q=document.querySelector('[data-id=aja] [data-a=rec]');q.click();q.click()")
 g.wait_for_timeout(1500);assert g.evaluate('M')==1,'microphone opened twice';g.click('[data-id=aja] [data-a=rec]');g.wait_for_timeout(900);print(g.inner_text('#msg'));assert 'saved' in g.inner_text('#msg')
 slow[0]=8;t=time.time();g.reload(wait_until='domcontentloaded');t=time.time()-t;print('slow open: %.1fs'%t);assert t<6;assert not er,er
print('robust ok')
