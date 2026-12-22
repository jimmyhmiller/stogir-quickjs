// Objects and functions made again and again at the same place.
function lit(i) { let o = { x: i, y: i + 1, z: "s" + i }; return o.x + o.y + o.z.length; }
function dup(i) { let o = { a: 1, a: i, ["b" + (i & 1)]: 2, 5: 3 }; return o.a + JSON.stringify(o).length; }
function proto(i) { let o = { __proto__: { q: i }, r: 1, get g() { return this.q; } }; return o.q + o.g; }
class Fields { p = 1; q = this.p + 1; #h = 3; static s = 9; h() { return this.#h + this.q; } }
class Sealed extends (function (o) { return o; }) { f = 1; constructor(o) { super(o); } }
function named() { let f = function () {}, g = () => 1, h = function inner(a, b, c = 1) { return inner.length; }, k = async () => {}, l = function* () { yield 1; };
  return [f.name, f.length, g.name, "prototype" in f, "prototype" in g, h.name, h.length, h(), k.name, "prototype" in l, Object.getOwnPropertyNames(f).join(), Object.getOwnPropertyNames(h).join()].join("|"); }
function protos() { function F() { this.v = 1; } F.prototype.m = function () { return this.v; }; let a = new F(); return a.m() + (F.prototype.constructor === F ? 1 : 0) + (a instanceof F ? 1 : 0); }
function caps(n) { let a = []; for (let i = 0; i < n; i++) { let j = i * 2; a.push(() => j++ + i); } return a.map(f => f() + f()).join(); }
function del(i) { let f = function (a) {}; delete f.name; f.length2 = i; return Object.getOwnPropertyNames(f).join(); }
let t = 0, last; for (let i = 0; i < 300; i++) { t += lit(i) + dup(i) + proto(i) + new Fields().h() + protos(); last = [named(), caps(4), del(i)]; }
console.log(t, last.join("\n"));
let bad = 0; for (let i = 0; i < 50; i++) { try { new Sealed(i % 10 === 9 ? Object.freeze({}) : {}); } catch (e) { bad++; } } console.log(bad);
Object.defineProperty(Object.prototype, "y", { set(v) { throw new Error("set"); }, configurable: true }); console.log(lit(3)); delete Object.prototype.y;
