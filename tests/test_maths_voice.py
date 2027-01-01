# Count and splash: the ready-made voice names what is touched, a parent's recording wins, and the voice can be British or off
from common import TMP
from maths_play import *
from playwright.sync_api import sync_playwright
import base64, json, re
PORT = 8196; s = serve(PORT); U = f'http://127.0.0.1:{PORT}/maths-science/'
clip = 'data:audio/wav;base64,' + base64.b64encode(open(TMP + 't.wav', 'rb').read()).decode()
try:
    with sync_playwright() as p:
        # a phone or tablet only lets sound start when a finger lifts. One touch on the picture must be enough, with no button pressed
        b = p.chromium.launch(); c = b.new_context(viewport={'width': 810, 'height': 1000}, has_touch=True); g = c.new_page()
        # this browser is less strict, so its sound is made to follow the iPhone and iPad rule (https://webkit.org/blog/13862/the-user-activation-api/)
        g.add_init_script("let ok=false,on=false;for(const k of['pointerup','touchend'])addEventListener(k,()=>{ok=true;setTimeout(()=>ok=false)},true);Object.defineProperty(AudioContext.prototype,'state',{get:()=>on?'running':'suspended'});AudioContext.prototype.resume=async()=>{if(ok)on=true}")
        g.goto(U); g.wait_for_timeout(600)
        g.touchscreen.tap(*px(g, g.evaluate('W*.5'), g.evaluate('H*.5'))); g.wait_for_timeout(500); assert g.evaluate('ac?.state') == 'running', g.evaluate('ac?.state'); b.close()
        b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); g = b.new_page(viewport={'width': 810, 'height': 1000})
        er = []; g.on('pageerror', lambda e: er.append(str(e))); g.goto(U); g.wait_for_function('window.SPOKEN?.us')
        # both accents have a clip for every word, every clip can be played, and none is empty, cut short or too long
        g.evaluate("accent='gb';loadVoice()"); g.wait_for_function('SPOKEN.gb')
        bad = g.evaluate("""async()=>{wake();const bad=[];for(const a of['us','gb'])for(const k in X){const t=SPOKEN[a][k];if(!t){bad.push(a+' '+k+' missing');continue}const u=Uint8Array.from(atob(t),c=>c.charCodeAt(0)),b=await ac.decodeAudioData(u.buffer),d=b.getChannelData(0);let m=0;for(const v of d)m=Math.max(m,Math.abs(v));if(b.duration<.3||b.duration>3.2||m<.2)bad.push([a,k,b.duration,m].join(' '))}for(const a in SPOKEN)for(const k in SPOKEN[a])if(!X[k])bad.push(a+' '+k+' is not used');return bad}""")
        assert not bad, bad
        # listen in on what is said: R for a parent's recording, otherwise the accent and the word
        g.evaluate("accent='us';window.L=[];const st=AudioContext.prototype.createBufferSource;AudioContext.prototype.createBufferSource=function(){const n=st.call(this),f=n.start;n.start=function(...a){for(const [k,b] of heard)if(b==n.buffer)L.push(k);return f.apply(this,a)};return n};voiceEl.addEventListener('play',()=>L.push('R'))")
        said = lambda ms=900: (g.wait_for_timeout(ms), g.evaluate('L.splice(0)'))[1]
        g.evaluate("start('rocket')"); g.wait_for_timeout(600); g.evaluate('L.length=0')
        for k in ('tri', 'square', 'circle', 'star'):
            o = g.evaluate(f"(({{x,y}})=>[x,y])(S.tray.find(o=>o.k=='{k}'))"); tap(g, *o); assert said() == ['us' + k], k
            assert g.inner_text('#line') in ('triangle', 'square', 'circle', 'star', '')
        # tapped fast, a word is heard once and to its end, never started over; then a little fact, then notes, then the name again
        o = [g.evaluate(f"(({{x,y}})=>[x,y])(S.tray.find(o=>o.k=='{k}'))") for k in ('tri', 'square', 'circle')]; g.wait_for_timeout(3100); said(0)
        for _ in range(6): tap(g, *o[0]); g.wait_for_timeout(60)
        assert said(1000) == ['ustri']; tap(g, *o[0]); assert said(300) == ['usf_tri'] and g.inner_text('#line') == 'A triangle has three sides.'; g.wait_for_function('!naming')
        for _ in range(3): tap(g, *o[0]); assert said(250) == []
        tap(g, *o[0]); assert said(1200) == ['ustri']
        # a different thing waits for the word to end, and only the newest one waits. A fact gives way at once
        g.wait_for_timeout(3100); tap(g, *o[0]); g.wait_for_timeout(60); tap(g, *o[1]); g.wait_for_timeout(60); tap(g, *o[2]); assert said(200) == ['ustri'] and said(1700) == ['uscircle']
        tap(g, *o[2]); g.wait_for_timeout(150); tap(g, *o[1]); assert said(1000) == ['usf_circle', 'ussquare']
        # the game's own line does not wait for a fact
        tap(g, *o[1]); g.wait_for_timeout(100); g.evaluate("say('kare')"); assert said(200) == ['usf_square', 'uskare']; g.wait_for_timeout(1500)
        # the name is finished before the number that follows it
        g.evaluate("speed=1;start('fruit')"); g.wait_for_function("S.phase=='pick'"); f = g.evaluate('S.hint()'); g.evaluate('L.length=0'); tap(g, *f[0]); assert said(2200) == ['usorange', 'uso1']
        # a new place: its name is not cut off by the change of scene
        g.evaluate("start('home')"); g.wait_for_timeout(300); q = g.evaluate("(({x,y})=>[x,y])(S.spots.find(s=>s.k=='night'))"); g.evaluate('L.length=0'); tap(g, *q); assert said(3200) == ['usp_night', 'usdark']
        # a parent's own recording always wins, for that word only
        g.evaluate(f"take('en_tri','{clip}');start('rocket')"); g.wait_for_timeout(500); g.evaluate('L.length=0')
        a, c = [g.evaluate(f"(({{x,y}})=>[x,y])(S.tray.find(o=>o.k=='{k}'))") for k in ('tri', 'square')]; tap(g, *a); assert said(1500) == ['R']; tap(g, *c); assert said() == ['ussquare']
        # leaving stops a voice at once
        g.evaluate("say('heavy'in X?'heavy':'why_s')"); g.wait_for_timeout(300); g.evaluate("start('home')"); assert g.evaluate('cut===null&&!naming')
        # words a parent changed are not said with the old words
        g.evaluate("text.en_square='box';L.length=0;name('square')"); assert said() == []; g.evaluate("text.en_square=ORIG.en_square")
        # British, off, and remembered
        P = lambda: (g.focus('#parent'), g.keyboard.press('Enter')); P(); assert g.get_attribute('[data-accent=us]', 'aria-pressed') == 'true'
        g.click('[data-accent=gb]'); assert said() == ['gbtri']; g.click('#done'); g.evaluate("L.length=0;name('moon')"); assert said() == ['gbmoon']
        P(); g.click('[data-accent=off]'); g.click('#done'); g.evaluate("L.length=0;name('moon')"); assert said() == [] and g.inner_text('#line') in ('moon', ''); g.reload(); g.wait_for_timeout(500); assert g.evaluate("accent=='off'&&!window.SPOKEN&&ls.get('voice')=='off'")
        # screen time ends: the page is covered but never told it is hidden. Without touches the music fades and stays off, and a touch brings it back
        g.evaluate("accent='us';loadVoice();start('home');wake();window.N=0;const so=AudioContext.prototype.createOscillator;AudioContext.prototype.createOscillator=function(){N++;return so.call(this)};0"); g.wait_for_function('window.SPOKEN?.us'); g.wait_for_timeout(1200)
        assert g.evaluate('N>0&&!hushed&&!document.hidden'); g.evaluate('QUIET=1;touchAt=performance.now()'); g.wait_for_timeout(3300)
        assert g.evaluate("hushed&&ac.state=='suspended'&&out.gain.value<.05"); assert g.evaluate("N=0;sfx.win();name('moon')") is False; g.wait_for_timeout(700); assert g.evaluate('N==0&&S.t>3')
        g.evaluate('QUIET=45'); tap(g, *g.evaluate('[W*.5,H*.1]')); g.wait_for_timeout(900); assert g.evaluate("!hushed&&ac.state=='running'&&N>0&&out.gain.value>.8")
        # the same as soon as another window or the system takes over, or the page is hidden. Only a touch brings it back
        g.evaluate("dispatchEvent(new Event('blur'))"); g.wait_for_timeout(2100); assert g.evaluate("ac.state=='suspended'"); g.evaluate("dispatchEvent(new Event('focus'))"); g.wait_for_timeout(400); assert g.evaluate("ac.state=='suspended'")
        back = lambda: (tap(g, *g.evaluate('[W*.5,H*.1]')), g.wait_for_timeout(500)) and g.evaluate("!hushed&&ac.state=='running'"); assert back()
        g.evaluate("Object.defineProperty(document,'hidden',{get:()=>window.off,configurable:true});off=true;document.dispatchEvent(new Event('visibilitychange'));off=false;document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(400); assert g.evaluate("ac.state=='suspended'") and back()
        # every game can still be finished with the voice on, in real time for the voice
        g.evaluate("accent='us';loadVoice();speed=3"); g.wait_for_function('window.SPOKEN?.us')
        for n in ('night', 'paint'): g.evaluate(f"start('{n}')"); finish(g, n, 45)
        assert not er, er
finally: s.shutdown()
print('maths voice ok')
