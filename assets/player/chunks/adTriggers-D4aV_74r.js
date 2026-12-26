/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
import { i as isScrubbing } from "./scrub-COgEm0Sa.js";
import { f as firePixels } from "./trackingPixel-C1yES1kW.js";
import { s as safeUrl } from "./safe-url-Cesbfod-.js";
import { l as loadGpt } from "./gpt-BmA6629r.js";
const css = `/* ── Reklam tetikleyici (adTriggers) — Ad Manager out-of-page reklamı; kontrollerin (20) üstünde, hata ekranının (30)
   altında. Reklam div'i host'un light DOM'unda (GPT id ile bulur), kutudaki <slot>'a yansır — tam ekranda da görünür. */
.hp-adtrigger {
    position: absolute;
    inset: 0;
    z-index: 26;
    display: none;
    box-sizing: border-box;
    padding: 12px;
    justify-content: center;
    align-items: center;
    pointer-events: none;
}
.hp-adtrigger[data-open] {
    display: flex;
    animation: hp-adtrigger-in 0.3s ease-out;
}
.hp-adtrigger[data-backdrop] {
    background: var(--hp-screen-scrim, rgba(0, 0, 0, 0.62));
    pointer-events: auto;
}
.hp-adtrigger[data-layout='full'] {
    padding: 0;
}
/* 'none': yalnızca kreatifin yeri — kutu yok; kreatif kendi boyutunda sol üstte, gerisi tıklamaları geçirir. */
.hp-adtrigger[data-layout='none'] {
    padding: 0;
    align-items: flex-start;
    justify-content: flex-start;
}
/* Kreatif kendini (iframe'ini) position: absolute ile player alanının herhangi bir yerine koyabilsin. */
.hp-adtrigger[data-layout='none'] .hp-adtrigger-frame {
    position: static;
}
.hp-adtrigger[data-layout='top'] { align-items: flex-start; }
.hp-adtrigger[data-layout='bottom'] { align-items: flex-end; padding-bottom: 72px; }
.hp-adtrigger[data-layout='top-left'] { align-items: flex-start; justify-content: flex-start; }
.hp-adtrigger[data-layout='top-right'] { align-items: flex-start; justify-content: flex-end; }
.hp-adtrigger[data-layout='bottom-left'] { align-items: flex-end; justify-content: flex-start; padding-bottom: 72px; }
.hp-adtrigger[data-layout='bottom-right'] { align-items: flex-end; justify-content: flex-end; padding-bottom: 72px; }
.hp-adtrigger-frame {
    position: relative;
    max-width: 100%;
    max-height: 100%;
    pointer-events: auto;
}
.hp-adtrigger[data-layout='full'] .hp-adtrigger-frame {
    width: 100%;
    height: 100%;
}
.hp-adtrigger-frame[data-sized] {
    width: min(var(--hp-adtrigger-w), 100%);
    height: min(var(--hp-adtrigger-h), 100%);
}
.hp-adtrigger[data-layout='full'] ::slotted(*),
.hp-adtrigger-frame[data-sized] ::slotted(*) {
    display: block;
    width: 100%;
    height: 100%;
}
.hp-adtrigger-label {
    position: absolute;
    top: 8px;
    left: 8px;
    z-index: 1;
    padding: 3px 7px;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.66);
    color: #fff;
    font: 600 10px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    pointer-events: none;
}
.hp-adtrigger-close {
    position: absolute;
    top: 6px;
    right: 6px;
    z-index: 2;
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.72);
    color: #fff;
    cursor: pointer;
}
.hp-adtrigger-close[hidden] {
    display: none;
}
.hp-adtrigger-close:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}

@keyframes hp-adtrigger-in {
    from {
        opacity: 0;
    }
}
`;
const DEFAULT_TIMEOUT_MS = 5e3;
const DEFAULT_RENDER_TIMEOUT_MS = 8e3;
const DEFAULT_GLOBAL_GAP_S = 30;
const LAYOUTS = ["none", "full", "center", "top", "bottom", "top-left", "top-right", "bottom-left", "bottom-right"];
const TRIGGER_TYPES = ["time", "interval", "percent", "fullscreen", "fullscreenExit", "start", "pause", "resume", "ended"];
const MAX_NATURAL_STEP_S = 1.5;
let instanceCount = 0;
const num = (n, min, max) => typeof n === "number" && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : void 0;
const prim = (v) => typeof v === "string" ? v.slice(0, 200) : typeof v === "number" && Number.isFinite(v) ? String(v) : typeof v === "boolean" ? String(v) : null;
function parseCustParams(raw) {
  let entries;
  if (typeof raw === "string") {
    if (!raw.trim()) return void 0;
    entries = [...new URLSearchParams(raw.trim().replace(/^\?/, "")).entries()].map(([k, v]) => [k, v.includes(",") ? v.split(",") : v]);
  } else if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    entries = Object.entries(raw);
  } else {
    return void 0;
  }
  const out = {};
  for (const [k, v] of entries.slice(0, 50)) {
    if (!/^[\w.-]{1,40}$/.test(k)) continue;
    if (Array.isArray(v)) {
      const list = v.map(prim).filter((x) => x !== null && x !== "").slice(0, 30);
      if (list.length) out[k] = list;
    } else {
      const one = prim(v);
      if (one !== null && one !== "") out[k] = one;
    }
  }
  return Object.keys(out).length ? out : void 0;
}
function normalizeTrigger(raw) {
  if (!raw || typeof raw !== "object") return null;
  const t = raw;
  const type = t.type;
  if (!TRIGGER_TYPES.includes(type)) return null;
  const list = (v, min, max) => (Array.isArray(v) ? v : [v]).map((x) => num(x, min, max)).filter((x) => x !== void 0).slice(0, 50);
  if (type === "time") {
    const at = list(t.at, 0, 86400);
    return at.length ? { type, at } : null;
  }
  if (type === "percent") {
    const at = list(t.at, 1, 99);
    return at.length ? { type, at } : null;
  }
  if (type === "interval") {
    const every = num(t.every, 10, 86400);
    return every ? { type, every, startAfter: num(t.startAfter, 0, 86400) } : null;
  }
  return { type, delay: num(t.delay, 0, 600) };
}
function normalizeAdTriggers(raw) {
  var _a, _b, _c;
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  if (r.active !== true || !Array.isArray(r.rules)) return null;
  const now = Date.now();
  const from = r.validFrom ? Date.parse(r.validFrom) : NaN;
  const until = r.validUntil ? Date.parse(r.validUntil) : NaN;
  if (Number.isFinite(from) && now < from || Number.isFinite(until) && now > until) return null;
  const urls = (list) => Array.isArray(list) ? list.map(safeUrl).filter((u) => !!u).slice(0, 10) : [];
  const rules = [];
  for (const raw2 of r.rules.slice(0, 20)) {
    if (!raw2 || typeof raw2 !== "object") continue;
    const x = raw2;
    if (typeof x.adUnitPath !== "string" || !/^\/\d+(?:[,/][\w.\-/]*)?$/.test(x.adUnitPath)) continue;
    const triggers = (Array.isArray(x.triggers) ? x.triggers : []).map(normalizeTrigger).filter((t) => !!t).slice(0, 20);
    if (!triggers.length) continue;
    const size = Array.isArray(x.size) && x.size.length === 2 ? [num(x.size[0], 1, 4e3), num(x.size[1], 1, 4e3)] : null;
    const layout = LAYOUTS.includes(x.layout) ? x.layout : "none";
    rules.push({
      id: typeof x.id === "string" ? x.id.slice(0, 80) : void 0,
      adUnitPath: x.adUnitPath,
      mode: x.mode === "fullscreen" || x.mode === "normal" ? x.mode : "any",
      triggers,
      targeting: parseCustParams(x.targeting),
      // API'lerde yaygın `cust_params` yazımı da kabul edilir.
      custParams: parseCustParams(x.custParams ?? x.cust_params),
      layout,
      size: (size == null ? void 0 : size[0]) && size[1] ? [size[0], size[1]] : void 0,
      backdrop: typeof x.backdrop === "boolean" ? x.backdrop : layout === "full",
      pauseContent: x.pauseContent === true,
      closeButton: x.closeButton !== false,
      closeDelay: num(x.closeDelay, 0, 120) ?? 0,
      duration: num(x.duration, 1, 3600),
      label: x.label === false ? false : typeof x.label === "string" ? x.label.slice(0, 40) : void 0,
      maxShows: num(x.maxShows, 1, 1e3),
      minGapSeconds: num(x.minGapSeconds, 0, 86400),
      minPlayerWidth: num(x.minPlayerWidth, 0, 4e3),
      tracking: { impression: urls((_a = x.tracking) == null ? void 0 : _a.impression), close: urls((_b = x.tracking) == null ? void 0 : _b.close), empty: urls((_c = x.tracking) == null ? void 0 : _c.empty) }
    });
  }
  if (!rules.length) return null;
  return {
    active: true,
    id: typeof r.id === "string" ? r.id.slice(0, 120) : void 0,
    minGapSeconds: num(r.minGapSeconds, 0, 86400) ?? DEFAULT_GLOBAL_GAP_S,
    rules
  };
}
class AdTriggers {
  constructor(ctx, options) {
    __publicField(this, "options");
    __publicField(this, "config", null);
    __publicField(this, "loaded", false);
    __publicField(this, "googletag", null);
    __publicField(this, "showing", null);
    __publicField(this, "instance", ++instanceCount);
    __publicField(this, "seq", 0);
    __publicField(this, "requestSeq", 0);
    __publicField(this, "destroyed", false);
    __publicField(this, "refreshTimer", null);
    __publicField(this, "tickTimer");
    /** Olaydan `delay` sn sonra çalışacak tetiklemeler — koşul bozulunca iptal edilir. */
    __publicField(this, "delayed", []);
    // ── içerik başına durum (kaynak değişince sıfırlanır) ──
    __publicField(this, "contentKey", "");
    __publicField(this, "fired", /* @__PURE__ */ new Set());
    __publicField(this, "shows", /* @__PURE__ */ new Map());
    __publicField(this, "lastShownAt", /* @__PURE__ */ new Map());
    __publicField(this, "lastAnyAt", 0);
    __publicField(this, "watchedMs", 0);
    __publicField(this, "lastTick", performance.now());
    __publicField(this, "lastPos", 0);
    /** lastPos'un ölçüldüğü an — doğal ilerlemenin üst sınırı geçen gerçek süreden hesaplanır. */
    __publicField(this, "lastPosAt", performance.now());
    /** `seeking` ile `seeked` arası: aradaki işaretler tetiklenmez. */
    __publicField(this, "seekPending", false);
    __publicField(this, "started", false);
    __publicField(this, "userPaused", false);
    /** Player'ın kendi duraklatması (pauseContent) — pause/resume kuralı sayılmaz. */
    __publicField(this, "selfPause", false);
    __publicField(this, "wasFullscreen", false);
    __publicField(this, "abort", new AbortController());
    // ── olaylar → tetikleyiciler ──
    __publicField(this, "onLoadStart", () => {
      const key = this.ctx.contentKey();
      if (key === this.contentKey) return;
      this.contentKey = key;
      this.fired.clear();
      this.shows.clear();
      this.lastShownAt.clear();
      this.watchedMs = 0;
      this.lastPos = 0;
      this.lastPosAt = performance.now();
      this.seekPending = false;
      this.started = false;
      this.userPaused = false;
      this.cancelDelayed();
      this.close("content");
    });
    __publicField(this, "onPlaying", () => {
      if (this.ctx.isBlocked()) return;
      if (!this.started) {
        this.started = true;
        this.trigger("start");
      } else if (this.userPaused) {
        this.trigger("resume");
      }
      this.userPaused = false;
      this.cancelDelayed("pause");
    });
    __publicField(this, "onPause", () => {
      const v = this.ctx.videoEl;
      if (isScrubbing(v)) return;
      if (this.selfPause) {
        this.selfPause = false;
        return;
      }
      if (v.ended || v.seeking || this.ctx.isBlocked()) return;
      this.userPaused = true;
      this.cancelDelayed("start", "resume");
      this.trigger("pause");
    });
    __publicField(this, "onEnded", () => {
      if (!this.ctx.isBlocked()) this.trigger("ended");
    });
    __publicField(this, "onSeeking", () => {
      this.seekPending = true;
    });
    __publicField(this, "onSeeked", () => {
      this.seekPending = false;
      this.lastPos = this.ctx.videoEl.currentTime;
      this.lastPosAt = performance.now();
    });
    __publicField(this, "onFullscreenChange", () => {
      var _a;
      const fs = this.ctx.isFullscreen();
      if (fs === this.wasFullscreen) return;
      this.wasFullscreen = fs;
      this.cancelDelayed(fs ? "fullscreenExit" : "fullscreen");
      const mode = (_a = this.showing) == null ? void 0 : _a.rule.mode;
      if (mode === "fullscreen" && !fs || mode === "normal" && fs) this.close("mode");
      this.trigger(fs ? "fullscreen" : "fullscreenExit");
    });
    __publicField(this, "onVideoAdStart", (e) => {
      var _a;
      if (((_a = e.detail) == null ? void 0 : _a.linear) === false) return;
      this.cancelDelayed();
      this.close("ad");
    });
    __publicField(this, "onTimeUpdate", () => {
      const v = this.ctx.videoEl;
      const pos = v.currentTime;
      const prev = this.lastPos;
      const now = performance.now();
      const elapsed = (now - this.lastPosAt) / 1e3;
      this.lastPos = pos;
      this.lastPosAt = now;
      const c = this.config;
      if (!c || v.paused || v.seeking || this.seekPending || this.isLive() || this.ctx.isBlocked()) return;
      const maxStep = Math.max(MAX_NATURAL_STEP_S, elapsed * (v.playbackRate || 1) + 0.5);
      if (pos <= prev || pos - prev > maxStep) return;
      const dur = v.duration;
      c.rules.forEach(
        (rule, ri) => rule.triggers.forEach((t, ti) => {
          if (t.type !== "time" && t.type !== "percent") return;
          for (const mark of t.at) {
            const at = t.type === "percent" ? Number.isFinite(dur) && dur > 0 ? dur * mark / 100 : NaN : mark;
            const key = `${ri}:${ti}:${mark}`;
            if (prev < at && at <= pos && !this.fired.has(key)) {
              this.fired.add(key);
              this.showRule(ri, t.type);
            }
          }
        })
      );
    });
    /** Gerçek izleme süresi: interval kuralları (ve canlıda time kuralları) bununla sayılır. */
    __publicField(this, "tick", () => {
      var _a;
      const now = performance.now();
      const delta = Math.min(2e3, Math.max(0, now - this.lastTick));
      this.lastTick = now;
      const v = this.ctx.videoEl;
      const c = this.config;
      if (!c || v.paused || v.ended || document.hidden || this.ctx.isBlocked() || ((_a = this.showing) == null ? void 0 : _a.filled)) return;
      const before = this.watchedMs / 1e3;
      this.watchedMs += delta;
      const after = this.watchedMs / 1e3;
      c.rules.forEach(
        (rule, ri) => rule.triggers.forEach((t, ti) => {
          if (t.type === "interval") {
            const first = t.startAfter ?? t.every;
            const n = Math.floor((after - first) / t.every);
            if (after >= first && first + n * t.every > before) this.showRule(ri, "interval");
          } else if (t.type === "time" && this.isLive()) {
            for (const at of t.at) {
              const key = `${ri}:${ti}:${at}:live`;
              if (before < at && at <= after && !this.fired.has(key)) {
                this.fired.add(key);
                this.showRule(ri, "time");
              }
            }
          }
        })
      );
    });
    this.ctx = ctx;
    this.options = options;
    const v = ctx.videoEl;
    v.addEventListener("timeupdate", this.onTimeUpdate, { signal: this.abort.signal });
    v.addEventListener("seeking", this.onSeeking, { signal: this.abort.signal });
    v.addEventListener("seeked", this.onSeeked, { signal: this.abort.signal });
    v.addEventListener("playing", this.onPlaying, { signal: this.abort.signal });
    v.addEventListener("pause", this.onPause, { signal: this.abort.signal });
    v.addEventListener("ended", this.onEnded, { signal: this.abort.signal });
    v.addEventListener("loadstart", this.onLoadStart, { signal: this.abort.signal });
    v.addEventListener("webkitbeginfullscreen", this.onFullscreenChange, { signal: this.abort.signal });
    v.addEventListener("webkitendfullscreen", this.onFullscreenChange, { signal: this.abort.signal });
    document.addEventListener("fullscreenchange", this.onFullscreenChange, { signal: this.abort.signal });
    document.addEventListener("webkitfullscreenchange", this.onFullscreenChange, { signal: this.abort.signal });
    ctx.hostEl.addEventListener("hp:adstart", this.onVideoAdStart, { signal: this.abort.signal });
    this.wasFullscreen = ctx.isFullscreen();
    this.contentKey = ctx.contentKey();
    this.tickTimer = setInterval(this.tick, 1e3);
    void this.load();
    this.scheduleRefresh();
  }
  update(options) {
    const changed = options.endpoint !== this.options.endpoint || JSON.stringify(options.params) !== JSON.stringify(this.options.params) || JSON.stringify(options.config) !== JSON.stringify(this.options.config);
    const refreshChanged = options.refreshSeconds !== this.options.refreshSeconds;
    this.options = options;
    if (changed) void this.load();
    if (refreshChanged) this.scheduleRefresh();
  }
  get current() {
    return this.config;
  }
  /** Şu an bir reklam gösteriliyor mu. */
  get active() {
    var _a;
    return !!((_a = this.showing) == null ? void 0 : _a.filled);
  }
  // ── kurallar ──
  scheduleRefresh() {
    if (this.refreshTimer) clearInterval(this.refreshTimer);
    this.refreshTimer = null;
    const s = this.options.refreshSeconds;
    if (this.options.endpoint && typeof s === "number" && s >= 10) this.refreshTimer = setInterval(() => void this.load(), s * 1e3);
  }
  async load() {
    const seq = ++this.requestSeq;
    if (!this.options.endpoint) {
      this.apply(normalizeAdTriggers(this.options.config));
      return;
    }
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(() => ctrl == null ? void 0 : ctrl.abort(), this.options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
    let url = "";
    try {
      const u = new URL(this.options.endpoint, document.baseURI);
      for (const [k, v] of Object.entries(this.options.params ?? {})) u.searchParams.set(k, v);
      url = u.href;
      const res = await fetch(url, { ...this.options.fetchInit, signal: ctrl == null ? void 0 : ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (this.destroyed || seq !== this.requestSeq) return;
      this.apply(normalizeAdTriggers(json));
    } catch (err) {
      if (this.destroyed || seq !== this.requestSeq) return;
      this.ctx.log({ message: `Ad triggers API failed: ${String(err)}`, details: { url } });
      if (!this.config && this.options.config) this.apply(normalizeAdTriggers(this.options.config));
    } finally {
      clearTimeout(timer);
    }
  }
  apply(config) {
    const changed = !this.loaded || JSON.stringify(config) !== JSON.stringify(this.config);
    this.loaded = true;
    this.config = config;
    if (!changed) return;
    this.cancelDelayed();
    if (!config) this.close("content");
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adtriggers", { detail: { config } }));
  }
  isLive() {
    return this.ctx.videoEl.duration === Infinity;
  }
  /** Olay tipindeki tetikleyicisi olan her kural (gecikmeliyse zamanlanır). */
  trigger(type) {
    const c = this.config;
    if (!c) return;
    c.rules.forEach((rule, ri) => {
      const t = rule.triggers.find((x) => x.type === type);
      if (!t) return;
      const delay = (t.delay ?? 0) * 1e3;
      if (delay <= 0) {
        this.showRule(ri, type);
        return;
      }
      const timer = setTimeout(() => {
        this.delayed = this.delayed.filter((d) => d.timer !== timer);
        this.showRule(ri, type);
      }, delay);
      this.delayed.push({ type, timer });
    });
  }
  cancelDelayed(...types) {
    this.delayed = this.delayed.filter((d) => {
      if (types.length && !types.includes(d.type)) return true;
      clearTimeout(d.timer);
      return false;
    });
  }
  // ── gösterim ──
  /** Koşullar uygunsa kuralın reklamını ister. Uygun değilse sessizce atlanır (sebep kayda düşer). */
  showRule(index, trigger) {
    var _a, _b;
    const rule = (_a = this.config) == null ? void 0 : _a.rules[index];
    if (!rule || this.destroyed) return;
    const v = this.ctx.videoEl;
    const fs = this.ctx.isFullscreen();
    const skip = (why) => this.ctx.log({ message: `Ad trigger skipped (${why})`, details: { rule: rule.id, trigger } });
    if (this.showing && !(this.showing.filled && this.showing.rule.layout === "none")) return skip("another ad is showing");
    if (this.ctx.isBlocked()) return skip("video ad / intro screen");
    if (document.hidden) return skip("tab hidden");
    if (this.ctx.isNativeFullscreen()) return skip("native iOS fullscreen");
    if (rule.mode === "fullscreen" && !fs) return skip("not fullscreen");
    if (rule.mode === "normal" && fs) return skip("fullscreen");
    if (trigger === "pause" && (!v.paused || v.ended)) return;
    if (trigger === "ended" && !v.ended) return;
    if (["time", "percent", "interval", "start", "resume"].includes(trigger) && v.paused) return;
    if (rule.minPlayerWidth && this.ctx.overlayEl.getBoundingClientRect().width < rule.minPlayerWidth) return skip("player too narrow");
    const now = Date.now();
    if (rule.maxShows && (this.shows.get(index) ?? 0) >= rule.maxShows) return skip("maxShows");
    if (rule.minGapSeconds && now - (this.lastShownAt.get(index) ?? 0) < rule.minGapSeconds * 1e3) return skip("rule minGapSeconds");
    if (now - this.lastAnyAt < (((_b = this.config) == null ? void 0 : _b.minGapSeconds) ?? DEFAULT_GLOBAL_GAP_S) * 1e3) return skip("minGapSeconds");
    if (this.showing) this.close("replaced");
    this.lastAnyAt = now;
    this.lastShownAt.set(index, now);
    void this.request(index, rule, trigger, fs);
  }
  async request(index, rule, trigger, fullscreen) {
    const id = ++this.seq;
    const slotName = `hp-adtrigger-${this.instance}`;
    const box = this.buildBox(rule, slotName);
    const adHost = document.createElement("div");
    adHost.id = `hp-adtrigger-${this.instance}-${id}`;
    adHost.slot = slotName;
    const s = { rule, trigger, box, adHost, slot: null, filled: false, pausedContent: false, timers: [] };
    this.showing = s;
    this.ctx.overlayEl.appendChild(box);
    this.ctx.hostEl.appendChild(adHost);
    const detail = { rule: rule.id, trigger, adUnitPath: rule.adUnitPath };
    const empty = (why) => {
      var _a;
      if (this.showing !== s) return;
      this.ctx.log({ message: `Ad trigger: no ad (${why})`, details: { ...detail } });
      firePixels((_a = rule.tracking) == null ? void 0 : _a.empty);
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adtriggerempty", { detail }));
      this.teardown(s);
    };
    s.timers.push(setTimeout(() => !s.filled && empty("timeout"), this.options.renderTimeoutMs ?? DEFAULT_RENDER_TIMEOUT_MS));
    try {
      this.googletag ?? (this.googletag = await loadGpt());
    } catch (err) {
      empty(String(err));
      return;
    }
    if (this.showing !== s) return;
    const gt = this.googletag;
    gt.cmd.push(() => {
      if (this.showing !== s) return;
      const slot = gt.defineOutOfPageSlot(rule.adUnitPath, adHost.id);
      if (!slot) {
        empty("slot could not be defined");
        return;
      }
      s.slot = slot;
      slot.addService(gt.pubads());
      const targeting = {
        ...parseCustParams(this.options.targeting),
        ...parseCustParams(this.options.custParams),
        ...rule.targeting,
        ...parseCustParams(rule.custParams),
        hp_trigger: trigger,
        hp_mode: fullscreen ? "fullscreen" : "normal"
      };
      if (rule.id) targeting.hp_rule = rule.id;
      for (const [k, val] of Object.entries(targeting)) slot.setTargeting(k, val);
      s.custParams = targeting;
      const onRender = (e) => {
        var _a, _b;
        if (e.slot !== slot) return;
        (_b = (_a = gt.pubads()).removeEventListener) == null ? void 0 : _b.call(_a, "slotRenderEnded", onRender);
        if (e.isEmpty) empty("empty");
        else this.reveal(index, s, fullscreen);
      };
      gt.pubads().addEventListener("slotRenderEnded", onRender);
      gt.enableServices();
      gt.display(adHost.id);
      if (gt.pubads().isInitialLoadDisabled()) gt.pubads().refresh([slot]);
    });
  }
  buildBox(rule, slotName) {
    const box = document.createElement("div");
    box.className = "hp-adtrigger";
    box.setAttribute("part", "ad-trigger");
    const bare = rule.layout === "none";
    box.setAttribute("data-layout", rule.layout ?? "none");
    box.toggleAttribute("data-backdrop", !!rule.backdrop);
    const frame = document.createElement("div");
    frame.className = "hp-adtrigger-frame";
    if (rule.size && rule.layout !== "full") {
      frame.style.setProperty("--hp-adtrigger-w", `${rule.size[0]}px`);
      frame.style.setProperty("--hp-adtrigger-h", `${rule.size[1]}px`);
      frame.setAttribute("data-sized", "");
    }
    if (rule.label !== false && !bare) {
      const label = document.createElement("span");
      label.className = "hp-adtrigger-label";
      label.textContent = rule.label || this.ctx.i18n.adTriggerLabel;
      frame.appendChild(label);
    }
    const slot = document.createElement("slot");
    slot.name = slotName;
    frame.appendChild(slot);
    if (rule.closeButton !== false && !bare) {
      const close = document.createElement("button");
      close.type = "button";
      close.className = "hp-adtrigger-close";
      close.setAttribute("part", "ad-trigger-close");
      close.setAttribute("aria-label", this.ctx.i18n.pauseAdClose);
      close.hidden = true;
      close.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      close.addEventListener("click", () => this.close("user"));
      frame.appendChild(close);
    }
    box.appendChild(frame);
    for (const t of ["pointerdown", "click", "dblclick"]) box.addEventListener(t, (e) => e.stopPropagation());
    return box;
  }
  reveal(index, s, fullscreen) {
    var _a;
    if (this.showing !== s) return;
    const { rule } = s;
    s.filled = true;
    this.shows.set(index, (this.shows.get(index) ?? 0) + 1);
    this.lastAnyAt = Date.now();
    if (rule.layout === "full" || rule.size && rule.layout !== "none") {
      const iframe = s.adHost.querySelector("iframe");
      if (iframe) Object.assign(iframe.style, { width: "100%", height: "100%", border: "0" });
      Object.assign(s.adHost.style, { width: "100%", height: "100%" });
    }
    s.box.setAttribute("data-open", "");
    const close = s.box.querySelector(".hp-adtrigger-close");
    if (close && !rule.closeDelay) close.hidden = false;
    else if (close) s.timers.push(setTimeout(() => close.hidden = false, rule.closeDelay * 1e3));
    if (rule.duration) s.timers.push(setTimeout(() => this.close("timeout"), rule.duration * 1e3));
    const v = this.ctx.videoEl;
    if (rule.pauseContent && !v.paused) {
      s.pausedContent = true;
      this.selfPause = true;
      v.pause();
    }
    firePixels((_a = rule.tracking) == null ? void 0 : _a.impression);
    this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:adtriggershow", { detail: { rule: rule.id, trigger: s.trigger, adUnitPath: rule.adUnitPath, fullscreen, custParams: s.custParams ?? {} } })
    );
  }
  /** Gösterilen reklamı kapat (bekleyen istek varsa iptal). */
  close(reason) {
    var _a;
    const s = this.showing;
    if (!s) return;
    const wasFilled = s.filled;
    this.teardown(s);
    if (!wasFilled) return;
    firePixels((_a = s.rule.tracking) == null ? void 0 : _a.close);
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adtriggerclose", { detail: { rule: s.rule.id, reason } }));
    if (s.pausedContent && reason !== "content" && reason !== "ad") void this.ctx.videoEl.play().catch(() => {
    });
  }
  teardown(s) {
    if (this.showing === s) this.showing = null;
    for (const t of s.timers) clearTimeout(t);
    if (s.slot && this.googletag) {
      try {
        this.googletag.destroySlots([s.slot]);
      } catch {
      }
    }
    s.box.remove();
    s.adHost.remove();
  }
  destroy() {
    this.destroyed = true;
    this.cancelDelayed();
    this.close("content");
    clearInterval(this.tickTimer);
    if (this.refreshTimer) clearInterval(this.refreshTimer);
    this.abort.abort();
  }
}
function installAdTriggers(ctx, options) {
  adoptStyle(ctx.videoEl, "ad-triggers", css);
  return new AdTriggers(ctx, options);
}
export {
  AdTriggers,
  installAdTriggers
};
