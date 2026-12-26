/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const SUBMENU_KEY = "dubbing";
function dubLangCode(track) {
  return (track.srclang || track.label || "").toUpperCase().slice(0, 3);
}
class Dubbing {
  constructor(ctx, options) {
    __publicField(this, "activeIndex");
    this.ctx = ctx;
    this.options = options;
    const defaultIdx = options.tracks.findIndex((t) => t.default);
    this.activeIndex = Math.max(defaultIdx, 0);
    this.registerMenu();
  }
  /** Dil sonradan değişince başlığı güncel `ctx.i18n.dubbingTitle`'la yeniden kaydeder — `registerSubmenu` aynı key'i replace eder. */
  refreshLabels() {
    this.registerMenu();
  }
  registerMenu() {
    this.ctx.registerSubmenu({
      key: SUBMENU_KEY,
      title: this.ctx.i18n.dubbingTitle,
      getValueLabel: () => dubLangCode(this.options.tracks[this.activeIndex]),
      getItems: () => this.options.tracks.map((track, i) => ({
        label: track.label,
        active: i === this.activeIndex,
        onSelect: () => this.select(i)
      }))
    });
  }
  destroy() {
    this.ctx.unregisterSubmenu(SUBMENU_KEY);
  }
  /** Menüden ya da player API'sinden (`setDubbing`) dil seçimi. */
  select(index) {
    if (index === this.activeIndex || !this.options.tracks[index]) return;
    this.activeIndex = index;
    void this.ctx.selectTrack(index);
  }
}
function installDubbing(ctx, options) {
  return new Dubbing(ctx, options);
}
export {
  Dubbing,
  installDubbing
};
