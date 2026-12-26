/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, g as getPrivacy, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { i as isSafeUrl } from "./safe-url-Cesbfod-.js";
import { m as markLinearAd } from "./adOverlays--bYYE4Av.js";
const SVTA_KEY = "X-AD-CREATIVE-SIGNALING";
const SVTA_CLASS = "urn:svta:advertising-wg:ad-creative-signaling";
const isTime = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0;
const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
function trackingEvent(v) {
  if (!isObj(v) || typeof v.type !== "string" || !Array.isArray(v.urls) || !v.urls.every((u) => typeof u === "string")) return null;
  if (v.offset != null && !isTime(v.offset)) return null;
  return { type: v.type, urls: v.urls, ...v.offset != null ? { offset: v.offset } : {} };
}
function trackingList(v) {
  if (v == null) return [];
  if (!Array.isArray(v)) return null;
  const out = v.map(trackingEvent);
  return out.every(Boolean) ? out : null;
}
function remote(v, allowed) {
  if (v == null) return void 0;
  if (!allowed || !isObj(v) || !Object.values(v).every((x) => typeof x === "string")) return null;
  return v;
}
function parseSlot(v, remoteFields = false) {
  if (!isObj(v) || !isTime(v.start) || !isTime(v.duration) || !(v.duration > 0)) return null;
  if (v.layoutOptions != null || v.type != null && v.type !== "linear") return null;
  if (v.id != null && typeof v.id !== "string") return null;
  if (v.skipOffset != null && !isTime(v.skipOffset)) return null;
  if (v.clickThrough != null && typeof v.clickThrough !== "string") return null;
  const tracking = trackingList(v.tracking);
  const $remote = remote(v.$remote, remoteFields);
  if (!tracking || $remote === null) return null;
  const ids = Array.isArray(v.identifiers) ? v.identifiers.filter((x) => isObj(x) && typeof x.scheme === "string" && typeof x.value === "string") : [];
  return {
    ...v.id != null ? { id: v.id } : {},
    type: "linear",
    start: v.start,
    duration: v.duration,
    identifiers: ids,
    tracking,
    ...v.skipOffset != null ? { skipOffset: v.skipOffset } : {},
    ...v.clickThrough ? { clickThrough: v.clickThrough } : {},
    ...$remote ? { $remote } : {}
  };
}
function parsePod(v, remoteFields = false) {
  if (!isObj(v) || !isTime(v.duration) || !(v.duration > 0)) return null;
  if (v.id != null && typeof v.id !== "string") return null;
  if (v.start != null && !isTime(v.start)) return null;
  if (v.slots != null && !Array.isArray(v.slots)) return null;
  const slots = (v.slots ?? []).map((s) => parseSlot(s, remoteFields));
  const tracking = trackingList(v.tracking);
  const $remote = remote(v.$remote, remoteFields);
  if (!slots.every(Boolean) || !tracking || $remote === null) return null;
  return {
    ...v.id != null ? { id: v.id } : {},
    ...v.start != null ? { start: v.start } : {},
    duration: v.duration,
    slots,
    tracking,
    ...$remote ? { $remote } : {}
  };
}
function decodeSignal(value) {
  if (isObj(value)) return value;
  if (typeof value !== "string" || !value.trim()) return null;
  const text = value.trim();
  try {
    const bin = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
  } catch {
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }
}
function envelope(data, expected) {
  if (!isObj(data) || !Array.isArray(data.payload) || !data.payload.length) return null;
  const type = typeof data.type === "string" ? data.type : expected === "trackingEvent" ? "trackingEvent" : "slot";
  if (expected && type !== expected) return null;
  const features = isObj(data.features) ? data.features : {};
  if (Object.entries(features).some(([k, on]) => on && k !== "remoteFields")) return null;
  return { type, payload: data.payload, remoteFields: !!features.remoteFields };
}
function podsFromSignal(data, fallbackDuration = null) {
  const env = envelope(data);
  if (!env) return [];
  if (env.type === "pod") {
    const pods = env.payload.map((p) => parsePod(p, env.remoteFields));
    return pods.every(Boolean) ? pods : [];
  }
  if (env.type !== "slot") return [];
  const slots = env.payload.map((s) => parseSlot(s, env.remoteFields));
  if (!slots.every(Boolean)) return [];
  const end = Math.max(...slots.map((s) => s.start + s.duration));
  return [{ duration: fallbackDuration && fallbackDuration > 0 ? Math.max(fallbackDuration, end) : end, slots }];
}
function slotFromSignal(data) {
  const env = envelope(data, "slot");
  return env && env.payload.length === 1 ? parseSlot(env.payload[0], env.remoteFields) : null;
}
function trackingFromSignal(data) {
  const env = envelope(data, "trackingEvent");
  if (!env) return null;
  const list = env.payload.map(trackingEvent);
  return list.every(Boolean) ? list : null;
}
function slotsFromSignal(data) {
  const env = envelope(data, "slot");
  if (!env) return null;
  const slots = env.payload.map((s) => parseSlot(s, env.remoteFields));
  return slots.every(Boolean) ? slots : null;
}
const css = `/* ssai: yayından gelen reklamın düğmeleri — reklamcı sayfası (sol üst) ve reklamı geç (sağ alt). */
.hp-ssai {
    position: absolute;
    inset: 0;
    z-index: 25;
    pointer-events: none;
}
.hp-ssai[hidden],
.hp-ssai button[hidden] {
    display: none;
}
.hp-ssai button {
    position: absolute;
    pointer-events: auto;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid var(--hp-chip-border);
    background: rgba(0, 0, 0, 0.6);
    color: var(--hp-chip-text);
    font: 500 13px/1 var(--hp-font-family, system-ui, sans-serif);
    cursor: pointer;
    backdrop-filter: blur(var(--hp-chip-blur));
    -webkit-backdrop-filter: blur(var(--hp-chip-blur));
}
.hp-ssai button:hover:not(:disabled) {
    background: rgba(0, 0, 0, 0.8);
    border-color: var(--hp-chip-border-hover);
}
.hp-ssai button:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
.hp-ssai button:disabled {
    cursor: default;
    opacity: 0.85;
}
.hp-ssai-learn {
    top: 12px;
    left: 12px;
}
.hp-ssai-skip {
    right: 12px;
    bottom: 72px;
}
.video-area[data-compact] .hp-ssai-skip {
    bottom: 56px;
}
`;
const REPEATABLE = /* @__PURE__ */ new Set(["pause", "resume", "mute", "unmute", "clickTracking", "fullscreen", "exitFullscreen", "playerExpand", "playerCollapse", "rewind"]);
const QUARTILES = [
  [0.25, "firstQuartile"],
  [0.5, "midpoint"],
  [0.75, "thirdQuartile"]
];
const hms = (s) => {
  const t = Math.max(0, s);
  const p = (n, w = 2) => String(Math.floor(n)).padStart(w, "0");
  return `${p(t / 3600)}:${p(t % 3600 / 60)}:${p(t % 60)}.${p(t % 1 * 1e3, 3)}`;
};
function fillMacros(url, v) {
  return url.replace(/\[([A-Z_]+)\]/g, (m, key) => {
    switch (key) {
      case "TIMESTAMP":
        return encodeURIComponent((/* @__PURE__ */ new Date()).toISOString());
      case "CACHEBUSTING":
        return String(Math.floor(1e7 + Math.random() * 9e7));
      case "ADPLAYHEAD":
        return encodeURIComponent(hms(v.adTime));
      case "CONTENTPLAYHEAD":
      case "MEDIAPLAYHEAD":
        return encodeURIComponent(hms(v.contentTime));
      case "ERRORCODE":
        return String(v.errorCode ?? 900);
      default:
        return m;
    }
  });
}
class Tracker {
  constructor(level, ad, sink, events = []) {
    __publicField(this, "events", []);
    __publicField(this, "sent", /* @__PURE__ */ new Set());
    /** Gerçekleşmiş olay adları — `$remote` listesi sonradan gelirse kaçanlar gönderilir. */
    __publicField(this, "happened", /* @__PURE__ */ new Set());
    __publicField(this, "elapsed", 0);
    this.level = level;
    this.ad = ad;
    this.sink = sink;
    this.events = events;
  }
  /** Olay listesi geldi / değişti (`$remote.tracking`). */
  setEvents(events) {
    this.events = events;
    for (const e of events) {
      if (e.offset != null ? this.elapsed >= e.offset : this.happened.has(e.type) && !REPEATABLE.has(e.type)) this.send(e.type, [e], void 0, true);
    }
  }
  has(name) {
    return this.happened.has(name);
  }
  /** Adı verilen olay (zamanlamasız olanlar). */
  fire(name, errorCode) {
    const repeat = REPEATABLE.has(name);
    if (this.happened.has(name) && !repeat) return;
    this.happened.add(name);
    this.send(
      name,
      this.events.filter((e) => e.type === name && e.offset == null && (repeat || !this.sent.has(e))),
      errorCode
    );
  }
  /** Oynatma ilerledi: çeyrekler ve `offset`'li olaylar. */
  progress(elapsed, duration) {
    this.elapsed = Math.max(this.elapsed, elapsed);
    if (duration && duration > 0) {
      for (const [at, name] of QUARTILES) if (elapsed >= duration * at) this.fire(name);
    }
    const due = this.events.filter((e) => e.offset != null && elapsed >= e.offset && !this.sent.has(e));
    for (const e of due) this.send(e.type, [e]);
  }
  /** `late`: olay zaten yayınlandı, yalnızca pikseller gider. */
  send(name, events, errorCode, late = false) {
    const ad = this.ad();
    const base = { event: name, level: this.level, ad };
    const urls = [];
    const on = this.sink.enabled();
    for (const e of events) {
      this.sent.add(e);
      if (!on) continue;
      for (const raw of e.urls) {
        const filled = fillMacros(raw, { adTime: this.elapsed, contentTime: this.sink.contentTime(), errorCode });
        const url = this.sink.rewrite(filled, base);
        if (url === false) continue;
        urls.push(url);
        const img = new Image();
        img.referrerPolicy = "no-referrer-when-downgrade";
        img.src = url;
      }
    }
    if (!late) this.sink.emit({ ...base, urls });
  }
}
const QUARTILE = { firstQuartile: 25, midpoint: 50, thirdQuartile: 75 };
const END_SLACK = 0.35;
const num = (v) => {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number.parseFloat(v) : Number.NaN;
  return Number.isFinite(n) && n >= 0 ? n : null;
};
class SsaiController {
  constructor(ctx, options) {
    __publicField(this, "current", null);
    __publicField(this, "hls", null);
    /** Gömülü reklam araları: DATERANGE ID → bağlandığı medya zamanı + pod'lar. */
    __publicField(this, "stitched", /* @__PURE__ */ new Map());
    /** DVR'da geri dönülünce aynı reklamın takibi yeniden gönderilmesin. */
    __publicField(this, "trackers", /* @__PURE__ */ new Map());
    /** X-ASSET-LIST yanıtları (interstitial kimliğine göre). */
    __publicField(this, "assetLists", /* @__PURE__ */ new Map());
    __publicField(this, "abort", new AbortController());
    __publicField(this, "ui");
    __publicField(this, "learnBtn");
    __publicField(this, "skipBtn");
    __publicField(this, "wasMuted", false);
    __publicField(this, "pausedByUser", false);
    /** İzleyici oynatmak istiyor: interstitial medyayı değiştirirken iptal olan play() yeniden denenir. */
    __publicField(this, "wantPlay", false);
    /** Interstitial bitti, ana yayın yeniden bağlanıyor. */
    __publicField(this, "resuming", false);
    __publicField(this, "onLevel", (_e, data) => {
      var _a;
      for (const dr of Object.values(((_a = data.details) == null ? void 0 : _a.dateRanges) ?? {})) {
        if (!dr || dr.isInterstitial || this.stitched.has(dr.id) || !Number.isFinite(dr.startTime)) continue;
        const attrs = this.attrsOf(dr);
        const pods = this.mapped({ kind: "daterange", id: dr.id, class: dr.class, attributes: attrs, duration: dr.duration }) ?? (dr.class === SVTA_CLASS || attrs[SVTA_KEY] ? podsFromSignal(decodeSignal(attrs[SVTA_KEY]), dr.duration) : []);
        if (!pods.length) continue;
        this.stitched.set(dr.id, { anchor: dr.startTime, pods });
        for (const pod of pods) this.fetchRemoteSlots(pod);
      }
      this.tick();
    });
    // ── Zamanlama ──
    __publicField(this, "tick", () => {
      const t = this.ctx.video.currentTime;
      const b = this.current;
      if ((b == null ? void 0 : b.source) === "interstitial") return this.updateInterstitial();
      const hit = this.findStitched(t);
      if (hit) {
        if ((b == null ? void 0 : b.key) !== hit.key) {
          this.endBreak(false);
          this.startBreak({ source: "stitched", key: hit.key, id: hit.pod.id ?? hit.id, type: "midroll", pod: hit.pod, start: hit.start, end: hit.start + hit.pod.duration });
        }
        return this.updateStitched(t);
      }
      if ((b == null ? void 0 : b.source) === "stitched") this.endBreak(t >= (b.end ?? 0) - END_SLACK);
      else if ((b == null ? void 0 : b.source) === "scte35") this.updateScte35(t);
    });
    __publicField(this, "sink", {
      enabled: () => this.options.tracking !== false && getPrivacy().ads,
      rewrite: (url, detail) => {
        var _a, _b;
        const r = (_b = (_a = this.options).beforeBeacon) == null ? void 0 : _b.call(_a, url, detail);
        return r === false ? false : typeof r === "string" ? r : url;
      },
      emit: (detail) => {
        var _a;
        if (detail.ad.source === "scte35") return;
        const host = this.ctx.host;
        host.dispatchEvent(new CustomEvent("hp:adtracking", { detail }));
        const quartile = QUARTILE[detail.event];
        if (quartile && detail.level === "slot") host.dispatchEvent(new CustomEvent("hp:adprogress", { detail: { type: ((_a = this.current) == null ? void 0 : _a.type) ?? "midroll", quartile, ssai: detail.ad } }));
      },
      contentTime: () => this.ctx.video.currentTime
    });
    __publicField(this, "onInterstitialStarted", (_e, data) => {
      if (!this.interstitialsOn()) return;
      const ev = data.event;
      this.endBreak(false);
      const attrs = this.attrsOf(ev.dateRange);
      const duration = ev.duration > 0 ? ev.duration : null;
      const pods = this.mapped({ kind: "interstitial", id: ev.identifier, class: ev.dateRange.class, attributes: attrs, duration }) ?? podsFromSignal(decodeSignal(attrs[SVTA_KEY]), duration);
      let pod = pods[0] ?? null;
      const list = this.assetLists.get(ev.identifier);
      if (list) pod = this.podFromAssetList(ev, list, pod) ?? pod;
      if (pod) this.fetchRemoteSlots(pod);
      const type = ev.cue.pre ? "preroll" : ev.cue.post ? "postroll" : "midroll";
      this.startBreak({ source: "interstitial", key: ev.identifier, id: (pod == null ? void 0 : pod.id) ?? ev.identifier, type, pod, start: 0, end: null, event: ev, total: ev.assetList.length || (pod == null ? void 0 : pod.slots.length) || 1 });
    });
    __publicField(this, "onAssetList", (_e, data) => {
      var _a;
      const list = data.assetListResponse;
      if (!list || typeof list !== "object") return;
      const ev = data.event;
      this.assetLists.set(ev.identifier, list);
      const b = this.current;
      if ((b == null ? void 0 : b.source) !== "interstitial" || b.key !== ev.identifier) return;
      const pod = this.podFromAssetList(ev, list, b.pod);
      if (!pod || pod === b.pod) return;
      b.pod = pod;
      this.fetchRemoteSlots(pod);
      if ((_a = pod.tracking) == null ? void 0 : _a.length) b.podTracker.setEvents(pod.tracking);
      if (pod.id) b.id = pod.id;
      const n = Array.isArray(list.ASSETS) ? list.ASSETS.length : 0;
      if (n) b.total = n;
    });
    __publicField(this, "onAssetPlayerCreated", (e, data) => {
      const asset = data.asset;
      const { baseUrl, assetListUrl } = data.event;
      if ((asset == null ? void 0 : asset.uri) && baseUrl && !/^[a-z][a-z\d+.-]*:/i.test(asset.uri)) {
        try {
          asset.uri = new URL(asset.uri, assetListUrl ? new URL(assetListUrl, baseUrl) : baseUrl).href;
        } catch {
        }
      }
      this.onAssetList(e, data);
    });
    __publicField(this, "onAssetStarted", (_e, data) => {
      const b = this.ours(data.event);
      if (!b) return;
      this.endSlot(false);
      b.player = data.player;
      b.assetOffset = data.asset.startOffset ?? 0;
      b.total = Math.max(b.total, data.event.assetList.length);
      this.startSlot(data.assetListIndex, 0);
      this.updateInterstitial();
    });
    __publicField(this, "onAssetEnded", (_e, data) => {
      var _a;
      const b = this.ours(data.event);
      if (!b) return;
      this.endSlot(!((_a = b.slot) == null ? void 0 : _a.skipped));
      b.player = null;
    });
    __publicField(this, "onAssetError", (_e, data) => {
      var _a, _b;
      const b = this.ours(data.event);
      if (!b) return;
      if (b.slot) b.slot.failed = true;
      (_a = b.slot) == null ? void 0 : _a.tracker.fire("error", 405);
      this.ctx.log({ message: "ssai: interstitial asset error", details: { id: data.event.identifier, error: (_b = data.error) == null ? void 0 : _b.message } });
    });
    __publicField(this, "onInterstitialEnded", (_e, data) => {
      const b = this.ours(data.event);
      if (!b) return;
      this.resuming = this.wantPlay;
      this.endBreak(!b.skipped);
    });
    // ── SCTE-35 araları (takipsiz) ──
    __publicField(this, "onScte35Start", (e) => {
      queueMicrotask(() => this.startScte35(e.detail));
    });
    __publicField(this, "onScte35End", () => {
      var _a;
      if (((_a = this.current) == null ? void 0 : _a.source) === "scte35") this.endBreak(true);
    });
    __publicField(this, "onSkip", () => {
      var _a, _b;
      const b = this.current;
      const s = b == null ? void 0 : b.slot;
      if (!b || !s || this.skipBtn.disabled) return;
      s.skipped = true;
      s.tracker.fire("skip");
      this.ctx.host.dispatchEvent(new CustomEvent("hp:adskip", { detail: { type: b.type, ssai: s.info } }));
      if (b.source === "interstitial") {
        b.skipped = true;
        (_b = (_a = this.hls) == null ? void 0 : _a.interstitialsManager) == null ? void 0 : _b.skip();
        return;
      }
      if (s.slot) this.ctx.video.currentTime = s.start + s.slot.duration + 0.05;
    });
    __publicField(this, "onLearnMore", () => {
      const b = this.current;
      const s = b == null ? void 0 : b.slot;
      if (!b || !(s == null ? void 0 : s.info.clickThrough)) return;
      s.tracker.fire("clickTracking");
      this.ctx.host.dispatchEvent(new CustomEvent("hp:adclick", { detail: { type: b.type, ssai: s.info } }));
      this.ctx.video.pause();
      window.open(s.info.clickThrough, "_blank", "noopener");
    });
    __publicField(this, "onPause", () => {
      var _a;
      const v = this.ctx.video;
      if (!v.ended) this.wantPlay = false;
      if (!this.current || v.ended || v.seeking) return;
      this.pausedByUser = true;
      (_a = this.current.slot) == null ? void 0 : _a.tracker.fire("pause");
      this.current.podTracker.fire("pause");
    });
    __publicField(this, "onPlay", () => {
      var _a;
      this.wantPlay = true;
      if (!this.current) return;
      if (this.pausedByUser) {
        (_a = this.current.slot) == null ? void 0 : _a.tracker.fire("resume");
        this.current.podTracker.fire("resume");
      }
      this.pausedByUser = false;
    });
    // Medya değişiminde play() iptal olur ve 'pause' gelmez: hls.js oynatmayı sürdürmezse biz sürdürürüz.
    __publicField(this, "onCanPlay", () => {
      var _a, _b;
      const v = this.ctx.video;
      if (!this.wantPlay || !v.paused || v.ended || !(((_a = this.current) == null ? void 0 : _a.source) === "interstitial" || this.resuming)) return;
      void ((_b = v.play()) == null ? void 0 : _b.catch(() => {
      }));
    });
    __publicField(this, "onVolume", () => {
      var _a;
      const muted = this.ctx.video.muted || this.ctx.video.volume === 0;
      if (!this.current || muted === this.wasMuted) return;
      this.wasMuted = muted;
      (_a = this.current.slot) == null ? void 0 : _a.tracker.fire(muted ? "mute" : "unmute");
      this.current.podTracker.fire(muted ? "mute" : "unmute");
    });
    __publicField(this, "onFullscreen", (e) => {
      var _a;
      const s = (_a = this.current) == null ? void 0 : _a.slot;
      if (!s) return;
      const enter = e.detail.state === "enter";
      s.tracker.fire(enter ? "fullscreen" : "exitFullscreen");
      s.tracker.fire(enter ? "playerExpand" : "playerCollapse");
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.videoArea, "ssai", css);
    this.ui = document.createElement("div");
    this.ui.className = "hp-ssai";
    this.ui.setAttribute("part", "ssai");
    this.ui.hidden = true;
    this.learnBtn = this.button("hp-ssai-learn", this.onLearnMore);
    this.skipBtn = this.button("hp-ssai-skip", this.onSkip);
    ctx.videoArea.appendChild(this.ui);
    const signal = this.abort.signal;
    const v = ctx.video;
    v.addEventListener("timeupdate", this.tick, { signal });
    v.addEventListener("seeked", this.tick, { signal });
    v.addEventListener("pause", this.onPause, { signal });
    v.addEventListener("play", this.onPlay, { signal });
    v.addEventListener("volumechange", this.onVolume, { signal });
    v.addEventListener("canplay", this.onCanPlay, { signal });
    v.addEventListener("playing", () => this.resuming = false, { signal });
    ctx.host.addEventListener("hp:adbreakstart", this.onScte35Start, { signal });
    ctx.host.addEventListener("hp:adbreakend", this.onScte35End, { signal });
    ctx.host.addEventListener("hp:fullscreen", this.onFullscreen, { signal });
  }
  /** Reklam arası açık mı (toolbar düğmeleri buraya yönlenir). */
  get active() {
    return !!this.current;
  }
  update(options) {
    this.options = options;
  }
  /** Yeni hls.js: DATERANGE'lar ve interstitial olayları dinlenir; dönen fonksiyon bırakır. */
  attachHls(hls, Events) {
    this.hls = hls;
    const on = [
      [Events.LEVEL_LOADED, this.onLevel],
      [Events.LEVEL_UPDATED, this.onLevel],
      [Events.INTERSTITIAL_STARTED, this.onInterstitialStarted],
      [Events.ASSET_LIST_LOADED, this.onAssetList],
      [Events.INTERSTITIAL_ASSET_PLAYER_CREATED, this.onAssetPlayerCreated],
      [Events.INTERSTITIAL_ASSET_STARTED, this.onAssetStarted],
      [Events.INTERSTITIAL_ASSET_ENDED, this.onAssetEnded],
      [Events.INTERSTITIAL_ASSET_ERROR, this.onAssetError],
      [Events.INTERSTITIAL_ENDED, this.onInterstitialEnded]
    ];
    for (const [name, cb] of on) if (name) hls.on(name, cb);
    return () => {
      for (const [name, cb] of on) if (name) hls.off(name, cb);
      if (this.hls === hls) this.hls = null;
    };
  }
  /** Kaynak değişti: açık ara kapanır, işaretler unutulur. */
  reset() {
    this.endBreak(false);
    this.stitched.clear();
    this.trackers.clear();
    this.assetLists.clear();
  }
  destroy() {
    this.reset();
    this.abort.abort();
    this.ui.remove();
  }
  // ── Toolbar düğmeleri (reklam sırasında) ──
  toggleAdPlayPause() {
    const v = this.ctx.video;
    if (v.paused) void v.play().catch(() => {
    });
    else v.pause();
  }
  isAdPaused() {
    return this.ctx.video.paused;
  }
  getAdVolume() {
    return this.ctx.video.muted ? 0 : this.ctx.video.volume;
  }
  setAdVolume(volume) {
    this.ctx.video.volume = volume;
    this.ctx.video.muted = volume === 0;
  }
  toggleAdMute() {
    this.ctx.video.muted = !this.ctx.video.muted;
  }
  // ── İşaretler ──
  mapped(source) {
    var _a, _b;
    const pod = (_b = (_a = this.options).mapSignal) == null ? void 0 : _b.call(_a, source);
    if (pod === void 0) return null;
    return pod ? [pod] : [];
  }
  attrsOf(dr) {
    const out = {};
    for (const [k, v] of Object.entries(dr.attr ?? {})) if (typeof v === "string" || typeof v === "number") out[k] = v;
    return out;
  }
  findStitched(t) {
    for (const [id, { anchor, pods }] of this.stitched) {
      for (let i = 0; i < pods.length; i++) {
        const pod = pods[i];
        const start = anchor + (pod.start ?? 0);
        if (t >= start && t < start + pod.duration - END_SLACK / 2) return { key: `${id}#${i}`, id, pod, start };
      }
    }
    return null;
  }
  updateStitched(t) {
    var _a, _b, _c, _d;
    const b = this.current;
    const pod = b.pod;
    const rel = t - b.start;
    const index = pod.slots.findIndex((s2) => rel >= s2.start && rel < s2.start + s2.duration);
    if (index !== (((_a = b.slot) == null ? void 0 : _a.index) ?? -1)) {
      const prev = b.slot;
      this.endSlot(!!prev && rel >= (((_b = prev.slot) == null ? void 0 : _b.start) ?? 0) + (((_c = prev.slot) == null ? void 0 : _c.duration) ?? 0) - END_SLACK);
      if (index >= 0) this.startSlot(index, b.start + pod.slots[index].start);
    }
    const s = b.slot;
    if (s == null ? void 0 : s.slot) s.tracker.progress(t - s.start, s.slot.duration);
    b.podTracker.progress(rel, pod.duration);
    const end = (s == null ? void 0 : s.slot) ? s.start + s.slot.duration : b.end ?? t;
    this.ctx.setAdInfo({ remaining: Math.max(0, end - t), position: index + 1 || 1, total: b.total });
    this.renderSkip(((_d = s == null ? void 0 : s.slot) == null ? void 0 : _d.skipOffset) ?? null, s ? t - s.start : 0, null);
  }
  updateScte35(t) {
    var _a;
    const b = this.current;
    (_a = b.slot) == null ? void 0 : _a.tracker.progress(t - b.start, b.end != null ? b.end - b.start : null);
    this.ctx.setAdInfo({ remaining: b.end != null ? Math.max(0, b.end - t) : -1, position: 1, total: 1 });
  }
  updateInterstitial() {
    var _a, _b, _c, _d, _e;
    const b = this.current;
    const s = b.slot;
    const p = b.player;
    if (!s || !p) return;
    const elapsed = Math.max(0, p.currentTime);
    const duration = ((_a = s.slot) == null ? void 0 : _a.duration) ?? (Number.isFinite(p.duration) ? p.duration : null);
    s.tracker.progress(elapsed, duration);
    const inBreak = (b.assetOffset ?? 0) + elapsed;
    b.podTracker.progress(inBreak, ((_b = b.pod) == null ? void 0 : _b.duration) ?? (((_c = b.event) == null ? void 0 : _c.duration) || null));
    const remaining = Number.isFinite(p.remaining) ? p.remaining : duration != null ? duration - elapsed : -1;
    this.ctx.setAdInfo({ remaining: Math.max(remaining, -1), position: s.index + 1, total: b.total });
    const attrs = b.event ? this.attrsOf(b.event.dateRange) : {};
    if ((_d = b.event) == null ? void 0 : _d.restrictions.skip) return this.renderSkip(null, 0, null);
    if (((_e = s.slot) == null ? void 0 : _e.skipOffset) != null) return this.renderSkip(s.slot.skipOffset, elapsed, null);
    const offset = num(attrs["X-SKIP-CONTROL-OFFSET"]);
    const shown = num(attrs["X-SKIP-CONTROL-DURATION"]);
    this.renderSkip(offset, inBreak, offset != null && shown != null ? offset + shown : null);
  }
  // ── Reklam arası / reklam ──
  startBreak(init) {
    var _a, _b, _c, _d;
    const b = { ...init, total: init.total ?? (((_a = init.pod) == null ? void 0 : _a.slots.length) || 1), slot: null, skipped: false, podTracker: null };
    b.podTracker = this.trackerFor(`${b.key}|pod`, "pod", () => {
      var _a2;
      return ((_a2 = b.slot) == null ? void 0 : _a2.info) ?? b.last ?? this.infoFor(b, 0);
    }, ((_b = b.pod) == null ? void 0 : _b.tracking) ?? [], (_d = (_c = b.pod) == null ? void 0 : _c.$remote) == null ? void 0 : _d.tracking);
    this.current = b;
    this.wasMuted = this.ctx.video.muted;
    this.pausedByUser = false;
    this.ctx.blockChrome();
    markLinearAd(this.ctx.host, this.ctx.videoArea, true);
    if (this.options.lockSeek !== false) this.ctx.disableSeeking();
    this.ui.hidden = false;
    b.podTracker.fire("podStart");
    this.ctx.host.dispatchEvent(new CustomEvent("hp:adstart", { detail: { type: b.type, linear: true, ssai: this.infoFor(b, 0) } }));
  }
  endBreak(natural) {
    var _a;
    const b = this.current;
    if (!b) return;
    const info = ((_a = b.slot) == null ? void 0 : _a.info) ?? b.last ?? this.infoFor(b, 0);
    this.endSlot(natural);
    if (natural) b.podTracker.fire("complete");
    if (natural || b.skipped) b.podTracker.fire("podEnd");
    this.current = null;
    this.ui.hidden = true;
    this.learnBtn.hidden = this.skipBtn.hidden = true;
    this.ctx.setAdInfo(null);
    if (this.options.lockSeek !== false) this.ctx.enableSeeking();
    markLinearAd(this.ctx.host, this.ctx.videoArea, false);
    this.ctx.unblockChrome();
    this.ctx.host.dispatchEvent(new CustomEvent("hp:adend", { detail: { type: b.type, linear: true, ssai: info } }));
  }
  infoFor(b, index) {
    var _a;
    const slot = ((_a = b.pod) == null ? void 0 : _a.slots[index]) ?? null;
    const click = slot == null ? void 0 : slot.clickThrough;
    return {
      source: b.source,
      breakId: b.id,
      adId: (slot == null ? void 0 : slot.id) ?? `${b.id}-${index + 1}`,
      position: index + 1,
      total: b.total,
      duration: (slot == null ? void 0 : slot.duration) ?? null,
      identifiers: (slot == null ? void 0 : slot.identifiers) ?? [],
      clickThrough: isSafeUrl(click) ? new URL(click, document.baseURI).href : null
    };
  }
  startSlot(index, start) {
    var _a, _b;
    const b = this.current;
    const slot = ((_a = b.pod) == null ? void 0 : _a.slots[index]) ?? null;
    const info = this.infoFor(b, index);
    const tracker = this.trackerFor(`${b.key}|${(slot == null ? void 0 : slot.id) ?? index}`, "slot", () => info, (slot == null ? void 0 : slot.tracking) ?? [], (_b = slot == null ? void 0 : slot.$remote) == null ? void 0 : _b.tracking);
    b.slot = { index, slot, tracker, info, start, skipped: false };
    b.last = info;
    tracker.fire("impression");
    tracker.fire("creativeView");
    tracker.fire("start");
    this.learnBtn.textContent = `${this.ctx.i18n.ssaiLearnMore} ↗`;
    this.learnBtn.hidden = !(info.clickThrough && this.options.clickThrough !== false);
    this.skipBtn.hidden = true;
  }
  endSlot(natural) {
    const b = this.current;
    const s = b == null ? void 0 : b.slot;
    if (!b || !s) return;
    if (natural && !s.skipped && !s.failed) s.tracker.fire("complete");
    b.slot = null;
    this.learnBtn.hidden = this.skipBtn.hidden = true;
  }
  trackerFor(key, level, info, events, remote2) {
    let t = this.trackers.get(key);
    if (t) return t;
    t = new Tracker(level, info, this.sink, remote2 ? [] : events ?? []);
    this.trackers.set(key, t);
    if (remote2) {
      const tracker = t;
      void this.fetchJson(remote2).then((data) => {
        const list = trackingFromSignal(data);
        if (list) tracker.setEvents(list);
      });
    }
    return t;
  }
  fetchRemoteSlots(pod) {
    var _a;
    const url = (_a = pod.$remote) == null ? void 0 : _a.slots;
    if (!url) return;
    void this.fetchJson(url).then((data) => {
      const slots = slotsFromSignal(data);
      if (slots) pod.slots = slots;
    });
  }
  async fetchJson(url) {
    try {
      const res = await fetch(new URL(url, document.baseURI).href, { credentials: "include" });
      if (res.ok) return await res.json();
      this.ctx.log({ message: "ssai: remote fields could not be loaded", details: { url, status: res.status } });
    } catch (err) {
      this.ctx.log({ message: "ssai: remote fields could not be loaded", details: { url, error: String(err) } });
    }
    return null;
  }
  // ── HLS Interstitials ──
  interstitialsOn() {
    return this.options.interstitials !== false;
  }
  /** X-ASSET-LIST yanıtı: kök SVTA pod'u, asset başına SVTA slot'u ya da `mapSignal`. */
  podFromAssetList(ev, list, base) {
    const assets = Array.isArray(list.ASSETS) ? list.ASSETS : [];
    const duration = (base == null ? void 0 : base.duration) ?? (ev.duration > 0 ? ev.duration : null);
    const mapped = this.mapped({ kind: "asset-list", id: ev.identifier, class: ev.dateRange.class, attributes: list, assets, duration });
    if (mapped) return mapped[0] ?? null;
    const pod = podsFromSignal(decodeSignal(list[SVTA_KEY]), duration)[0] ?? base;
    const own = assets.map((a) => slotFromSignal(decodeSignal(a[SVTA_KEY])));
    if (!own.some(Boolean)) return pod;
    const slots = own.map((s, i) => {
      var _a;
      return s ?? (pod == null ? void 0 : pod.slots[i]) ?? { start: 0, duration: num((_a = assets[i]) == null ? void 0 : _a.DURATION) ?? 0 };
    });
    const total = slots.reduce((sum, s) => sum + s.duration, 0);
    return { ...pod ?? { duration: duration ?? total }, slots };
  }
  ours(ev) {
    const b = this.current;
    return (b == null ? void 0 : b.source) === "interstitial" && b.key === ev.identifier ? b : null;
  }
  startScte35(detail) {
    if (!this.options.scte35Breaks || this.current) return;
    const t = this.ctx.video.currentTime;
    const left = detail.remaining ?? detail.duration;
    const id = detail.id ?? `scte35-${Math.round(t)}`;
    this.startBreak({ source: "scte35", key: `scte35|${id}|${Math.round(t)}`, id, type: "midroll", pod: null, start: t, end: left != null ? t + left : null });
    this.startSlot(0, t);
    this.updateScte35(t);
  }
  // ── İzleyici eylemleri ──
  button(cls, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = cls;
    btn.hidden = true;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    this.ui.appendChild(btn);
    return btn;
  }
  /** `offset`: atlanabileceği an; `until`: düğmenin kaybolduğu an (X-SKIP-CONTROL-DURATION). */
  renderSkip(offset, elapsed, until) {
    const show = this.options.skip !== false && offset != null && (until == null || elapsed < until);
    this.skipBtn.hidden = !show;
    if (!show) return;
    const wait = Math.ceil(offset - elapsed);
    const ready = wait <= 0;
    this.skipBtn.disabled = !ready;
    this.skipBtn.textContent = ready ? `${this.ctx.i18n.ssaiSkip} ⏭` : this.ctx.i18n.ssaiSkipIn(wait);
  }
}
const strings = {
  tr: {
    ssaiLearnMore: "Daha fazla bilgi",
    ssaiSkip: "Reklamı geç",
    ssaiSkipIn: (s) => `${s} sn sonra geçebilirsiniz`
  },
  en: {
    ssaiLearnMore: "Learn more",
    ssaiSkip: "Skip ad",
    ssaiSkipIn: (s) => `Skip in ${s}`
  }
};
registerLocaleStrings(strings);
function installSsai(ctx, options) {
  return new SsaiController(ctx, options);
}
export {
  SsaiController,
  installSsai
};
