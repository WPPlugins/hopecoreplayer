/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
function makeModal(dialog) {
  const marked = [];
  let node = dialog;
  while (node.parentElement) {
    for (const sib of node.parentElement.children) {
      if (sib === node || sib.hasAttribute("inert") || sib.localName === "style") continue;
      sib.setAttribute("inert", "");
      marked.push(sib);
    }
    node = node.parentElement;
  }
  const root = dialog.getRootNode();
  let observer = null;
  const release = () => {
    observer == null ? void 0 : observer.disconnect();
    observer = null;
    for (const el of marked.splice(0)) el.removeAttribute("inert");
  };
  observer = new MutationObserver(() => {
    if (!dialog.isConnected) release();
  });
  observer.observe(root, { childList: true, subtree: true });
  return release;
}
export {
  makeModal as m
};
