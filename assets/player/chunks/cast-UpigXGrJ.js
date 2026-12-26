/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { f as privacyReady, g as getPrivacy, o as onPrivacyChange, l as setIconName, a as adoptStyle } from "./player-Fg5MUbEH.js";
import { s as seekWhenReady } from "./seekWhenReady-C3WbTl81.js";
const css = `/* ── TV'ye yayın (cast) — "Salon TV'sinde oynatılıyor"; kontrollerin (20) altında, tıklamaları geçirir. */
.hp-cast-overlay {
    position: absolute;
    inset: 0;
    z-index: 12;
    display: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 16px;
    background: radial-gradient(ellipse at center, rgba(20, 20, 26, 0.86), rgba(6, 6, 9, 0.96));
    color: #fff;
    text-align: center;
    font: 600 15px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    pointer-events: none;
}
.hp-cast-overlay[data-open] {
    display: flex;
}
.hp-cast-overlay .hp-icon {
    font-size: 44px;
    color: var(--hp-color-accent, #fff);
}
.hp-cast-overlay-ad {
    display: none;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.14);
    font-size: 12px;
    font-weight: 600;
}
.hp-cast-overlay[data-break] .hp-cast-overlay-ad {
    display: inline-block;
}
/* Yayın sırasında yerel video karesi görünmesin (TV'de oynuyor). */
.video-area[data-casting] video {
    visibility: hidden;
}
[part='cast-button'][data-connecting] .hp-icon {
    animation: hp-cast-pulse 1s ease-in-out infinite;
}
@keyframes hp-cast-pulse {
    50% {
        opacity: 0.35;
    }
}
`;
const CAST_SDK_SRC = "https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";
const LOAD_TIMEOUT_MS = 1e4;
let loading = null;
function current() {
  var _a, _b;
  const w = window;
  return ((_a = w.cast) == null ? void 0 : _a.framework) && ((_b = w.chrome) == null ? void 0 : _b.cast) ? { framework: w.cast.framework, chrome: w.chrome.cast } : null;
}
function loadCastSdk() {
  if (loading) return loading;
  const w = window;
  if (current()) return loading = Promise.resolve(current());
  if (!w.chrome || !window.isSecureContext) return loading = Promise.resolve(null);
  loading = new Promise((resolve) => {
    const previous = w.__onGCastApiAvailable;
    const timer = setTimeout(() => resolve(null), LOAD_TIMEOUT_MS);
    w.__onGCastApiAvailable = (available, reason) => {
      previous == null ? void 0 : previous(available, reason);
      clearTimeout(timer);
      resolve(available ? current() : null);
    };
    if (!document.querySelector('script[src*="cast_sender.js"]')) {
      const s = document.createElement("script");
      s.async = true;
      s.src = CAST_SDK_SRC;
      s.onerror = () => {
        clearTimeout(timer);
        loading = null;
        resolve(null);
      };
      document.head.appendChild(s);
    }
  });
  return loading;
}
const PROXIED = ["paused", "currentTime", "duration", "ended", "volume", "muted", "readyState", "seeking", "buffered", "play", "pause"];
const EMPTY_RANGES = {
  length: 0,
  start: () => {
    throw new DOMException("Index out of range", "IndexSizeError");
  },
  end: () => {
    throw new DOMException("Index out of range", "IndexSizeError");
  }
};
const SEEK_DEBOUNCE_MS = 150;
function nativeGet(video, key) {
  const d = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, key);
  return d.get.call(video);
}
class RemoteMediaProxy {
  constructor(video, commands, initial) {
    __publicField(this, "state");
    __publicField(this, "pendingSeek", null);
    __publicField(this, "seekTimer", null);
    __publicField(this, "installed", false);
    this.video = video;
    this.commands = commands;
    this.state = { ...initial };
  }
  get current() {
    return this.state;
  }
  install() {
    if (this.installed) return;
    this.installed = true;
    const v = this.video;
    const s = () => this.state;
    const define = (key, desc) => {
      Object.defineProperty(v, key, { configurable: true, enumerable: false, ...desc });
    };
    define("paused", { get: () => s().paused });
    define("ended", { get: () => s().ended });
    define("duration", { get: () => s().duration });
    define("readyState", { get: () => 4 });
    define("seeking", { get: () => this.pendingSeek !== null });
    define("buffered", { get: () => EMPTY_RANGES });
    define("currentTime", {
      get: () => this.pendingSeek ?? s().currentTime,
      set: (t) => this.seek(t)
    });
    define("volume", {
      get: () => s().volume,
      set: (vol) => {
        const clamped = Math.min(1, Math.max(0, Number(vol) || 0));
        this.state.volume = clamped;
        this.commands.setVolume(clamped);
        this.fire("volumechange");
      }
    });
    define("muted", {
      get: () => s().muted,
      set: (m) => {
        this.state.muted = !!m;
        this.commands.setMuted(!!m);
        this.fire("volumechange");
      }
    });
    define("play", {
      value: () => {
        if (this.state.ended) this.seek(0);
        this.commands.play();
        return Promise.resolve();
      }
    });
    define("pause", { value: () => this.commands.pause() });
  }
  uninstall() {
    if (!this.installed) return;
    this.installed = false;
    if (this.seekTimer) clearTimeout(this.seekTimer);
    this.seekTimer = null;
    this.pendingSeek = null;
    for (const key of PROXIED) delete this.video[key];
  }
  /** TV'den gelen durum — değişen alanlar için olay yayar. */
  update(patch) {
    const prev = this.state;
    this.state = { ...prev, ...patch };
    const next = this.state;
    if (patch.duration !== void 0 && patch.duration !== prev.duration) this.fire("durationchange");
    if (patch.currentTime !== void 0 && patch.currentTime !== prev.currentTime && this.pendingSeek === null) this.fire("timeupdate");
    if (patch.volume !== void 0 || patch.muted !== void 0) {
      if (next.volume !== prev.volume || next.muted !== prev.muted) this.fire("volumechange");
    }
    if (patch.paused !== void 0 && patch.paused !== prev.paused) {
      if (next.paused) this.fire("pause");
      else {
        this.fire("play");
        this.fire("playing");
      }
    }
    if (patch.ended && !prev.ended) this.fire("ended");
  }
  seek(t) {
    const target = Math.max(0, Number(t) || 0);
    const first = this.pendingSeek === null;
    this.pendingSeek = target;
    if (first) this.fire("seeking");
    this.fire("timeupdate");
    if (this.seekTimer) clearTimeout(this.seekTimer);
    this.seekTimer = setTimeout(() => {
      this.seekTimer = null;
      const to = this.pendingSeek ?? target;
      this.commands.seek(to);
      this.state = { ...this.state, currentTime: to, ended: false };
      this.pendingSeek = null;
      this.fire("seeked");
      this.fire("timeupdate");
    }, SEEK_DEBOUNCE_MS);
  }
  fire(type) {
    this.video.dispatchEvent(new Event(type));
  }
}
let requester = null;
let owner = null;
const MAX_INTERVAL_BREAKS = 20;
const MIDROLL_END_MARGIN_S = 5;
class CastController {
  constructor(ctx, options) {
    __publicField(this, "options");
    __publicField(this, "api", null);
    __publicField(this, "context", null);
    __publicField(this, "session", null);
    __publicField(this, "player", null);
    __publicField(this, "controller", null);
    __publicField(this, "proxy", null);
    __publicField(this, "castBtn", null);
    __publicField(this, "castIcon", null);
    __publicField(this, "airplayBtn", null);
    __publicField(this, "remoteBtn", null);
    __publicField(this, "overlay", null);
    __publicField(this, "loadedSrc", "");
    __publicField(this, "loadedContent", "");
    __publicField(this, "savedAutoplay", false);
    __publicField(this, "airplayActive", false);
    __publicField(this, "destroyed", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "remoteWatchId", null);
    __publicField(this, "onCastState", (e) => {
      var _a;
      const state = e.castState ?? "NO_DEVICES_AVAILABLE";
      if (this.castBtn) this.castBtn.hidden = state === "NO_DEVICES_AVAILABLE";
      (_a = this.castBtn) == null ? void 0 : _a.toggleAttribute("data-connecting", state === "CONNECTING");
      if (!this.proxy) this.emit(state === "NO_DEVICES_AVAILABLE" ? "unavailable" : state === "CONNECTING" ? "connecting" : "available", "chromecast");
    });
    __publicField(this, "onSessionState", (e) => {
      const s = e.sessionState;
      if ((s === "SESSION_STARTED" || s === "SESSION_RESUMED") && e.session) {
        if (requester === this) {
          requester = null;
          void this.attach(e.session, true);
        } else if (s === "SESSION_RESUMED" && !owner) {
          this.tryResume(e.session);
        }
      } else if (s === "SESSION_ENDED" || s === "SESSION_START_FAILED") {
        if (requester === this) requester = null;
        if (owner === this) this.detach();
      }
    });
    __publicField(this, "onRemoteChange", (e) => {
      var _a;
      const p = this.player;
      const proxy = this.proxy;
      if (!p || !proxy) return;
      switch (e.field) {
        case "isPaused":
          proxy.update({ paused: !!e.value });
          break;
        case "currentTime":
          proxy.update({ currentTime: Number(e.value) || 0 });
          break;
        case "duration":
          proxy.update({ duration: Number(e.value) > 0 ? Number(e.value) : proxy.current.duration });
          break;
        case "volumeLevel":
          proxy.update({ volume: Number(e.value) });
          break;
        case "isMuted":
          proxy.update({ muted: !!e.value });
          break;
        case "playerState":
          if (e.value === "IDLE" && p.isMediaLoaded === false && proxy.current.currentTime > 0) proxy.update({ ended: true, paused: true });
          else if (e.value === "PLAYING") proxy.update({ ended: false, paused: false });
          break;
        case "isPlayingBreak":
          (_a = this.overlay) == null ? void 0 : _a.toggleAttribute("data-break", !!e.value);
          break;
        case "isConnected":
          if (!e.value && owner === this) this.detach();
          break;
      }
    });
    /** Cast sırasında player başka bir kaynağa geçti (playlist sonraki öğe, kalite, yedek kaynak) → TV'ye de gönder. */
    __publicField(this, "onLocalSourceChange", () => {
      if (!this.proxy) return;
      HTMLMediaElement.prototype.pause.call(this.ctx.videoEl);
      const media = this.ctx.getMedia();
      if (!media || media.src === this.loadedSrc) return;
      const same = this.ctx.contentKey() === this.loadedContent;
      void this.loadMedia(same ? this.proxy.current.currentTime : 0, true);
    });
    this.ctx = ctx;
    this.options = options;
    if (options.chromecast) void this.initChromecast();
    if (options.airplay) this.initAirPlay();
    if (options.remotePlayback) this.initRemotePlayback();
  }
  update(options) {
    const prev = this.options;
    this.options = options;
    if (options.chromecast && !prev.chromecast) void this.initChromecast();
    if (options.airplay && !prev.airplay) this.initAirPlay();
    if (options.remotePlayback && !prev.remotePlayback) this.initRemotePlayback();
    if (this.castBtn) this.castBtn.hidden = !options.chromecast || this.castBtn.hidden;
    if (this.airplayBtn && !options.airplay) this.airplayBtn.hidden = true;
    if (this.remoteBtn && !options.remotePlayback) this.remoteBtn.hidden = true;
  }
  /** İçerik şu an TV'de mi (herhangi bir yoldan). */
  get casting() {
    var _a;
    return !!this.proxy || this.airplayActive || ((_a = this.ctx.videoEl.remote) == null ? void 0 : _a.state) === "connected";
  }
  emit(state, via, device) {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:cast", { detail: { state, via, device } }));
  }
  button(label, icon, onClick) {
    const b = this.ctx.addButton(label, icon, onClick);
    b.btn.hidden = true;
    return b;
  }
  // ── Google Cast ─────────────────────────────────────────────────────────
  async initChromecast() {
    if (this.castBtn) return;
    const { btn, icon } = this.button(this.ctx.i18n.castButton, "cast", () => this.requestCast());
    btn.setAttribute("part", "cast-button");
    this.castBtn = btn;
    this.castIcon = icon;
    await privacyReady();
    if (this.destroyed) return;
    if (!getPrivacy().functional) {
      const off = onPrivacyChange((p) => {
        if (!p.functional || this.destroyed) return;
        off();
        void this.loadSdk();
      });
      this.ctx.log({ message: "Google Cast SDK waits for functional consent (privacy)" });
      return;
    }
    await this.loadSdk();
  }
  async loadSdk() {
    const api = await loadCastSdk();
    if (!api || this.destroyed) {
      if (!api) this.ctx.log({ message: "Google Cast is not available in this browser (Chrome / Edge over HTTPS needed)" });
      return;
    }
    this.api = api;
    const context = api.framework.CastContext.getInstance();
    this.context = context;
    context.setOptions({
      receiverApplicationId: this.options.receiverAppId || api.chrome.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
      autoJoinPolicy: api.chrome.AutoJoinPolicy.ORIGIN_SCOPED
    });
    const types = api.framework.CastContextEventType;
    context.addEventListener(types.CAST_STATE_CHANGED, this.onCastState);
    context.addEventListener(types.SESSION_STATE_CHANGED, this.onSessionState);
    this.onCastState({ castState: context.getCastState() });
    const existing = context.getCurrentSession();
    if (existing && !owner) this.tryResume(existing);
  }
  requestCast() {
    if (!this.context) return;
    if (this.ctx.isAdPlaying()) {
      this.ctx.log({ message: "Cast: wait for the ad to finish" });
      return;
    }
    requester = this;
    this.context.requestSession().catch((err) => {
      if (requester === this) requester = null;
      if (String(err) !== "cancel") this.ctx.log({ message: `Cast session failed: ${String(err)}` });
    });
  }
  tryResume(session) {
    var _a, _b;
    const media = this.ctx.getMedia();
    const remoteId = (_b = (_a = session.getMediaSession()) == null ? void 0 : _a.media) == null ? void 0 : _b.contentId;
    if (media && remoteId && remoteId === media.src) void this.attach(session, false);
  }
  async attach(session, load) {
    var _a, _b, _c, _d;
    const api = this.api;
    if (!api || this.destroyed) return;
    if (owner && owner !== this) owner.detach();
    owner = this;
    this.session = session;
    const v = this.ctx.videoEl;
    const startAt = nativeGet(v, "currentTime");
    const duration = nativeGet(v, "duration");
    HTMLMediaElement.prototype.pause.call(v);
    this.savedAutoplay = v.autoplay;
    v.autoplay = false;
    const player = new api.framework.RemotePlayer();
    const controller = new api.framework.RemotePlayerController(player);
    this.player = player;
    this.controller = controller;
    this.proxy = new RemoteMediaProxy(
      v,
      {
        play: () => player.isPaused && controller.playOrPause(),
        pause: () => !player.isPaused && controller.playOrPause(),
        seek: (t) => {
          player.currentTime = t;
          controller.seek();
        },
        setVolume: (vol) => {
          player.volumeLevel = vol;
          controller.setVolumeLevel();
        },
        setMuted: (m) => player.isMuted !== m && controller.muteOrUnmute()
      },
      { paused: false, currentTime: startAt, duration, volume: v.volume, muted: v.muted, ended: false }
    );
    this.proxy.install();
    controller.addEventListener(api.framework.RemotePlayerEventType.ANY_CHANGE, this.onRemoteChange);
    v.addEventListener("loadstart", this.onLocalSourceChange);
    this.ctx.onRemoteChange(true);
    const device = ((_a = session.getCastDevice()) == null ? void 0 : _a.friendlyName) || this.ctx.i18n.castDeviceFallback;
    this.showOverlay(this.ctx.i18n.castPlayingOn.replace("{device}", device));
    (_b = this.castBtn) == null ? void 0 : _b.setAttribute("aria-pressed", "true");
    if (this.castIcon) setIconName(this.castIcon, "cast-connected");
    this.emit("connected", "chromecast", device);
    if (load) await this.loadMedia(startAt, true);
    else {
      this.loadedSrc = ((_d = (_c = session.getMediaSession()) == null ? void 0 : _c.media) == null ? void 0 : _d.contentId) ?? "";
      this.loadedContent = this.ctx.contentKey();
    }
  }
  /** O an çalan içeriği TV'ye yükler (reklam araları ve altyazılarla). */
  async loadMedia(currentTime, autoplay) {
    const api = this.api;
    const session = this.session;
    const media = this.ctx.getMedia();
    if (!api || !session || !media) {
      this.ctx.log({ message: "Cast: nothing to send (no playable source)" });
      return;
    }
    const m = api.chrome.media;
    const info = new m.MediaInfo(media.src, media.contentType);
    info.streamType = media.live ? m.StreamType.LIVE : m.StreamType.BUFFERED;
    const md = media.music ? new m.MusicTrackMediaMetadata() : new m.GenericMediaMetadata();
    md.title = media.title;
    if (media.music) md.artist = media.subtitle;
    else md.subtitle = media.subtitle;
    if (media.image) md.images = [new api.chrome.Image(media.image)];
    info.metadata = md;
    if (/mpegurl/i.test(media.contentType) && this.options.hlsSegmentFormat === "fmp4") {
      if (m.HlsSegmentFormat) info.hlsSegmentFormat = m.HlsSegmentFormat.FMP4;
      if (m.HlsVideoSegmentFormat) info.hlsVideoSegmentFormat = m.HlsVideoSegmentFormat.FMP4;
    }
    const activeTrackIds = [];
    info.tracks = media.subtitles.map((s, i) => {
      const t = new m.Track(i + 1, m.TrackType.TEXT);
      t.trackContentId = s.src;
      t.trackContentType = "text/vtt";
      t.subtype = m.TextTrackType.SUBTITLES;
      t.name = s.label;
      t.language = s.lang;
      if (s.default) activeTrackIds.push(i + 1);
      return t;
    });
    const ads = media.ads.cast === false || !media.ads.cast && !media.ads.options ? null : await (await import("./castAds-DGuIE7mc.js")).castAdTags(media.ads.cast, media.ads.options);
    this.applyAds(info, ads, media.live);
    const req = new m.LoadRequest(info);
    req.currentTime = media.live ? void 0 : currentTime;
    req.autoplay = autoplay;
    if (activeTrackIds.length) req.activeTrackIds = activeTrackIds;
    this.loadedSrc = media.src;
    this.loadedContent = this.ctx.contentKey();
    try {
      await session.loadMedia(req);
      this.ctx.log({ message: "Cast: media loaded on the TV", details: { src: media.src, ads: ads ? ads.vmap ? "vmap" : "vast" : "none" } });
    } catch (err) {
      this.ctx.log({ message: `Cast: the TV could not load the media: ${String(err)}`, fatal: true, details: { src: media.src } });
    }
  }
  /**
   * Reklamlar TV'de: VMAP verilmişse receiver tüm araları kendisi planlar (vmapAdsRequest); yoksa VAST tag'leri
   * ara olarak eklenir — preroll (0), aralıklı midroll'lar, postroll (-1). Reklamları receiver oynatır ve sayar.
   */
  applyAds(info, ads, live) {
    var _a;
    const m = this.api.chrome.media;
    if (!ads) return;
    if (ads.vmap) {
      const req = new m.VastAdsRequest();
      req.adTagUrl = ads.vmap;
      info.vmapAdsRequest = req;
      return;
    }
    const clips = [];
    const breaks = [];
    const add = (id, tag, position) => {
      const clip = new m.BreakClip(`clip-${id}`);
      const req = new m.VastAdsRequest();
      req.adTagUrl = tag;
      clip.vastAdsRequest = req;
      clips.push(clip);
      breaks.push(new m.Break(`break-${id}`, [`clip-${id}`], position));
    };
    if (ads.preroll) add("pre", ads.preroll, 0);
    const every = ads.midrollIntervalSeconds ?? 0;
    const duration = ((_a = this.proxy) == null ? void 0 : _a.current.duration) ?? NaN;
    if (ads.midroll && every > 0 && !live && Number.isFinite(duration)) {
      for (let t = every, i = 1; t < duration - MIDROLL_END_MARGIN_S && i <= MAX_INTERVAL_BREAKS; t += every, i++) add(`mid-${i}`, ads.midroll, t);
    }
    if (ads.postroll && !live) add("post", ads.postroll, -1);
    if (clips.length) {
      info.breakClips = clips;
      info.breaks = breaks;
    }
  }
  detach() {
    var _a, _b;
    const proxy = this.proxy;
    if (!proxy) return;
    if (owner === this) owner = null;
    const { currentTime, paused, ended } = proxy.current;
    const v = this.ctx.videoEl;
    (_a = this.controller) == null ? void 0 : _a.removeEventListener(this.api.framework.RemotePlayerEventType.ANY_CHANGE, this.onRemoteChange);
    v.removeEventListener("loadstart", this.onLocalSourceChange);
    proxy.uninstall();
    this.proxy = null;
    this.player = null;
    this.controller = null;
    this.session = null;
    this.loadedSrc = "";
    v.autoplay = this.savedAutoplay;
    this.ctx.onRemoteChange(false);
    this.hideOverlay();
    (_b = this.castBtn) == null ? void 0 : _b.setAttribute("aria-pressed", "false");
    if (this.castIcon) setIconName(this.castIcon, "cast");
    const seekTo = Number.isFinite(currentTime) && currentTime > 0 && !ended ? currentTime : null;
    const seek = () => {
      if (seekTo !== null) seekWhenReady(v, seekTo, { guardMs: 2e3 });
    };
    if (!paused && !ended) void v.play().then(seek, seek);
    else seek();
    this.emit("disconnected", "chromecast");
  }
  // ── AirPlay (Safari) ────────────────────────────────────────────────────
  /** hls.js / dash.js ile oynuyor ve videoya AirPlay yedek kaynağı eklenmemiş (SourceManager.airplayBridge). */
  mseWithoutAirplay() {
    return this.ctx.isMse() && !this.ctx.videoEl.querySelector("source[data-hp-airplay]");
  }
  initAirPlay() {
    if (this.airplayBtn || !("WebKitPlaybackTargetAvailabilityEvent" in window)) return;
    const v = this.ctx.videoEl;
    v.setAttribute("x-webkit-airplay", "allow");
    const { btn } = this.button(this.ctx.i18n.airplayButton, "airplay", () => {
      var _a;
      if (this.mseWithoutAirplay()) {
        this.ctx.log({ message: 'AirPlay: this source plays through hls.js (MSE) — use hls.engine: "auto" / "native" on Safari for AirPlay' });
        return;
      }
      (_a = v.webkitShowPlaybackTargetPicker) == null ? void 0 : _a.call(v);
    });
    btn.setAttribute("part", "airplay-button");
    this.airplayBtn = btn;
    v.addEventListener("webkitplaybacktargetavailabilitychanged", ((e) => {
      const available = e.availability === "available";
      btn.hidden = !available || !this.options.airplay;
      if (!this.airplayActive) this.emit(available ? "available" : "unavailable", "airplay");
    }), { signal: this.abort.signal });
    v.addEventListener("webkitcurrentplaybacktargetiswirelesschanged", () => {
      const on = !!v.webkitCurrentPlaybackTargetIsWireless;
      if (on === this.airplayActive) return;
      this.airplayActive = on;
      btn.setAttribute("aria-pressed", String(on));
      if (on) this.showOverlay(this.ctx.i18n.airplayPlaying);
      else this.hideOverlay();
      this.emit(on ? "connected" : "disconnected", "airplay");
    }, { signal: this.abort.signal });
  }
  // ── Remote Playback API ─────────────────────────────────────────────────
  initRemotePlayback() {
    const v = this.ctx.videoEl;
    const remote = v.remote;
    if (this.remoteBtn || !remote) return;
    v.disableRemotePlayback = false;
    const { btn } = this.button(this.ctx.i18n.castButton, "cast", () => {
      if (this.mseWithoutAirplay()) {
        this.ctx.log({ message: "Remote playback: hls.js (MSE) sources cannot be sent to the device" });
        return;
      }
      remote.prompt().catch((err) => this.ctx.log({ message: `Remote playback: ${String(err)}` }));
    });
    btn.setAttribute("part", "remote-playback-button");
    this.remoteBtn = btn;
    remote.watchAvailability((available) => {
      btn.hidden = !available || this.mseWithoutAirplay() || !!(this.castBtn && !this.castBtn.hidden);
      if (remote.state === "disconnected") this.emit(available ? "available" : "unavailable", "remote");
    }).then((id) => this.remoteWatchId = id).catch(() => btn.hidden = true);
    remote.addEventListener("connecting", () => this.emit("connecting", "remote"), { signal: this.abort.signal });
    remote.addEventListener("connect", () => {
      btn.setAttribute("aria-pressed", "true");
      this.showOverlay(this.ctx.i18n.castPlayingOn.replace("{device}", this.ctx.i18n.castDeviceFallback));
      this.emit("connected", "remote");
    }, { signal: this.abort.signal });
    remote.addEventListener("disconnect", () => {
      btn.setAttribute("aria-pressed", "false");
      this.hideOverlay();
      this.emit("disconnected", "remote");
    }, { signal: this.abort.signal });
  }
  // ── "TV'de oynatılıyor" katmanı ─────────────────────────────────────────
  showOverlay(text) {
    if (!this.overlay) {
      const el = document.createElement("div");
      el.className = "hp-cast-overlay";
      el.setAttribute("part", "cast-overlay");
      el.setAttribute("role", "status");
      const icon = document.createElement("i");
      icon.className = "hp-icon hp-icon-cast-connected";
      icon.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.className = "hp-cast-overlay-text";
      const ad = document.createElement("span");
      ad.className = "hp-cast-overlay-ad";
      el.append(icon, label, ad);
      this.ctx.overlayEl.appendChild(el);
      this.overlay = el;
    }
    this.overlay.querySelector(".hp-cast-overlay-text").textContent = text;
    this.overlay.querySelector(".hp-cast-overlay-ad").textContent = this.ctx.i18n.castAdOnTv;
    this.overlay.removeAttribute("data-break");
    this.overlay.setAttribute("data-open", "");
    this.ctx.overlayEl.setAttribute("data-casting", "");
  }
  hideOverlay() {
    var _a;
    (_a = this.overlay) == null ? void 0 : _a.removeAttribute("data-open");
    this.ctx.overlayEl.removeAttribute("data-casting");
  }
  refreshLabels() {
    var _a, _b, _c;
    (_a = this.castBtn) == null ? void 0 : _a.setAttribute("aria-label", this.ctx.i18n.castButton);
    (_b = this.airplayBtn) == null ? void 0 : _b.setAttribute("aria-label", this.ctx.i18n.airplayButton);
    (_c = this.remoteBtn) == null ? void 0 : _c.setAttribute("aria-label", this.ctx.i18n.castButton);
  }
  destroy() {
    var _a, _b, _c, _d, _e;
    this.destroyed = true;
    if (owner === this) {
      this.detach();
    }
    if (requester === this) requester = null;
    this.abort.abort();
    if (this.context && this.api) {
      const types = this.api.framework.CastContextEventType;
      this.context.removeEventListener(types.CAST_STATE_CHANGED, this.onCastState);
      this.context.removeEventListener(types.SESSION_STATE_CHANGED, this.onSessionState);
    }
    if (this.remoteWatchId !== null) void ((_a = this.ctx.videoEl.remote) == null ? void 0 : _a.cancelWatchAvailability(this.remoteWatchId).catch(() => {
    }));
    (_b = this.castBtn) == null ? void 0 : _b.remove();
    (_c = this.airplayBtn) == null ? void 0 : _c.remove();
    (_d = this.remoteBtn) == null ? void 0 : _d.remove();
    (_e = this.overlay) == null ? void 0 : _e.remove();
  }
}
function installCast(ctx, options) {
  adoptStyle(ctx.videoEl, "cast", css);
  return new CastController(ctx, options);
}
export {
  CastController,
  installCast
};
