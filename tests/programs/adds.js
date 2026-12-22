class P { constructor(x, y) { this.x = x; this.y = y; } sum() { return this.x + this.y; } }
class Many { constructor(i) { this.a = i; this.b = i; this.c = i; this.d = i; this.e = i; this.f = "s" + i; } }
function Old(x) { this.x = x; if (x % 7 === 3) return { x: -1 }; }
function make(i) { let o = {}; o.p = i; o.q = [i]; return o; }
let s = 0, m, l;
for (let i = 0; i < 400; i++) { let p = new P(i, 2); s += p.sum(); m = new Many(i); s += m.d + m.f.length; s += new Old(i).x; l = make(i); s += l.p + l.q[0]; }
console.log(s, JSON.stringify(m), JSON.stringify(l));
Object.defineProperty(P.prototype, "y", { set(v) { this.z = v; }, get() { return 100; }, configurable: true });
for (let i = 0; i < 50; i++) { let p = new P(i, 2); s += p.sum(); } console.log(s, JSON.stringify(new P(1, 2)));
let frozen = Object.freeze({}); let bad = 0;
function add(o, v) { "use strict"; o.w = v; return o.w; }
for (let i = 0; i < 50; i++) { try { s += add(i % 10 === 9 ? frozen : {}, i); } catch (e) { bad++; } } console.log(s, bad);
