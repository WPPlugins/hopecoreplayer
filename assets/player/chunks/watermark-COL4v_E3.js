/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
const css = `/* ── Filigran (options.watermark) ── */
.hp-watermark {
    position: absolute;
    z-index: 22;
    max-width: 60%;
    color: #fff;
    font-family: var(--hp-font-family, system-ui, -apple-system, sans-serif);
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
    pointer-events: none;
    user-select: none;
    transition: opacity 0.4s ease;
}
`;
const FIXED = {
  "top-left": [4, 6],
  "top-right": [96, 6],
  "bottom-left": [4, 80],
  "bottom-right": [96, 80],
  center: [50, 45]
};
class Watermark {
  constructor(ctx, options) {
    __publicField(this, "el");
    __publicField(this, "timer", null);
    __publicField(this, "observer", null);
    __publicField(this, "pos", [50, 45]);
    __publicField(this, "destroyed", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "sync", () => this.mute(() => this.render()));
    __publicField(this, "muted", false);
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "watermark", css);
    this.el = document.createElement("div");
    this.el.setAttribute("aria-hidden", "true");
    this.render();
    this.place(true);
    ctx.overlayEl.appendChild(this.el);
    const every = options.moveEvery ?? 15;
    if (every > 0) this.timer = setInterval(() => this.place(false), every * 1e3);
    const signal = this.abort.signal;
    ctx.videoEl.addEventListener("play", this.sync, { signal });
    ctx.videoEl.addEventListener("playing", this.sync, { signal });
    ctx.videoEl.addEventListener("pause", this.sync, { signal });
    this.watch();
  }
  /** Reklam başlayınca / bitince görünürlüğü yeniler. */
  refresh() {
    this.sync();
  }
  destroy() {
    var _a;
    this.destroyed = true;
    (_a = this.observer) == null ? void 0 : _a.disconnect();
    if (this.timer) clearInterval(this.timer);
    this.abort.abort();
    this.el.remove();
  }
  /** Metin, stil ve konum her seferinde baştan yazılır — elle değiştirilirse geri döner. */
  render() {
    const o = this.options;
    this.el.className = "hp-watermark";
    this.el.removeAttribute("hidden");
    this.el.textContent = o.text;
    const opacity = Math.min(1, Math.max(0.05, o.opacity ?? 0.3));
    this.el.setAttribute(
      "style",
      `left:${this.pos[0]}%;top:${this.pos[1]}%;opacity:${this.ctx.isAdActive() ? 0 : opacity};font-size:${Math.max(8, o.fontSize ?? 14)}px;${o.color && CSS.supports("color", o.color) ? `color:${o.color};` : ""}transform:translate(${this.pos[0] > 60 ? "-100%" : this.pos[0] > 40 ? "-50%" : "0"},0)`
    );
  }
  place(first) {
    const fixed = (this.options.moveEvery ?? 15) <= 0;
    if (fixed) this.pos = FIXED[this.options.position ?? "bottom-right"];
    else if (!first || !this.options.position) this.pos = [4 + Math.random() * 92, 6 + Math.random() * 74];
    else this.pos = FIXED[this.options.position];
    this.mute(() => this.render());
  }
  mute(fn) {
    var _a;
    this.muted = true;
    fn();
    (_a = this.observer) == null ? void 0 : _a.takeRecords();
    this.muted = false;
  }
  /** Silinir, gizlenir ya da stili değiştirilirse yerine konur. */
  watch() {
    if (typeof MutationObserver === "undefined") return;
    this.observer = new MutationObserver(() => {
      if (this.muted || this.destroyed) return;
      this.mute(() => {
        if (!this.el.isConnected || this.el.parentNode !== this.ctx.overlayEl) this.ctx.overlayEl.appendChild(this.el);
        this.render();
      });
    });
    this.observer.observe(this.ctx.overlayEl, { childList: true });
    this.observer.observe(this.el, { attributes: true, childList: true, characterData: true, subtree: true });
  }
}
function installWatermark(ctx, options) {
  return new Watermark(ctx, options);
}
export {
  Watermark,
  installWatermark
};
