from common import ROOT,TMP
from playwright.sync_api import sync_playwright
import subprocess,time,os,json,base64,hashlib,shutil
Y=TMP;R='/tmp/site';shutil.rmtree(R,1);os.makedirs(R+'/so-yoruba-voices/v');os.symlink(ROOT,R+'/so-yoruba')
blobs={};fail=[1]
def api(rt):
 q=rt.request;u=q.url.split('so-yoruba-voices')[1];m=q.method
 H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
 def j(o,s=200):rt.fulfill(status=s,headers=H,body=json.dumps(o))
 if m=='OPTIONS':return rt.fulfill(status=204,headers=H)
 if q.headers.get('authorization')!='Bearer good':return j({},401)
 if '/git/ref/' in u:return j({'object':{'sha':'top'}})
 if '/contents/' in u:
  p=R+'/so-yoruba-voices/list.json';return j({'content':base64.encodebytes(open(p,'rb').read()).decode()}) if os.path.exists(p) else j({},404)
 if u.endswith('/git/blobs'):
  c=base64.b64decode(q.post_data_json['content']);s=hashlib.sha1(c).hexdigest();blobs[s]=c;return j({'sha':s})
 if u.endswith('/git/trees'):api.t=q.post_data_json['tree'];return j({'sha':'t'})
 if m=='PATCH':
  if fail.pop() if fail else 0:return j({},422)
  for t in api.t:open(R+'/so-yoruba-voices/'+t['path'],'wb').write(blobs[t['sha']] if 'sha' in t else t['content'].encode())
  return j({})
 j({'sha':'c','tree':{'sha':'x'}})
with sync_playwright() as p:
 s=subprocess.Popen(['python3','-m','http.server','8140','-d',R],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1)
 b=p.chromium.launch();er=[]
 U='http://localhost:8140/so-yoruba/'
 def dev(w,h,u=U):
  c=b.new_context(viewport={'width':w,'height':h});c.route('https://api.github.com/**',api);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto(u);g.wait_for_timeout(1500);return g
 P=lambda g:(g.focus('#parent'),g.keyboard.press('Enter'),g.wait_for_timeout(150))
 a=dev(390,844);P(a);a.set_input_files('#f_aja',Y+'t.wav');a.wait_for_timeout(400)
 a.click('#sync summary');a.fill('#gkey','bad');a.click('#sender');a.wait_for_timeout(1500);print(1,a.inner_text('#state'));a.click('#leave')
 if not a.is_visible('#gkey'):a.click('#sync summary')
 a.fill('#gkey','good');a.click('#sender');a.wait_for_timeout(2500);print(2,a.inner_text('#state'));code=a.inner_text('#mycode');print(code);a.screenshot(path=Y+'s1.png',full_page=False)
 raw=b''.join(open(R+'/so-yoruba-voices/v/'+f,'rb').read() for f in os.listdir(R+'/so-yoruba-voices/v'));print('locked',b'data:audio' not in raw,len(raw), 'good' in open(R+'/so-yoruba-voices/list.json').read())
 i=dev(1080,810);P(i);i.fill('#code','AAAA-AAAA-AAAA-AAAA');i.click('#join');i.wait_for_timeout(1500);print(3,i.inner_text('#state'));i.click('#leave')
 i.fill('#code',code.lower().replace('-',' '));i.click('#join');i.wait_for_timeout(1500);print(4,i.inner_text('#state'),i.inner_text('.row small'))
 a.click('[data-voice=m]');a.set_input_files('#f_eja_m',Y+'t2.wav');a.wait_for_timeout(300);a.click('.row[data-id=omi_m] [data-a=edit]');a.fill('#ed','omi tútù');a.click('[data-a=ok]');a.wait_for_timeout(17500);print(5,a.inner_text('#state'))
 i.reload();i.wait_for_timeout(2000);P(i);print(6,i.inner_text('#state'),i.inner_text('.row[data-id=eja] small'),i.inner_text('.row[data-id=omi] b'))
 f=dev(400,800,U+'#family='+code);P(f);print(7,f.url,f.inner_text('#state'),f.inner_text('.row small'))
 n=dev(400,800);P(n);print('no code:',repr(n.inner_text('#state')),n.inner_text('.row small'));
 i.click('#done');i.click('[data-v=animals]')
 print(er,a.evaluate('document.documentElement.scrollWidth'));s.terminate();raise SystemExit
 for k in ('aja','ologbo','ewure'):
  i.click('[data-v=watch]');i.evaluate("0")
  for _ in range(60):
   if i.query_selector(f'.solo [data-id={k}]'):break
   i.wait_for_timeout(400)
  i.wait_for_timeout(650);i.screenshot(path=f'{Y}w_{k}.png')
 print(er,a.evaluate('document.documentElement.scrollWidth'));s.terminate()
from PIL import Image
o=Image.new('RGB',(390+3*620,844));o.paste(Image.open(Y+'s1.png').convert('RGB'),(0,0))
for n,k in enumerate(('aja','ologbo','ewure')):o.paste(Image.open(f'{Y}w_{k}.png').convert('RGB').crop((230,0,850,810)),(390+n*620,0))
o.save(Y+'all7.png')
