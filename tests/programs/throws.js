function deep(x) { if (x > 40) throw new Error("at " + x); return x + 1; }
function mid(o, x) { let t = { v: x }; return deep(t.v) + o.k; }
function outer(o, x) { try { return mid(o, x) * 2; } catch (e) { return e.message.length + (e.stack.split("\n").length); } }
let s = 0; for (let i = 0; i < 60; i++) s += outer({ k: i }, i);
console.log(s);
function show() { return new Error("e").stack; }
function a1(x) { return show(x); } function a2(x) { let r = a1(x); return r; }
let r; for (let i = 0; i < 20; i++) r = a2(i); console.log(r);
