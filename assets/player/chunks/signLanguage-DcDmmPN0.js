/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, e as storageGet, b as storageSet, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { i as isSafeUrl } from "./safe-url-Cesbfod-.js";
const strings = {
  tr: { signLanguage: "İşaret dili", signLanguageOn: "Açık", signLanguageOff: "Kapalı" },
  en: { signLanguage: "Sign language", signLanguageOn: "On", signLanguageOff: "Off" }
};
const css = `/* ── İşaret dili videosu (options.signLanguage) ── */
.hp-sign {
    position: absolute;
    z-index: 21;
    width: var(--hp-sign-w, 28%);
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border: 2px solid rgba(255, 255, 255, 0.85);
    border-radius: 10px;
    background: #000;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
    cursor: grab;
    touch-action: none;
    transition: top 0.2s ease, left 0.2s ease, bottom 0.2s ease, right 0.2s ease;
}
.hp-sign[hidden] {
    display: none;
}
.hp-sign[data-dragging] {
    cursor: grabbing;
    transition: none;
    right: auto !important;
    bottom: auto !important;
}
.hp-sign video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
}
.hp-sign[data-corner='top-left'] {
    top: 12px;
    left: 12px;
}
.hp-sign[data-corner='top-right'] {
    top: 12px;
    right: 12px;
}
.hp-sign[data-corner='bottom-left'] {
    bottom: 76px;
    left: 12px;
}
.hp-sign[data-corner='bottom-right'] {
    bottom: 76px;
    right: 12px;
}
.video-area[data-chrome-hidden] .hp-sign[data-corner^='bottom'] {
    bottom: 12px;
}
`;
const HAND_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 7.2a1.25 1.25 0 0 1 2.5 0V12H5.5Z M8.8 4.2a1.25 1.25 0 0 1 2.5 0V11.5H8.8Z M12.1 4.7a1.25 1.25 0 0 1 2.5 0V11.5H12.1Z M15.4 6.7a1.25 1.25 0 0 1 2.5 0V13H15.4Z M5.5 11.3H17.9V15A7 7 0 0 1 10.9 22H10.5A5 5 0 0 1 5.5 17Z M17.9 13.4L19.6 10.9a1.3 1.3 0 0 1 2.2 1.4L17.9 17.6Z"/></svg>';
const STORE = "hp-sign-language";
const TOGGLE_KEY = "sign-language";
const HARD_DRIFT = 0.35;
const SOFT_DRIFT = 0.08;
class SignLanguage {
  constructor(ctx, options) {
    __publicField(this, "wrap");
    __publicField(this, "sign");
    __publicField(this, "on", false);
    __publicField(this, "corner");
    __publicField(this, "button", null);
    __publicField(this, "timer", null);
    __publicField(this, "loaded", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onMainPlay", () => {
      if (!this.on) return;
      this.resync();
      void this.sign.play().catch(() => {
      });
    });
    __publicField(this, "onMainPause", () => {
      this.sign.pause();
    });
    __publicField(this, "resync", () => {
      if (!this.on) return;
      const v = this.ctx.videoEl;
      this.sign.playbackRate = v.playbackRate;
      if (Math.abs(this.sign.currentTime - this.target()) > HARD_DRIFT) this.sign.currentTime = this.target();
    });
    /** Saniyede bir: reklamda gizle, büyük kaymayı sar, küçüğü hızla kapat. */
    __publicField(this, "tick", () => {
      this.render();
      const v = this.ctx.videoEl;
      if (v.paused || this.sign.seeking) return;
      if (this.sign.paused && !this.ctx.isAdActive()) void this.sign.play().catch(() => {
      });
      const diff = this.target() - this.sign.currentTime;
      if (Math.abs(diff) > HARD_DRIFT) {
        this.sign.currentTime = this.target();
        this.sign.playbackRate = v.playbackRate;
      } else if (Math.abs(diff) > SOFT_DRIFT) {
        this.sign.playbackRate = v.playbackRate * (diff > 0 ? 1.06 : 0.94);
      } else {
        this.sign.playbackRate = v.playbackRate;
      }
    });
    /** Sürükle-bırak: bırakılan yere en yakın köşeye oturur. */
    __publicField(this, "onDrag", (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      const area = this.ctx.overlayEl.getBoundingClientRect();
      const box = this.wrap.getBoundingClientRect();
      const dx = e.clientX - box.left;
      const dy = e.clientY - box.top;
      let moved = false;
      this.wrap.setPointerCapture(e.pointerId);
      const move = (ev) => {
        if (!moved && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 4) return;
        moved = true;
        this.wrap.setAttribute("data-dragging", "");
        const x = Math.min(area.width - box.width, Math.max(0, ev.clientX - area.left - dx));
        const y = Math.min(area.height - box.height, Math.max(0, ev.clientY - area.top - dy));
        this.wrap.style.left = `${x}px`;
        this.wrap.style.top = `${y}px`;
      };
      const up = (ev) => {
        this.wrap.removeEventListener("pointermove", move);
        this.wrap.removeEventListener("pointerup", up);
        this.wrap.removeEventListener("pointercancel", up);
        this.wrap.removeAttribute("data-dragging");
        if (!moved) return;
        const cx = ev.clientX - area.left;
        const cy = ev.clientY - area.top;
        this.corner = `${cy < area.height / 2 ? "top" : "bottom"}-${cx < area.width / 2 ? "left" : "right"}`;
        this.placeCorner();
        this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:signlanguage", { detail: { state: "move", position: this.corner } }));
      };
      this.wrap.addEventListener("pointermove", move);
      this.wrap.addEventListener("pointerup", up);
      this.wrap.addEventListener("pointercancel", up);
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "sign-language", css);
    this.corner = options.position ?? "bottom-right";
    this.wrap = document.createElement("div");
    this.wrap.className = "hp-sign";
    this.wrap.setAttribute("part", "sign-language");
    this.wrap.hidden = true;
    const size = Math.min(0.5, Math.max(0.15, options.size ?? 0.28));
    this.wrap.style.setProperty("--hp-sign-w", `${size * 100}%`);
    this.sign = document.createElement("video");
    this.sign.muted = true;
    this.sign.playsInline = true;
    this.sign.preload = "none";
    this.sign.setAttribute("aria-hidden", "true");
    this.sign.disablePictureInPicture = true;
    this.wrap.appendChild(this.sign);
    this.wrap.addEventListener("pointerdown", this.onDrag);
    for (const ev of ["click", "dblclick"]) this.wrap.addEventListener(ev, (e) => e.stopPropagation());
    ctx.overlayEl.appendChild(this.wrap);
    this.placeCorner();
    if (options.button !== false) {
      const { btn } = ctx.addButton(this.label, HAND_ICON, () => this.toggle());
      this.button = btn;
    }
    this.registerToggle();
    const v = ctx.videoEl;
    const { signal } = this.abort;
    v.addEventListener("play", this.onMainPlay, { signal });
    v.addEventListener("pause", this.onMainPause, { signal });
    v.addEventListener("seeked", this.resync, { signal });
    v.addEventListener("ratechange", this.resync, { signal });
    v.addEventListener("emptied", this.onMainPause, { signal });
    if (this.restore()) this.toggle(true, false);
  }
  get label() {
    return this.options.label || this.ctx.i18n.signLanguage;
  }
  get enabled() {
    return this.on;
  }
  refreshLabels() {
    var _a;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", this.label);
    this.registerToggle();
  }
  destroy() {
    var _a;
    this.abort.abort();
    if (this.timer) clearInterval(this.timer);
    this.sign.pause();
    this.sign.removeAttribute("src");
    this.sign.load();
    this.wrap.remove();
    (_a = this.button) == null ? void 0 : _a.remove();
    this.ctx.unregisterToggle(TOGGLE_KEY);
  }
  restore() {
    try {
      const v = storageGet(STORE);
      if (v === "0" || v === "1") return v === "1";
    } catch {
    }
    return !!this.options.default;
  }
  registerToggle() {
    const t = this.ctx.i18n;
    this.ctx.registerToggle({
      key: TOGGLE_KEY,
      label: this.label,
      getValueLabel: () => this.on ? t.signLanguageOn : t.signLanguageOff,
      onToggle: () => this.toggle()
    });
  }
  /** Aç / kapat; `remember` false ise tercih yazılmaz (başlangıçta geri yükleme). */
  toggle(force, remember = true) {
    var _a;
    const on = force ?? !this.on;
    if (on === this.on) return;
    if (on && !isSafeUrl(this.options.src)) return;
    this.on = on;
    if (on && !this.loaded) {
      this.sign.preload = "auto";
      this.sign.src = this.options.src;
      this.loaded = true;
    }
    this.render();
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-pressed", String(on));
    if (on) {
      this.timer ?? (this.timer = setInterval(this.tick, 1e3));
      this.resync();
      if (!this.ctx.videoEl.paused) this.onMainPlay();
    } else {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      this.sign.pause();
    }
    if (remember) {
      try {
        storageSet(STORE, on ? "1" : "0");
      } catch {
      }
    }
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:signlanguage", { detail: { state: on ? "on" : "off", position: this.corner } }));
  }
  render() {
    this.wrap.hidden = !this.on || this.ctx.isAdActive();
  }
  target() {
    return Math.max(0, this.ctx.videoEl.currentTime + (this.options.offset ?? 0));
  }
  placeCorner() {
    this.wrap.setAttribute("data-corner", this.corner);
    this.wrap.style.removeProperty("left");
    this.wrap.style.removeProperty("top");
  }
}
registerLocaleStrings(strings);
function installSignLanguage(ctx, options) {
  return new SignLanguage(ctx, options);
}
export {
  SignLanguage,
  installSignLanguage
};
