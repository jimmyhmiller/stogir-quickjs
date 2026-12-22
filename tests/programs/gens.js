function* g(n) { for (let i = 0; i < n; i++) { let k = yield i * 2; if (k) i += k; } return 7; }
let s = 0; for (let j = 0; j < 40; j++) { for (let v of g(20)) s += v; let it = g(9); it.next(); s += it.next(3).value; }
async function f(x) { let t = 0; for (let i = 0; i < 10; i++) t += await (x + i); return t; }
async function main() { let t = 0; for (let i = 0; i < 30; i++) t += await f(i); try { await (async () => { throw new TypeError("q"); })(); } catch (e) { t += e.message; } console.log(t); }
console.log(s); main();
