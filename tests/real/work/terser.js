import { minify_sync } from 'terser'; export default () => hash(minify_sync(src.slice(0, src.indexOf('// CUT'))).code);
