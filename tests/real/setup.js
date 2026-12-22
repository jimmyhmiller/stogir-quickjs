// What a browser or Node has and QuickJS does not, as little as the libraries need to load. All engines get the same.
globalThis.process ??= { env: { NODE_ENV: 'production' }, argv: [], platform: 'none', browser: true, cwd: () => '/', nextTick: (f, ...a) => Promise.resolve().then(() => f(...a)), versions: {} };
globalThis.global ??= globalThis; globalThis.self ??= globalThis; globalThis.setTimeout ??= (f) => { Promise.resolve().then(f); return 0; }; globalThis.clearTimeout ??= () => {};
globalThis.TextEncoder ??= class { encode(s) { const u = unescape(encodeURIComponent(s)), a = new Uint8Array(u.length); for (let i = 0; i < u.length; i++) a[i] = u.charCodeAt(i); return a; } };
globalThis.MessageChannel = class { constructor() { this.port1 = {}; this.port2 = { postMessage: () => Promise.resolve().then(() => this.port1.onmessage?.()) }; } };
globalThis.require ??= n => { throw new Error('no module ' + n); };
globalThis.hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) | 0; return s.length + ':' + h; };
