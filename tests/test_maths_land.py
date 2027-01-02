# Count and splash: the land has four parts, what was grown stays there, and the six newer games treat a wrong try kindly
from maths_play import *
import time
from playwright.sync_api import sync_playwright
PORT = 8197; s = serve(PORT); U = f'http://127.0.0.1:{PORT}/maths-science/'
try:
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(viewport={'width': 810, 'height': 1000}); er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(U); g.wait_for_timeout(500); W, H = g.evaluate('[W,H]'); J = g.evaluate; at = lambda: J('[page,Math.round(S.pan.x*100)/100,nowName]')
        # swipe there and back. A swipe that starts on a place does not open it, a short one springs back, and the far edges hold
        x, y = J("(({x,y})=>[x,y])(S.spots[1])"); drag(g, [x, y], [x - 180, y]); g.wait_for_timeout(700); assert at() == [1, 1, 'home'], at()
        for n in (2, 3, 3): drag(g, [300, y], [80, y]); g.wait_for_timeout(700); assert at() == [n, n, 'home'], at()
        for n in (2, 1): drag(g, [80, y], [300, y]); g.wait_for_timeout(700); assert at() == [n, n, 'home'], at()
        # both arrows, and every picture of the land is small enough for an iPad to paint
        a = J('S.arrow(1)'); tap(g, a['x'], a['y']); g.wait_for_timeout(700); assert at() == [2, 2, 'home'], at()
        a = J('S.arrow(-1)'); tap(g, a['x'], a['y']); g.wait_for_timeout(700); assert at() == [1, 1, 'home'], at()
        assert J('S.sheets().length') == 4 and J('Math.max(...S.sheets())') < 16e6
        drag(g, [60, y], [100, y]); g.wait_for_timeout(700); assert at()[0] == 1
        a = J('S.arrow()'); tap(g, a['x'], a['y']); g.wait_for_timeout(700); assert at() == [0, 0, 'home'], at()
        # coming home from a game in the second half shows the second half
        J('S.turn(1)'); g.wait_for_timeout(600); q = J("(({x,y})=>[x-W,y])(S.spots.find(s=>s.k=='garden'))"); tap(g, *q); g.wait_for_function("nowName=='garden'&&!busy")
        J('speed=3'); finish(g, 'garden', 40); g.click('#out'); g.wait_for_function("nowName=='home'&&!busy"); assert at() == [1, 1, 'home']
        assert J("ls.get('garden').split(',').length") == 3; J("start('cater')"); finish(g, 'cater', 45); g.reload(); g.wait_for_timeout(500); assert J("ls.get('garden').split(',').length==3&&ls.get('flies')=='3'")
        ready = lambda ph: g.wait_for_function(f"S.phase=='{ph}'", timeout=15000)
        seg = lambda i, k=0: J(f"(({{x,y}})=>[x,y])(S.list[{i}].segs[{k}])")
        # caterpillars: joining and splitting never loses a part, a long one is sent back, and a short one leaves room for more
        J("speed=3;most=5;ls.set('n_cater',0);start('cater')"); ready('play'); g.wait_for_timeout(300); assert J("S.n==3&&S.list.map(p=>p.segs.length).join()") == '1,2'
        drag(g, seg(0), seg(1)); g.wait_for_timeout(300); assert J("S.list.map(p=>p.segs.length).join()") == '3'
        tap(g, *seg(0)); g.wait_for_timeout(400); assert sorted(J("S.list.map(p=>p.segs.length)")) == [1, 2]
        i = J("S.list.findIndex(p=>p.segs.length==1)"); drag(g, seg(i), [W / 2, H * .46]); g.wait_for_timeout(300); assert J('S.filled==1&&S.phase') == 'play'
        J("S.list.push({...S.list.find(p=>p.on=='tray'),segs:[1,2,3].map(i=>({x:60,y:H*.79}))});0"); drag(g, [60, H * .79], [W / 2, H * .46]); g.wait_for_timeout(300); assert J("S.filled==1&&S.phase=='play'"), 'too long must not fit'
        # band: the wrong player goes back and nothing is lost; the right one joins
        J("most=3;start('band')"); ready('pick'); n = J('S.next'); w = J("(o=>[o.x,o.y-40])(S.opts.find(o=>o.k!=S.kindAt(S.next)))"); tap(g, *w); g.wait_for_timeout(400); ready('pick'); assert J('S.next') == n and J('S.row.length') == n
        h = J('S.hint()'); drag(g, h[0], h[1]); g.wait_for_timeout(700); assert J('S.next') == n + 1
        # tower: a block let go far off the middle falls and comes back; it can still be finished
        J("start('tower')"); ready('build'); g.wait_for_timeout(400); h = J('S.hint()'); drag(g, h[0], h[1]); g.wait_for_timeout(500); ready('build'); g.wait_for_timeout(300); assert J('S.pile.length') == 1
        h = J('S.hint()'); drag(g, h[0], [h[1][0] + 76, h[1][1]]); g.wait_for_timeout(300); ready('build'); assert J('S.pile.length') == 1; g.wait_for_timeout(300)
        # bedtime: a friend only stays in the bed that fits
        J("start('bed')"); ready('find'); g.wait_for_timeout(600); o = J("(p=>[p.x,p.y-38*p.z])(S.pals[0])"); b = J("(b=>[b.x,H*.55])(S.beds.find(b=>b.i!=S.pals[0].i))"); drag(g, o, b); g.wait_for_timeout(300); ready('find'); assert J('S.beds.every(b=>!b.who)')
        # pizza: never more toppings than were asked for, and one piece each
        for top in (3, 5):
            J(f"most={top};start('pizza')"); J("window.mx=0")
            finish(g, 'pizza', 45, lambda g: g.evaluate("nowName=='pizza'&&(mx=Math.max(mx,...S.order.map(o=>o.got-o.n)),window.gs=S.guests.length)")); assert J('mx') == 0 and J('gs') == (4 if top == 5 else 2)
        # paint pots, iPad held sideways: the bowl stays on the ground when the balloon goes up. Its rim colour is looked for in the picture
        g.set_viewport_size({'width': 1080, 'height': 810}); g.wait_for_timeout(500); J("most=3;start('paint')"); g.wait_for_timeout(300)
        rim = "(()=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=0;i<d.length;i+=4)n+=d[i]==174&&d[i+1]==187&&d[i+2]==224;return n})()"; assert J(rim) > 50
        end = time.time() + 30
        while J('S.phase') != 'fly' and time.time() < end:
            h = J('busy||!S.hint?null:S.hint()||null')
            if h: drag(g, h[0], h[-1])
            g.wait_for_timeout(20)
        g.wait_for_function("S.bal.x>W*.45"); g.wait_for_timeout(300); assert J("S.phase=='fly'") and J(rim) == 0, J(rim)
        # starting again clears what grew, and only that
        J("start('home')"); g.focus('#parent'); g.keyboard.press('Enter'); g.click('[data-eggs]'); g.click('[data-eggs]'); assert J("!ls.get('garden')&&!ls.get('flies')&&born.length==0")
        assert not er, er
finally: s.shutdown()
print('maths land ok')
