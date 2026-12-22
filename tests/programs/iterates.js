// for-of over arrays and others, left early in every way; push and pop.
function sum(a) { let t = 0; for (const x of a) t += x; return t; }
function brk(a) { let t = 0; for (const x of a) { if (x > 5) break; t += x; } return t; }
function ret(a) { for (const x of a) if (x > 3) return x; return -1; }
function nest(a) { let t = 0; for (const x of a) { for (const y of a) { if (y === x) continue; if (y > 6) break; t += y; } } return t; }
function out(a) { let t = 0; o: for (const x of a) for (const y of a) { if (x * y > 20) break o; if (y > 4) continue o; t += y; } return t; }
let log = []; class It { constructor(n) { this.n = n; this.i = 0; } [Symbol.iterator]() { return this; } next() { return { value: this.i++, done: this.i > this.n }; } return() { log.push("closed" + this.i); if (this.n === 13) throw new Error("in return"); return {}; } }
function thr(a) { let t = 0; try { for (const x of a) { if (x === 4) throw new Error("four"); t += x; } } catch (e) { return e.message + t; } return "ok" + t; }
function grow() { let a = [1, 2, 3], t = 0; for (const x of a) { if (a.length < 9) a.push(x * 2); t += x; } return t; }
function shrink() { let a = [1, 2, 3, 4, 5, 6], t = 0; for (const x of a) { a.pop(); t += x; } return t; }
function long() { let a = [1, 2]; a.length = 4; let t = ""; for (const x of a) t += x; return t; }
function holes() { let a = [1, , 3], t = ""; for (const x of a) t += x; return t; }
function* gen(n) { try { for (let i = 0; i < n; i++) yield i; } finally { log.push("fin"); } }
function ends(a) { for (const [k, v] of a.entries()) if (k > 2) return v; for (const k of a.keys()) if (k) return k; }
function stack(n) { let s = [], t = 0; for (let i = 0; i < n; i++) { s.push(i, i); s.push({ i }); s.push("s" + i); if (i % 3 === 0) { t += s.pop().length; t += s.pop().i; } } while (s.length) { let x = s.pop(); t += typeof x === "number" ? x : 1; } return t + String(s.pop()); }
class Sub extends Array { push(x) { return super.push(x + 1); } } function sub() { let s = new Sub(); for (let i = 0; i < 5; i++) s.push(i); return s.join() + s.pop(); }
function frozen() { let a = Object.freeze([1]); try { a.push(2); } catch (e) { return e.constructor.name; } } function noext() { let a = [1]; Object.preventExtensions(a); try { a.push(2); } catch (e) { return e.constructor.name + a.pop(); } }
let a = [1, 2, 3, 4, 5, 6, 7, 8], r; const all = () => [sum(a), brk(a), ret(a), nest(a), out(a), thr(a), thr([1, 2]), sum(new It(5)), brk(new It(9)), ret(new It(9)), thr(new It(9)), thr(new It(3)), sum(gen(4)), brk(gen(9)), sum("123"), sum(new Set(a)), sum(new Uint8Array(a)), grow(), shrink(), long(), holes(), ends(a), ends([1, 2]), stack(9), sub(), frozen(), noext()].join();
for (let i = 0; i < 200; i++) { r = all(); try { brk(new It(13)); } catch (e) { r += e.message; } } console.log(r, log.length, log.slice(-4).join());
const next = Object.getPrototypeOf([][Symbol.iterator]()).next; Object.getPrototypeOf([][Symbol.iterator]()).next = function () { let x = next.call(this); if (!x.done) x.value *= 2; return x; }; console.log(sum(a), brk(a)); Object.getPrototypeOf([][Symbol.iterator]()).next = next;
Object.defineProperty(Array.prototype, 8, { set(v) { console.log("set", v); }, configurable: true }); { let q = [1, 2, 3, 4, 5, 6, 7, 8]; stack(3); q.push(9); console.log(q.length); }
