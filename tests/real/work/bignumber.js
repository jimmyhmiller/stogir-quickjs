import B from 'bignumber.js'; export default () => { let f = new B(1); for (let i = 1; i < 90; i++) f = f.times(i); return f.toFixed() + new B(1).div(7).toString(16) + new B(2).sqrt(); }
