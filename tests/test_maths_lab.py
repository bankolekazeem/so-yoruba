# Count and splash: the Try it lab shows what really happens, whatever was guessed
from maths_play import *
from playwright.sync_api import sync_playwright
PORT = 8172; s = serve(PORT)
try:
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(viewport={'width': 810, 'height': 1000}); er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(f'http://127.0.0.1:{PORT}/maths-science/'); g.wait_for_timeout(500); J = g.evaluate; W, H = J('[W,H]')
        ready = lambda ph, t=15000: g.wait_for_function(f"!busy&&S.phase=='{ph}'", timeout=t)
        J('speed=3;most=5')
        # labs. A weak bridge gives way, the friend comes back, and that one is not offered again
        J("start('bridge')"); ready('pick'); x = J("(o=>[o.x,o.y])(S.opts.find(o=>o.k!=S.ok))"); tap(g, *x); g.wait_for_timeout(200); ready('pick', 20000); assert J("S.opts.filter(o=>o.bad).length==1&&S.stars.got==0")
        # only iron sticks, also when the magnet goes over everything
        J("start('magnet')"); ready('guess'); tap(g, *J("(o=>[o.x,o.y])(S.items.find(o=>o.k=='ball'))")); ready('fish')
        for k in ('ball', 'leaf', 'clip'): x = J(f"(o=>o&&[o.x,o.y-20])(S.items.find(o=>o.k=='{k}'))"); up = [x[0], H * .3]; drag(g, J('[S.m.x,S.m.y]'), [J('S.m.x'), H * .3]); g.wait_for_timeout(350); drag(g, J('[S.m.x,S.m.y]'), up); g.wait_for_timeout(350); drag(g, up, x); g.wait_for_timeout(350); assert J("S.items.filter(o=>o.on).map(o=>o.k).join()") == ('clip' if k == 'clip' else '')
        # a stone in the sun gets hot and does not melt away
        J("start('ice')"); ready('guess'); tap(g, *J("(o=>[o.x,o.y-6])(S.items.find(o=>o.k=='stone'))")); ready('shine'); g.wait_for_timeout(200); J("window.L=[];0")
        drag(g, J('[S.sun.x,S.sun.y]'), J("(o=>[o.x,S.sun.y])(S.items.find(o=>o.k=='stone'))")); g.wait_for_function("S.items.find(o=>o.k=='stone').done"); assert J("S.phase") == 'shine'; finish(g, 'ice', 40)
        # close to the lamp is big, close to the wall is small
        J("start('shadow')"); ready('guess'); a = J("S.g.d=0,S.size"); assert J("S.g.d=1,S.size") > a * 2; finish(g, 'shadow', 50)
        # every slide: ice first, carpet last, steep before low, whatever was guessed
        J("start('slide')"); out = {}
        finish(g, 'slide', 60, lambda g: out.update({tuple(q[:2]): q[2] for q in J("nowName=='slide'?S.lanes.map(l=>[S.stars.got,l.k,l.place]):[]") if q[2]}))
        assert out[(0, 'ice')] == 1 and out[(0, 'carpet')] == 3 and out[(1, 'ice')] == 1 and out[(1, 'carpet')] == 3 and out[(2, 'steep')] == 1, out
        assert not er, er
finally: s.shutdown()
print('maths lab ok')
