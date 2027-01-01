# Count and splash: a small child taps and drags everywhere at once. Nothing breaks, and every game can still be finished
from maths_play import *
from playwright.sync_api import sync_playwright
from concurrent.futures import ProcessPoolExecutor
import random
PORT = 8195
# many fast touches from inside the page, at the real places things are and at random ones
MASH = """async ms=>{const r=cv.getBoundingClientRect(),R=Math.random,end=performance.now()+ms,ev=(t,x,y)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:1,clientX:r.x+x/W*r.width,clientY:r.y+y/H*r.height,bubbles:true,cancelable:true}));let most=0;
 while(performance.now()<end&&nowName!='egg'){const h=S&&!busy&&S.hint?.(),k=R();let a=[R()*W,R()*H],b=[R()*W,R()*H];if(h&&k<.5){a=h[0];if(k<.3)b=h[h.length-1]}ev('pointerdown',...a);if(k>.15)for(let i=1;i<=4;i++){ev('pointermove',a[0]+(b[0]-a[0])*i/4,a[1]+(b[1]-a[1])*i/4);if(R()<.5)await new Promise(requestAnimationFrame)}ev(R()<.1?'pointercancel':'pointerup',...b);
  if(nowName=='fruit'){const n=S.fruits.filter(f=>['fly','basket','gone','monk'].includes(f.on)||f.on=='drag'&&f.was!='pick').length;if(n>S.n)throw Error('too many fruits: '+n+' for '+S.n)}
  await new Promise(r=>setTimeout(r,R()*30))}}"""
def one(name):
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(viewport=random.choice([{'width': 810, 'height': 1000}, {'width': 1080, 'height': 740}]))
        er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(f'http://127.0.0.1:{PORT}/maths-science/')
        for top in (5, 3):
            g.evaluate(f"speed=3;most={top};start('{name}')"); g.evaluate(MASH, 7000); finish(g, name, 45)
            n = g.evaluate("S.fx.length+Object.keys(P2).length"); assert n < 3000, n
        assert not er, er
    return name + ' ok'
if __name__ == '__main__':
    s = serve(PORT)
    with ProcessPoolExecutor(4) as x: print(*x.map(one, GAMES), sep='\n')
