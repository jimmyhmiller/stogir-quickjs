// Instructions that are done as the interpreter does them.
function pat({ x, y = 2, ...rest }, [a, , b = 3, ...c]) { return x + y + Object.keys(rest).join() + a + b + c.length; }
function spread(a, b) { return [...a, 0, ...b].length + Math.max(...a) + pat({ ...{ x: 1 }, z: 3 }, [1, 2]); }
class P { #x = 1; #m() { return this.#x * 2; } static has(o) { return #x in o; } inc() { this.#x += 1; return this.#m(); } get x() { return this.#x; } set x(v) { this.#x = v; } static bad() { return ({}).y ?? P.prototype.inc.call({}); } }
class Q extends P { inc() { return super["inc"]() + 1; } ["com" + "puted"]() { return 7; } }
function lit(k) { const o = { [k]: 1, m() { return this[k]; }, get g() { return 5; }, set g(v) { this.h = v; }, ["f" + k]: () => 3, async: function () {} }; o.g = 4; delete o[k]; return o.m() + "" + o.g + o.h + o["f" + k].name + o.async.name + Object.keys(o); }
function thr(i) { try { if (i % 2) throw new Error("odd" + i); if (i % 3 == 0) throw i; return i; } catch (e) { return e instanceof Error ? e.message : e; } finally { i++; } }
function deep(i) { if (i > 5) throw new RangeError("deep"); return deep(i + 1); }
function re(s) { return /b+/g.exec(s)[0] + s.replace(/a/g, "c"); }
function key() { let n = 0; const o = { a: 1 }, k = { toString() { n++; return "a"; } }; o[k] += 1; o[k]++; return o.a + "," + n; }
function big(n) { return (n * 3n) + 5n; }
function proto() { const o = { __proto__: { q: 9 } }; return o.q; }
const err = f => { try { return f(); } catch (e) { return e.constructor.name + ":" + e.message; } }, p = new P(), q = new Q(); let r = [];
for (let i = 0; i < 300; i++) r = [spread([1, 2, 3], [4, 5]), pat({ x: 1, w: 2, v: 3 }, "abcdef"), P.has(p), P.has({}), p.inc(), q.inc(), q.computed(), q.x = i, q.x, lit("k"), thr(i), err(() => deep(0)), err(() => P.bad()), err(() => { const { z } = null; }), err(() => { const [z] = 5; }), err(() => { "use strict"; delete Object.freeze([1])[0]; }), re("aabbb"), key(), String(big(4n)), proto(), err(() => { null[{ toString() { throw 1; } }] = 1; }), (() => { const { length } = "four"; return length; })()];
console.log(r.join("|")); try { deep(3); } catch (e) { console.log(e.stack.replace(/[^\n]*\//g, "")); }
