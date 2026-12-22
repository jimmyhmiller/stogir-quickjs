// Strings joined where the variable they come from gets the result, and where someone else has them too.
function rep(s, n) { let r = ""; for (let i = 0; i < n; i++) r = r + s; return r; }
function add(s, n) { let r = ""; for (let i = 0; i < n; i++) r += s; return r; }
function kept(s, n) { let r = "k", all = []; for (let i = 0; i < n; i++) { all.push(r); r = r + s; } return all.join() + r; }
function twice(n) { let r = "ab"; for (let i = 0; i < n; i++) r = r + r; return r; }
function twice2(n) { let r = "ab"; for (let i = 0; i < n; i++) r += r; return r; }
function other(s, n) { let r = "x", q = ""; for (let i = 0; i < n; i++) { q = r; r = r + s; q = q + "!"; } return r + q; }
function three(a, b, n) { let r = ""; for (let i = 0; i < n; i++) r = r + a + b; return r; }
function mixed(n) { let r = ""; for (let i = 0; i < n; i++) r = r + (i % 50 === 49 ? i : "s"); return r; }
function wide(n) { let r = "a"; for (let i = 0; i < n; i++) r = r + (i > n / 2 ? "\u1234" : "b"); return r; }
function arg(r, n) { for (let i = 0; i < n; i++) r = r + "z"; return r; }
function both(n) { let r = "q", t = ""; for (let i = 0; i < n; i++) { t = (r = r + "1") + r; } return t + r; }
function name(n) { let r = "to", o = { toString1: 7 }; for (let i = 0; i < n; i++) { r = "to"; r = r + "Str"; r = r + "ing1"; if (o[r] !== 7) return "bad"; r = r + "2"; if (o[r] !== undefined) return "bad2"; } return r; }
function thrower(n) { let r = "e"; try { for (let i = 0; i < n; i++) { r = r + "f"; if (i === n - 1) null.x; } } catch (e) { r = r + "caught"; } return r; }
let h = 0; function sum(s) { for (let i = 0; i < s.length; i += 7) h = (h * 31 + s.charCodeAt(i)) | 0; h = (h * 31 + s.length) | 0; }
let c = "abc", hold = c;
for (let k = 0; k < 60; k++) for (const s of [rep("ab", 20), add("abc", 21), kept("d", 12), twice(8), twice2(8), other("yy", 13), three("a", "bc", 14), mixed(120), wide(40), arg(c, 30), both(12), name(4), thrower(15)]) { sum(s); if (k === 59) console.log(s.slice(0, 90), s.length); }
sum(rep("0123456789", 3000)); sum(add("0123456789", 3000)); sum(twice(16)); console.log(h, c, hold);
