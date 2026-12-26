/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
function optionKey(value) {
  return value ? JSON.stringify(value, (_k, v) => typeof v === "function" ? void 0 : v) : "";
}
class EngagementController {
  constructor(h) {
    __publicField(this, "paywall", null);
    __publicField(this, "watermark", null);
    __publicField(this, "clips", null);
    __publicField(this, "watchParty", null);
    __publicField(this, "reactions", null);
    __publicField(this, "course", null);
    __publicField(this, "podcast", null);
    __publicField(this, "signLanguage", null);
    __publicField(this, "ambient", null);
    __publicField(this, "stableVolume", null);
    __publicField(this, "snapshot", null);
    __publicField(this, "touchLock", null);
    __publicField(this, "keys", {});
    this.h = h;
  }
  changed(name, key) {
    if (this.keys[name] === key) return false;
    this.keys[name] = key;
    return true;
  }
  async apply(options) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
    const h = this.h;
    const base = { hostEl: h.hostEl, videoEl: h.videoEl, overlayEl: h.videoArea, i18n: h.i18n };
    const isLive = () => h.videoEl.duration === Infinity;
    const isAdActive = () => h.isAdPlaying();
    const buttonFor = (key) => (label, icon, onClick) => h.controlBar.addButton(label, icon, onClick, key);
    const menu = h.controlBar.settingsMenu;
    const registerToggle = (row) => menu.registerToggle(row.key, row);
    const unregisterToggle = (k) => menu.unregisterToggle(k);
    const seekBar = h.controlBar.seekBar;
    const pw = options.paywall && options.paywall.previewSeconds > 0 ? options.paywall : null;
    const pwKey = optionKey(pw);
    if (this.changed("paywall", pwKey)) {
      (_a = this.paywall) == null ? void 0 : _a.destroy();
      this.paywall = null;
      if (pw) {
        const { installPaywall } = await import("./paywall-De7Mvi6C.js");
        if (this.keys.paywall === pwKey)
          this.paywall = installPaywall({ ...base, isLive, isAdActive, blockChrome: () => h.blockChrome("paywall"), unblockChrome: () => h.unblockChrome("paywall") }, pw);
      }
    } else if (pw) (_b = this.paywall) == null ? void 0 : _b.setOptions(pw);
    const wm = ((_c = options.watermark) == null ? void 0 : _c.text) ? options.watermark : null;
    const wmKey = optionKey(wm);
    if (this.changed("watermark", wmKey)) {
      (_d = this.watermark) == null ? void 0 : _d.destroy();
      this.watermark = null;
      if (wm) {
        const { installWatermark } = await import("./watermark-COL4v_E3.js");
        if (this.keys.watermark === wmKey) this.watermark = installWatermark({ videoEl: h.videoEl, overlayEl: h.videoArea, isAdActive }, wm);
      }
    }
    const cl = options.clips ? options.clips === true ? {} : options.clips : null;
    const clKey = optionKey(cl);
    if (this.changed("clips", clKey)) {
      (_e = this.clips) == null ? void 0 : _e.destroy();
      this.clips = null;
      if (cl) {
        const { installClips } = await import("./clips-DOy5GJhR.js");
        if (this.keys.clips === clKey)
          this.clips = installClips(
            { ...base, seekBarEl: seekBar.el, ratioAtClientX: (x) => seekBar.ratioAtClientX(x), addButton: buttonFor("clip"), isLive, holdChrome: (hold) => h.holdChrome("clips", hold) },
            cl
          );
      }
    }
    const wp = options.watchParty ?? null;
    const wpKey = wp ? optionKey(wp) || "{}" : "";
    if (this.changed("watchParty", wpKey)) {
      (_f = this.watchParty) == null ? void 0 : _f.destroy();
      this.watchParty = null;
      if (wp) {
        const { installWatchParty } = await import("./watchParty-D8JguiAi.js");
        if (this.keys.watchParty === wpKey) this.watchParty = installWatchParty({ ...base, isAdActive }, wp);
      }
    } else if (wp) (_g = this.watchParty) == null ? void 0 : _g.setOptions(wp);
    const re = options.reactions ? options.reactions === true ? {} : options.reactions : null;
    const reKey = optionKey(re);
    if (this.changed("reactions", reKey)) {
      (_h = this.reactions) == null ? void 0 : _h.destroy();
      this.reactions = null;
      if (re) {
        const { installReactions } = await import("./reactions-nbj9NCvT.js");
        if (this.keys.reactions === reKey)
          this.reactions = installReactions({ ...base, addButton: buttonFor("reactions"), registerToggle, unregisterToggle, isAdActive, holdChrome: (hold) => h.holdChrome("reactions", hold) }, re);
      }
    }
    const co = ((_i = options.course) == null ? void 0 : _i.id) ? options.course : null;
    const coKey = optionKey(co);
    if (this.changed("course", coKey)) {
      (_j = this.course) == null ? void 0 : _j.destroy();
      this.course = null;
      if (co) {
        const { installCourse } = await import("./course-BvFKBsKP.js");
        if (this.keys.course === coKey)
          this.course = installCourse(
            {
              ...base,
              seekBarEl: seekBar.el,
              addSeekBarMarker: (ratio, cls, label) => seekBar.addMarker(ratio, cls, label),
              addButton: buttonFor("notes"),
              isAdActive,
              isLive,
              holdChrome: (hold) => h.holdChrome("course", hold)
            },
            co
          );
      }
    }
    const pc = options.podcast ? options.podcast === true ? {} : options.podcast : null;
    const pcKey = optionKey(pc);
    if (this.changed("podcast", pcKey)) {
      (_k = this.podcast) == null ? void 0 : _k.destroy();
      this.podcast = null;
      if (pc) {
        const { installPodcast } = await import("./podcast-BWVCBd3m.js");
        if (this.keys.podcast === pcKey)
          this.podcast = installPodcast(
            {
              ...base,
              seekBarEl: seekBar.el,
              registerSubmenu: (def) => menu.registerSubmenu(def),
              unregisterSubmenu: (k) => menu.unregisterSubmenu(k),
              registerToggle,
              unregisterToggle,
              log: (message) => h.log(message)
            },
            pc
          );
      }
    }
    const sl = ((_l = options.signLanguage) == null ? void 0 : _l.src) ? options.signLanguage : null;
    const slKey = optionKey(sl);
    if (this.changed("signLanguage", slKey)) {
      (_m = this.signLanguage) == null ? void 0 : _m.destroy();
      this.signLanguage = null;
      if (sl) {
        const { installSignLanguage } = await import("./signLanguage-DcDmmPN0.js");
        if (this.keys.signLanguage === slKey) this.signLanguage = installSignLanguage({ ...base, addButton: buttonFor("signLanguage"), registerToggle, unregisterToggle, isAdActive }, sl);
      }
    }
    const am = options.ambient ? options.ambient === true ? {} : options.ambient : null;
    if (!am) {
      (_n = this.ambient) == null ? void 0 : _n.destroy();
      this.ambient = null;
      delete this.keys.ambient;
    } else if (this.ambient) this.ambient.setOptions(am);
    else if (this.changed("ambient", "on")) {
      const { installAmbient } = await import("./ambient-DHce5_-3.js");
      if (this.keys.ambient === "on" && !this.ambient) this.ambient = installAmbient({ hostEl: h.hostEl, videoEl: h.videoEl, videoArea: h.videoArea, i18n: h.i18n, isAdActive, registerToggle, unregisterToggle }, am);
    }
    const opt = (v) => v ? v === true ? {} : v : null;
    const sv = opt(options.stableVolume);
    if (!sv) {
      (_o = this.stableVolume) == null ? void 0 : _o.destroy();
      this.stableVolume = null;
      delete this.keys.stableVolume;
    } else if (!this.stableVolume && this.changed("stableVolume", "on")) {
      const { installStableVolume } = await import("./stableVolume-LLeFd1ya.js");
      if (this.keys.stableVolume === "on" && !this.stableVolume) this.stableVolume = installStableVolume({ videoEl: h.videoEl, i18n: h.i18n, registerToggle, unregisterToggle }, sv);
    }
    const sn = opt(options.snapshot);
    if (!sn) {
      (_p = this.snapshot) == null ? void 0 : _p.destroy();
      this.snapshot = null;
      delete this.keys.snapshot;
    } else if (this.snapshot) this.snapshot.setOptions(sn);
    else if (this.changed("snapshot", "on")) {
      const { installSnapshot } = await import("./snapshot-DtF7W5hE.js");
      if (this.keys.snapshot === "on" && !this.snapshot) this.snapshot = installSnapshot({ ...base, addButton: buttonFor("snapshot") }, sn);
    }
    const tl = opt(options.touchLock);
    if (!tl) {
      (_q = this.touchLock) == null ? void 0 : _q.destroy();
      this.touchLock = null;
      delete this.keys.touchLock;
    } else if (this.touchLock) this.touchLock.setOptions(tl);
    else if (this.changed("touchLock", "on")) {
      const { installTouchLock } = await import("./touchLock-CX1FR0H0.js");
      if (this.keys.touchLock === "on" && !this.touchLock)
        this.touchLock = installTouchLock(
          { ...base, registerToggle, unregisterToggle, closeMenu: () => menu.closeMenu(), blockChrome: () => h.blockChrome("touch-lock"), unblockChrome: () => h.unblockChrome("touch-lock") },
          tl
        );
    }
  }
  /** Reklam başladı / bitti: filigran gizlenir / döner, bekleyen "birlikte izle" durumu uygulanır. */
  onAdPhase() {
    var _a, _b;
    (_a = this.watermark) == null ? void 0 : _a.refresh();
    if (!this.h.isAdPlaying()) (_b = this.watchParty) == null ? void 0 : _b.flush();
  }
  refreshLabels() {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    (_a = this.paywall) == null ? void 0 : _a.refreshLabels();
    (_b = this.clips) == null ? void 0 : _b.refreshLabels();
    (_c = this.reactions) == null ? void 0 : _c.refreshLabels();
    (_d = this.course) == null ? void 0 : _d.refreshLabels();
    (_e = this.podcast) == null ? void 0 : _e.refreshLabels();
    (_f = this.signLanguage) == null ? void 0 : _f.refreshLabels();
    (_g = this.stableVolume) == null ? void 0 : _g.refreshLabels();
    (_h = this.snapshot) == null ? void 0 : _h.refreshLabels();
    (_i = this.touchLock) == null ? void 0 : _i.refreshLabels();
  }
  destroy() {
    for (const p of [this.paywall, this.watermark, this.clips, this.watchParty, this.reactions, this.course, this.podcast, this.signLanguage, this.ambient, this.stableVolume, this.snapshot, this.touchLock]) p == null ? void 0 : p.destroy();
    this.paywall = this.watermark = this.clips = this.watchParty = this.reactions = this.course = this.podcast = this.signLanguage = this.ambient = null;
    this.stableVolume = this.snapshot = this.touchLock = null;
    this.keys = {};
  }
}
export {
  EngagementController
};
