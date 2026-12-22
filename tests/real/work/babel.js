import * as M from '@babel/standalone'; const B = M.transform ? M : M.default; export default () => hash(B.transform(jsx, { presets: ['env', 'react'] }).code);
