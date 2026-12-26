/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { c as createIcon, f as privacyReady, g as getPrivacy, a as adoptStyle } from "./player-Fg5MUbEH.js";
import { l as loadImaSdk, g as generateVastUrl, m as mergeCustParams, p as privacyAdTag } from "./privacy-adtag-BzrwnNTd.js";
import { m as markLinearAd } from "./adOverlays--bYYE4Av.js";
const css = `/* Outstream: alan kapalıyken yükseklik 0, reklam gelince açılır. */
:host([data-outstream]) {
    display: block;
}
:host([data-outstream]) .hp-root {
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 450ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
:host([data-outstream='open']) .hp-root {
    grid-template-rows: 1fr;
}
:host([data-outstream]) .hp-root > .video-area {
    min-height: 0;
    /* Sabit yükseklikte grid 0fr yetmez: max-height ile kapanır. */
    max-height: var(--hp-os-h, none);
    transition: max-height 450ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
:host([data-outstream='closed']) .hp-root > .video-area {
    max-height: var(--hp-os-h0, none);
}
/* Video alanda ortalanır; çevredeki boşluk alanın rengini (background seçeneği) gösterir. */
:host([data-outstream]) :is(.media-layer, [part='video'], [part='ad-layer'], [part='ad-layer'] div, [part='ad-layer'] video) {
    background: transparent !important;
}
@media (prefers-reduced-motion: reduce) {
    :host([data-outstream]) .hp-root,
    :host([data-outstream]) .hp-root > .video-area {
        transition: none;
    }
}

/* Toolbar'da karşılığı olmayan tek düğme: alanı kapat. */
.hp-os-close {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 30;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border-radius: 999px;
    border: 1px solid var(--hp-chip-border);
    background: rgba(0, 0, 0, 0.55);
    color: var(--hp-chip-text);
    font-size: 16px;
    cursor: pointer;
    backdrop-filter: blur(var(--hp-chip-blur));
    -webkit-backdrop-filter: blur(var(--hp-chip-blur));
}
.hp-os-close[hidden] {
    display: none;
}
.hp-os-close:hover {
    background: rgba(0, 0, 0, 0.75);
    border-color: var(--hp-chip-border-hover);
}
.hp-os-close:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
/* Köşeye yapışma: genişlik \`sticky.width\` ile değişir. */
:host([data-outstream][data-sticky]) {
    width: var(--hp-os-sticky-w, min(360px, 92vw)) !important;
}
`;
const REQUEST_MARGIN = "100% 0px 100% 0px";
const DEFAULT_CLOSE_AFTER = 5;
const COLLAPSE_MS = 500;
const PROGRESS_MS = 250;
const DEFAULT_REFILL_MAX = 3;
const DEFAULT_REFILL_AFTER = 30;
function parseRatio(v) {
  if (typeof v === "number") return Number.isFinite(v) && v > 0 ? String(v) : null;
  const m = v == null ? void 0 : v.trim().match(/^(\d+(?:\.\d+)?)\s*(?:[:/]\s*(\d+(?:\.\d+)?))?$/);
  if (!m || Number(m[1]) <= 0 || m[2] !== void 0 && Number(m[2]) <= 0) return null;
  return m[2] !== void 0 ? `${m[1]} / ${m[2]}` : m[1];
}
class OutstreamController {
  constructor(ctx, options) {
    __publicField(this, "ima", null);
    __publicField(this, "container", null);
    __publicField(this, "loader", null);
    __publicField(this, "manager", null);
    __publicField(this, "phase", "idle");
    __publicField(this, "tags");
    __publicField(this, "tagIndex", 0);
    __publicField(this, "threshold");
    __publicField(this, "visible", false);
    /** Görünürlük yüzünden duraklatıldı (geri gelince devam). */
    __publicField(this, "pausedByView", false);
    /** Kullanıcı toolbar'dan duraklattı (görünür olunca kendiliğinden başlamaz). */
    __publicField(this, "pausedByUser", false);
    __publicField(this, "adPaused", false);
    __publicField(this, "volumeBeforeMute", 1);
    __publicField(this, "started", false);
    __publicField(this, "podPosition", 1);
    __publicField(this, "podTotal", 1);
    __publicField(this, "nearObserver", null);
    __publicField(this, "viewObserver", null);
    __publicField(this, "resizeObserver", null);
    __publicField(this, "closeTimer", null);
    __publicField(this, "teardownTimer", null);
    __publicField(this, "progressTimer", null);
    __publicField(this, "refillTimer", null);
    __publicField(this, "closeBtn");
    /** Bu alanda oynamaya başlayan reklam sayısı (refill sınırı için). */
    __publicField(this, "adsShown", 0);
    __publicField(this, "destroyed", false);
    __publicField(this, "placeholder", null);
    __publicField(this, "prebid", null);
    __publicField(this, "onLoadError", (e) => {
      var _a, _b, _c;
      if (this.phase !== "requesting") return;
      this.nextTag(((_c = (_a = e.getError) == null ? void 0 : (_b = _a.call(e)).getMessage) == null ? void 0 : _c.call(_b)) ?? "ad error");
    });
    __publicField(this, "onManagerLoaded", (e) => {
      const ima = this.ima;
      if (!ima || this.phase !== "requesting") return;
      const m = e.getAdsManager(this.ctx.videoEl, {
        loadVideoTimeout: 1e4,
        enablePreloading: true,
        // IMA'nın kendi UI'ı yerine toolbar'ın reklam modu.
        useStyledLinearAds: false
      });
      this.manager = m;
      const T = ima.AdEvent.Type;
      m.addEventListener(T.STARTED, this.onStarted);
      m.addEventListener(T.ALL_ADS_COMPLETED, () => this.finish("complete"));
      m.addEventListener(T.CONTENT_RESUME_REQUESTED, () => {
        if (this.started) this.finish("complete");
      });
      m.addEventListener(T.PAUSED, () => this.setPaused(true));
      m.addEventListener(T.RESUMED, () => this.setPaused(false));
      m.addEventListener(ima.AdErrorEvent.Type.AD_ERROR, (err) => {
        var _a, _b, _c;
        const message = ((_c = (_a = err.getError) == null ? void 0 : (_b = _a.call(err)).getMessage) == null ? void 0 : _c.call(_b)) ?? "ad error";
        if (!this.started) this.nextTag(message);
        else this.finish("complete", message);
      });
      const [w, h] = this.size();
      try {
        m.init(w, h, ima.ViewMode.NORMAL);
        m.setVolume(0);
      } catch (err) {
        return this.nextTag(String(err));
      }
      this.phase = "ready";
      this.expand();
      this.emit("fill");
      this.watchView();
      this.maybeStart();
    });
    __publicField(this, "onPageVisibility", () => this.onVisibility());
    __publicField(this, "onStarted", (e) => {
      var _a, _b, _c;
      const pod = (_c = (_b = (_a = e == null ? void 0 : e.getAd) == null ? void 0 : _a.call(e)) == null ? void 0 : _b.getAdPodInfo) == null ? void 0 : _c.call(_b);
      this.podPosition = (pod == null ? void 0 : pod.getAdPosition()) || 1;
      this.podTotal = (pod == null ? void 0 : pod.getTotalAds()) || 1;
      if (this.started) return;
      this.started = true;
      this.adPaused = false;
      markLinearAd(this.ctx.hostEl, this.ctx.adLayerEl, true);
      this.ctx.setAdMode(true);
      this.reportProgress();
      this.progressTimer = setInterval(this.reportProgress, PROGRESS_MS);
      this.adsShown++;
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adstart", { detail: { type: "outstream", linear: true } }));
      this.emit("start");
      const after = this.options.closeAfter ?? DEFAULT_CLOSE_AFTER;
      if (after !== false) {
        this.closeTimer = setTimeout(() => this.closeBtn.hidden = false, Math.max(0, after) * 1e3);
      }
    });
    __publicField(this, "reportProgress", () => {
      var _a;
      let remaining = -1;
      try {
        remaining = ((_a = this.manager) == null ? void 0 : _a.getRemainingTime()) ?? -1;
      } catch {
      }
      this.ctx.onAdProgress({ remaining, position: this.podPosition, total: this.podTotal });
    });
    this.ctx = ctx;
    this.options = options;
    const raw = Array.isArray(options.adTag) ? options.adTag : [options.adTag];
    this.tags = raw.filter((t) => typeof t === "string" && t.trim() !== "");
    this.threshold = Math.min(1, Math.max(0.05, options.threshold ?? 0.5));
    ctx.hostEl.setAttribute("data-outstream", options.reserve ? "open" : "closed");
    ctx.videoEl.muted = true;
    this.applyBox();
    this.closeBtn = document.createElement("button");
    this.closeBtn.type = "button";
    this.closeBtn.className = "hp-chip hp-os-close";
    this.closeBtn.hidden = true;
    this.closeBtn.appendChild(createIcon("close"));
    this.closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.finish("close");
    });
    ctx.videoArea.appendChild(this.closeBtn);
    this.refreshLabels();
    if (!this.tags.length) {
      this.noFill("no ad tag");
      return;
    }
    this.armRequest();
    document.addEventListener("visibilitychange", this.onPageVisibility);
  }
  /** Alan ekrana yaklaşınca istek atılır. */
  armRequest() {
    if (typeof IntersectionObserver === "undefined") {
      void this.request();
      return;
    }
    this.nearObserver = new IntersectionObserver(
      (entries) => {
        var _a;
        if (!entries.some((e) => e.isIntersecting)) return;
        (_a = this.nearObserver) == null ? void 0 : _a.disconnect();
        this.nearObserver = null;
        void this.request();
      },
      { rootMargin: REQUEST_MARGIN }
    );
    this.nearObserver.observe(this.ctx.hostEl);
  }
  refreshLabels() {
    const close = this.ctx.labels().close;
    this.closeBtn.setAttribute("aria-label", close);
    this.closeBtn.title = close;
  }
  // ── Toolbar (reklam modu) ──
  toggleAdPlayPause() {
    if (!this.manager || this.phase !== "playing") return;
    if (this.adPaused) {
      this.pausedByUser = false;
      this.pausedByView = false;
      this.manager.resume();
    } else {
      this.pausedByUser = true;
      this.manager.pause();
    }
    this.adPaused = !this.adPaused;
  }
  isAdPaused() {
    return this.adPaused;
  }
  getAdVolume() {
    var _a;
    return ((_a = this.manager) == null ? void 0 : _a.getVolume()) ?? 0;
  }
  setAdVolume(volume) {
    var _a;
    (_a = this.manager) == null ? void 0 : _a.setVolume(Math.min(1, Math.max(0, volume)));
  }
  toggleAdMute() {
    if (!this.manager) return;
    const v = this.manager.getVolume();
    if (v > 0) {
      this.volumeBeforeMute = v;
      this.manager.setVolume(0);
    } else this.manager.setVolume(this.volumeBeforeMute > 0 ? this.volumeBeforeMute : 1);
  }
  destroy() {
    var _a, _b, _c;
    const wasAdMode = this.started && this.phase !== "done";
    this.phase = "done";
    this.destroyed = true;
    this.undock();
    (_a = this.nearObserver) == null ? void 0 : _a.disconnect();
    (_b = this.viewObserver) == null ? void 0 : _b.disconnect();
    (_c = this.resizeObserver) == null ? void 0 : _c.disconnect();
    this.nearObserver = this.viewObserver = this.resizeObserver = null;
    document.removeEventListener("visibilitychange", this.onPageVisibility);
    this.clearTimers();
    if (wasAdMode) this.leaveAdMode();
    this.disposeIma();
    this.closeBtn.remove();
    const s = this.ctx.videoArea.style;
    for (const k of ["aspect-ratio", "height", "background", "--hp-os-h", "--hp-os-h0"]) s.removeProperty(k);
    this.ctx.hostEl.removeAttribute("data-outstream");
  }
  /** Alanın boyutu: `height` (tam genişlik, sabit yükseklik) ya da `aspectRatio`; video içinde ortalanır. */
  applyBox() {
    const s = this.ctx.videoArea.style;
    const { aspectRatio, background } = this.options;
    const h = this.heightCss();
    if (h) {
      s.aspectRatio = "auto";
      s.height = h;
      s.setProperty("--hp-os-h", h);
      s.setProperty("--hp-os-h0", "0px");
    } else {
      const ratio = parseRatio(aspectRatio);
      if (ratio) s.aspectRatio = ratio;
    }
    if (background) s.background = background;
  }
  heightCss() {
    const { height } = this.options;
    return typeof height === "number" ? height > 0 ? `${height}px` : "" : (height ?? "").trim();
  }
  emit(state, reason) {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:outstream", { detail: reason ? { state, reason } : { state } }));
  }
  async request() {
    if (this.phase !== "idle") return;
    this.phase = "requesting";
    await privacyReady();
    if (this.phase !== "requesting") return;
    if (!getPrivacy().ads) return this.noFill("privacy: no consent for ads");
    if (this.tagIndex === 0) await this.loadPrebid();
    let ima;
    try {
      ima = await loadImaSdk();
    } catch (err) {
      return this.noFill(String(err));
    }
    if (this.phase !== "requesting") return;
    this.ima = ima;
    const set = (fn) => {
      try {
        fn();
      } catch {
      }
    };
    set(() => ima.settings.setLocale(this.ctx.locale));
    set(() => ima.settings.setNumRedirects(15));
    set(() => ima.settings.setDisableCustomPlaybackForIOS10Plus(true));
    set(() => ima.settings.setVpaidMode(ima.ImaSdkSettings.VpaidMode.ENABLED));
    const layer = this.ctx.adLayerEl;
    layer.classList.remove("hp:hidden");
    layer.classList.add("hp:block");
    this.container = new ima.AdDisplayContainer(layer, this.ctx.videoEl);
    set(() => this.container.initialize());
    this.loader = new ima.AdsLoader(this.container);
    this.loader.addEventListener(ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, this.onManagerLoaded);
    this.loader.addEventListener(ima.AdErrorEvent.Type.AD_ERROR, this.onLoadError);
    void this.requestTag();
  }
  /** Alanın açık hâldeki boyutu (kapalıyken / animasyon sırasında da). */
  size() {
    const area = this.ctx.videoArea;
    const w = area.clientWidth || this.ctx.hostEl.clientWidth || 640;
    const css2 = this.placeholder ? "" : this.heightCss();
    let h = area.clientHeight;
    if (css2 && area.parentNode) {
      const probe = document.createElement("div");
      probe.style.cssText = `position:absolute;visibility:hidden;width:0;height:${css2}`;
      area.parentNode.appendChild(probe);
      h = probe.offsetHeight;
      probe.remove();
    }
    return [w, h || Math.round(w * 9 / 16)];
  }
  /** Prebid ayarı varsa ve kişiselleştirme onayı varsa VideoPrebid yüklenir (bir kez). */
  async loadPrebid() {
    var _a, _b;
    const cfg = this.options.prebid;
    if (this.prebid || !cfg || cfg.enabled === false || !getPrivacy().personalizedAds) return;
    try {
      const { VideoPrebid } = await import("./prebid-C2-4gyJg.js");
      const suffix = this.ctx.hostEl.id || Math.random().toString(36).slice(2, 8);
      this.prebid = new VideoPrebid({
        ...cfg,
        adUnitCode: `${cfg.adUnitCode || "hope-video-outstream"}-${suffix}`,
        sizes: cfg.sizes ?? [this.size()],
        placement: "outstream"
      });
    } catch (err) {
      (_b = (_a = this.ctx).log) == null ? void 0 : _b.call(_a, { message: `outstream prebid: ${String(err)}` });
    }
  }
  async requestTag() {
    var _a, _b, _c, _d, _e;
    const ima = this.ima;
    const tag = this.tags[this.tagIndex];
    if (!ima || !this.loader || !tag) return this.noFill("no fill");
    let url = generateVastUrl(tag);
    url = mergeCustParams(url, this.options.custParams);
    const pb = this.prebid ? this.options.prebid : void 0;
    if (pb == null ? void 0 : pb.custParams) url = mergeCustParams(url, pb.custParams);
    if (this.prebid && this.tagIndex === 0 && this.prebid.isAvailable()) {
      try {
        url = await this.prebid.runAuction(url);
      } catch (err) {
        (_b = (_a = this.ctx).log) == null ? void 0 : _b.call(_a, { message: `outstream prebid: ${String(err)}` });
      }
      if (this.phase !== "requesting" || !this.loader) return;
    }
    url = privacyAdTag(url);
    const req = new ima.AdsRequest();
    req.adTagUrl = url;
    const [w, h] = this.size();
    req.linearAdSlotWidth = w;
    req.linearAdSlotHeight = h;
    req.vastLoadTimeout = this.options.vastLoadTimeoutMs ?? 1e4;
    try {
      (_c = req.setAdWillAutoPlay) == null ? void 0 : _c.call(req, true);
      (_d = req.setAdWillPlayMuted) == null ? void 0 : _d.call(req, true);
      (_e = req.setContinuousPlayback) == null ? void 0 : _e.call(req, false);
    } catch {
    }
    try {
      this.loader.requestAds(req);
    } catch (err) {
      this.nextTag(String(err));
    }
  }
  /** Bu tag dolmadı: zincirdeki sonrakine geç. */
  nextTag(message) {
    var _a, _b, _c;
    (_b = (_a = this.ctx).log) == null ? void 0 : _b.call(_a, { message: `outstream: ${message}`, details: { tag: this.tagIndex } });
    (_c = this.manager) == null ? void 0 : _c.destroy();
    this.manager = null;
    if (this.phase === "done") return;
    this.phase = "requesting";
    this.tagIndex++;
    if (this.tagIndex < this.tags.length) void this.requestTag();
    else this.noFill(message);
  }
  setPaused(paused) {
    this.adPaused = paused;
    this.ctx.onAdPlayStateChange();
  }
  expand() {
    this.ctx.hostEl.setAttribute("data-outstream", "open");
    if (typeof ResizeObserver !== "undefined" && !this.resizeObserver) {
      this.resizeObserver = new ResizeObserver(() => {
        const ima = this.ima;
        if (!ima || !this.manager) return;
        const [w, h] = this.size();
        try {
          this.manager.resize(w, h, ima.ViewMode.NORMAL);
        } catch {
        }
      });
      this.resizeObserver.observe(this.ctx.videoArea);
    }
  }
  watchView() {
    if (typeof IntersectionObserver === "undefined") {
      this.visible = true;
      return;
    }
    this.viewObserver = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        this.visible = e.isIntersecting && e.intersectionRatio >= this.threshold - 0.01;
        this.onVisibility();
      },
      { threshold: [0, this.threshold] }
    );
    this.viewObserver.observe(this.ctx.videoArea);
  }
  onVisibility() {
    const shown = this.visible && document.visibilityState !== "hidden";
    if (this.phase === "ready") {
      if (shown) this.maybeStart();
      return;
    }
    if (this.phase !== "playing" || !this.manager) return;
    if (this.stickyCfg() && this.started) {
      if (!this.visible && !this.placeholder) this.dock();
      else if (this.visible && this.placeholder) this.undock();
    }
    const inView = (this.visible || !!this.placeholder) && document.visibilityState !== "hidden";
    this.applyView(inView);
  }
  applyView(shown) {
    if (!this.manager) return;
    if (!shown && !this.adPaused) {
      this.pausedByView = true;
      this.manager.pause();
      this.setPaused(true);
      this.emit("pause");
    } else if (shown && this.pausedByView && !this.pausedByUser) {
      this.pausedByView = false;
      this.manager.resume();
      this.setPaused(false);
      this.emit("resume");
    }
  }
  maybeStart() {
    if (this.phase !== "ready" || !this.manager || !this.visible || document.visibilityState === "hidden") return;
    this.phase = "playing";
    try {
      this.manager.start();
    } catch (err) {
      this.nextTag(String(err));
    }
  }
  leaveAdMode() {
    this.ctx.onAdProgress(null);
    this.ctx.setAdMode(false);
    markLinearAd(this.ctx.hostEl, this.ctx.adLayerEl, false);
  }
  noFill(reason) {
    var _a, _b;
    if (this.phase === "done") return;
    this.phase = "done";
    (_b = (_a = this.ctx).log) == null ? void 0 : _b.call(_a, { message: `outstream no fill: ${reason}` });
    this.collapse();
    this.emit("nofill", reason);
  }
  finish(state, reason) {
    if (this.phase === "done") return;
    this.phase = "done";
    const played = this.started;
    if (played) {
      this.leaveAdMode();
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adend", { detail: { type: "outstream", linear: true } }));
    }
    this.collapse();
    this.emit(state, reason);
    if (state === "complete" && played) this.scheduleRefill();
  }
  refillCfg() {
    const r = this.options.refill;
    if (!r) return null;
    const o = r === true ? {} : r;
    return { max: o.max ?? DEFAULT_REFILL_MAX, afterSec: Math.max(1, o.afterSec ?? DEFAULT_REFILL_AFTER) };
  }
  /** Reklam bitti: süre dolunca alan yeniden istenir (kapatılırsa ya da sınıra gelinirse yok). */
  scheduleRefill() {
    const cfg = this.refillCfg();
    if (!cfg || this.adsShown >= cfg.max || this.destroyed) return;
    this.refillTimer = setTimeout(() => {
      this.refillTimer = null;
      if (this.destroyed) return;
      this.disposeIma();
      this.phase = "idle";
      this.tagIndex = 0;
      this.started = false;
      this.adPaused = this.pausedByUser = this.pausedByView = false;
      this.visible = false;
      this.emit("refill");
      this.armRequest();
    }, cfg.afterSec * 1e3);
  }
  stickyCfg() {
    const s = this.options.sticky;
    if (!s) return null;
    const o = s === true ? {} : s;
    return { corner: o.corner ?? "br", width: o.width };
  }
  /** Alanın yerini tutan boşluk bırakılır, player köşeye yapışır; görünürlük artık boşluktan izlenir. */
  dock() {
    const cfg = this.stickyCfg();
    const host = this.ctx.hostEl;
    if (!cfg || this.placeholder || !host.parentNode) return;
    const ph = document.createElement("div");
    ph.setAttribute("data-hope-sticky-placeholder", "");
    ph.style.height = `${this.size()[1]}px`;
    host.parentNode.insertBefore(ph, host);
    this.placeholder = ph;
    const s = this.ctx.videoArea.style;
    for (const k of ["height", "--hp-os-h", "--hp-os-h0"]) s.removeProperty(k);
    s.aspectRatio = "16 / 9";
    if (cfg.width) host.style.setProperty("--hp-os-sticky-w", `min(${cfg.width}px, 92vw)`);
    host.setAttribute("data-sticky-corner", cfg.corner);
    host.setAttribute("data-sticky", "");
    this.observeView(ph);
    host.dispatchEvent(new CustomEvent("hp:sticky", { detail: { sticky: true, corner: cfg.corner } }));
  }
  undock() {
    const ph = this.placeholder;
    if (!ph) return;
    this.placeholder = null;
    const host = this.ctx.hostEl;
    host.removeAttribute("data-sticky");
    host.removeAttribute("data-sticky-corner");
    host.style.removeProperty("--hp-os-sticky-w");
    const s = this.ctx.videoArea.style;
    s.removeProperty("aspect-ratio");
    this.applyBox();
    ph.remove();
    if (this.viewObserver) this.observeView(this.ctx.videoArea);
    host.dispatchEvent(new CustomEvent("hp:sticky", { detail: { sticky: false } }));
  }
  observeView(target) {
    if (!this.viewObserver) return;
    this.viewObserver.disconnect();
    this.viewObserver.observe(target);
  }
  collapse() {
    var _a, _b;
    this.clearTimers();
    this.undock();
    (_a = this.viewObserver) == null ? void 0 : _a.disconnect();
    this.viewObserver = null;
    (_b = this.nearObserver) == null ? void 0 : _b.disconnect();
    this.nearObserver = null;
    this.closeBtn.hidden = true;
    this.ctx.hostEl.setAttribute("data-outstream", "closed");
    this.teardownTimer = setTimeout(() => this.disposeIma(), COLLAPSE_MS);
  }
  clearTimers() {
    if (this.closeTimer) clearTimeout(this.closeTimer);
    if (this.teardownTimer) clearTimeout(this.teardownTimer);
    if (this.progressTimer) clearInterval(this.progressTimer);
    if (this.refillTimer) clearTimeout(this.refillTimer);
    this.closeTimer = this.teardownTimer = this.progressTimer = this.refillTimer = null;
  }
  disposeIma() {
    var _a;
    (_a = this.resizeObserver) == null ? void 0 : _a.disconnect();
    this.resizeObserver = null;
    const destroy = (o) => {
      try {
        o == null ? void 0 : o.destroy();
      } catch {
      }
    };
    destroy(this.manager);
    destroy(this.loader);
    destroy(this.container);
    this.manager = this.loader = this.container = null;
    const layer = this.ctx.adLayerEl;
    layer.classList.add("hp:hidden");
    layer.classList.remove("hp:block");
  }
}
function installOutstream(ctx, options) {
  adoptStyle(ctx.videoEl, "outstream", css);
  return new OutstreamController(ctx, options);
}
export {
  OutstreamController,
  installOutstream
};
