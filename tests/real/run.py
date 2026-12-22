#!/usr/bin/env python3
"""run.py [names] : each library's program on Node, on QuickJS without the compiler, and with it, both as usual and with
better code forced early. Says which print something else than QuickJS does; with TIMES=n each does its work n times."""
import subprocess, sys, os, concurrent.futures as cf
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..'); out = os.path.join(root, 'build', 'real')
qjs = os.environ.get('QJS', os.path.join(root, 'quickjs', 'build', 'qjs'))
ways = {'node': (['node', '--stack-size=4000'], {}), 'stock': ([qjs, '--script'], {'QJS_NO_JIT': '1'}), 'usual': ([qjs, '--script'], {}),
        'better': ([qjs, '--script'], {'QJS_JIT_USES': '0', 'QJS_JIT_BETTER': '2', 'QJS_JIT_WAIT': '1'}), 'first': ([qjs, '--script'], {'QJS_JIT_USES': '0', 'QJS_JIT_BETTER': '1000000000'})}
def run(name, way):
    command, env = ways[way]
    try:
        p = subprocess.run(command + [os.path.join(out, name + '.js')], capture_output=True, text=True, errors='replace', timeout=float(os.environ.get('LIMIT', 90)), env={**os.environ, **env})
        return (p.returncode, p.stdout, p.stderr[:600])
    except subprocess.TimeoutExpired: return ('too long', '', '')
names = sys.argv[1:] or sorted(f[:-3] for f in os.listdir(out) if f.endswith('.js'))
bad = 0
with cf.ThreadPoolExecutor(int(os.environ.get('THREADS', 6))) as pool:
    all = {(n, w): pool.submit(run, n, w) for n in names for w in ways}
    for n in names:
        r = {w: all[n, w].result() for w in ways}; want = r['stock'][:2]; say = []
        if want[0] != 0 or want[1].startswith('FAILED'): say.append('QuickJS itself: ' + str(want[0]) + ' ' + (want[1] + r['stock'][2])[:260])
        if r['node'][:2] != want: say.append('Node prints other: ' + r['node'][1][:120].strip())
        for w in ('usual', 'better', 'first'):
            if r[w][:2] != want: bad += 1; say.append(f'{w.upper()} DIFFERENT: {r[w][0]} ' + (r[w][1][:200] + r[w][2]).strip())
        print(n, 'ok' if not say else '\n   ' + '\n   '.join(say))
sys.exit(bad > 0)
