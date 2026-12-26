/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
const graphs = /* @__PURE__ */ new WeakMap();
function canTapAudio(el) {
  if (typeof AudioContext === "undefined") return false;
  const src = el.currentSrc;
  if (!src || src.startsWith("blob:") || src.startsWith("data:")) return true;
  try {
    if (new URL(src, location.href).origin === location.origin) return true;
  } catch {
    return false;
  }
  return el.crossOrigin !== null;
}
const stable = /* @__PURE__ */ new WeakMap();
function setStableVolume(g, on) {
  let input = stable.get(g);
  if (!input && on) {
    const comp = g.ctx.createDynamicsCompressor();
    comp.threshold.value = -30;
    comp.knee.value = 24;
    comp.ratio.value = 6;
    comp.attack.value = 5e-3;
    comp.release.value = 0.3;
    const makeup = g.ctx.createGain();
    makeup.gain.value = 1.6;
    comp.connect(makeup).connect(g.ctx.destination);
    stable.set(g, input = comp);
  }
  g.out.disconnect();
  g.out.connect(on && input ? input : g.ctx.destination);
}
function mediaAudio(el) {
  const existing = graphs.get(el);
  if (existing) return existing;
  if (!canTapAudio(el)) return null;
  try {
    const session = navigator.audioSession;
    if ((session == null ? void 0 : session.type) === "auto") session.type = "playback";
    const ctx = new AudioContext();
    const source = ctx.createMediaElementSource(el);
    const out = ctx.createGain();
    source.connect(out).connect(ctx.destination);
    const graph = { ctx, source, out };
    graphs.set(el, graph);
    el.addEventListener("play", () => void ctx.resume().catch(() => {
    }));
    if (!el.paused) void ctx.resume().catch(() => {
    });
    return graph;
  } catch {
    return null;
  }
}
export {
  canTapAudio as c,
  mediaAudio as m,
  setStableVolume as s
};
