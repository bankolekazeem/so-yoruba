"""Helpers for the Count and splash tests. The game's own hint hand says what to do next, so the bot follows it."""
import functools, http.server, threading, time, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def serve(port):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s
GAMES = ['fruit', 'splash', 'zoom', 'night', 'paint', 'rocket', 'cater', 'garden', 'band', 'tower', 'pizza', 'bed',
         'peas', 'write', 'road', 'train', 'slide', 'bridge', 'magnet', 'shadow', 'ice']
def px(g, x, y):
    """game units to screen pixels"""
    return g.evaluate('([x,y])=>{const r=cv.getBoundingClientRect();return[r.x+x/W*r.width,r.y+y/H*r.height]}', [x, y])
def tap(g, x, y):
    g.mouse.click(*px(g, x, y))
def drag(g, a, b, steps=8):
    g.mouse.move(*px(g, *a)); g.mouse.down(); g.mouse.move(*px(g, *b), steps=steps); g.mouse.up()
def finish(g, name=None, limit=60, each=None):
    """follow the hints until the egg has hatched"""
    end = time.time() + limit
    while time.time() < end:
        if g.evaluate("nowName=='egg'&&!document.getElementById('after').hidden"): return
        h = g.evaluate("busy||!S.hint?null:S.hint()||null")
        if each: each(g)
        if not h: g.wait_for_timeout(40); continue
        tap(g, *h[0]) if len(h) == 1 else drag(g, h[0], h[-1])
        g.wait_for_timeout(30)
    raise AssertionError(f'{name} did not finish: ' + str(g.evaluate("[nowName,S.phase||S.state,S.stars,JSON.stringify(S.hint?.()||null)]")))
