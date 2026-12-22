function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
function deep(n) { return n === 0 ? 0 : 1 + deep(n - 1); }
function forever(n) { return forever(n + 1) + 1; }
function late(o, a, b, c) { let t = 0; for (let i = 0; i < 3; i++) t += (a || 1) * i; try { if (o.bad) throw new Error("bad" + a); } catch (e) { return e.message; } return t + (b === undefined ? 1 : b) + (c ? c.q : 0); }
function Node(v, l) { this.v = v; this.l = l; for (let i = 0; i < 2; i++) this["k" + i] = i; if (v % 13 === 5) return { v: -v, l }; }
class T { constructor(a) { this.a = a; for (let i = 0; i < 3; i++) this.a += i; } up(x) { let r = this; for (let i = 0; i < 2; i++) r = r.a > 50 ? r : new T(r.a + x); return r; } }
function thrower(i) { for (let k = 0; k < 2; k++) if (i % 9 === 8) null.x; return i; }
let out = [fib(20), deep(500)];
for (let i = 0; i < 3; i++) try { forever(0); } catch (e) { out.push(e.name); }
for (let i = 0; i < 80; i++) { let r = late({ bad: i % 11 === 10 }, i, i % 3 ? undefined : "z" + i, i % 5 ? { q: i } : null); if (i % 10 === 0) out.push(r); late({}, i); late({}, 1, 2, null, { extra: i }); }
let l = null; for (let i = 0; i < 80; i++) l = new Node(i, l); let s = 0; for (let p = l; p; p = p.l) s += p.v + (p.k1 || 0); out.push(s);
let u = 0; for (let i = 0; i < 80; i++) u += new T(i).up(3).a; out.push(u);
let e = 0; for (let i = 0; i < 80; i++) try { e += thrower(i); } catch (x) { e += x.stack.split("\n").length * 1000; } out.push(e);
let who = fib; for (let i = 0; i < 40; i++) { if (i === 30) who = x => "other" + x; if (i % 9 === 0) out.push(who(i % 8)); }
console.log(out.join());
