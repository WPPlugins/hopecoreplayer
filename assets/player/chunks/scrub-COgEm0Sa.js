/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
function isScrubbing(video) {
  const root = video.getRootNode();
  const host = root instanceof ShadowRoot ? root.host : null;
  return !!(host == null ? void 0 : host.hasAttribute("data-scrubbing"));
}
export {
  isScrubbing as i
};
