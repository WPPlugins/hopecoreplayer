/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { s as showToast } from "./toast-DF7JAJ3i.js";
const css = `/* ── Bağlantı koptu ekranı (options.reconnect) ── */
.hp-reconnect {
    position: absolute;
    inset: 0;
    z-index: 29;
    display: grid;
    place-items: center;
    padding: 16px;
    background: var(--hp-screen-scrim, rgba(8, 8, 12, 0.62));
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    color: var(--hp-card-text, #fff);
    font: 13px/1.45 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    text-align: center;
    opacity: 0;
    visibility: hidden;
    transition:
        opacity 0.25s,
        visibility 0s 0.25s;
}
.hp-reconnect[data-visible] {
    opacity: 1;
    visibility: visible;
    transition: opacity 0.25s;
}
.hp-reconnect-card {
    display: grid;
    justify-items: center;
    gap: 6px;
    max-width: 320px;
}
.hp-reconnect-icon {
    position: relative;
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    margin-bottom: 4px;
}
.hp-reconnect-icon svg {
    width: 38px;
    height: 38px;
    fill: none;
    stroke: currentColor;
    stroke-width: 3.4;
    stroke-linecap: round;
}
.hp-reconnect-ring {
    position: absolute;
    inset: 0;
    border: 2.5px solid rgba(255, 255, 255, 0.16);
    border-top-color: var(--hp-color-accent, #fff);
    border-radius: 50%;
    opacity: 0;
}
.hp-reconnect[data-state='trying'] .hp-reconnect-ring {
    opacity: 1;
    animation: hp-rc-spin 0.9s linear infinite;
}
.hp-reconnect[data-state='waiting'] :is(.hp-rc-w1, .hp-rc-w2, .hp-rc-w3) {
    animation: hp-rc-wave 1.6s ease-in-out infinite;
}
.hp-reconnect[data-state='waiting'] .hp-rc-w2 {
    animation-delay: 0.2s;
}
.hp-reconnect[data-state='waiting'] .hp-rc-w3 {
    animation-delay: 0.4s;
}
.hp-rc-slash {
    stroke-dasharray: 46;
    stroke-dashoffset: 46;
    transition: stroke-dashoffset 0.35s ease-out;
}
.hp-reconnect[data-state='offline'] .hp-rc-slash {
    stroke-dashoffset: 0;
}
.hp-reconnect[data-state='offline'] :is(.hp-rc-w1, .hp-rc-w2, .hp-rc-w3) {
    opacity: 0.35;
}
@keyframes hp-rc-spin {
    to {
        rotate: 360deg;
    }
}
@keyframes hp-rc-wave {
    0%,
    100% {
        opacity: 0.3;
    }
    50% {
        opacity: 1;
    }
}
.hp-reconnect-title {
    margin: 0;
    font-weight: 650;
    font-size: 16px;
}
.hp-reconnect-text {
    margin: 0;
    color: var(--hp-card-text-muted, rgba(255, 255, 255, 0.78));
}
.hp-reconnect-now {
    margin-top: 8px;
    padding: 7px 16px;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 999px;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.1));
    color: inherit;
    font: 600 12.5px/1.1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
}
.hp-reconnect-now[hidden] {
    display: none;
}
.hp-reconnect-now:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
@media (hover: hover) {
    .hp-reconnect-now:hover {
        background: var(--hp-card-control-bg-hover, rgba(255, 255, 255, 0.2));
    }
}
@media (max-height: 260px) {
    .hp-reconnect-icon {
        display: none;
    }
}
@media (prefers-reduced-motion: reduce) {
    .hp-reconnect,
    .hp-rc-slash {
        transition: none;
    }
    .hp-reconnect[data-state] :is(.hp-reconnect-ring, .hp-rc-w1, .hp-rc-w2, .hp-rc-w3) {
        animation: none;
    }
}
`;
const WIFI_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path class="hp-rc-w3" d="M6 18a26 26 0 0 1 36 0"/><path class="hp-rc-w2" d="M12 25a17.5 17.5 0 0 1 24 0"/><path class="hp-rc-w1" d="M18 32a9 9 0 0 1 12 0"/><circle cx="24" cy="38" r="2.6" fill="currentColor" stroke="none"/><path class="hp-rc-slash" d="M10 8l28 34"/></svg>';
class Reconnect {
  constructor(ctx, options) {
    __publicField(this, "el");
    __publicField(this, "abort", new AbortController());
    __publicField(this, "titleEl");
    __publicField(this, "textEl");
    __publicField(this, "ringEl");
    __publicField(this, "nowBtn");
    __publicField(this, "state", "idle");
    __publicField(this, "attempt", 0);
    __publicField(this, "timer", null);
    __publicField(this, "tick", null);
    __publicField(this, "stallTimer", null);
    __publicField(this, "verifyTimer", null);
    __publicField(this, "lostAt", 0);
    __publicField(this, "resumeAt", 0);
    __publicField(this, "wasPlaying", false);
    __publicField(this, "playing", false);
    __publicField(this, "gaveUp", false);
    __publicField(this, "dueAt", 0);
    /** Çevrimdışı ama tampondan oynuyor — ekran tampon bitince açılır. */
    __publicField(this, "offlineSoft", false);
    /** Hata anında duration NaN olabilir — son bilinen canlı durumu. */
    __publicField(this, "wasLiveHint", false);
    __publicField(this, "onPlaying", () => {
      this.playing = true;
      this.wasLiveHint = this.ctx.isLive();
      this.clearStall();
      if (navigator.onLine === false) return;
      if (this.active) this.restore();
      this.gaveUp = false;
    });
    /** Duraklatılmışken kopan bağlantı: oynamadan da yüklenince tamam. */
    __publicField(this, "onCanPlay", () => {
      if (this.state === "trying" && !this.wasPlaying) this.restore();
    });
    __publicField(this, "onPause", () => {
      this.playing = false;
      this.clearStall();
    });
    __publicField(this, "onProgress", () => {
      const v = this.ctx.videoEl;
      if (!this.active && Number.isFinite(v.currentTime)) this.resumeAt = v.currentTime;
      if (this.ctx.isLive()) this.wasLiveHint = true;
    });
    __publicField(this, "onWaiting", () => {
      if (!this.active && this.offlineSoft && navigator.onLine === false) return this.lose("offline");
      const secs = this.options.stallTimeout ?? 15;
      if (!secs || this.active || !this.ctx.isLive() || this.ctx.videoEl.paused || this.ctx.adActive()) return;
      this.clearStall();
      this.stallTimer = setTimeout(() => {
        this.stallTimer = null;
        const v = this.ctx.videoEl;
        if (!this.active && !v.paused && v.readyState < 3 && !this.ctx.adActive()) this.lose("stall");
      }, secs * 1e3);
    });
    __publicField(this, "onOffline", () => {
      if (this.gaveUp || !(this.applies() || this.wasLiveHint)) return;
      if (!this.active) {
        if (!this.playing && this.ctx.videoEl.paused) return;
        if (this.bufferAhead() > 1) {
          this.offlineSoft = true;
          showToast(this.ctx.overlayEl, this.ctx.i18n.reconnectOffline, 3e3);
          return;
        }
        this.lose("offline");
      } else this.setOffline();
    });
    __publicField(this, "onOnline", () => {
      this.offlineSoft = false;
      if (!this.active) return;
      this.clearTimer();
      this.show("trying");
      this.verifyTimer = setTimeout(() => {
        this.verifyTimer = null;
        if (this.active) this.tryNow();
      }, 1200);
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "reconnect", css);
    const el = document.createElement("div");
    el.className = "hp-reconnect";
    el.setAttribute("part", "reconnect");
    el.setAttribute("role", "alert");
    el.setAttribute("aria-live", "assertive");
    const card = document.createElement("div");
    card.className = "hp-reconnect-card";
    const icon = document.createElement("div");
    icon.className = "hp-reconnect-icon";
    icon.innerHTML = WIFI_ICON;
    this.ringEl = document.createElement("div");
    this.ringEl.className = "hp-reconnect-ring";
    icon.prepend(this.ringEl);
    this.titleEl = document.createElement("p");
    this.titleEl.className = "hp-reconnect-title";
    this.textEl = document.createElement("p");
    this.textEl.className = "hp-reconnect-text";
    this.nowBtn = document.createElement("button");
    this.nowBtn.type = "button";
    this.nowBtn.className = "hp-reconnect-now";
    this.nowBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.tryNow();
    });
    card.append(icon, this.titleEl, this.textEl, this.nowBtn);
    el.append(card);
    for (const ev of ["pointerdown", "click", "dblclick"]) el.addEventListener(ev, (e) => e.stopPropagation());
    ctx.overlayEl.appendChild(el);
    this.el = el;
    const v = ctx.videoEl;
    const signal = this.abort.signal;
    v.addEventListener("playing", this.onPlaying, { signal });
    v.addEventListener("pause", this.onPause, { signal });
    v.addEventListener("waiting", this.onWaiting, { signal });
    v.addEventListener("timeupdate", this.onProgress, { signal });
    v.addEventListener("canplay", this.onCanPlay, { signal });
    addEventListener("offline", this.onOffline, { signal });
    addEventListener("online", this.onOnline, { signal });
  }
  setOptions(o) {
    this.options = o;
  }
  get active() {
    return this.state !== "idle";
  }
  applies() {
    return this.ctx.isLive() || this.options.vod === true;
  }
  /** Hata ekranı açılmadan önce sorulur: true → bu hata burada ele alındı. */
  handle(code) {
    if (this.gaveUp) return false;
    if (this.active) {
      if (this.state === "trying") this.schedule();
      return true;
    }
    const offline = navigator.onLine === false;
    if (code !== 2 && !offline) return false;
    if (!this.applies() && !this.wasLiveHint) return false;
    this.lose(offline ? "offline" : "error");
    return true;
  }
  clearStall() {
    if (this.stallTimer) clearTimeout(this.stallTimer);
    this.stallTimer = null;
  }
  bufferAhead() {
    const v = this.ctx.videoEl;
    const b = v.buffered;
    for (let i = 0; i < b.length; i++) if (b.start(i) <= v.currentTime + 0.1 && b.end(i) > v.currentTime) return b.end(i) - v.currentTime;
    return 0;
  }
  emit(state, extra = {}) {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:reconnect", { detail: { state, attempt: this.attempt, ...extra } }));
  }
  lose(reason) {
    this.offlineSoft = false;
    this.attempt = 0;
    this.lostAt = Date.now();
    this.wasPlaying = this.playing || !this.ctx.videoEl.paused || reason !== "error";
    this.clearStall();
    this.emit("lost", { reason });
    if (navigator.onLine === false) this.setOffline();
    else this.schedule();
  }
  setOffline() {
    this.clearTimer();
    this.show("offline");
    this.emit("offline");
  }
  delay() {
    const first = Math.max(0.5, this.options.initialDelay ?? 2);
    const max = Math.max(first, this.options.maxDelay ?? 30);
    const d = Math.min(max, first * 2 ** Math.max(0, this.attempt - 1));
    return d * (0.85 + Math.random() * 0.3);
  }
  schedule() {
    this.clearTimer();
    if (navigator.onLine === false) return this.setOffline();
    if (this.attempt >= Math.max(1, this.options.maxAttempts ?? 20)) return this.fail();
    const d = this.delay();
    this.dueAt = Date.now() + d * 1e3;
    this.show("waiting");
    this.emit("retry", { delay: Math.round(d * 1e3) });
    this.timer = setTimeout(() => this.tryNow(), d * 1e3);
    this.tick = setInterval(() => this.renderText(), 250);
  }
  tryNow() {
    if (!this.active) return;
    this.clearTimer();
    if (navigator.onLine === false) return this.setOffline();
    this.attempt++;
    this.show("trying");
    const v = this.ctx.videoEl;
    const resume = this.ctx.isLive() || this.wasLiveHint ? 0 : this.resumeAt;
    void Promise.resolve(this.ctx.reload(resume)).then(() => {
      if (this.wasPlaying && this.active) void v.play().catch(() => {
      });
    }).catch(() => {
    });
    this.timer = setTimeout(() => this.active && this.state === "trying" && this.schedule(), 1e4);
  }
  restore() {
    const downtime = Date.now() - this.lostAt;
    this.clearTimer();
    this.state = "idle";
    this.el.removeAttribute("data-visible");
    const live = this.ctx.isLive() || this.wasLiveHint;
    showToast(this.ctx.overlayEl, live ? this.ctx.i18n.reconnectRestoredLive : this.ctx.i18n.reconnectRestored, 2200);
    this.emit("restored", { downtime });
    this.attempt = 0;
  }
  fail() {
    this.clearTimer();
    this.state = "idle";
    this.el.removeAttribute("data-visible");
    this.gaveUp = true;
    this.emit("failed");
    this.ctx.showError();
  }
  show(state) {
    this.state = state;
    this.el.dataset.state = state;
    this.el.setAttribute("data-visible", "");
    this.renderText();
  }
  renderText() {
    const t = this.ctx.i18n;
    const s = this.state;
    const live = this.ctx.isLive() || this.wasLiveHint;
    this.titleEl.textContent = s === "offline" ? t.reconnectOffline : live ? t.reconnectLiveTitle : t.reconnectTitle;
    const secs = Math.max(1, Math.ceil((this.dueAt - Date.now()) / 1e3));
    if (s === "offline") this.textEl.textContent = live ? t.reconnectOfflineLive : t.reconnectOfflineText;
    else if (s === "trying") this.textEl.textContent = live ? t.reconnectTryingLive : t.reconnectTrying;
    else this.textEl.textContent = live ? t.reconnectWaitLive(secs) : t.reconnectWait(secs);
    this.nowBtn.textContent = t.reconnectNow;
    this.nowBtn.hidden = s === "trying" || s === "offline";
  }
  refreshLabels() {
    if (this.active) this.renderText();
  }
  clearTimer() {
    if (this.timer) clearTimeout(this.timer);
    if (this.tick) clearInterval(this.tick);
    if (this.verifyTimer) clearTimeout(this.verifyTimer);
    this.timer = this.tick = this.verifyTimer = null;
  }
  /** Kaynak değişti — eski durumu bırak. */
  reset() {
    this.clearTimer();
    this.clearStall();
    this.state = "idle";
    this.gaveUp = false;
    this.offlineSoft = false;
    this.wasLiveHint = false;
    this.resumeAt = 0;
    this.el.removeAttribute("data-visible");
  }
  destroy() {
    this.reset();
    this.abort.abort();
    this.el.remove();
  }
}
const strings = {
  tr: {
    reconnectTitle: "Bağlantı koptu",
    reconnectLiveTitle: "Canlı yayın kesildi",
    reconnectOffline: "İnternet bağlantısı yok",
    reconnectOfflineText: "Bağlantı gelince video kaldığı yerden devam edecek.",
    reconnectOfflineLive: "Bağlantı gelince canlı yayına dönülecek.",
    reconnectTrying: "Yeniden bağlanılıyor…",
    reconnectTryingLive: "Canlı yayına bağlanılıyor…",
    reconnectWait: (s) => `${s} sn içinde tekrar denenecek`,
    reconnectWaitLive: (s) => `${s} sn içinde canlı yayına dönülecek`,
    reconnectNow: "Şimdi dene",
    reconnectRestored: "Bağlantı geri geldi",
    reconnectRestoredLive: "Canlı yayına dönüldü"
  },
  en: {
    reconnectTitle: "Connection lost",
    reconnectLiveTitle: "The live stream was interrupted",
    reconnectOffline: "No internet connection",
    reconnectOfflineText: "The video will continue when you are back online.",
    reconnectOfflineLive: "The live stream will come back when you are online.",
    reconnectTrying: "Reconnecting…",
    reconnectTryingLive: "Getting back to the live stream…",
    reconnectWait: (s) => `Trying again in ${s} s`,
    reconnectWaitLive: (s) => `Back to the live stream in ${s} s`,
    reconnectNow: "Try now",
    reconnectRestored: "Connection restored",
    reconnectRestoredLive: "Back to the live stream"
  }
};
registerLocaleStrings(strings);
function installReconnect(ctx, options) {
  return new Reconnect(ctx, options);
}
export {
  Reconnect,
  installReconnect
};
