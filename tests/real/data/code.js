function work0(list, opts = {}) {
  const seen = new Map(); let total = 0;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${0}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x0f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 0 };
}
function work1(list, opts = {}) {
  const seen = new Map(); let total = 1;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${1}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x1f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 1 };
}
function work2(list, opts = {}) {
  const seen = new Map(); let total = 2;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${2}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x2f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 2 };
}
function work3(list, opts = {}) {
  const seen = new Map(); let total = 3;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${3}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x3f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 3 };
}
function work4(list, opts = {}) {
  const seen = new Map(); let total = 4;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${4}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x4f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 4 };
}
function work5(list, opts = {}) {
  const seen = new Map(); let total = 5;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${5}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x5f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 5 };
}
function work6(list, opts = {}) {
  const seen = new Map(); let total = 6;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${6}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x6f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 6 };
}
function work7(list, opts = {}) {
  const seen = new Map(); let total = 7;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${7}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x7f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 7 };
}
function work8(list, opts = {}) {
  const seen = new Map(); let total = 8;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${8}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x8f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 8 };
}
function work9(list, opts = {}) {
  const seen = new Map(); let total = 9;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${9}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x9f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 9 };
}
function work10(list, opts = {}) {
  const seen = new Map(); let total = 10;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${10}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0xaf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 10 };
}
function work11(list, opts = {}) {
  const seen = new Map(); let total = 11;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${11}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0xbf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 11 };
}
function work12(list, opts = {}) {
  const seen = new Map(); let total = 12;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${12}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0xcf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 12 };
}
function work13(list, opts = {}) {
  const seen = new Map(); let total = 13;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${13}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0xdf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 13 };
}
function work14(list, opts = {}) {
  const seen = new Map(); let total = 14;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${14}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0xef; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 14 };
}
function work15(list, opts = {}) {
  const seen = new Map(); let total = 15;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${15}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0xff; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 15 };
}
function work16(list, opts = {}) {
  const seen = new Map(); let total = 16;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${16}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x10f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 16 };
}
function work17(list, opts = {}) {
  const seen = new Map(); let total = 17;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${17}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x11f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 17 };
}
function work18(list, opts = {}) {
  const seen = new Map(); let total = 18;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${18}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x12f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 18 };
}
function work19(list, opts = {}) {
  const seen = new Map(); let total = 19;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${19}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x13f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 19 };
}
function work20(list, opts = {}) {
  const seen = new Map(); let total = 20;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${20}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x14f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 20 };
}
function work21(list, opts = {}) {
  const seen = new Map(); let total = 21;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${21}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x15f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 21 };
}
function work22(list, opts = {}) {
  const seen = new Map(); let total = 22;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${22}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x16f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 22 };
}
function work23(list, opts = {}) {
  const seen = new Map(); let total = 23;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${23}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x17f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 23 };
}
function work24(list, opts = {}) {
  const seen = new Map(); let total = 24;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${24}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x18f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 24 };
}
// CUT
function work25(list, opts = {}) {
  const seen = new Map(); let total = 25;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${25}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x19f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 25 };
}
function work26(list, opts = {}) {
  const seen = new Map(); let total = 26;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${26}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x1af; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 26 };
}
function work27(list, opts = {}) {
  const seen = new Map(); let total = 27;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${27}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x1bf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 27 };
}
function work28(list, opts = {}) {
  const seen = new Map(); let total = 28;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${28}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x1cf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 28 };
}
function work29(list, opts = {}) {
  const seen = new Map(); let total = 29;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${29}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x1df; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 29 };
}
function work30(list, opts = {}) {
  const seen = new Map(); let total = 30;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${30}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x1ef; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 30 };
}
function work31(list, opts = {}) {
  const seen = new Map(); let total = 31;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${31}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x1ff; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 31 };
}
function work32(list, opts = {}) {
  const seen = new Map(); let total = 32;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${32}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x20f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 32 };
}
function work33(list, opts = {}) {
  const seen = new Map(); let total = 33;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${33}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x21f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 33 };
}
function work34(list, opts = {}) {
  const seen = new Map(); let total = 34;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${34}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x22f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 34 };
}
function work35(list, opts = {}) {
  const seen = new Map(); let total = 35;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${35}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x23f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 35 };
}
function work36(list, opts = {}) {
  const seen = new Map(); let total = 36;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${36}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x24f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 36 };
}
function work37(list, opts = {}) {
  const seen = new Map(); let total = 37;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${37}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x25f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 37 };
}
function work38(list, opts = {}) {
  const seen = new Map(); let total = 38;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${38}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x26f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 38 };
}
function work39(list, opts = {}) {
  const seen = new Map(); let total = 39;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${39}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x27f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 39 };
}
function work40(list, opts = {}) {
  const seen = new Map(); let total = 40;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${40}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x28f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 40 };
}
function work41(list, opts = {}) {
  const seen = new Map(); let total = 41;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${41}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x29f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 41 };
}
function work42(list, opts = {}) {
  const seen = new Map(); let total = 42;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${42}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x2af; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 42 };
}
function work43(list, opts = {}) {
  const seen = new Map(); let total = 43;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${43}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x2bf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 43 };
}
function work44(list, opts = {}) {
  const seen = new Map(); let total = 44;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${44}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x2cf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 44 };
}
function work45(list, opts = {}) {
  const seen = new Map(); let total = 45;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${45}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x2df; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 45 };
}
function work46(list, opts = {}) {
  const seen = new Map(); let total = 46;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${46}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x2ef; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 46 };
}
function work47(list, opts = {}) {
  const seen = new Map(); let total = 47;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${47}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x2ff; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 47 };
}
function work48(list, opts = {}) {
  const seen = new Map(); let total = 48;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${48}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x30f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 48 };
}
function work49(list, opts = {}) {
  const seen = new Map(); let total = 49;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${49}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x31f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 49 };
}
function work50(list, opts = {}) {
  const seen = new Map(); let total = 50;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${50}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x32f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 50 };
}
function work51(list, opts = {}) {
  const seen = new Map(); let total = 51;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${51}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x33f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 51 };
}
function work52(list, opts = {}) {
  const seen = new Map(); let total = 52;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${52}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x34f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 52 };
}
function work53(list, opts = {}) {
  const seen = new Map(); let total = 53;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${53}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x35f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 53 };
}
function work54(list, opts = {}) {
  const seen = new Map(); let total = 54;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${54}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x36f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 54 };
}
function work55(list, opts = {}) {
  const seen = new Map(); let total = 55;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${55}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x37f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 55 };
}
function work56(list, opts = {}) {
  const seen = new Map(); let total = 56;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${56}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x38f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 56 };
}
function work57(list, opts = {}) {
  const seen = new Map(); let total = 57;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${57}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x39f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 57 };
}
function work58(list, opts = {}) {
  const seen = new Map(); let total = 58;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${58}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x3af; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 58 };
}
function work59(list, opts = {}) {
  const seen = new Map(); let total = 59;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${59}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x3bf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 59 };
}
function work60(list, opts = {}) {
  const seen = new Map(); let total = 60;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${60}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x3cf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 60 };
}
function work61(list, opts = {}) {
  const seen = new Map(); let total = 61;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${61}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x3df; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 61 };
}
function work62(list, opts = {}) {
  const seen = new Map(); let total = 62;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${62}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x3ef; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 62 };
}
function work63(list, opts = {}) {
  const seen = new Map(); let total = 63;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${63}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x3ff; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 63 };
}
function work64(list, opts = {}) {
  const seen = new Map(); let total = 64;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${64}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x40f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 64 };
}
function work65(list, opts = {}) {
  const seen = new Map(); let total = 65;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${65}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x41f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 65 };
}
function work66(list, opts = {}) {
  const seen = new Map(); let total = 66;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${66}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x42f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 66 };
}
function work67(list, opts = {}) {
  const seen = new Map(); let total = 67;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${67}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x43f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 67 };
}
function work68(list, opts = {}) {
  const seen = new Map(); let total = 68;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${68}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x44f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 68 };
}
function work69(list, opts = {}) {
  const seen = new Map(); let total = 69;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${69}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x45f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 69 };
}
function work70(list, opts = {}) {
  const seen = new Map(); let total = 70;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${70}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x46f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 70 };
}
function work71(list, opts = {}) {
  const seen = new Map(); let total = 71;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${71}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x47f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 71 };
}
function work72(list, opts = {}) {
  const seen = new Map(); let total = 72;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${72}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x48f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 72 };
}
function work73(list, opts = {}) {
  const seen = new Map(); let total = 73;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${73}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 3; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x49f; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 73 };
}
function work74(list, opts = {}) {
  const seen = new Map(); let total = 74;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${74}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 4; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x4af; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 74 };
}
function work75(list, opts = {}) {
  const seen = new Map(); let total = 75;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${75}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 5; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x4bf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 75 };
}
function work76(list, opts = {}) {
  const seen = new Map(); let total = 76;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${76}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 6; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x4cf; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 76 };
}
function work77(list, opts = {}) {
  const seen = new Map(); let total = 77;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${77}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 0; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x4df; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 77 };
}
function work78(list, opts = {}) {
  const seen = new Map(); let total = 78;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${78}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 1; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x4ef; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 78 };
}
function work79(list, opts = {}) {
  const seen = new Map(); let total = 79;
  for (const item of list) { if (!item) continue; const key = `${item.name}-${79}`; seen.set(key, (seen.get(key) || 0) + 1); total += item.value ?? 2; }
  switch (total % 3) { case 0: total <<= 1; break; case 1: total = -total; default: total ^= 0x4ff; }
  try { if (opts.strict && total < 0) throw new Error("negative: " + total); } catch (e) { total = 0; } finally { opts.done = true; }
  return { total, keys: [...seen.keys()].filter(k => /^[a-z]+\d*/i.test(k)).map(k => k.toUpperCase()), sub: (a, b) => a * b + 79 };
}
