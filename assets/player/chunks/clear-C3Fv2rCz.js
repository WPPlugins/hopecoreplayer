/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
function clearStoredData() {
  for (const store of [globalThis.localStorage, globalThis.sessionStorage]) {
    try {
      const keys = [];
      for (let i = 0; i < store.length; i++) {
        const k = store.key(i);
        if (k && /^(hp|hope)[-_:]/.test(k)) keys.push(k);
      }
      for (const k of keys) store.removeItem(k);
    } catch {
    }
  }
}
export {
  clearStoredData
};
