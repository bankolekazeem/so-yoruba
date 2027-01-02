# Count and splash: all 21 games can be played to the end on an iPhone, and on an iPad both ways up
from maths_play import *
from playwright.sync_api import sync_playwright
from concurrent.futures import ProcessPoolExecutor
import sys
PORT = 8194 + 100 * int(sys.argv[1]) if len(sys.argv) > 1 else 8194
def one(a):
    w, h, calm, names = a
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce' if calm else 'no-preference')
        er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(f'http://127.0.0.1:{PORT}/maths-science/')
        # every place can be seen and tapped, and its tap opens it
        for n in names:
            s = g.evaluate(f"speed=3;S.turn(S.spots.find(s=>s.k=='{n}').pg);S.spots.find(s=>s.k=='{n}')")
            g.wait_for_timeout(400); s['x'] -= g.evaluate('S.pan.x*W')
            assert 0 < s['x'] < g.evaluate('W') and 0 < s['y'] < g.evaluate('H') - 40, (n, s)
            tap(g, s['x'], s['y']); g.wait_for_function(f"nowName=='{n}'&&!busy", timeout=5000)
            finish(g, n, 40)
            assert g.evaluate("S.stars==null&&born.length") == names.index(n) + 1
            r = g.evaluate("[...document.querySelectorAll('#real,#again,#out')].map(e=>e.getBoundingClientRect()).every(r=>r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth)")
            assert r, 'the buttons at the end do not fit'
            g.click('#out'); g.wait_for_function("nowName=='home'&&!busy", timeout=5000)
        assert not er, er
    return f'{w}x{h} {names} ok'
if __name__ == '__main__':
    s = serve(PORT)
    jobs = [(w, h, c, n) for w, h, c in [(390, 700, 0), (810, 1000, 0), (1080, 740, 1), (844, 360, 0)] for n in (GAMES[i:i + 3] for i in range(0, 21, 3))]
    # one or more sizes by number, to run them side by side: test_maths_sizes.py 0 1
    only = [int(a) for a in sys.argv[1:]]; jobs = [j for i, j in enumerate(jobs) if not only or i // 7 in only]
    with ProcessPoolExecutor(4) as x: print(*x.map(one, jobs), sep='\n')
