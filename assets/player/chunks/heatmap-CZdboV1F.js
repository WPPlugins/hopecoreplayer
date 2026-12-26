/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const strings = {
  tr: {
    heatmapPeak: "En çok izlenen an"
  },
  en: {
    heatmapPeak: "Most watched moment"
  }
};
const css = `/* ── Isı haritası (options.heatmap): seek bar'ın üstünde "en çok izlenen" eğrisi ── */
.hp-heatmap {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 50%;
    height: var(--hp-heatmap-h, 36px);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s ease;
}
.hp-heatmap[hidden] {
    display: none;
}
@media (hover: hover) {
    .hp-seekbar:hover .hp-heatmap {
        opacity: 1;
    }
}
.hp-heatmap[data-show='always'],
.hp-seekbar[data-dragging] .hp-heatmap,
.hp-seekbar:focus-visible .hp-heatmap {
    opacity: 1;
}
.hp-heatmap-base,
.hp-heatmap-played {
    position: absolute;
    inset: 0;
}
.hp-heatmap svg {
    display: block;
    filter: drop-shadow(0 0 1.5px rgba(0, 0, 0, 0.25));
    width: 100%;
    height: 100%;
}
.hp-heatmap-base path {
    fill: color-mix(in srgb, var(--hp-color-on-surface) 28%, transparent);
}
.hp-heatmap-played {
    clip-path: inset(0 calc(100% - var(--hp-heatmap-p, 0%)) 0 0);
}
/* Tepe noktası işareti görünmez — yalnızca hover etiketi. */
.hp-seek-marker.hp-heatmap-peak {
    visibility: hidden;
}
.hp-heatmap-played path {
    fill: color-mix(in srgb, var(--hp-color-accent, #fff) 60%, transparent);
}
`;
const SVG_NS = "http://www.w3.org/2000/svg";
const W = 1e3;
const H = 100;
function normalize(values) {
  const clean = values.map((v) => Number.isFinite(v) && v > 0 ? v : 0);
  const max = Math.max(0, ...clean);
  return max > 0 ? clean.map((v) => v / max) : clean;
}
function heatmapPath(values) {
  const n = values.length;
  if (!n) return "";
  const pts = values.map((v, i) => [(i + 0.5) / n * W, H - v * H * 0.92]);
  pts.unshift([0, pts[0][1]]);
  pts.push([W, pts[pts.length - 1][1]]);
  let d = `M0 ${H}L${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1y = Math.min(H, Math.max(0, p1[1] + (p2[1] - p0[1]) / 6));
    const c2y = Math.min(H, Math.max(0, p2[1] - (p3[1] - p1[1]) / 6));
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d}L${W} ${H}Z`;
}
function layer(className) {
  const el = document.createElement("div");
  el.className = className;
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(SVG_NS, "path");
  svg.appendChild(path);
  el.appendChild(svg);
  return { el, path };
}
class Heatmap {
  constructor(ctx, options) {
    __publicField(this, "el");
    __publicField(this, "base");
    __publicField(this, "played");
    __publicField(this, "destroyed", false);
    __publicField(this, "abort", new AbortController());
    /** Tepe noktası: görünmez işaret — üzerine gelince "En çok izlenen an · 1:23". */
    __publicField(this, "peak", null);
    __publicField(this, "rafId", null);
    __publicField(this, "lastP", "");
    __publicField(this, "startLoop", () => {
      if (this.rafId !== null) return;
      const tick = () => {
        if (this.ctx.seekBar.isShown !== false) this.onTime();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    });
    __publicField(this, "stopLoop", () => {
      if (this.rafId !== null) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.onTime();
    });
    __publicField(this, "onDuration", () => {
      const d = this.ctx.videoEl.duration;
      this.el.hidden = !Number.isFinite(d) || d <= 0 || this.el.hasAttribute("data-empty") || !this.base.getAttribute("d");
      if (this.peak) {
        if (this.el.hidden) this.peak.remove();
        else if (!this.peak.isConnected) this.ctx.seekBar.el.appendChild(this.peak);
      }
      this.onTime();
    });
    __publicField(this, "onTime", () => {
      const v = this.ctx.videoEl;
      const ratio = Number.isFinite(v.duration) && v.duration > 0 ? Math.min(1, Math.max(0, v.currentTime / v.duration)) : 0;
      if (this.el.hidden) return;
      const p = `${(ratio * 100).toFixed(2)}%`;
      if (p !== this.lastP) this.el.style.setProperty("--hp-heatmap-p", this.lastP = p);
    });
    var _a;
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.seekBar.el, "heatmap", css);
    const el = document.createElement("div");
    el.className = "hp-heatmap";
    el.setAttribute("part", "heatmap");
    el.setAttribute("aria-hidden", "true");
    el.setAttribute("data-show", options.show === "always" ? "always" : "hover");
    if (options.height) el.style.setProperty("--hp-heatmap-h", `${Math.max(8, options.height)}px`);
    const base = layer("hp-heatmap-base");
    const played = layer("hp-heatmap-played");
    el.append(base.el, played.el);
    this.el = el;
    this.base = base.path;
    this.played = played.path;
    el.hidden = true;
    ctx.seekBar.el.prepend(el);
    const signal = this.abort.signal;
    ctx.videoEl.addEventListener("timeupdate", this.onTime, { signal });
    ctx.videoEl.addEventListener("seeking", this.onTime, { signal });
    ctx.videoEl.addEventListener("play", this.startLoop, { signal });
    ctx.videoEl.addEventListener("pause", this.stopLoop, { signal });
    ctx.videoEl.addEventListener("ended", this.stopLoop, { signal });
    if (!ctx.videoEl.paused) this.startLoop();
    ctx.videoEl.addEventListener("durationchange", this.onDuration, { signal });
    ctx.videoEl.addEventListener("loadedmetadata", this.onDuration, { signal });
    if ((_a = options.data) == null ? void 0 : _a.length) this.setData(options.data);
    else if (options.src) void this.fetchData(options.src);
  }
  /** Yeni değerler (ör. sunucudan güncel istatistik). */
  setData(values) {
    const norm = normalize(values);
    this.setPeak(norm);
    const d = heatmapPath(norm);
    this.base.setAttribute("d", d);
    this.played.setAttribute("d", d);
    this.el.toggleAttribute("data-empty", !d);
    this.onDuration();
  }
  destroy() {
    var _a;
    this.destroyed = true;
    this.abort.abort();
    (_a = this.peak) == null ? void 0 : _a.remove();
    this.stopLoop();
    this.el.remove();
  }
  /** En yüksek dilim (birden fazlaysa ilki) — üzerine gelince etiket. */
  setPeak(norm) {
    var _a;
    (_a = this.peak) == null ? void 0 : _a.remove();
    this.peak = null;
    const label = this.options.peakLabel;
    if (label === false || !norm.length) return;
    const i = norm.indexOf(1);
    if (i < 0) return;
    const el = this.ctx.seekBar.addMarker((i + 0.5) / norm.length, "hp-heatmap-peak", typeof label === "string" ? label : this.ctx.i18n.heatmapPeak);
    el.dataset.hitRatio = String(0.5 / norm.length);
    this.peak = el;
  }
  async fetchData(src) {
    var _a, _b;
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const values = Array.isArray(json) ? json : json == null ? void 0 : json.data;
      if (!Array.isArray(values)) throw new Error("number[] bekleniyordu");
      if (!this.destroyed) this.setData(values.map(Number));
    } catch (err) {
      (_b = (_a = this.ctx).log) == null ? void 0 : _b.call(_a, { message: `Heatmap data could not be loaded: ${String(err)}`, details: { src } });
    }
  }
}
registerLocaleStrings(strings);
function installHeatmap(ctx, options) {
  return new Heatmap(ctx, options);
}
export {
  Heatmap,
  installHeatmap
};
