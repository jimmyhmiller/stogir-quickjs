#!/usr/bin/env python3
"""speed.py [names] : cycles (thousand millions, all threads) each library's program takes for the same number of rounds on
QuickJS without the compiler, with it, and on Node. The rounds are as many as take QuickJS about SECONDS of a quiet machine."""
import subprocess, sys, os, re, math
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..'); out = os.path.join(root, 'build', 'real')
qjs = os.environ.get('QJS', os.path.join(root, 'quickjs', 'build', 'qjs')); goal = float(os.environ.get('SECONDS', 2)) * 4.0
def cycles(command, name, times, env={}):
    f = os.path.join(out, f'{name}.{times}.{os.getpid()}.js')
    with open(f, 'w') as o: o.write(f'globalThis.TIMES = {times};\n' + open(os.path.join(out, name + '.js')).read())
    try: p = subprocess.run(['/usr/bin/time', '-l'] + command + [f], capture_output=True, text=True, errors='replace', env={**os.environ, **env}, timeout=300)
    finally: os.unlink(f)
    assert p.returncode == 0, (name, command, p.returncode, p.stderr[:300])
    return int(re.search(r'(\d+)\s+cycles elapsed', p.stderr)[1]) / 1e9, p.stdout
ours, node = [], []
for n in sys.argv[1:] or sorted(f[:-3] for f in os.listdir(out) if re.fullmatch(r'\w+\.js', f)):
    one, _ = cycles([qjs, '--script'], n, 1, {'QJS_NO_JIT': '1'}); two, _ = cycles([qjs, '--script'], n, 2, {'QJS_NO_JIT': '1'})
    times = max(2, min(2000, int(goal / max(two - one, .004))))
    s, a = cycles([qjs, '--script'], n, times, {'QJS_NO_JIT': '1'}); q, b = cycles([qjs, '--script'], n, times); v, _ = cycles(['node', '--stack-size=4000'], n, times)
    ours.append(s / q); node.append(q / v)
    print(f"{n:12} {times:5} rounds  QuickJS {s:6.2f}  ours {q:6.2f}  Node {v:6.2f}   {s/q:5.2f}x QuickJS, {q/v:5.2f} of Node{'' if a == b else '  PRINTS OTHER'}", flush=True)
mean = lambda l: math.exp(sum(map(math.log, l)) / len(l))
print(f'geometric mean {mean(ours):.2f}x QuickJS, {mean(node):.2f} of Node')
