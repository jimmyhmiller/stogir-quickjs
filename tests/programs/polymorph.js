function inc(x) { return x + 1; } function twice(h, x) { return h(h(x)); }
let hs = [inc, x => x * 2, x => x + "a", Math.abs, inc.bind(null)];
let out = []; for (let i = 0; i < 300; i++) { let v = twice(hs[i < 100 ? 0 : i % 5], i & 15); if (i % 37 === 0) out.push(v); }
function few(a, b, c) { return "" + a + b + c; } function call(i) { return i & 1 ? few(i) : few(i, 2, 3, 4); }
for (let i = 0; i < 40; i++) out.push(call(i)); console.log(out.join());
function big(x) { let y = x * 1e9; return y; } let q = 0; for (let i = 0; i < 90; i++) q += big(i < 50 ? 1 : i % 3 ? 2.5 : "3"); console.log(q);
