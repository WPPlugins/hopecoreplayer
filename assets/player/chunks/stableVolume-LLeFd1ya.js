/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { e as storageGet, b as storageSet, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { c as canTapAudio, m as mediaAudio, s as setStableVolume } from "./media-audio-DLdtx4Us.js";
registerLocaleStrings({ tr: { stableVolume: "Sabit ses" }, en: { stableVolume: "Stable volume" } });
const STORE = "hp-stable-volume";
const KEY = "stable-volume";
class StableVolume {
  constructor(ctx, options) {
    __publicField(this, "on");
    __publicField(this, "graph", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "apply", () => {
      const v = this.ctx.videoEl;
      if (!this.on && !this.graph) return;
      if (!this.graph && v.currentSrc) this.graph = mediaAudio(v);
      if (this.graph) setStableVolume(this.graph, this.on);
    });
    this.ctx = ctx;
    const saved = storageGet(STORE);
    this.on = saved === "1" || saved !== "0" && !!options.default;
    ctx.videoEl.addEventListener("loadedmetadata", this.apply, { signal: this.abort.signal });
    this.register();
    this.apply();
  }
  register() {
    const t = this.ctx.i18n;
    this.ctx.registerToggle({
      key: KEY,
      label: t.stableVolume,
      getValueLabel: () => this.on && !this.available() ? t.a11yUnavailable : this.on ? t.a11yOn : t.a11yOff,
      onToggle: () => this.set(!this.on)
    });
  }
  available() {
    return !!this.graph || canTapAudio(this.ctx.videoEl);
  }
  set(on) {
    this.on = on;
    storageSet(STORE, on ? "1" : "0");
    this.apply();
    this.ctx.videoEl.dispatchEvent(new CustomEvent("hp:stablevolume", { bubbles: true, composed: true, detail: { on } }));
  }
  get enabled() {
    return this.on;
  }
  refreshLabels() {
    this.register();
  }
  destroy() {
    this.abort.abort();
    if (this.graph) setStableVolume(this.graph, false);
    this.ctx.unregisterToggle(KEY);
  }
}
function installStableVolume(ctx, options) {
  return new StableVolume(ctx, options);
}
export {
  StableVolume,
  installStableVolume
};
