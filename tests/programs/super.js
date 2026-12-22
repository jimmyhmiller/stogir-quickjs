class A { constructor(k) { this.k = k; } area(x) { return x + this.k; } get w() { return this.k * 2; } static make(k) { return new this(k); } name() { return "A"; } }
class B extends A { area(x) { return super.area(x) * 2; } get w() { return super.w + 1; } static make(k) { return super.make(k + 1); } name() { return super.name() + "B"; } }
class C extends B { constructor(k, m) { super(k); this.m = m; } area(x) { let r = super.area(x) + super["area"](1); return r; } name() { return super.name() + super.nothing + "C"; } }
let o = { __proto__: { hi() { return "hi" + this.n; } }, n: 5, hi() { return super.hi() + "!"; } };
let s = 0, t = ""; for (let i = 0; i < 200; i++) { let b = B.make(i), c = new C(i, 2); s += b.area(1) + c.area(2) + b.w + c.m; if (i % 60 === 0) t += c.name() + o.hi() + b.name(); }
console.log(s, t);
B.prototype.name = function () { return "changed"; }; Object.setPrototypeOf(C.prototype, { area() { return 1000; }, name() { return "other"; } });
for (let i = 0; i < 100; i++) { let c = new C(i, 2); s += c.area(2); if (i % 50 === 0) t += c.name(); } console.log(s, t);
