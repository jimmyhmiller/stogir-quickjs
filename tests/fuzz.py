# fuzz.py FROM TO [QJS]: random programs, with the compiler in several modes against without it: output, errors,
# stack traces, exit codes and what is left in memory at the end. Those that differ stay in build/fuzz.
import random,subprocess,sys,os,re,concurrent.futures as cf
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; QJS=sys.argv[3] if len(sys.argv)>3 else R+'quickjs/build/qjs'
CONST=['0','1','2','3','0.5','7','10','-1','100','2147483647','-2147483648','1e10','-0','NaN','undefined','null','true','false','"a"','"bc"','"7"','""','[]','[1,2.5]','({x:3})','5n']
class G:
    def __init__(s,seed): s.r=random.Random(seed); s.n=0; s.out=[]
    def name(s,p='v'): s.n+=1; return f'{p}{s.n}'
    def obj(s): return s.r.choice(['o1','o2','o3','o1','o2']+(['this']*3 if s.meth else []))
    def atom(s,sc):
        r=s.r; k=r.random()
        if k<.55 and sc: return r.choice(sc)
        if k<.8: return r.choice(CONST[:12] if r.random()<.8 else CONST)
        return r.choice(['o1','o2','o3','g1','g2','arr','ds','h1','arr.length'])
    def num(s,d,sc): # mostly numbers
        r=s.r
        if d<=0 or r.random()<.25: return s.atom(sc) if r.random()<.2 else (r.choice(s.nums) if s.nums and r.random()<.7 else str(r.randint(0,9)))
        k=r.random()
        if k<.55: return f'({s.num(d-1,sc)} {r.choice("+ - * / + - % & | ^ << >> >>> +".split())} {s.num(d-1,sc)})'
        if k<.62: return f'({r.choice(["-","~","+"])}{s.num(d-1,sc)})'
        if k<.7: return f'{r.choice(["arr","ds"])}[{s.num(d-1,sc)}]'
        if k<.75: return r.choice([f'Math.{r.choice(["floor","abs","sqrt","round"])}({s.num(d-1,sc)})',f'Math.{r.choice(["max","min","pow"])}({s.num(d-1,sc)}, {s.num(d-1,sc)})',f'txt.charCodeAt({s.num(d-1,sc)})','txt.length',f'map.get({s.num(d-1,sc)})'])
        return s.expr(d-1,sc)
    def args(s,a,d,sc): return ', '.join(s.num(d-1,sc) for _ in range(max(0,a+s.r.choice([0,0,0,0,-1,1]))))
    def expr(s,d,sc):
        r=s.r; k=r.random()
        if d<=0: return s.atom(sc)
        if k<.22: return s.num(d,sc)
        if k<.36: return f'({s.num(d-1,sc)} {r.choice("< > <= >= === !== == !=".split())} {s.num(d-1,sc)})'
        if k<.4: return f'({s.expr(d-1,sc)} {r.choice("=== !== ==".split())} {s.expr(d-1,sc)})'
        if k<.47: return f'({s.expr(d-1,sc)} {r.choice(["&&","||","??"])} ({s.expr(d-1,sc)}))'
        if k<.5: return f'!{s.expr(d-1,sc)}'
        if k<.515: return f'typeof {s.atom(sc)}'
        if k<.53: return f'(typeof {s.atom(sc)} {r.choice("=== !== == !=".split())} "{r.choice("undefined object function number string boolean symbol".split())}")'
        if k<.57: return f'({s.expr(d-1,sc)} ? {s.expr(d-1,sc)} : {s.expr(d-1,sc)})'
        if k<.7 and s.funs: f,a=r.choice(s.funs); return f'{f}({s.args(a,d,sc)})'
        if k<.8: return f'{s.obj()}.{r.choice(["x","y","z","x","w","g"])}'
        if k<.92: return f'{s.obj()}.{r.choice(["m","k","m"])}({s.args(1,d,sc)})'
        if k<.94 and s.sup: return f'super.{r.choice(["m","k"])}({s.num(d-1,sc)})'
        if k<.95:
            v=r.choice(['x','y','z']); w=r.choice(['y','x','w','m']); return f'({{ {v}: {s.num(d-1,sc)}, {w}: {s.expr(d-1,sc)}{r.choice(["",", x: 1",", k() { return this.x; }"])} }}).{r.choice([v,w])}'
        if k<.96: return f'(x => x + {s.num(d-1,sc)})({s.num(d-1,sc)})'
        return f'new K{r.randint(1,3)}({s.num(d-1,sc)}).x'
    def stmts(s,n,d,sc,infun,ind='  '):
        sc=list(sc); keep=list(s.nums)
        for _ in range(n): s.stmt(d,sc,infun,ind)
        s.nums=keep
    def body(s,d,sc,infun,ind): s.stmts(s.r.randint(1,3),d-1,sc,infun,ind+'  ')
    def stmt(s,d,sc,infun,ind):
        r=s.r; k=r.random(); o=s.out
        if k<.2:
            v=s.name(); isn=r.random()<.6; o.append(f'{ind}let {v} = {r.randint(0,9) if isn else s.expr(2,sc)};'); sc.append(v)
            if isn: s.nums.append(v)
        elif k<.4 and (s.nums or sc):
            v=r.choice(s.nums) if s.nums and r.random()<.7 else r.choice(sc) if sc else 'g1'
            if v not in s.loops:
                q=r.random(); o.append(f'{ind}{v}{r.choice(["++","--"])};' if q<.15 else f'{ind}{v} {r.choice(["+=","-=","*=","|=","+="])} {s.num(1,sc)};' if q<.4 else f'{ind}{v} = {s.num(2,sc) if q<.95 else s.expr(2,sc)};')
        elif k<.46: o.append(f'{ind}{r.choice(["g1","g2"])} = {s.num(2,sc)};')
        elif k<.54: o.append(f'{ind}{s.obj()}.{r.choice("xyzwuv")} {r.choice(["=","=","="," +="])} {s.expr(2,sc)};')
        elif k<.6: o.append(f'{ind}{r.choice([f"arr[{s.num(1,sc)} & 15] = {s.num(2,sc)}",f"ds[{s.num(1,sc)} & 7] = {s.num(2,sc)}",f"if (arr.length < 40) arr.push({s.expr(1,sc)})","arr.pop()",f"map.set({s.num(1,sc)}, {s.expr(1,sc)})",'txt = txt.length > 60 ? "z" : txt + '+s.r.choice(['"q"','"\\u4321"','txt','g1'])])};')
        elif k<.68 and d>0:
            o.append(f'{ind}if ({s.expr(2,sc)}) {{'); s.body(d,sc,infun,ind)
            if r.random()<.5: o.append(f'{ind}}} else {{'); s.body(d,sc,infun,ind)
            o.append(ind+'}')
        elif k<.77 and d>0 and s.depth<2:
            v=s.name('i'); s.depth+=1; s.loops.add(v)
            if r.random()<.8: o.append(f'{ind}for (let {v} = 0; {v} < {r.choice([3,7,20,40])}; {v}++) {{'); s.nums.append(v)
            else: o.append(f'{ind}for (const {v} of {r.choice(["arr.slice(0, 9)","[1, 2, 3]","ds","gen(5)","[1.5, 2]"])}) {{'); s.nums.append(v)
            if r.random()<.3: o.append(f'{ind}  if ({s.expr(1,sc)}) {r.choice(["break","continue"])};')
            s.stmts(r.randint(1,4),d-1,sc+[v],infun,ind+'  '); s.nums.remove(v); o.append(ind+'}'); s.depth-=1
        elif k<.81 and d>0:
            e=s.name('e'); o.append(f'{ind}try {{'); s.body(d,sc,infun,ind)
            if r.random()<.4: o.append(f'{ind}  if ({s.expr(1,sc)}) throw {r.choice([s.expr(1,sc),"new Error(g1)"])};')
            q=r.random()
            if q<.85: o.append(f'{ind}}} catch ({e}) {{ out(say({e}));'); s.body(d,sc,infun,ind)
            if q>=.7: o.append(f'{ind}}} finally {{'); s.body(d,sc,False,ind)
            o.append(ind+'}')
        elif k<.83:
            v=s.name('s'); w=r.choice(['"ab"','"x"','"\\u1234"',v]); o.append(f'{ind}let {v} = {r.choice([chr(34)*2,chr(34)+"q"+chr(34)])};'); sc.append(v)
            o.append(f'{ind}for (let i = 0; i < {r.choice([5,9,30])}; i++) {{ {r.choice([f"{v} = {v} + {w}",f"{v} += {w}",f"g1 = {v}; {v} = {v} + {w}",f"{v} = {v} + {w} + {s.num(1,sc)}"])}; if ({v}.length > 200) break; }} out({v}.length + {v}.slice(-9));')
        elif k<.85: o.append(f'{ind}out({s.expr(2,sc)});')
        elif k<.9 and infun: o.append(f'{ind}if ({s.expr(2,sc)}) return {s.num(2,sc)};')
        elif k<.95 and d>0 and sc:
            f=s.name('c'); v=r.choice(sc)
            o.append(f'{ind}let {f} = {r.choice(["function (q) ","(q) => ","(q = 2) => "])}{{ {"" if v in s.loops else f"{v} = {v} + q; " if r.random()<.6 else ""}return {v}; }};'); s.nums.append(v)
            o.append(f'{ind}{r.choice(["g1 = ","",""])}{f}({s.num(1,sc)});')
            if r.random()<.3: o.append(f'{ind}h1 = {f};')
        else: o.append(f'{ind}{s.expr(3,sc)};')
    def simple(s): return s.r.choice(['g1','g2','1','null','o1.x','o2.y']+s.nums)
    def program(s):
        r=s.r; o=s.out; s.nums=[]; s.funs=[]; s.meth=s.sup=False; s.loops=set(); s.depth=0
        o.append('''let fuel = 250, lines = 0; function burn() { if (--fuel < 0) throw "no fuel"; }
function say(e) { return e instanceof Error ? e.name + ":" + e.message + "@" + String(e.stack).split("\\n").length : "threw " + typeof e; }
function out(x) { if (lines++ < 3000) { let t; try { t = typeof x === "object" && x !== null ? "obj " + Object.keys(x).join() : typeof x === "function" ? "fn" : Object.is(x, -0) ? "-0" : typeof x + String(x).slice(0, 60); } catch (e) { t = "?"; } console.log(t); } }
function* gen(n) { for (let i = 0; i < n; i++) yield i * 1.5; }
let g1 = 1, g2 = 2, o1, o2, o3, h1 = q => q, arr = [1, 2, 3, 4.5, 6], ds = new Float64Array(8); let txt = "abcd", map = new Map();''')
        for c in range(1,4):
            sup=c>1 and r.random()<.7; o.append(f'class K{c}{f" extends K{c-1}" if sup else ""} {{')
            o.append(f'  constructor(a) {{ {"super(a); " if sup else ""}this.x = a; '+('this.y = 1; this.z = 2;' if r.random()<.6 else 'this.z = a; this.y = 3;')+' }')
            if r.random()<.6: o.append('  get g() { return this.x; } set g(v) { this.y = v; }')
            for m in 'mk':
                o.append(f'  {m}(a) {{ burn(); let n = 1;'); s.meth=True; s.sup=sup; s.nums=['a','n']; s.depth=1
                f=s.funs; s.funs=[]; s.stmts(r.randint(1,3),1,['a','n'],True,'    '); o.append(f'    return {s.simple()};\n  }}'); s.funs=f; s.meth=s.sup=False; s.depth=0
            o.append('}')
        o.append('o1 = new K1(1); o2 = new K2(2); o3 = new K3(3);')
        for i in range(r.randint(1,4)):
            f=s.name('f'); a=r.randint(0,3); ps=[f'p{j}' for j in range(a)]
            o.append(f'function {f}({", ".join(ps)}) {{ burn();'); s.nums=list(ps); s.depth=1; s.stmts(r.randint(2,6),2,ps,True); o.append(f'  return {s.simple()};\n}}'); s.depth=0; s.nums=[]
            s.funs.append((f,a))
        o.append('for (let t = 0; t < 30; t++) { fuel = 250; try {')
        s.nums=['t']; s.loops.add('t'); s.depth=1; s.stmts(r.randint(3,7),2,['t'],False)
        o.append('  g1 = h1(1); if (g1 == null) g1 = 1; } catch (e) { out(say(e)); g1 = 3; if (typeof g2 !== "number") g2 = 2; } }')
        o.append('out(g1); out(g2); out(o1.x); out(o2.y); out(o3.z); out(arr.length); out(o1); out(ds[3]);'); return '\n'.join(o)
modes=[dict(zip(('QJS_JIT_USES','QJS_JIT_BETTER','QJS_JIT_WAIT'),m)) for m in (('0','1000000000'),('0','2','1'),('2','7','1'),('0','3'),('0','40','1'),('0','9'))]
def run(f,e):
    try: r=subprocess.run([QJS,'-d',f],capture_output=True,stdin=subprocess.DEVNULL,timeout=15,env=dict(os.environ,**e))
    except subprocess.TimeoutExpired: return ('timeout',)
    out,_,left=r.stdout.partition(b'QuickJS-ng memory usage')
    return (r.returncode,out,r.stderr,tuple(re.findall(rb'^(objects|strings|  properties) +(\d+)',left,re.M)))
def one(seed):
    f=f'{R}build/fuzz/{seed}.js'; open(f,'w').write(G(seed).program()); c=run(f,{'QJS_NO_JIT':'1'})
    if c[0]=='timeout' or len(c[1])>2_000_000: os.remove(f); return (seed,'skip',0)
    bad=[]
    for i,m in enumerate(modes):
        x=run(f,m)
        if x[:3]!=c[:3]: bad.append(i)
        elif x[3]!=c[3]: bad.append((i,'left',x[3],c[3]))
    if not bad: os.remove(f)
    return (seed,bad,c[0])
if __name__=='__main__':
    os.makedirs(R+'build/fuzz',exist_ok=True)
    with cf.ThreadPoolExecutor(int(os.environ.get('THREADS','6'))) as ex: rs=list(ex.map(one,range(int(sys.argv[1]),int(sys.argv[2]))))
    print(len(rs),'programs;',sum(x[1]=='skip' for x in rs),'skipped; ended',{k:sum(x[2]==k for x in rs) for k in {x[2] for x in rs}}); wrong=[x for x in rs if x[1] and x[1]!='skip']; print('BAD',wrong[:12]); sys.exit(1 if wrong else 0)
