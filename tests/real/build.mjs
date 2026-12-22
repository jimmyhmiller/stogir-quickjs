// Each program in work/ with its library in one file, for engines without `require`.
import { build } from 'esbuild'; import fs from 'fs';
const read = p => fs.readFileSync(p, 'utf8'), here = new URL('.', import.meta.url).pathname, out = process.argv[2];
const src = read(here + 'data/code.js'), data = { src, md: read(here + 'data/text.md'), css: read(here + 'data/style.css'), jsx: read(here + 'data/view.jsx'), tsrc: read(here + 'data/code.ts') };
const names = process.argv.slice(3).length ? process.argv.slice(3) : fs.readdirSync(here + 'work').map(f => f.replace('.js', ''));
await Promise.all(names.map(async n => { try {
  const code = read(here + `work/${n}.js`), used = Object.keys(data).filter(k => new RegExp(`\\b${k}\\b`).test(code));
  const entry = `import run from './work/${n}.js'; (async () => { const T = globalThis.TIMES || 1; let r; for (let i = 0; i < T; i++) r = await run(); console.log(String(r)); })().catch(e => { console.log('FAILED ' + e + '\\n' + e.stack); });`;
  await build({ stdin: { contents: entry, resolveDir: here }, bundle: true, format: 'iife', platform: 'browser', mainFields: ['module', 'main'], conditions: ['production'], external: ['stream'], define: { 'process.env.NODE_ENV': '"production"' }, outfile: `${out}/${n}.js`, logLevel: 'silent',
    banner: { js: read(here + 'setup.js') + used.map(k => `globalThis.${k} = ${JSON.stringify(data[k])};`).join('\n') } });
} catch (e) { console.log(n, 'not bundled:', String(e.message).split('\n').slice(0, 3).join(' ')); } }));
