import postcss from 'postcss'; export default () => { const r = postcss.parse(css); let n = 0; r.walkDecls(d => { n++; if (d.prop == 'color') d.value = 'red'; }); return n + hash(r.toString()); }
