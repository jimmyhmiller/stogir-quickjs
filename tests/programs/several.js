class S { constructor(k) { this.k = k; } area() { return 0; } twice() { return 2 * this.area(); } }
class Q extends S { area() { return this.k * this.k; } } class D extends S { area() { return this.k + .5; } } class L extends S { twice() { return "l"; } }
class E2 extends S { twice() { if (this.k % 50 === 49) throw new Error("t" + this.k); return this.k; } }
class M1 extends S { twice() { return 1; } } class M2 extends S { twice() { return 2; } } class M3 extends S { twice() { return this; } }
let all = []; for (let i = 0; i < 200; i++) all.push(new [Q, D, L, E2][i % 4](i)); for (let i = 0; i < 30; i++) all.push(new [M1, M2, M3, Q][i % 4](i));
let s = 0, c = 0, t = "";
for (let r = 0; r < 4; r++) for (let i = 0; i < (r < 2 ? 200 : 230); i++) { try { let v = all[i].twice(); if (typeof v === "number") s += v; else if (typeof v === "object") s += v.k; else t += v; } catch (e) { c += e.message.length; } }
console.log(s, c, t.length);
function mk(i) { return i % 3 === 0 ? class { constructor(a) { this.a = a; } } : i % 3 === 1 ? function (a, b) { this.b = a; this.c = b; } : function (a) { return { z: a }; }; }
let ks = [mk(0), mk(1), mk(2)], o = []; for (let i = 0; i < 90; i++) { let x = new ks[i % 3](i, "q" + i); if (i > 84) o.push(JSON.stringify(x)); } console.log(o.join());
let fs = [(a, b) => a + b, (a) => a, function (a, b, c, d) { return d === undefined ? b : d; }, Math.max, x => { let y = x; for (let i = 0; i < 2; i++) y += i; return y; }];
let u = 0; for (let i = 0; i < 300; i++) u += fs[i < 100 ? i & 1 : i % 5](i, 3, 9); console.log(u);
function comp(f, g) { return x => f(g(x)); } let inc = x => x + 1; let f = inc; for (let i = 0; i < 7; i++) f = comp(f, i & 1 ? inc : x => x * 2); let w = 0; for (let i = 0; i < 100; i++) w += f(i); console.log(w);
