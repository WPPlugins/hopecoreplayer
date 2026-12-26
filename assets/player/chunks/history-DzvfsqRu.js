/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { h as formatTime, b as storageSet, e as storageGet, a as adoptStyle } from "./player-Fg5MUbEH.js";
import { s as seekWhenReady } from "./seekWhenReady-C3WbTl81.js";
const css = `/* ── history: "Kaldığınız yerden devam: 0:42 · Baştan başla" bildirimi ── */
.hp-history-notice {
    position: absolute;
    left: 16px;
    bottom: 76px;
    z-index: 23;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    max-width: calc(100% - 32px);
    padding: 8px 8px 8px 14px;
    border-radius: 999px;
    background: var(--hp-card-bg, rgba(14, 14, 18, 0.82));
    color: var(--hp-card-text, #fff);
    font: 500 13px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    backdrop-filter: blur(6px);
    box-shadow: var(--hp-card-shadow, 0 10px 28px -12px rgba(0, 0, 0, 0.8));
    animation: hp-redirect-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    transition: bottom 0.25s;
}
.video-area[data-chrome-hidden] .hp-history-notice {
    bottom: 16px;
}
.hp-history-restart {
    flex-shrink: 0;
    padding: 6px 12px;
    border: 0;
    border-radius: 999px;
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #0a0a0a);
    font: 600 12.5px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
}
.hp-history-restart:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
.video-area[data-compact] .hp-history-notice {
    left: 8px;
    bottom: 56px;
    gap: 8px;
    padding: 6px 6px 6px 10px;
    font-size: 11.5px;
}
.video-area[data-compact][data-chrome-hidden] .hp-history-notice {
    bottom: 10px;
}
@media (prefers-reduced-motion: reduce) {
    .hp-history-notice {
        animation: none;
    }
}
`;
const POSITIONS_KEY = "hp-history-positions";
const VOLUME_KEY = "hp-history-volume";
const DEFAULT_MIN_WATCHED = 10;
const DEFAULT_END_MARGIN = 15;
const DEFAULT_MAX_ENTRIES = 50;
const DEFAULT_TTL_DAYS = 30;
const SAVE_EVERY_MS = 5e3;
const NOTICE_MS = 6e3;
class PlaybackHistory {
  constructor(ctx, options) {
    __publicField(this, "key", null);
    __publicField(this, "lastSaveAt", 0);
    __publicField(this, "noticeEl", null);
    __publicField(this, "noticeTimer", null);
    __publicField(this, "noticeTime", 0);
    /** Reklam sırasında bekleyen bildirim (sn) — reklam bitince gösterilir. */
    __publicField(this, "noticeAfterAd", null);
    __publicField(this, "skipNextRestore");
    /** Bu yüklemenin meta verisi işlendi — kurulumdaki çağrı ile ardından gelen olay ikinci kez sarmasın. */
    __publicField(this, "handled", false);
    __publicField(this, "position");
    __publicField(this, "volume");
    __publicField(this, "minWatched");
    __publicField(this, "endMargin");
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onLoadStart", () => {
      this.handled = false;
    });
    __publicField(this, "onLoadedMetadata", () => {
      const v = this.ctx.videoEl;
      this.key = this.videoKey();
      this.lastSaveAt = 0;
      if (!this.key || !Number.isFinite(v.duration) || this.isStaleSource()) return;
      if (this.handled) return;
      this.handled = true;
      if (this.skipNextRestore) {
        this.skipNextRestore = false;
        return;
      }
      if (v.currentTime > 1) return;
      const entry = this.entries()[this.key];
      if (!entry || entry.t < this.minWatched || entry.t > v.duration - this.endMargin) return;
      seekWhenReady(v, entry.t, { attempts: 2 });
      this.showNotice(entry.t);
      this.emit("resumed", entry.t);
    });
    __publicField(this, "onTimeUpdate", () => {
      if (Date.now() - this.lastSaveAt < SAVE_EVERY_MS) return;
      this.savePosition();
    });
    __publicField(this, "onVisibility", () => {
      if (document.visibilityState === "hidden") this.savePosition();
    });
    __publicField(this, "savePosition", () => {
      const v = this.ctx.videoEl;
      if (!this.key || this.ctx.isAdActive() || v.seeking) return;
      const d = v.duration;
      if (!Number.isFinite(d) || d <= 0) return;
      this.lastSaveAt = Date.now();
      const t = v.currentTime;
      const all = this.entries();
      if (t >= d - this.endMargin) delete all[this.key];
      else if (t >= this.minWatched) all[this.key] = { t: Math.floor(t), d: Math.round(d), at: Date.now() };
      else return;
      this.store(all);
    });
    __publicField(this, "onEnded", () => {
      if (!this.key) return;
      const all = this.entries();
      delete all[this.key];
      this.store(all);
    });
    __publicField(this, "saveVolume", () => {
      if (this.ctx.isAdActive()) return;
      const v = this.ctx.videoEl;
      write(VOLUME_KEY, { volume: Math.round(v.volume * 100) / 100, muted: v.muted });
    });
    // ── Bildirim ──
    /** Doğrusal reklam başladı: bildirim reklamın üstünde kalmaz, reklam bitince yeniden çıkar. */
    __publicField(this, "onAdStart", (e) => {
      var _a;
      if (((_a = e.detail) == null ? void 0 : _a.linear) === false || !this.noticeEl) return;
      this.noticeAfterAd = this.noticeTime;
      this.hideNotice();
    });
    __publicField(this, "onAdEnd", (e) => {
      var _a;
      if (((_a = e.detail) == null ? void 0 : _a.linear) === false) return;
      const t = this.noticeAfterAd;
      this.noticeAfterAd = null;
      if (t !== null) this.showNotice(t);
    });
    this.ctx = ctx;
    this.options = options;
    this.position = options.position !== false;
    this.volume = options.volume !== false;
    this.minWatched = options.minWatched ?? DEFAULT_MIN_WATCHED;
    this.endMargin = options.endMargin ?? DEFAULT_END_MARGIN;
    this.skipNextRestore = ctx.linkTimePresent;
    const v = ctx.videoEl;
    const { signal } = this.abort;
    if (this.volume) {
      this.restoreVolume();
      v.addEventListener("volumechange", this.saveVolume, { signal });
    }
    if (this.position) {
      v.addEventListener("loadstart", this.onLoadStart, { signal });
      v.addEventListener("loadedmetadata", this.onLoadedMetadata, { signal });
      v.addEventListener("timeupdate", this.onTimeUpdate, { signal });
      v.addEventListener("pause", this.savePosition, { signal });
      v.addEventListener("seeked", this.savePosition, { signal });
      v.addEventListener("ended", this.onEnded, { signal });
      window.addEventListener("pagehide", this.savePosition, { signal });
      document.addEventListener("visibilitychange", this.onVisibility, { signal });
      ctx.hostEl.addEventListener("hp:adstart", this.onAdStart, { signal });
      ctx.hostEl.addEventListener("hp:adend", this.onAdEnd, { signal });
      if (v.readyState >= 1) this.onLoadedMetadata();
    }
  }
  destroy() {
    this.savePosition();
    this.abort.abort();
    this.hideNotice();
  }
  refreshLabels() {
    this.hideNotice();
  }
  // ── Konum ──
  videoKey() {
    if (this.options.id) return `id:${this.options.id}`;
    const src = this.ctx.currentSrc();
    if (!src || src.startsWith("blob:") || src.startsWith("data:")) return null;
    try {
      const u = new URL(src, location.href);
      u.hash = "";
      return u.href;
    } catch {
      return src;
    }
  }
  /** Meta veri, yerine yenisi istenmiş eski kaynağa ait (ör. seçenekler sayfa açıldıktan sonra verildi). */
  isStaleSource() {
    const playing = this.ctx.videoEl.currentSrc;
    const wanted = this.ctx.currentSrc();
    if (!playing || !wanted || playing.startsWith("blob:")) return false;
    try {
      return new URL(wanted, location.href).href !== playing;
    } catch {
      return false;
    }
  }
  /** Süresi geçenleri at, en yeni `maxEntries` kaydı tut. */
  store(all) {
    const ttl = (this.options.ttlDays ?? DEFAULT_TTL_DAYS) * 864e5;
    const max = this.options.maxEntries ?? DEFAULT_MAX_ENTRIES;
    const now = Date.now();
    const kept = Object.entries(all).filter(([, e]) => now - e.at < ttl).sort((a, b) => b[1].at - a[1].at).slice(0, max);
    write(POSITIONS_KEY, Object.fromEntries(kept));
  }
  entries() {
    const raw = read(POSITIONS_KEY);
    return raw && typeof raw === "object" ? raw : {};
  }
  // ── Ses ──
  restoreVolume() {
    const saved = read(VOLUME_KEY);
    if (!saved || typeof saved.volume !== "number") return;
    const v = this.ctx.videoEl;
    v.volume = Math.min(1, Math.max(0, saved.volume));
    v.muted = this.ctx.mutedRequested() || !!saved.muted;
  }
  showNotice(time) {
    if (this.options.notice === false) return;
    this.hideNotice();
    if (this.ctx.isAdActive()) {
      this.noticeAfterAd = time;
      return;
    }
    this.noticeTime = time;
    const t = this.ctx.i18n;
    const el = document.createElement("div");
    el.className = "hp-history-notice";
    el.setAttribute("part", "history-notice");
    el.setAttribute("role", "status");
    const text = document.createElement("span");
    text.textContent = t.historyResumed(formatTime(time));
    const restart = document.createElement("button");
    restart.type = "button";
    restart.className = "hp-history-restart";
    restart.textContent = t.historyRestart;
    restart.addEventListener("click", () => {
      const v = this.ctx.videoEl;
      v.currentTime = 0;
      if (this.key) {
        const all = this.entries();
        delete all[this.key];
        this.store(all);
      }
      this.emit("restart", 0);
      this.noticeAfterAd = null;
      this.hideNotice();
    });
    el.append(text, restart);
    for (const ev of ["pointerdown", "mousedown", "mouseup", "touchstart", "touchend", "click", "dblclick"]) el.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.overlayContainerEl.appendChild(el);
    this.noticeEl = el;
    this.noticeTimer = setTimeout(() => this.hideNotice(), NOTICE_MS);
  }
  hideNotice() {
    var _a;
    if (this.noticeTimer) clearTimeout(this.noticeTimer);
    this.noticeTimer = null;
    (_a = this.noticeEl) == null ? void 0 : _a.remove();
    this.noticeEl = null;
  }
  emit(state, time) {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:history", { detail: { state, time, id: this.key } }));
  }
}
function read(key) {
  try {
    return JSON.parse(storageGet(key) ?? "null");
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    storageSet(key, JSON.stringify(value));
  } catch {
  }
}
function installHistory(ctx, options) {
  adoptStyle(ctx.videoEl, "history", css);
  return new PlaybackHistory(ctx, options);
}
export {
  PlaybackHistory,
  installHistory
};
