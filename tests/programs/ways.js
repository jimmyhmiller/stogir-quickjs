function f(c, n) { let x; if (c) x = { k: 1 }; let s = 0; for (let i = 0; i < n; i++) { if (x) s += x.k; x = { k: i }; } return s; }
function g(c, n) { let x; if (c) x = 5; let s = ""; for (let i = 0; i < n; i++) { s += typeof x; x = i; } return s.length; }
function h(c, n) { let x = null; if (c) x = 2.5; let s = 0; for (let i = 0; i < n; i++) { s += x === null ? 100 : x; x = i + .5; } return s; }
function k(c, n) { let x; if (c) x = "ab"; let s = 0; for (const y of [1, 2, 3]) { s += x === undefined ? 1 : x.length; x = "q" + y; } return s; }
let t = 0; for (let i = 0; i < 60; i++) t += f(i % 3, 5) + g(i % 3, 4) + h(i % 3, 4) + k(i % 3); console.log(t);
