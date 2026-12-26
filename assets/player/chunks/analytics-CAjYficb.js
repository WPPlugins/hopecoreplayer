/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { i as isScrubbing } from "./scrub-COgEm0Sa.js";
import { g as getPrivacy } from "./player-Fg5MUbEH.js";
const DEFAULT_INTERVAL_MS = 15e3;
const MILESTONES = [25, 50, 75];
const MIN_REBUFFER_MS = 250;
const VOLUME_DEBOUNCE_MS = 500;
const FULLSCREEN_EVENTS = ["fullscreenchange", "webkitfullscreenchange"];
const VIDEO_FULLSCREEN_EVENTS = ["webkitbeginfullscreen", "webkitendfullscreen"];
const PIP_EVENTS = ["enterpictureinpicture", "leavepictureinpicture", "webkitpresentationmodechanged"];
function newSessionId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}
class QoeTracker {
  constructor(ctx, options) {
    __publicField(this, "sessionId", newSessionId());
    __publicField(this, "sessionStart", performance.now());
    __publicField(this, "queue", []);
    __publicField(this, "m", emptyMetrics());
    __publicField(this, "playIntentAt", null);
    __publicField(this, "started", false);
    __publicField(this, "lastPos", 0);
    __publicField(this, "seeking", false);
    __publicField(this, "stallAt", null);
    __publicField(this, "adStartAt", null);
    __publicField(this, "volumeTimer", null);
    __publicField(this, "lastVolumeKey", "");
    __publicField(this, "fullscreen", false);
    __publicField(this, "pip", false);
    __publicField(this, "bitrateTime", 0);
    __publicField(this, "bitrateSum", 0);
    __publicField(this, "lastLevelKey", "");
    __publicField(this, "milestones", /* @__PURE__ */ new Set());
    __publicField(this, "timer", null);
    __publicField(this, "srcAtStart", null);
    __publicField(this, "abort", new AbortController());
    // ── Olaylar ──
    __publicField(this, "onLoadStart", () => {
      var _a, _b, _c, _d;
      const src = this.ctx.currentSrc();
      if (!src || src === this.srcAtStart) return;
      if (!this.started) {
        this.srcAtStart = src;
        this.sessionId = ((_b = (_a = this.ctx).sessionId) == null ? void 0 : _b.call(_a)) ?? this.sessionId;
        return;
      }
      this.endSession("source");
      this.sessionId = ((_d = (_c = this.ctx).sessionId) == null ? void 0 : _d.call(_c)) ?? newSessionId();
      this.sessionStart = performance.now();
      this.m = emptyMetrics();
      this.playIntentAt = null;
      this.started = false;
      this.lastPos = 0;
      this.stallAt = null;
      this.bitrateTime = 0;
      this.bitrateSum = 0;
      this.lastLevelKey = "";
      this.milestones.clear();
      this.srcAtStart = src;
      this.track("session_start");
    });
    __publicField(this, "onPlay", () => {
      if (this.ctx.isAdActive() || isScrubbing(this.ctx.videoEl)) return;
      if (!this.started) {
        this.playIntentAt ?? (this.playIntentAt = performance.now());
        return;
      }
      this.track("resume");
    });
    __publicField(this, "onPlaying", () => {
      this.endStall();
      if (this.ctx.isAdActive() || this.started) return;
      this.started = true;
      const from = this.playIntentAt ?? performance.now();
      this.m.startupMs = Math.max(0, Math.round(performance.now() - from));
      this.track("start", { startupMs: this.m.startupMs, engine: this.ctx.engine() });
      this.ga4("video_start", {});
    });
    __publicField(this, "onPause", () => {
      if (isScrubbing(this.ctx.videoEl)) return;
      this.endStall();
      const v = this.ctx.videoEl;
      if (!this.started || v.ended || this.ctx.isAdActive()) return;
      this.track("pause");
    });
    __publicField(this, "onWaiting", () => {
      const v = this.ctx.videoEl;
      if (!this.started || this.seeking || v.seeking || v.paused || this.ctx.isAdActive() || this.stallAt !== null) return;
      this.stallAt = performance.now();
    });
    __publicField(this, "onSeeking", () => {
      this.stallAt = null;
      if (this.seeking) return;
      this.seeking = true;
      if (!this.started) return;
      this.m.seekCount++;
      this.track("seek", { from: round(this.lastPos), to: round(this.ctx.videoEl.currentTime) });
    });
    __publicField(this, "onSeeked", () => {
      this.seeking = false;
      this.lastPos = this.ctx.videoEl.currentTime;
    });
    __publicField(this, "onTimeUpdate", () => {
      const v = this.ctx.videoEl;
      const pos = v.currentTime;
      const delta = pos - this.lastPos;
      this.lastPos = pos;
      if (this.ctx.isAdActive() || !this.started) return;
      if (this.stallAt !== null && delta > 0) this.endStall();
      if (!v.paused && !this.seeking && delta > 0 && delta < 2) {
        this.m.watchedSeconds += delta;
        const lvl = this.ctx.currentLevel();
        if (lvl == null ? void 0 : lvl.bitrate) {
          this.bitrateTime += delta;
          this.bitrateSum += delta * lvl.bitrate;
        }
      }
      this.checkLevel();
      const d = v.duration;
      if (Number.isFinite(d) && d > 0) {
        const pct = Math.min(100, pos / d * 100);
        if (pct > this.m.maxProgress) this.m.maxProgress = Math.round(pct * 10) / 10;
        for (const ms of MILESTONES) {
          if (pct >= ms && !this.milestones.has(ms)) {
            this.milestones.add(ms);
            this.track("progress", { percent: ms });
            this.ga4("video_progress", { video_percent: ms });
          }
        }
      }
    });
    __publicField(this, "onEnded", () => {
      if (this.ctx.isAdActive()) return;
      this.endStall();
      this.m.maxProgress = 100;
      this.track("ended");
      this.ga4("video_complete", {});
      this.flush("end");
    });
    __publicField(this, "onError", () => {
      const e = this.ctx.videoEl.error;
      if (!e || this.ctx.isAdActive()) return;
      this.m.errors++;
      this.track("error", { code: e.code, message: e.message || null, fatal: true });
    });
    __publicField(this, "onPlayerError", (e) => {
      const d = e.detail;
      if (this.ctx.videoEl.error && (d == null ? void 0 : d.code) === this.ctx.videoEl.error.code) return;
      this.m.errors++;
      this.track("error", { code: (d == null ? void 0 : d.code) ?? null, message: (d == null ? void 0 : d.message) ?? null, fatal: true });
    });
    __publicField(this, "onAdStart", (e) => {
      var _a;
      const type = ((_a = e.detail) == null ? void 0 : _a.type) ?? null;
      this.adStartAt = performance.now();
      this.m.adCount++;
      this.track("ad_start", { adType: type });
    });
    __publicField(this, "onVolume", () => {
      if (this.playIntentAt === null && !this.started) {
        this.lastVolumeKey = volumeKey(this.ctx.videoEl);
        return;
      }
      if (this.volumeTimer) clearTimeout(this.volumeTimer);
      this.volumeTimer = setTimeout(() => {
        this.volumeTimer = null;
        const v = this.ctx.videoEl;
        const key = volumeKey(v);
        if (key === this.lastVolumeKey) return;
        this.lastVolumeKey = key;
        const data = { volume: Math.round(v.volume * 100) / 100, muted: v.muted };
        this.track("volume", data);
        this.ga4("video_volume", data);
      }, VOLUME_DEBOUNCE_MS);
    });
    __publicField(this, "onFullscreen", (e) => {
      const active = e.type === "webkitbeginfullscreen" ? true : e.type === "webkitendfullscreen" ? false : this.ctx.isFullscreen();
      if (active === this.fullscreen) return;
      this.fullscreen = active;
      this.track("fullscreen", { active });
      this.ga4("video_fullscreen", { active });
    });
    __publicField(this, "onPip", (e) => {
      const v = this.ctx.videoEl;
      const active = e.type === "enterpictureinpicture" ? true : e.type === "leavepictureinpicture" ? false : v.webkitPresentationMode === "picture-in-picture";
      if (active === this.pip) return;
      this.pip = active;
      this.track("pip", { active });
      this.ga4("video_pip", { active });
    });
    __publicField(this, "onAdEnd", (e) => {
      var _a;
      const type = ((_a = e.detail) == null ? void 0 : _a.type) ?? null;
      if (this.adStartAt !== null) this.m.adMs += Math.round(performance.now() - this.adStartAt);
      this.adStartAt = null;
      if (!this.started && this.playIntentAt !== null) this.playIntentAt = performance.now();
      this.track("ad_end", { adType: type });
    });
    __publicField(this, "onInterval", () => {
      const v = this.ctx.videoEl;
      if (this.started && !v.paused && !v.ended) this.track("heartbeat");
      this.flush("interval");
    });
    __publicField(this, "onPageHide", () => this.endSession("pagehide"));
    __publicField(this, "onVisibility", () => {
      if (document.visibilityState === "hidden") this.flush("pagehide");
    });
    var _a;
    this.ctx = ctx;
    this.options = options;
    const v = ctx.videoEl;
    v.addEventListener("play", this.onPlay, { signal: this.abort.signal });
    v.addEventListener("playing", this.onPlaying, { signal: this.abort.signal });
    v.addEventListener("pause", this.onPause, { signal: this.abort.signal });
    v.addEventListener("waiting", this.onWaiting, { signal: this.abort.signal });
    v.addEventListener("seeking", this.onSeeking, { signal: this.abort.signal });
    v.addEventListener("seeked", this.onSeeked, { signal: this.abort.signal });
    v.addEventListener("timeupdate", this.onTimeUpdate, { signal: this.abort.signal });
    v.addEventListener("ended", this.onEnded, { signal: this.abort.signal });
    v.addEventListener("error", this.onError, { signal: this.abort.signal });
    v.addEventListener("loadstart", this.onLoadStart, { signal: this.abort.signal });
    v.addEventListener("volumechange", this.onVolume, { signal: this.abort.signal });
    for (const n of VIDEO_FULLSCREEN_EVENTS) v.addEventListener(n, this.onFullscreen, { signal: this.abort.signal });
    for (const n of PIP_EVENTS) v.addEventListener(n, this.onPip, { signal: this.abort.signal });
    for (const n of FULLSCREEN_EVENTS) document.addEventListener(n, this.onFullscreen, { signal: this.abort.signal });
    this.lastVolumeKey = volumeKey(v);
    ctx.hostEl.addEventListener("hp:error", this.onPlayerError, { signal: this.abort.signal });
    ctx.hostEl.addEventListener("hp:adstart", this.onAdStart, { signal: this.abort.signal });
    ctx.hostEl.addEventListener("hp:adend", this.onAdEnd, { signal: this.abort.signal });
    window.addEventListener("pagehide", this.onPageHide, { signal: this.abort.signal });
    document.addEventListener("visibilitychange", this.onVisibility, { signal: this.abort.signal });
    this.timer = setInterval(this.onInterval, Math.max(1e3, options.intervalMs ?? DEFAULT_INTERVAL_MS));
    this.srcAtStart = ctx.currentSrc();
    this.sessionId = ((_a = ctx.sessionId) == null ? void 0 : _a.call(ctx)) ?? this.sessionId;
    this.track("session_start");
  }
  get metrics() {
    return this.snapshot();
  }
  destroy() {
    this.endSession("destroy");
    this.abort.abort();
    if (this.volumeTimer) clearTimeout(this.volumeTimer);
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
  endStall() {
    if (this.stallAt === null) return;
    const ms = Math.round(performance.now() - this.stallAt);
    this.stallAt = null;
    if (ms < MIN_REBUFFER_MS) return;
    this.m.rebufferCount++;
    this.m.rebufferMs += ms;
    this.track("rebuffer", { durationMs: ms });
  }
  checkLevel() {
    const lvl = this.ctx.currentLevel();
    if (!lvl) return;
    const key = `${lvl.height}:${lvl.bitrate ?? ""}`;
    if (key === this.lastLevelKey) return;
    const first = this.lastLevelKey === "";
    this.lastLevelKey = key;
    this.m.height = lvl.height;
    this.m.bitrate = lvl.bitrate;
    if (first) return;
    this.m.qualitySwitches++;
    this.track("quality", { height: lvl.height, bitrate: lvl.bitrate });
  }
  // ── Kayıt / gönderim ──
  track(type, data) {
    var _a, _b;
    const event = { type, at: Math.round(performance.now() - this.sessionStart), position: round(this.ctx.videoEl.currentTime), ...data ? { data } : {} };
    this.queue.push(event);
    const metrics = this.snapshot();
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:analytics", { detail: { event, metrics } }));
    try {
      (_b = (_a = this.options).onEvent) == null ? void 0 : _b.call(_a, event, metrics);
    } catch (err) {
      console.error("[hope-player] analytics.onEvent:", err);
    }
  }
  endSession(reason) {
    if (!this.queue.length && !this.started) return;
    this.endStall();
    this.track("session_end");
    this.flush(reason);
  }
  flush(reason) {
    var _a;
    if (!this.queue.length) return;
    const events = this.queue.splice(0);
    if (!this.options.endpoint || !getPrivacy().analytics) return;
    const v = this.ctx.videoEl;
    let payload = {
      v: 1,
      sessionId: this.sessionId,
      videoId: this.options.videoId ?? this.ctx.playerId() ?? this.ctx.currentSrc() ?? "",
      src: this.ctx.currentSrc(),
      reason,
      sentAt: Date.now(),
      events,
      metrics: this.snapshot(),
      ...this.options.custom ? { custom: this.options.custom } : {},
      engine: this.ctx.engine(),
      live: v.duration === Infinity,
      duration: Number.isFinite(v.duration) ? round(v.duration) : null
    };
    try {
      if (this.options.beforeSend) payload = this.options.beforeSend(payload);
    } catch (err) {
      console.error("[hope-player] analytics.beforeSend:", err);
    }
    if (!payload) return;
    const body = JSON.stringify(payload);
    const url = this.options.endpoint;
    const leaving = reason === "pagehide" || reason === "destroy";
    if (!this.options.headers && leaving && ((_a = navigator.sendBeacon) == null ? void 0 : _a.call(navigator, url, new Blob([body], { type: "application/json" })))) return;
    void fetch(url, { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json", ...this.options.headers } }).catch(() => {
    });
  }
  ga4(name, params) {
    const mode = this.options.ga4;
    if (!mode || !getPrivacy().analytics) return;
    const w = window;
    const v = this.ctx.videoEl;
    const data = {
      video_url: this.ctx.currentSrc() ?? void 0,
      video_title: this.options.videoId ?? this.ctx.playerId(),
      video_current_time: Math.round(v.currentTime),
      video_duration: Number.isFinite(v.duration) ? Math.round(v.duration) : void 0,
      video_provider: "hopeplayer",
      ...params
    };
    const useGtag = mode === "gtag" || mode === true && typeof w.gtag === "function";
    if (useGtag) {
      if (typeof w.gtag === "function") w.gtag("event", name, data);
      return;
    }
    if (mode === "dataLayer" || Array.isArray(w.dataLayer)) {
      w.dataLayer = w.dataLayer ?? [];
      w.dataLayer.push({ event: name, ...data });
    }
  }
  snapshot() {
    var _a, _b;
    const m = this.m;
    const stall = this.stallAt !== null ? performance.now() - this.stallAt : 0;
    const rebufferMs = m.rebufferMs + (stall >= MIN_REBUFFER_MS ? Math.round(stall) : 0);
    const watchMs = m.watchedSeconds * 1e3;
    const q = (_b = (_a = this.ctx.videoEl).getVideoPlaybackQuality) == null ? void 0 : _b.call(_a);
    return {
      ...m,
      watchedSeconds: round(m.watchedSeconds),
      rebufferMs,
      rebufferRatio: watchMs + rebufferMs > 0 ? Math.round(rebufferMs / (watchMs + rebufferMs) * 1e4) / 1e4 : 0,
      avgBitrate: this.bitrateTime > 0 ? Math.round(this.bitrateSum / this.bitrateTime) : null,
      droppedFrames: (q == null ? void 0 : q.droppedVideoFrames) ?? 0
    };
  }
}
function emptyMetrics() {
  return {
    startupMs: null,
    watchedSeconds: 0,
    rebufferCount: 0,
    rebufferMs: 0,
    rebufferRatio: 0,
    seekCount: 0,
    qualitySwitches: 0,
    avgBitrate: null,
    height: null,
    bitrate: null,
    maxProgress: 0,
    errors: 0,
    adCount: 0,
    adMs: 0,
    droppedFrames: 0
  };
}
const round = (n) => Math.round(n * 100) / 100;
const volumeKey = (v) => `${Math.round(v.volume * 100)}:${v.muted}`;
function installAnalytics(ctx, options) {
  return new QoeTracker(ctx, options);
}
export {
  QoeTracker,
  installAnalytics
};
