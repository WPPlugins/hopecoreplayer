/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
function isSafeUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const { protocol } = new URL(value, document.baseURI);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}
function safeUrl(value) {
  return isSafeUrl(value) ? new URL(value, document.baseURI).href : null;
}
export {
  isSafeUrl as i,
  safeUrl as s
};
