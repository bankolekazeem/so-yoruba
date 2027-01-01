# Count and splash: recordings made in 0.00 survive, in both languages; babies and the balloon stay; the other games are never touched
from common import TMP
from maths_play import *
from playwright.sync_api import sync_playwright
import json, base64
PORT = 8198; s = serve(PORT); U = f'http://127.0.0.1:{PORT}/'
clip = 'data:audio/wav;base64,' + base64.b64encode(open(TMP + 't.wav', 'rb').read()).decode()
READ = """n=>new Promise(r=>{const q=indexedDB.open(n,1);q.onsuccess=()=>{const a=q.result.transaction('clips').objectStore('clips').getAllKeys();a.onsuccess=()=>{q.result.close();r(a.result)}}})"""
OLD = """([keys,v])=>new Promise(r=>{const q=indexedDB.open('maths-science',1);q.onupgradeneeded=()=>q.result.createObjectStore('clips');q.onsuccess=()=>{const t=q.result.transaction('clips','readwrite');for(const k of keys)t.objectStore('clips').put(v,k);t.oncomplete=()=>{q.result.close();r()}}})"""
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'])
        c = b.new_context(viewport={'width': 810, 'height': 1000}, permissions=['microphone']); g = c.new_page()
        er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(U); g.wait_for_timeout(600); g.focus('#parent'); g.keyboard.press('Enter'); g.set_input_files('#f_aja', TMP + 't.wav'); g.wait_for_timeout(700)
        before = g.evaluate(READ, 'so-yoruba'); assert 'aja' in before
        # a device that used 0.00: recordings in both languages, set to Yoruba
        g.evaluate(OLD, [['en_n1', 'yo_n1', 'yo_n1_m', 'yo_sink', 'yo_kare'], clip]); g.evaluate("localStorage.setItem('ms_lang','yo');localStorage.setItem('ms_top','5')")
        M = U + 'maths-science/'
        # a stand-in for the audio session of an iPhone or iPad, which this browser does not have
        g.add_init_script("window.AS=[];let ty='auto';Object.defineProperty(navigator,'audioSession',{configurable:true,value:{get type(){return ty},set type(v){ty=v}}});const gm=navigator.mediaDevices?.getUserMedia.bind(navigator.mediaDevices);if(gm)navigator.mediaDevices.getUserMedia=async a=>{AS.push(ty);if(window.noMic)throw Error('no');return gm(a)}")
        g.goto(M); g.wait_for_timeout(800)
        P = lambda: (g.focus('#parent'), g.keyboard.press('Enter'))
        assert set(g.evaluate('Object.keys(clips)')) == {'en_n1', 'yo_n1', 'yo_n1_m', 'yo_sink', 'yo_kare'}
        # English only for now, though that device was set to Yoruba
        P(); t = g.inner_text('#panel'); assert 'ení' not in t and 'two oranges' in t and g.locator('[data-lang]').count() == 0
        assert g.get_attribute('[data-top="5"]', 'aria-pressed') == 'true' and 'version 0.06' in t
        assert 'Dad' in g.inner_text('[data-id=en_n1] small') and 'ready voice' in g.inner_text('[data-id=en_n2] small')
        # record, add a file as Mom, edit
        g.click('[data-id=en_n2] [data-a=rec]'); g.wait_for_timeout(1200); g.click('[data-id=en_n2] [data-a=rec]'); g.wait_for_timeout(900); assert 'saved' in g.inner_text('#msg'), g.inner_text('#msg')
        # an iPhone or iPad may give no microphone sound in 'playback', so recording asks in 'auto', and the game is audible on silent again after it, also when the microphone is refused
        assert g.evaluate("AS.join()+' '+navigator.audioSession.type") == 'auto playback'
        g.evaluate("window.noMic=1"); g.click('[data-id=en_n3] [data-a=rec]'); g.wait_for_timeout(300); assert 'not available' in g.inner_text('#msg') and g.evaluate("AS.join()+' '+navigator.audioSession.type") == 'auto,auto playback'; g.evaluate("window.noMic=0")
        g.click('[data-voice=m]'); g.set_input_files('#f_en_n1_m', TMP + 't2.wav'); g.wait_for_timeout(500); assert 'Dad and Mom' in g.inner_text('[data-id=en_n1_m] small')
        g.click('[data-id=en_kare_m] [data-a=edit]'); g.fill('#ed', '<i>Great</i>'); g.click('[data-a=ok]'); g.wait_for_timeout(300); assert g.inner_text('[data-id=en_kare_m] b') == '<i>Great</i>'
        g.click('[data-id=en_kare_m] [data-a=edit]'); g.click('[data-a=orig]'); g.wait_for_timeout(200); assert g.inner_text('[data-id=en_kare_m] b') == 'Well done!'
        # every recording is sent, the Yoruba ones too, and another device can take them
        with g.expect_download() as d: g.click('#send')
        d.value.save_as(TMP + 'ms.txt'); sent = set(json.load(open(TMP + 'ms.txt'))['items']); assert sent == {'en_n1', 'en_n1_m', 'en_n2', 'yo_n1', 'yo_n1_m', 'yo_sink', 'yo_kare'}, sent
        h = b.new_context().new_page(); h.goto(M); h.focus('#parent'); h.keyboard.press('Enter'); h.set_input_files('#get', TMP + 't.wav'); h.wait_for_timeout(300); assert 'not a Count' in h.inner_text('#msg')
        h.set_input_files('#get', TMP + 'ms.txt'); h.wait_for_timeout(500); assert h.inner_text('#msg').startswith('7 items'), h.inner_text('#msg')
        # music can be switched off, and stays off
        g.click('[data-music=off]'); g.click('#done'); g.reload(); g.wait_for_timeout(500); assert g.evaluate('musicOn') is False
        # a tap is not enough to open the parents' page; holding is
        bx = g.locator('#parent').bounding_box(); g.mouse.click(bx['x'] + 9, bx['y'] + 9); g.wait_for_timeout(200); assert g.is_hidden('#panel')
        g.mouse.move(bx['x'] + 9, bx['y'] + 9); g.mouse.down(); g.wait_for_timeout(1200); g.mouse.up(); assert g.is_visible('#panel'); g.click('#done')
        # the parent's voice plays for the word, one voice after the other, and no clip is ever a Yoruba one
        g.evaluate("window.L=[];const q0=pick;window.V=[];voiceEl.addEventListener('play',()=>V.push(Object.keys(clips).filter(k=>clips[k]==voiceEl.src)));start('home');say('n1');later(1.5,()=>say('n1'))"); g.wait_for_timeout(2600)
        v = g.evaluate('V'); assert len(v) == 2 and any('en_n1' in x for x in v) and any('en_n1_m' in x for x in v), v
        # leaving in the middle stops everything, and nothing carries on at home
        g.evaluate("speed=3;start('fruit')"); g.wait_for_function("S.phase=='pick'"); f = g.evaluate("S.hint()"); tap(g, *f[0]); g.click('#home'); g.wait_for_function("nowName=='home'&&!busy"); g.wait_for_timeout(700)
        x = g.evaluate("[nowName,S.stars,document.querySelector('#line').textContent,busy]"); assert x == ['home', None, '', False], x
        # whatever a game was doing in the very frame it closed must not show up in the next place (words once stayed on screen at home)
        for i in range(6):
            g.evaluate("speed=3;start('fruit');new Promise(r=>{const w=()=>{if(S.phase!='pick')return requestAnimationFrame(w);go('home');for(let i=0;i<60;i++)to({a:0},{a:1},.38/60*i+.3).then(()=>say('n1'));r()};w()})"); g.wait_for_function("nowName=='home'&&!busy"); assert g.inner_text('#line') == '', i
        # to five: exactly as many as the friend asked for, every time
        g.evaluate("speed=3;start('fruit');window.seen=new Set()"); finish(g, 'fruit', 50, lambda g: g.evaluate("nowName=='fruit'&&seen.add(S.n)"))
        assert g.evaluate('[...seen].join()') == '2,4,5'
        # turning the device at the end keeps the baby; it waits at home and after a restart too
        k = g.evaluate('born[0]'); assert k; g.set_viewport_size({'width': 1000, 'height': 740}); g.wait_for_timeout(500); assert g.evaluate("nowName=='home'&&S.kids.length==1")
        g.evaluate("speed=3;start('paint')"); finish(g, 'paint', 50); g.click('#again'); g.wait_for_function("nowName=='paint'&&!busy")
        # turning the device in a game starts that game again at the new shape
        g.set_viewport_size({'width': 740, 'height': 1000}); g.wait_for_timeout(500); assert g.evaluate("nowName=='paint'&&H>W&&Math.abs(W/H-.74)<.01")
        # the screen off and on again: time stands still, then goes on
        g.evaluate("Object.defineProperty(document,'hidden',{get:()=>window.off,configurable:true});off=true;document.dispatchEvent(new Event('visibilitychange'))"); t0 = g.evaluate('S.t'); g.wait_for_timeout(300); assert g.evaluate('S.t') == t0
        g.evaluate("off=false;document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(300); assert g.evaluate('S.t') > t0
        g.goto(M); g.wait_for_timeout(700); assert g.evaluate("S.kids.length==2&&!!balloon"), 'babies or balloon lost'
        # all twelve: the next egg is one he knows, and nothing is doubled
        g.evaluate("born=[...BABY];speed=3;start('egg','zoom')"); finish(g, 'egg', 20); assert g.evaluate("born.length==12&&!S.isNew")
        g.click('#out'); g.wait_for_function("nowName=='home'&&!busy"); P(); g.click('[data-eggs]'); assert g.evaluate('born.length') == 12; g.click('[data-eggs]'); assert g.evaluate("born.length==0&&!balloon&&Object.keys(clips).length==7")
        g.set_viewport_size({'width': 360, 'height': 700}); assert g.evaluate('document.documentElement.scrollWidth') <= 360; g.click('#done')
        # opens offline, even after another game clears its saved files; the other game's files stay
        g.evaluate("caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maths')).map(x=>caches.delete(x))))"); g.goto(M); g.wait_for_timeout(1500)
        n = g.evaluate("caches.keys()"); assert 'maths-science-4' in n and any(x.startswith('so-yoruba') for x in n), n
        s.shutdown(); s.server_close(); g.reload(); g.wait_for_timeout(3000); assert g.evaluate("nowName=='home'&&S.spots.length==12"), 'offline'
        assert g.evaluate(READ, 'so-yoruba') == before, 'Sọ Yorùbá recordings changed'; assert not er, er
finally: s.shutdown()
print('maths ok')
