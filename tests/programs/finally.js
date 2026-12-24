// finally: gone to from its end, from returns, breaks, continues and throws, inside one another and in loops.
const log = []; const say = x => { if (log.length < 4000) log.push(x); return x; };
function plain(n) { let t = 0; for (let i = 0; i < n; i++) { try { t += i; } finally { t += 100; } } return t; }
function returns(x) { try { if (x & 1) return say("odd"); if (x & 2) return say("two"); say("none"); } finally { say("f" + x); } return "end"; }
function overrides(x) { try { return x; } finally { if (x > 3) return -x; } }
function loops(n) { let s = ""; outer: for (let i = 0; i < n; i++) { for (let j = 0; j < 4; j++) { try { if (j === 1) continue; if (j === 2 && i & 1) continue outer; if (i === 5) break outer; s += j; } finally { s += "."; } } s += "|"; } return s; }
function nested(x) { let s = ""; try { try { s += "a"; if (x === 1) throw new Error("one"); if (x === 2) return s + "r"; } finally { s += "b"; if (x === 3) throw new Error("three"); } s += "c"; } catch (e) { s += e.message; } finally { s += "d"; say(s); } return s; }
function throws(x) { try { if (x % 3 === 0) throw x; return typeof x; } catch (e) { return "caught " + e; } finally { say(typeof say === "function" ? 1 : 0); } }
function closes(n) { let r = 0; const it = { [Symbol.iterator]() { let i = 0; return { next: () => ({ value: i, done: i++ > 5 }), return() { r += 1000; return {}; } }; } }; for (const x of it) { if (x === n) break; r += x; } return r; }
function kinds(x) { return (typeof x === "function" ? "f" : "-") + (typeof x === "undefined" ? "u" : "-") + (typeof x !== "function" ? "F" : "-") + (typeof x !== "undefined" ? "U" : "-") + (x === undefined) + (x == null); }
function inside(n) { let t = 0; for (let i = 0; i < 3; i++) { try { if (i === 1) continue; t++; } finally { for (let j = 0; j < n; j++) { t += j; try { if (j === 7) break; } finally { for (const q of [1, 2]) t += q; } } } } return t; }
let r; for (let k = 0; k < 300; k++) r = [inside(k % 40), plain(k % 9), returns(k & 3), overrides(k % 7), loops(7), nested(k % 4), throws(k), closes(k % 8), kinds(k), kinds(kinds), kinds(undefined), kinds(null), kinds({}), kinds(class {})];
console.log(r.join("\n")); console.log(log.length, log.slice(-60).join());
