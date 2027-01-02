# Count and splash: Number town adds up, a written number is read fairly, and a wrong try is never the end
from maths_play import *
from playwright.sync_api import sync_playwright
from concurrent.futures import ProcessPoolExecutor
PORT = 8171
WOB = """(n,k)=>strokesOf(n).st.flatMap((s,j)=>s.map((p,i)=>({x:p.x*.8+Math.sin(i*.3+j)*k,y:p.y*.8+Math.cos(i*.27+j)*k})))"""
def main(_):
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(viewport={'width': 810, 'height': 1000}); er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(f'http://127.0.0.1:{PORT}/maths-science/'); g.wait_for_timeout(500); J = g.evaluate; W, H = J('[W,H]')
        ready = lambda ph, t=15000: g.wait_for_function(f"!busy&&S.phase=='{ph}'", timeout=t)
        J('speed=3;most=5')
        # a wobbly number counts as itself, and as no other one: a 5 is not a 3
        r = J(f"(()=>{{const w={WOB};const o=[];for(let n=1;n<=20;n++)for(let m=1;m<=20;m++)if(String(n).length==String(m).length&&looksLike(w(n,3),m)!=(n==m))o.push([n,m]);return o}})()"); assert r == [], r
        # half a number is not a number yet, and a dot is nothing
        assert J("[2,3,4,5,6,9].filter(n=>{const a=strokesOf(n).st.flat();return looksLike(a.slice(0,a.length*.6|0),n)})") == []
        assert J("looksLike([{x:1,y:1},{x:2,y:1},{x:2,y:2},{x:3,y:3}],1)") is False
        # write it: nonsense is wiped away and the guide comes back. It ends well all the same
        J("wrote={1:1};start('write')"); ready('trace'); assert J('S.n') == 1
        finish_trace = lambda: [drag(g, *J('S.hint()')[:2]) or g.wait_for_timeout(40) for _ in range(40) if J("S.phase=='trace'&&!!S.hint()")]
        finish_trace(); ready('own'); drag(g, [60, H * .4], [W - 60, H * .41]); ready('own', 9000); g.wait_for_timeout(200); assert J('S.stars.got') == 0
        finish(g, 'write', 60); assert J("nowName=='egg'&&wrote[1]>1")
        # pea pods: what is on the screen always adds up, a wrong answer only counts them together
        J("start('peas')"); seen = []; end = time.time() + 50; wrong = 0
        while J("nowName") == 'peas' and time.time() < end:
            q = J("busy?null:[S.eq,S.phase,S.peas.length,S.sum]")
            if q and len(q[0]) == 5 and isinstance(q[0][4], int): a, o, b, _, c = q[0]; assert (a + b if o == '+' else a - b) == c, q; seen.append(tuple(q[0]))
            if q and q[1] == 'ask' and not wrong:
                n = J('S.stars.got'); x = J("(([k,a,b])=>{const v=k=='add'?a+b:a-b,q=S.cards.find(q=>q.v!=v);return[q.x,q.y]})(S.sum)"); tap(g, *x); wrong = 1; g.wait_for_timeout(200); ready('ask'); assert J('S.stars.got') == n
            h = J('busy||!S.hint?null:S.hint()||null')
            if h: tap(g, *h[0]) if len(h) == 1 else drag(g, h[0], h[-1])
            g.wait_for_timeout(30)
        assert J("nowName") == 'egg' and len(set(seen)) >= 4 and any(q[1] != '+' for q in seen), set(seen)
        # number road: the next step only, and a wrong number leaves the stone covered
        J("upTo=10;start('road')"); ready('hop'); x = J("[S.hint()[0][0]+92,S.hint()[0][1]]"); tap(g, *x); g.wait_for_timeout(300); assert J('S.at') == 0
        at = [0]
        def each(g):
            v = J("nowName=='road'?S.at:null")
            if v is not None and v != at[-1]: at.append(v)
        finish(g, 'road', 60, each); assert at == list(range(11)), at
        # pea train: it waits until the number is right, and a pea too many can get off again
        J("upTo=20;start('train')"); ready('load'); whistle = [W * .86, H * .94 - 14]; tap(g, *whistle); g.wait_for_timeout(300); assert J("S.phase=='load'&&S.stars.got==0")
        h = J('S.hint()'); drag(g, h[0], h[1]); g.wait_for_timeout(400); assert J('S.on()') == 10
        n = J('S.n'); k = J('S.ones().length')
        for _ in range(k): q = J("(o=>o&&[o.x,o.y-14])(S.ones().find(o=>!o.on))"); tap(g, *q); g.wait_for_timeout(350)
        assert J('S.on()') == 10 + k > n; tap(g, *whistle); g.wait_for_timeout(200); assert J('S.stars.got') == 0; finish(g, 'train', 60)
        # the parents' choice stays
        J("start('home')"); g.focus('#parent'); g.keyboard.press('Enter'); g.click('[data-upto="10"]'); assert g.get_attribute('[data-upto="10"]', 'aria-pressed') == 'true'; g.reload(); g.wait_for_timeout(400); assert J('upTo') == 10
        assert not er, er
# with the parents' choice at 5 or 10 every place in Number town still ends, and never asks for a higher number to be written
def upto(a):
    top, k = a
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(viewport={'width': 810, 'height': 1000}); er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(f'http://127.0.0.1:{PORT}/maths-science/'); g.wait_for_timeout(500); g.evaluate(f"speed=3;upTo={top};start('{k}')"); finish(g, k, 60)
        assert k != 'write' or g.evaluate("Math.max(...Object.keys(wrote))") <= top; assert not er, er
if __name__ == '__main__':
    s = serve(PORT)
    with ProcessPoolExecutor(4) as x: a = x.submit(main, 0); list(x.map(upto, [(t, k) for t in (5, 10) for k in ('road', 'train', 'peas', 'write')])); a.result()
    print('maths numbers ok')
