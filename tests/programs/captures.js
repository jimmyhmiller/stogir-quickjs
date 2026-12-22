// Functions whose variables closures have, and those that look at how they were called.
function counter(n) { let c = n; const inc = () => ++c, get = () => c; inc(); return { inc, get }; }
function loops(n) { const fs = []; for (let i = 0; i < n; i++) { let j = i * 2; fs.push(() => i + j++); } return fs.map(f => f() + f()).join(); }
function argsum() { let t = 0; for (let i = 0; i < arguments.length; i++) t += arguments[i]; return t; }
function sloppy(a, b) { arguments[0] = 9; b = 7; return a + "," + arguments[1] + "," + arguments.length; }
function rest(a, ...r) { return a + r.length + (r[1] ?? 0); }
function both(a, b = 2, ...r) { const f = () => a + b + r.length; a++; return f(); }
function early(x) { const f = () => x; if (x > 3) return f; x += 1; try { if (x === 2) throw f; } catch (e) { x = 50; return e; } return f; }
function thrower(x) { let y = x; const f = () => y; y++; if (x % 5 === 0) throw f; return f; }
function Nt() { this.t = new.target === Nt; const me = this; this.get = () => me.t; } function nt() { return new.target; }
function rec(n) { let m = n; const g = () => m; if (n > 0) { const r = rec(n - 1); m += r(); } return g; }
function outer(k) { let s = 0; function add(x) { s += x; return add; } for (let i = 0; i < k; i++) add(i); return s; }
function gen(n) { let c = 0; function* g() { while (c < n) yield c++; } return [...g()].length + c; }
let r; for (let i = 0; i < 400; i++) { const c = counter(i); c.inc(); let t; try { t = thrower(i)(); } catch (f) { t = "T" + f(); }
  r = [c.get(), loops(4), argsum(), argsum(1, i, 3), sloppy(1), sloppy(1, 2, 3), rest(1), rest(1, 2, i), both(1), both(i, 1, 2, 3), early(i % 6)(), t, new Nt().get(), typeof nt(), rec(5)(), outer(i % 7), gen(3)]; }
console.log(r.join("|")); console.log([1, 2, 3].map(argsum).join(), Math.max.apply(null, [1, 5]), argsum.call(null, 4, 5), rest.apply(null, [1, 2, 3, 4]));
