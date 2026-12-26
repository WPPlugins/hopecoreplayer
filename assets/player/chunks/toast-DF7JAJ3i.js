/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
const toasts = /* @__PURE__ */ new WeakMap();
function showToast(container, message, durationMs = 2500) {
  let t = toasts.get(container);
  if (!(t == null ? void 0 : t.el.isConnected)) {
    const el = document.createElement("div");
    el.className = "hp-plugin-toast";
    el.setAttribute("part", "plugin-toast");
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    container.appendChild(el);
    t = { el, timer: null };
    toasts.set(container, t);
  }
  const entry = t;
  entry.el.textContent = message;
  entry.el.setAttribute("data-visible", "");
  if (entry.timer) clearTimeout(entry.timer);
  entry.timer = setTimeout(() => entry.el.removeAttribute("data-visible"), Math.max(500, durationMs));
}
export {
  showToast as s
};
