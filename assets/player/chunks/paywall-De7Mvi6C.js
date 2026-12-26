/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, h as formatTime, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { m as makeModal } from "./modal-BfUWWpso.js";
import { i as isSafeUrl } from "./safe-url-Cesbfod-.js";
const strings = {
  tr: {
    paywallTitle: "Devamını izlemek için abone olun",
    paywallText: "Ücretsiz önizleme sona erdi. Abone olarak videonun tamamını ve tüm arşivi izleyebilirsiniz.",
    paywallSubscribe: "Abone ol",
    paywallLogin: "Giriş yap",
    paywallPreview: (time) => `Önizleme · ${time}`
  },
  en: {
    paywallTitle: "Subscribe to keep watching",
    paywallText: "The free preview has ended. Subscribe to watch the full video and the whole archive.",
    paywallSubscribe: "Subscribe",
    paywallLogin: "Sign in",
    paywallPreview: (time) => `Preview · ${time}`
  }
};
const css = `/* ── Ödeme duvarı (options.paywall) ── */
.hp-paywall {
    position: absolute;
    inset: 0;
    z-index: 40;
    display: grid;
    place-items: center;
    padding: 16px;
    overflow: hidden;
    background: var(--hp-screen-scrim, rgba(0, 0, 0, 0.62));
    backdrop-filter: blur(12px) saturate(140%);
    -webkit-backdrop-filter: blur(12px) saturate(140%);
    color: var(--hp-card-text, #fff);
    font: 14px/1.45 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    text-align: center;
    animation: hp-redirect-fade 0.25s ease-out;
}
.hp-paywall-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.35;
    filter: blur(2px);
}
.hp-paywall-card {
    position: relative;
    display: grid;
    justify-items: center;
    gap: 8px;
    max-width: 440px;
}
.hp-paywall-icon {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--hp-color-accent) 22%, transparent);
    color: var(--hp-color-accent);
}
.hp-paywall-icon svg {
    width: 22px;
    height: 22px;
}
.hp-paywall-title {
    margin: 2px 0 0;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.25;
}
.hp-paywall-text {
    margin: 0;
    opacity: 0.85;
}
.hp-paywall-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 8px;
}
.hp-paywall-btn {
    display: inline-flex;
    align-items: center;
    padding: 9px 18px;
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 999px;
    background: transparent;
    color: var(--hp-card-text, #fff);
    font: inherit;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
}
.hp-paywall-btn:hover {
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.12));
}
.hp-paywall-btn.primary {
    border-color: var(--hp-color-accent);
    background: var(--hp-color-accent);
    color: var(--hp-color-on-accent, #fff);
}
.hp-paywall-btn.primary:hover {
    filter: brightness(1.08);
}
.hp-paywall-btn:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
}
.hp-paywall-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    z-index: 23;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    font: 600 12px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    font-variant-numeric: tabular-nums;
    pointer-events: none;
}
.hp-paywall-badge[hidden] {
    display: none;
}
.video-area[data-compact] .hp-paywall-title {
    font-size: 16px;
}
.video-area[data-compact] .hp-paywall-text {
    display: none;
}
`;
const LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3Zm3 4a2 2 0 0 1 1 3.7V19h-2v-1.3A2 2 0 0 1 12 14Z"/></svg>';
const MAX_STEP = 1.5;
class Paywall {
  constructor(ctx, options) {
    __publicField(this, "locked", false);
    __publicField(this, "unlocked");
    __publicField(this, "watched", 0);
    __publicField(this, "lastTime", 0);
    __publicField(this, "wall", null);
    __publicField(this, "badge", null);
    __publicField(this, "abort", new AbortController());
    /** Süren erişim sorusu: ilk oynatmada önceden, sınırda yeniden (bu arada giriş yapmış olabilir). */
    __publicField(this, "access", null);
    __publicField(this, "check", () => {
      if (this.unlocked) return;
      const v = this.ctx.videoEl;
      if (this.ctx.isLive()) {
        const step = v.currentTime - this.lastTime;
        if (!v.paused && step > 0 && step <= MAX_STEP && !this.ctx.isAdActive()) this.watched += step;
      }
      this.lastTime = v.currentTime;
      this.renderBadge();
      if (!this.locked && this.used() >= this.limit - 0.05 && (this.ctx.isLive() || Number.isFinite(v.duration))) this.lock();
    });
    /** VOD'da sınırı geçen sarma sınıra çekilir ve duvar açılır. */
    __publicField(this, "onSeeking", () => {
      if (this.unlocked || this.ctx.isLive()) return;
      const v = this.ctx.videoEl;
      if (v.currentTime > this.limit) {
        v.currentTime = this.limit;
        this.lock();
      }
    });
    __publicField(this, "onPlay", () => {
      if (this.locked && !this.unlocked) this.ctx.videoEl.pause();
      if (this.unlocked || this.locked || this.access || !this.options.checkAccess) return;
      void this.ask().then((ok) => {
        if (ok) this.unlock();
        else this.access = null;
      });
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "paywall", css);
    this.unlocked = !!options.unlocked;
    const v = ctx.videoEl;
    const signal = this.abort.signal;
    v.addEventListener("timeupdate", this.check, { signal });
    v.addEventListener("seeking", this.onSeeking, { signal });
    v.addEventListener("play", this.onPlay, { signal });
    v.addEventListener("loadedmetadata", this.check, { signal });
    if (options.badge !== false && !this.unlocked) {
      const b = document.createElement("div");
      b.className = "hp-paywall-badge";
      b.setAttribute("part", "paywall-badge");
      b.hidden = true;
      ctx.overlayEl.appendChild(b);
      this.badge = b;
    }
    this.check();
  }
  get limit() {
    return Math.max(0, this.options.previewSeconds || 0);
  }
  /** Aynı ayarların yeni callback'leri (fonksiyonlar karşılaştırma anahtarına girmez). */
  setOptions(options) {
    this.options = options;
    this.access = null;
    if (options.unlocked) this.unlock();
  }
  /** Kilidi açar (abone oldu / giriş yaptı); duvar açıksa kalkar ve oynatma kaldığı yerden sürer. */
  unlock() {
    var _a;
    if (this.unlocked) return;
    const wasLocked = this.locked;
    this.unlocked = true;
    this.locked = false;
    this.hideWall();
    (_a = this.badge) == null ? void 0 : _a.remove();
    this.badge = null;
    this.emit("unlock");
    if (wasLocked) void this.ctx.videoEl.play().catch(() => {
    });
  }
  refreshLabels() {
    if (this.wall) {
      this.hideWall();
      this.showWall();
    }
    this.renderBadge();
  }
  destroy() {
    var _a;
    this.abort.abort();
    this.hideWall();
    (_a = this.badge) == null ? void 0 : _a.remove();
    this.badge = null;
  }
  emit(state, action) {
    return this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:paywall", { detail: { state, action, time: this.ctx.videoEl.currentTime }, cancelable: state === "click" })
    );
  }
  /** Canlıda izlenen süre, VOD'da videonun saniyesi önizleme sınırına göre ölçülür. */
  used() {
    return this.ctx.isLive() ? this.watched : this.ctx.videoEl.currentTime;
  }
  ask() {
    const check = this.options.checkAccess;
    this.access ?? (this.access = Promise.resolve().then(() => check == null ? void 0 : check()).then((ok) => ok === true).catch(() => false));
    return this.access;
  }
  lock() {
    if (this.locked) return;
    this.locked = true;
    const v = this.ctx.videoEl;
    v.pause();
    if (!this.ctx.isLive() && v.currentTime > this.limit) v.currentTime = this.limit;
    if (!this.options.checkAccess) return this.showLocked();
    void this.ask().then((ok) => {
      this.access = null;
      if (this.unlocked || !this.locked) return;
      if (ok) this.unlock();
      else this.showLocked();
    });
  }
  showLocked() {
    this.showWall();
    this.emit("shown");
  }
  renderBadge() {
    const b = this.badge;
    if (!b) return;
    const left = Math.max(0, this.limit - this.used());
    b.hidden = this.locked || this.unlocked || this.ctx.isAdActive() || this.used() <= 0;
    b.textContent = this.ctx.i18n.paywallPreview(formatTime(left));
  }
  button(action, kind, fallback) {
    const url = (action == null ? void 0 : action.onClick) ? void 0 : action == null ? void 0 : action.url;
    const el = document.createElement(isSafeUrl(url) ? "a" : "button");
    el.className = `hp-paywall-btn${kind === "subscribe" ? " primary" : ""}`;
    el.setAttribute("part", `paywall-${kind}`);
    el.textContent = (action == null ? void 0 : action.label) || fallback;
    if (el instanceof HTMLAnchorElement) el.href = url;
    else el.type = "button";
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.emit("click", kind)) return e.preventDefault();
      const handler = action == null ? void 0 : action.onClick;
      if (!handler) return;
      e.preventDefault();
      void Promise.resolve().then(() => handler()).then((ok) => {
        if (ok === true) this.unlock();
      }).catch(() => {
      });
    });
    return el;
  }
  showWall() {
    var _a;
    if (this.wall) return;
    const o = this.options;
    const t = this.ctx.i18n;
    const wall = document.createElement("div");
    wall.className = "hp-paywall";
    wall.setAttribute("part", "paywall");
    wall.setAttribute("role", "dialog");
    wall.setAttribute("aria-modal", "true");
    if (o.image && isSafeUrl(o.image)) {
      const img = document.createElement("img");
      img.className = "hp-paywall-bg";
      img.src = o.image;
      img.alt = "";
      wall.appendChild(img);
    }
    const card = document.createElement("div");
    card.className = "hp-paywall-card";
    const icon = document.createElement("div");
    icon.className = "hp-paywall-icon";
    icon.innerHTML = LOCK_SVG;
    const h = document.createElement("h3");
    h.className = "hp-paywall-title";
    h.textContent = o.title || t.paywallTitle;
    const p = document.createElement("p");
    p.className = "hp-paywall-text";
    p.textContent = o.text || t.paywallText;
    const actions = document.createElement("div");
    actions.className = "hp-paywall-actions";
    actions.appendChild(this.button(o.subscribe, "subscribe", t.paywallSubscribe));
    if (o.login !== false) actions.appendChild(this.button(o.login, "login", t.paywallLogin));
    card.append(icon, h, p, actions);
    wall.appendChild(card);
    wall.setAttribute("aria-label", h.textContent);
    for (const ev of ["pointerdown", "click", "dblclick"]) wall.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.overlayEl.appendChild(wall);
    makeModal(wall);
    this.wall = wall;
    this.ctx.blockChrome();
    (_a = actions.firstElementChild) == null ? void 0 : _a.focus({ preventScroll: true });
  }
  hideWall() {
    if (!this.wall) return;
    this.wall.remove();
    this.wall = null;
    this.ctx.unblockChrome();
  }
}
registerLocaleStrings(strings);
function installPaywall(ctx, options) {
  return new Paywall(ctx, options);
}
export {
  Paywall,
  installPaywall
};
