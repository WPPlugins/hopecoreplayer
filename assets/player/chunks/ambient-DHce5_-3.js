/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { e as storageGet, b as storageSet, a as adoptStyle, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const css = `/* Ortam ışığı (options.ambient): video alanının arkasında, dışarı taşan yumuşak ışık. */
.hp-root.hp-ambient-on {
    position: relative;
}
.hp-ambient {
    position: absolute;
    left: 0;
    width: 100%;
    /* Sayfa içeriğinin arkasında; kapsayıcının arka planı varsa ona isolation: isolate gerekir. */
    z-index: -1;
    pointer-events: none;
    opacity: var(--hp-ambient-opacity, 0.7);
    /* Işık sayfayı yalnızca aydınlatır; videonun koyu kenarları koyu halka bırakmaz. */
    mix-blend-mode: screen;
}
.hp-ambient:not([data-on]) {
    visibility: hidden;
}
/* Ölçek ve kenar maskesi JS'ten (fit); maske iki canvas'ın toplamına uygulanır. */
.hp-ambient-glow {
    position: absolute;
    inset: 0;
    -webkit-mask-composite: source-in;
    mask-composite: intersect;
}
.hp-ambient-glow > canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}
/* Tam ekranda ışık görünmez. */
:host(:is(:fullscreen, :-webkit-full-screen, [data-hp-fullscreen])) .hp-ambient {
    display: none;
}
`;
const VIEW_W = 64;
const LOW_BATTERY = 0.2;
const QUICK_FADE = 300;
const STORE = "hp-ambient";
const TOGGLE_KEY = "ambient";
class Ambient {
  constructor(ctx, options) {
    __publicField(this, "layer");
    __publicField(this, "glow");
    /** Alttaki canvas önceki görüntüyü tutar, üstteki yeni görüntüyle doğrusal belirir. */
    __publicField(this, "back", document.createElement("canvas"));
    __publicField(this, "top", document.createElement("canvas"));
    __publicField(this, "sample", document.createElement("canvas"));
    /** Kareler arası harmanlanmış renkler (hızlı aralıkta titreşimi yumuşatır). */
    __publicField(this, "acc", document.createElement("canvas"));
    __publicField(this, "anim", null);
    __publicField(this, "drawn", false);
    __publicField(this, "timer", null);
    __publicField(this, "inView", true);
    __publicField(this, "lowBattery", false);
    __publicField(this, "battery", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "io");
    __publicField(this, "ro");
    __publicField(this, "root");
    __publicField(this, "updateMs", 2e3);
    __publicField(this, "spread", 0.12);
    /** Örnek kare genişliği (px) — blur'dan; küçük kare yumuşak büyütülünce bulanıklık oluşur. */
    __publicField(this, "sampleW", 16);
    __publicField(this, "filter", "saturate(1.4)");
    /** İzleyici menüden kapattıysa false (tercih hatırlanır). */
    __publicField(this, "enabled", storageGet(STORE) !== "0");
    /** Işık yalnızca video alanının arkasında (paneller hariç); taşma her yönde aynı piksel. */
    __publicField(this, "fit", () => {
      const a = this.ctx.videoArea;
      const w = a.offsetWidth;
      const h = a.offsetHeight;
      this.layer.style.top = `${a.offsetTop}px`;
      this.layer.style.height = `${h}px`;
      if (!w || !h) return;
      const px = this.spread * w;
      const sx = 1 + 2 * px / w;
      const sy = 1 + 2 * px / h;
      const g = this.glow.style;
      g.transform = `scale(${sx}, ${sy})`;
      const mask = `${this.fade("right", sx)}, ${this.fade("bottom", sy)}`;
      g.setProperty("-webkit-mask-image", mask);
      g.setProperty("mask-image", mask);
    });
    __publicField(this, "onIntersect", (entries) => {
      this.inView = entries[entries.length - 1].isIntersecting;
      this.onPlay();
    });
    __publicField(this, "onBattery", () => {
      const b = this.battery;
      this.lowBattery = !!b && !b.charging && b.level <= LOW_BATTERY;
      this.onPlay();
    });
    /** Güncelleme döngüsü yalnızca gerektiğinde çalışır. */
    __publicField(this, "onPlay", () => {
      const v = this.ctx.videoEl;
      const run = this.enabled && !v.paused && !v.ended && !document.hidden && this.inView && !this.lowBattery && !this.fullscreen();
      if (!run) return this.stop();
      if (this.timer) return;
      this.tick();
    });
    __publicField(this, "tick", () => {
      this.timer = null;
      this.draw(false);
      this.timer = setTimeout(this.tick, this.updateMs);
    });
    __publicField(this, "stop", () => {
      if (this.timer) clearTimeout(this.timer);
      this.timer = null;
    });
    __publicField(this, "clear", () => {
      var _a, _b;
      this.stop();
      (_a = this.anim) == null ? void 0 : _a.cancel();
      this.drawn = false;
      this.layer.removeAttribute("data-on");
      for (const c of [this.back, this.top]) (_b = c.getContext("2d")) == null ? void 0 : _b.clearRect(0, 0, c.width, c.height);
    });
    __publicField(this, "drawQuick", () => this.draw(true));
    var _a, _b;
    this.ctx = ctx;
    this.root = ctx.videoArea.parentElement;
    this.layer = document.createElement("div");
    this.layer.className = "hp-ambient";
    this.layer.setAttribute("part", "ambient");
    this.layer.setAttribute("aria-hidden", "true");
    this.glow = document.createElement("div");
    this.glow.className = "hp-ambient-glow";
    this.glow.append(this.back, this.top);
    this.layer.appendChild(this.glow);
    this.root.classList.add("hp-ambient-on");
    this.root.insertBefore(this.layer, this.root.firstChild);
    this.setOptions(options);
    const v = ctx.videoEl;
    const { signal } = this.abort;
    v.addEventListener("play", this.onPlay, { signal });
    v.addEventListener("pause", this.stop, { signal });
    v.addEventListener("ended", this.stop, { signal });
    v.addEventListener("loadeddata", this.drawQuick, { signal });
    v.addEventListener("seeked", this.drawQuick, { signal });
    v.addEventListener("emptied", this.clear, { signal });
    document.addEventListener("visibilitychange", this.onPlay, { signal });
    document.addEventListener("fullscreenchange", this.onPlay, { signal });
    document.addEventListener("webkitfullscreenchange", this.onPlay, { signal });
    v.addEventListener("webkitendfullscreen", this.onPlay, { signal });
    this.io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(this.onIntersect) : null;
    (_a = this.io) == null ? void 0 : _a.observe(ctx.hostEl);
    this.ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(this.fit) : null;
    (_b = this.ro) == null ? void 0 : _b.observe(ctx.videoArea);
    this.watchBattery();
    this.onPlay();
    if (!this.timer) this.drawQuick();
  }
  setOptions(o) {
    const num = (x, d, min, max) => typeof x === "number" && Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : d;
    this.updateMs = num(o.updateMs, 2e3, 100, 6e4);
    this.layer.style.setProperty("--hp-ambient-opacity", String(num(o.opacity, 0.7, 0, 1)));
    this.spread = num(o.spread, 0.12, 0, 0.5);
    const sampleW = Math.min(VIEW_W, Math.max(4, Math.round(80 / num(o.blur, 5, 1, 20))));
    const filter = `saturate(${num(o.saturation, 1.4, 0, 3)}) brightness(${num(o.brightness, 1, 0, 2)})`;
    const changed = sampleW !== this.sampleW || filter !== this.filter;
    this.sampleW = sampleW;
    this.filter = filter;
    this.fit();
    if (o.menu === false) this.ctx.unregisterToggle(TOGGLE_KEY);
    else this.registerToggle();
    if (changed && this.drawn) this.draw(true);
  }
  registerToggle() {
    const t = this.ctx.i18n;
    this.ctx.registerToggle({
      key: TOGGLE_KEY,
      label: t.ambient,
      getValueLabel: () => this.enabled ? t.a11yOn : t.a11yOff,
      onToggle: () => this.setEnabled(!this.enabled)
    });
  }
  /** İzleyicinin aç-kapa seçimi; kapalıyken kare alınmaz. */
  setEnabled(on) {
    if (on === this.enabled) return;
    this.enabled = on;
    storageSet(STORE, on ? "1" : "0");
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:ambient", { detail: { on } }));
    if (!on) return this.clear();
    this.onPlay();
    if (!this.timer) this.drawQuick();
  }
  get isEnabled() {
    return this.enabled;
  }
  /** Video kenarından dışa doğru sönümlenen yumuşak kenar. */
  fade(dir, scale) {
    const e = Math.min(49, Math.max(1, (1 - 1 / scale) / 2 * 100));
    const stop = (t, at) => {
      const k = t * t * (3 - 2 * t);
      return `rgba(0,0,0,${(k * k).toFixed(3)}) ${at.toFixed(2)}%`;
    };
    const steps = [0, 0.2, 0.4, 0.6, 0.8, 1];
    const left = steps.map((t) => stop(t, t * e));
    const right = steps.map((t) => stop(t, 100 - t * e)).reverse();
    return `linear-gradient(to ${dir}, ${left.join(", ")}, ${right.join(", ")})`;
  }
  watchBattery() {
    var _a;
    const nav = navigator;
    void ((_a = nav.getBattery) == null ? void 0 : _a.call(nav).then((b) => {
      if (!this.layer.isConnected) return;
      this.battery = b;
      b.addEventListener("levelchange", this.onBattery, { signal: this.abort.signal });
      b.addEventListener("chargingchange", this.onBattery, { signal: this.abort.signal });
      this.onBattery();
    }).catch(() => {
    }));
  }
  fullscreen() {
    const h = this.ctx.hostEl;
    const doc = document;
    return document.fullscreenElement === h || doc.webkitFullscreenElement === h || h.hasAttribute("data-hp-fullscreen") || !!this.ctx.videoEl.webkitDisplayingFullscreen;
  }
  /** Kareyi al, öncekilerle harmanla, yumuşak büyüt; yeni görüntü eskisinin üstünde doğrusal belirir. */
  draw(quick) {
    var _a;
    const v = this.ctx.videoEl;
    if (!this.enabled || v.readyState < 2 || !v.videoWidth || v.mediaKeys || this.ctx.isAdActive() || this.fullscreen()) return;
    const sh = Math.max(4, Math.round(this.sampleW * v.videoHeight / v.videoWidth));
    const vh = Math.max(16, Math.round(VIEW_W * v.videoHeight / v.videoWidth));
    const size = (c, w, h) => {
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
    };
    size(this.sample, this.sampleW, sh);
    size(this.acc, this.sampleW, sh);
    size(this.back, VIEW_W, vh);
    size(this.top, VIEW_W, vh);
    const sc = this.sample.getContext("2d");
    const ac = this.acc.getContext("2d");
    const bc = this.back.getContext("2d");
    const tc = this.top.getContext("2d");
    if (!sc || !ac || !bc || !tc) return;
    const first = !this.drawn;
    try {
      sc.filter = this.filter;
      sc.drawImage(v, 0, 0, this.sampleW, sh);
      ac.globalAlpha = quick || first ? 1 : Math.min(1, this.updateMs / 400);
      ac.drawImage(this.sample, 0, 0);
      ac.globalAlpha = 1;
      bc.globalCompositeOperation = "copy";
      if (first) bc.clearRect(0, 0, VIEW_W, vh);
      else bc.drawImage(this.top, 0, 0);
      tc.globalCompositeOperation = "copy";
      tc.imageSmoothingEnabled = true;
      tc.imageSmoothingQuality = "high";
      tc.drawImage(this.acc, 0, 0, VIEW_W, vh);
    } catch {
      return;
    }
    this.drawn = true;
    this.layer.setAttribute("data-on", "");
    const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = reduced ? 0 : quick || first ? QUICK_FADE : this.updateMs * 0.9;
    (_a = this.anim) == null ? void 0 : _a.cancel();
    this.anim = typeof this.top.animate === "function" ? this.top.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "linear", fill: "forwards" }) : null;
  }
  destroy() {
    var _a, _b, _c;
    this.stop();
    this.ctx.unregisterToggle(TOGGLE_KEY);
    (_a = this.anim) == null ? void 0 : _a.cancel();
    this.abort.abort();
    (_b = this.io) == null ? void 0 : _b.disconnect();
    (_c = this.ro) == null ? void 0 : _c.disconnect();
    this.layer.remove();
    this.root.classList.remove("hp-ambient-on");
  }
}
registerLocaleStrings({ tr: { ambient: "Ortam ışığı" }, en: { ambient: "Ambient light" } });
function installAmbient(ctx, options) {
  adoptStyle(ctx.videoEl, "ambient", css);
  return new Ambient(ctx, options);
}
export {
  Ambient,
  installAmbient
};
