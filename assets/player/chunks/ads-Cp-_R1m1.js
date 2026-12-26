/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { m as markLinearAd } from "./adOverlays--bYYE4Av.js";
import { l as loadImaSdk, t as toCustRecord, g as generateVastUrl, m as mergeCustParams, p as privacyAdTag } from "./privacy-adtag-BzrwnNTd.js";
import { a as adoptStyle, f as privacyReady, g as getPrivacy, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const RETURN_BUTTON_MS = 8e3;
class AdSurfaceGuard {
  constructor(ctx) {
    /** Reklam yüzünden çıkılan yüzey — reklam bitince geri dönüş butonu için. */
    __publicField(this, "exited", null);
    __publicField(this, "button", null);
    __publicField(this, "hideTimer", null);
    this.ctx = ctx;
  }
  get video() {
    return this.ctx.videoEl;
  }
  /** Şu an reklamın görünmeyeceği bir yüzeyde miyiz? */
  current() {
    const v = this.video;
    if (v.webkitDisplayingFullscreen) return "fullscreen";
    if (document.pictureInPictureElement === v || v.webkitPresentationMode === "picture-in-picture") return "pip";
    return null;
  }
  /** Lineer reklam arası başlıyor: görünmeyen yüzeyden çık (içerik zaten duraklatıldı). */
  onBreakStart() {
    var _a, _b;
    this.hideButton();
    const kind = this.current();
    if (!kind) return;
    this.exited = kind;
    const v = this.video;
    try {
      if (kind === "fullscreen") (_a = v.webkitExitFullscreen) == null ? void 0 : _a.call(v);
      else if (document.pictureInPictureElement === v) void document.exitPictureInPicture().catch(() => {
      });
      else (_b = v.webkitSetPresentationMode) == null ? void 0 : _b.call(v, "inline");
    } catch {
    }
  }
  /** Lineer reklam arası bitti. Postroll'dan sonra içerik bitmiştir — geri dönüş önerilmez. */
  onBreakEnd(contentContinues) {
    const kind = this.exited;
    this.exited = null;
    if (kind && contentContinues) this.showButton(kind);
  }
  showButton(kind) {
    this.hideButton();
    const labels = this.ctx.labels();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hp-ad-return";
    btn.setAttribute("part", "ad-return");
    btn.textContent = kind === "fullscreen" ? labels.adReturnFullscreen : labels.adReturnPip;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.hideButton();
      if (kind === "fullscreen") this.ctx.enterFullscreen();
      else this.enterPip();
    });
    btn.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.ctx.containerEl.appendChild(btn);
    this.button = btn;
    this.hideTimer = setTimeout(() => this.hideButton(), RETURN_BUTTON_MS);
  }
  enterPip() {
    var _a, _b;
    const v = this.video;
    if (v.requestPictureInPicture && document.pictureInPictureEnabled) {
      void v.requestPictureInPicture().catch(() => {
      });
    } else if ((_a = v.webkitSupportsPresentationMode) == null ? void 0 : _a.call(v, "picture-in-picture")) {
      (_b = v.webkitSetPresentationMode) == null ? void 0 : _b.call(v, "picture-in-picture");
    }
  }
  hideButton() {
    var _a;
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.hideTimer = null;
    (_a = this.button) == null ? void 0 : _a.remove();
    this.button = null;
  }
  destroy() {
    this.hideButton();
    this.exited = null;
  }
}
class RetryController {
  constructor(config) {
    __publicField(this, "adRetryCount", 0);
    __publicField(this, "chain", {});
    __publicField(this, "retryTimer", null);
    this.config = config;
  }
  get isPending() {
    return this.retryTimer !== null;
  }
  reset() {
    this.adRetryCount = 0;
    this.chain = {};
    this.cancelPending();
  }
  cancelPending() {
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
  }
  /** Devre dışı/kapsam dışı/limit dolduysa onGiveUp; aksi halde (jitter'lı) gecikmeden sonra onRetry. */
  retry(type, rawTag, onRetry, onGiveUp) {
    if (!this.config.enabled) {
      onGiveUp("retry-disabled");
      return;
    }
    const scope = this.config.retryScope ?? "preroll";
    if (scope === "preroll" && type !== "Preroll") {
      onGiveUp("retry-disabled");
      return;
    }
    const maxRetry = this.resolveMaxRetry();
    if (this.adRetryCount >= maxRetry) {
      this.reset();
      onGiveUp("retry-limit");
      return;
    }
    this.cancelPending();
    this.adRetryCount++;
    const chain = this.getChainState(type, rawTag);
    chain.attemptsOnCurrent++;
    const maxAttemptsPerTag = this.config.maxAttemptsPerTag ?? Infinity;
    if (chain.attemptsOnCurrent > maxAttemptsPerTag && chain.index < chain.tags.length - 1) {
      chain.index++;
      chain.attemptsOnCurrent = 1;
    }
    const tag = chain.tags[chain.index];
    const attempt = this.adRetryCount;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      onRetry(tag, attempt);
    }, this.applyJitter(this.resolveRetryDelay()));
  }
  getChainState(type, rawTag) {
    const existing = this.chain[type];
    if (existing) return existing;
    const tags = (Array.isArray(rawTag) ? rawTag : [rawTag]).filter((t) => !!t);
    const state = { tags: tags.length ? tags : [rawTag], index: 0, attemptsOnCurrent: 0 };
    this.chain[type] = state;
    return state;
  }
  resolveRetryDelay() {
    const pattern = this.config.retryDelayPattern;
    if (!Array.isArray(pattern) || pattern.length === 0) return this.config.retryDelay ?? 800;
    for (const entry of pattern) {
      const [upTo, delay] = this.normalizeEntry(entry);
      if (this.adRetryCount <= upTo) return delay;
    }
    return this.normalizeEntry(pattern[pattern.length - 1])[1];
  }
  resolveMaxRetry() {
    const pattern = this.config.retryDelayPattern;
    if (Array.isArray(pattern) && pattern.length > 0) {
      return this.normalizeEntry(pattern[pattern.length - 1])[0];
    }
    return this.config.maxRetry ?? 10;
  }
  normalizeEntry(entry) {
    return Array.isArray(entry) ? entry : [entry.upTo, entry.delay];
  }
  applyJitter(delay) {
    const jitter = this.config.jitter ?? 0;
    if (!jitter) return delay;
    const factor = 1 + (Math.random() * 2 - 1) * jitter;
    return Math.max(0, Math.round(delay * factor));
  }
}
function restrictAdsForConsent(ima, reason) {
  var _a;
  try {
    if ((_a = ima == null ? void 0 : ima.settings) == null ? void 0 : _a.setPrivacySettings) {
      ima.settings.setPrivacySettings({ nonPersonalizedAds: true });
      console.warn(`[HopePlayer consent] non-personalized ads zorlandı (${reason})`);
    }
  } catch (err) {
    console.warn("[HopePlayer consent] setPrivacySettings hatası:", err);
  }
}
function initConsentAware(options, ima) {
  if (!options.consentAware) return;
  try {
    if (typeof window.__uspapi === "function") {
      window.__uspapi("getUSPData", 1, (uspData, success) => {
        if (!success || !(uspData == null ? void 0 : uspData.uspString)) return;
        if (uspData.uspString.charAt(2) === "Y") restrictAdsForConsent(ima, "USP/CCPA opt-out");
      });
    }
  } catch (err) {
    console.warn("[HopePlayer consent] __uspapi okuma hatası:", err);
  }
  try {
    if (typeof window.__tcfapi === "function") {
      window.__tcfapi("getTCData", 2, (tcData, success) => {
        var _a, _b, _c, _d;
        if (!success || !tcData || tcData.gdprApplies !== true) return;
        const googleVendorConsent = (_b = (_a = tcData.vendor) == null ? void 0 : _a.consents) == null ? void 0 : _b[755];
        const purpose1Consent = (_d = (_c = tcData.purpose) == null ? void 0 : _c.consents) == null ? void 0 : _d[1];
        if (googleVendorConsent === false || purpose1Consent === false) {
          restrictAdsForConsent(ima, "TCF yetersiz onay");
        }
      });
    }
  } catch (err) {
    console.warn("[HopePlayer consent] __tcfapi okuma hatası:", err);
  }
}
const css = `/* ── ads.notices: reklam durum bildirimi + reklama geçiş perdesi ── */
.hp-ad-notice {
    position: absolute;
    z-index: 24;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    max-width: calc(100% - 32px);
    padding: 6px 14px 6px 6px;
    border: 1px solid var(--hp-card-border, rgba(255, 255, 255, 0.18));
    border-radius: 999px;
    background: var(--hp-card-bg, rgba(14, 14, 18, 0.78));
    color: var(--hp-card-text, #fff);
    font: 600 13px/1.25 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    backdrop-filter: blur(8px);
    box-shadow: var(--hp-card-shadow, 0 10px 28px -12px rgba(0, 0, 0, 0.8));
    pointer-events: none;
    opacity: 0;
    transform: translateY(8px) scale(0.96);
    transition:
        opacity 0.25s,
        transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
        bottom 0.25s;
}
.hp-ad-notice[data-visible] {
    opacity: 1;
    transform: none;
}
.hp-ad-notice[data-position='bottom-right'] {
    right: 16px;
    bottom: 76px;
}
.hp-ad-notice[data-position='bottom-left'] {
    left: 16px;
    bottom: 76px;
}
.hp-ad-notice[data-position='top-right'] {
    right: 16px;
    top: 16px;
}
.hp-ad-notice[data-position='top-left'] {
    left: 16px;
    top: 16px;
}
.video-area[data-chrome-hidden] .hp-ad-notice[data-position^='bottom'] {
    bottom: 16px;
}
.video-area[data-compact] .hp-ad-notice {
    gap: 8px;
    font-size: 12px;
}
.video-area[data-compact] .hp-ad-notice[data-position^='bottom'] {
    bottom: 56px;
}
.video-area[data-compact] .hp-ad-notice[data-position^='top'] {
    top: 52px;
}
.video-area[data-compact][data-chrome-hidden] .hp-ad-notice[data-position^='bottom'] {
    bottom: 12px;
}

/* İşaret: yükleniyor → dönen yay, reklam yok → nokta, geri sayım → boşalan halka + sayı. */
.hp-ad-notice-mark {
    position: relative;
    display: grid;
    flex: none;
    place-items: center;
    width: 26px;
    height: 26px;
}
.hp-ad-notice-mark svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    fill: none;
    stroke-width: 3;
}
.hp-ad-notice-mark circle:first-child {
    stroke: rgba(255, 255, 255, 0.2);
}
.hp-ad-notice-mark circle:last-child {
    stroke: var(--hp-color-accent, #ffcc00);
    stroke-linecap: round;
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
}
.hp-ad-notice-mark b {
    position: relative;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
}
.hp-ad-notice[data-kind='loading'] circle:last-child {
    stroke-dashoffset: 72;
}
.hp-ad-notice[data-kind='loading'] svg {
    animation: hp-ad-spin 0.9s linear infinite;
}
.hp-ad-notice[data-kind='countdown'] circle:last-child {
    stroke-dashoffset: 0;
    animation: hp-ad-drain var(--hp-ad-countdown, 3s) linear forwards;
}
.hp-ad-notice[data-kind='countdown'] b {
    animation: hp-ad-pop 1s ease-out infinite;
}
.hp-ad-notice[data-kind='empty'] svg {
    display: none;
}
.hp-ad-notice[data-kind='empty'] .hp-ad-notice-mark::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.7);
}
.hp-ad-notice[data-kind='empty'] {
    padding-left: 4px;
}
@keyframes hp-ad-spin {
    to {
        transform: rotate(270deg);
    }
}
@keyframes hp-ad-drain {
    to {
        stroke-dashoffset: 100;
    }
}
@keyframes hp-ad-pop {
    0% {
        transform: scale(1.35);
    }
    30%,
    100% {
        transform: scale(1);
    }
}

/* Reklama geçiş perdesi (media-layer içinde, reklam katmanının üstünde): kapanır → reklam başlar → açılır. */
.hp-ad-curtain {
    position: absolute;
    inset: 0;
    z-index: 11;
    pointer-events: none;
    transition:
        opacity 0.42s ease,
        clip-path 0.42s cubic-bezier(0.6, 0, 0.3, 1),
        backdrop-filter 0.42s ease;
}
.hp-ad-curtain[data-kind='fade'] {
    background: #000;
    opacity: 0;
}
.hp-ad-curtain[data-kind='fade'][data-closed] {
    opacity: 1;
}
.hp-ad-curtain[data-kind='blur'] {
    background: rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(0);
    opacity: 0;
}
.hp-ad-curtain[data-kind='blur'][data-closed] {
    backdrop-filter: blur(18px);
    opacity: 1;
}
.hp-ad-curtain[data-kind='wipe'] {
    background: #000;
    clip-path: inset(0 100% 0 0);
}
.hp-ad-curtain[data-kind='wipe'][data-closed] {
    clip-path: inset(0);
}
@media (prefers-reduced-motion: reduce) {
    .hp-ad-notice,
    .hp-ad-curtain {
        transition: none;
    }
    .hp-ad-notice svg,
    .hp-ad-notice b {
        animation: none !important;
    }
}
`;
const EMPTY_MS = 2600;
const TRANSITION_MS = 420;
const CURTAIN_MAX_MS = 6e3;
function resolveNotices(o) {
  if (!o) return null;
  const v = o === true ? {} : o;
  return {
    loading: v.loading !== false,
    empty: v.empty !== false,
    countdown: Math.max(0, Math.round(v.countdown ?? 3)),
    transition: v.transition ?? "fade",
    position: v.position ?? "bottom-right"
  };
}
class AdNotice {
  constructor(area, mediaLayer, labels, opts) {
    __publicField(this, "el", null);
    __publicField(this, "textEl", null);
    __publicField(this, "ringEl", null);
    __publicField(this, "curtain", null);
    __publicField(this, "timer", null);
    __publicField(this, "tick", null);
    __publicField(this, "curtainTimer", null);
    /** Kullanıcı "yükleniyor"u gördü — sonuç (reklam yok) ona bildirilir. */
    __publicField(this, "loadingShown", false);
    this.area = area;
    this.mediaLayer = mediaLayer;
    this.labels = labels;
    this.opts = opts;
    if ("host" in area.getRootNode()) adoptStyle(area, "ad-notice", css);
  }
  get isLoading() {
    return this.loadingShown;
  }
  loading() {
    if (!this.opts.loading || this.loadingShown) return;
    this.loadingShown = true;
    this.show("loading", this.labels().adNoticeLoading);
  }
  /** Reklam gelmedi: yalnızca kullanıcı beklediyse (yükleniyor göründüyse) söylenir. */
  empty(preroll) {
    if (!this.loadingShown) return;
    this.loadingShown = false;
    if (!this.opts.empty) return this.hide();
    this.show("empty", this.labels().adNoticeEmpty(preroll));
    this.timer = setTimeout(() => this.hide(), EMPTY_MS);
  }
  /** Reklam hazır: geri sayım + geçiş perdesi, sonra `done`. Geri sayım kapalıysa hemen. */
  countdown(done, aborted) {
    this.loadingShown = false;
    const total = this.opts.countdown;
    if (!total) {
      this.hide();
      return this.closeCurtain(done);
    }
    const end = Date.now() + total * 1e3;
    let left = total;
    this.show("countdown", this.labels().adNoticeCountdown(left));
    this.el.style.setProperty("--hp-ad-countdown", `${total}s`);
    this.ringEl.textContent = String(left);
    this.tick = setInterval(() => {
      if (aborted()) return this.hide();
      const now = Math.ceil((end - Date.now()) / 1e3);
      if (now > 0) {
        if (now === left) return;
        left = now;
        this.textEl.textContent = this.labels().adNoticeCountdown(left);
        this.ringEl.textContent = String(left);
        return;
      }
      this.hide();
      this.closeCurtain(done);
    }, 200);
  }
  /** Reklam başladı ya da vazgeçildi: bildirim kalkar, perde açılır. */
  hide() {
    var _a;
    this.clearTimers();
    this.loadingShown = false;
    (_a = this.el) == null ? void 0 : _a.removeAttribute("data-visible");
  }
  /** Perde açılır — reklam (ya da içerik) görünür. */
  reveal() {
    const c = this.curtain;
    if (!c) return;
    if (this.curtainTimer) clearTimeout(this.curtainTimer);
    c.removeAttribute("data-closed");
    this.curtainTimer = setTimeout(() => c.remove(), TRANSITION_MS + 50);
    this.curtain = null;
  }
  destroy() {
    var _a;
    this.hide();
    this.reveal();
    (_a = this.el) == null ? void 0 : _a.remove();
    this.el = null;
  }
  closeCurtain(done) {
    if (this.opts.transition === "none") return done();
    const c = document.createElement("div");
    c.className = "hp-ad-curtain";
    c.setAttribute("aria-hidden", "true");
    c.setAttribute("data-kind", this.opts.transition);
    this.mediaLayer.appendChild(c);
    this.curtain = c;
    void c.offsetWidth;
    c.setAttribute("data-closed", "");
    this.curtainTimer = setTimeout(() => {
      done();
      this.curtainTimer = setTimeout(() => this.reveal(), CURTAIN_MAX_MS);
    }, TRANSITION_MS);
  }
  show(kind, text) {
    var _a;
    this.clearTimers();
    if (!((_a = this.el) == null ? void 0 : _a.isConnected)) {
      const el2 = document.createElement("div");
      el2.className = "hp-ad-notice";
      el2.setAttribute("part", "ad-notice");
      el2.setAttribute("role", "status");
      el2.setAttribute("aria-live", "polite");
      el2.setAttribute("data-position", this.opts.position);
      const mark = document.createElement("span");
      mark.className = "hp-ad-notice-mark";
      mark.innerHTML = '<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle cx="18" cy="18" r="15" pathLength="100"/></svg><b></b>';
      const ring = mark.querySelector("b");
      const textEl = document.createElement("span");
      el2.append(mark, textEl);
      this.area.appendChild(el2);
      this.el = el2;
      this.ringEl = ring;
      this.textEl = textEl;
    }
    const el = this.el;
    el.setAttribute("data-kind", kind);
    this.ringEl.textContent = "";
    this.textEl.textContent = text;
    el.removeAttribute("data-visible");
    void el.offsetWidth;
    el.setAttribute("data-visible", "");
  }
  clearTimers() {
    if (this.timer) clearTimeout(this.timer);
    if (this.tick) clearInterval(this.tick);
    this.timer = null;
    this.tick = null;
  }
}
const AD_PROGRESS_INTERVAL_MS = 250;
const PREROLL_MAX_AGE_MS = 5 * 60 * 1e3;
const VISIBLE_ROOT_MARGIN = "100% 0px 100% 0px";
function tagConfigFor(options, type) {
  if (type === "Preroll") return options.adTagPreroll;
  if (type === "Midroll") return options.adTagMidroll;
  return options.adTagPostroll;
}
class AdsController {
  constructor(ctx, options) {
    /** Paylaşılan video / host üzerindeki dinleyiciler — destroy'da hepsi birden kalkar. */
    __publicField(this, "abort", new AbortController());
    __publicField(this, "ima", null);
    __publicField(this, "adDisplayContainer", null);
    __publicField(this, "adsLoader", null);
    __publicField(this, "adsManager", null);
    __publicField(this, "retry");
    __publicField(this, "currentBreakType", "Preroll");
    __publicField(this, "vmapRequested", false);
    __publicField(this, "postrollShown", false);
    __publicField(this, "lastMidrollTime", 0);
    __publicField(this, "displayContainerInitialized", false);
    /**
     * Reklam sırasında toolbar oynat/duraklat + ses buraya yönlenir (IMA reklamı ayrı bir video'da oynatır).
     * Durum hem bizim çağrılarımızdan hem IMA'nın kendi PAUSED/RESUMED event'lerinden senkron tutulur.
     */
    __publicField(this, "adPaused", false);
    __publicField(this, "adVolumeBeforeMute", 1);
    __publicField(this, "prebidIdSuffix");
    __publicField(this, "prebidInstances", {});
    /** SCTE-35 reklam arası açık (hp:adbreakstart → hp:adbreakend). */
    __publicField(this, "scte35BreakActive", false);
    __publicField(this, "scte35BreakTimeout", null);
    /** Ara başladığında izleyici canlı uçtaydı: reklam bitince canlı uca dönülür. */
    __publicField(this, "scte35ReturnToLive", false);
    __publicField(this, "scte35BreakNum", 0);
    __publicField(this, "scte35LastAdAt", 0);
    __publicField(this, "contentStartedAt", 0);
    /**
     * Preroll yüklendi ama içerik henüz oynatılmak istenmedi — init() + start() oynatma isteğine kadar bekler.
     * init() de ertelenir: VMAP'te IMA, start() beklemeden init() anında 0 noktasındaki preroll'u kendiliğinden
     * oynatıyor (autoPlayAdBreaks: false bile durdurmuyor); init edilmemiş bir AdsManager hiçbir şey oynatamaz.
     */
    __publicField(this, "prerollStartPending", false);
    /** İlk preroll/VMAP isteği atıldı mı (requestWhen'e göre zamanlanır). */
    __publicField(this, "initialRequestFired", false);
    /** İlk preroll/VMAP isteğinin zamanı — bayatlama kontrolü için. */
    __publicField(this, "prerollRequestedAt", 0);
    /** requestWhen: 'visible' — player ekrana yaklaşınca isteği tetikler. */
    __publicField(this, "visibilityObserver", null);
    /** Bir lineer reklam arası başladı ve henüz bitmedi (CONTENT_PAUSE_REQUESTED → CONTENT_RESUME_REQUESTED). */
    __publicField(this, "linearBreakActive", false);
    /** İçerik Chromecast'te oynuyor — reklamları TV (receiver) oynatır; yerel istek / VMAP takibi yok. */
    __publicField(this, "remote", false);
    /** Ekranda bir overlay (non-linear) reklam var — reklam katmanı içerikle birlikte görünür. */
    __publicField(this, "nonLinearActive", false);
    /** Son IMA hatası — vazgeçilince hp:aderror bununla gönderilir. */
    __publicField(this, "lastAdError", null);
    /** Reklam geri sayımı zamanlayıcısı (lineer reklam oynarken). */
    __publicField(this, "progressTimer", null);
    __publicField(this, "podPosition", 1);
    __publicField(this, "podTotal", 1);
    /** Son istek ham bir VMAP mı — VMAP'te aranın tipi isteğin tipinden değil, IMA'nın verdiği konumdan okunur. */
    __publicField(this, "lastRequestIsVmap", false);
    /** Şu an oynayan / son oynayan reklam arasının tipi (hp:adstart / hp:adend ve sonrasındaki içerik kararı). */
    __publicField(this, "activeBreak", "preroll");
    /** Preroll zaman aşımına uğradı — geç gelen cevap gösterilmez (içerik çoktan başladı). */
    __publicField(this, "prerollAbandoned", false);
    __publicField(this, "surfaceGuard");
    /** Player boyutu değişince (tam ekran, pencere, yön) IMA'ya bildirmek için — IMA boyutu kendisi izlemiyor. */
    __publicField(this, "resizeObserver", null);
    __publicField(this, "resizeFrame", 0);
    /** Açık overlay creative'inin yüksekliği — yeniden boyutlandırmada şerit yüksekliği için. */
    __publicField(this, "nonLinearCreativeHeight", 0);
    /** ads.notices: yükleniyor / reklam yok / geri sayım bildirimi (kapalıysa null). */
    __publicField(this, "notice");
    __publicField(this, "onFirstPlaying", () => {
      if (!this.contentStartedAt) this.contentStartedAt = Date.now();
    });
    /** SCTE-35 reklam arası başladı: koşullar uygunsa `adTagLive` (makrolarla) istenir; IMA cevap vermezse vazgeçilir. */
    __publicField(this, "onScte35AdBreakStart", (e) => {
      var _a, _b;
      const live = this.options.live;
      const tag = live == null ? void 0 : live.adTagLive;
      const { id, remaining } = e.detail;
      if (!tag || this.scte35BreakActive || this.linearBreakActive) return;
      const v = this.ctx.videoEl;
      const now = Date.now();
      const skip = (reason) => {
        var _a2, _b2;
        return (_b2 = (_a2 = this.ctx).log) == null ? void 0 : _b2.call(_a2, { message: `SCTE-35: reklam istenmedi (${reason})`, details: { id: id ?? void 0, remaining: remaining ?? void 0 } });
      };
      if (v.paused) return skip("paused");
      if (remaining !== null && remaining < (live.minBreakSec ?? 5)) return skip("short");
      if (live.skipFirstSec && (!this.contentStartedAt || now - this.contentStartedAt < live.skipFirstSec * 1e3)) return skip("skipFirstSec");
      if (live.minIntervalSec && this.scte35LastAdAt && now - this.scte35LastAdAt < live.minIntervalSec * 1e3) return skip("minIntervalSec");
      this.scte35BreakActive = true;
      this.scte35BreakNum++;
      this.scte35ReturnToLive = live.returnToLive !== false && !!((_b = (_a = this.ctx).isAtLiveEdge) == null ? void 0 : _b.call(_a));
      const dur = remaining ?? 0;
      const url = tag.split("[break_duration_ms]").join(String(Math.round(dur * 1e3))).split("[break_duration]").join(String(Math.round(dur))).split("[break_id]").join(encodeURIComponent(id ?? "")).split("[break_num]").join(String(this.scte35BreakNum));
      void this.requestAd("Midroll", url);
      const timeoutMs = live.breakTimeoutMs ?? 1e4;
      if (this.scte35BreakTimeout) clearTimeout(this.scte35BreakTimeout);
      this.scte35BreakTimeout = setTimeout(() => {
        this.endScte35Break();
      }, timeoutMs);
    });
    /** SCTE-35 ara bitti: `cutOnBreakEnd` (varsayılan) ise oynayan reklam kesilip yayına dönülür. */
    __publicField(this, "onScte35AdBreakEnd", () => {
      var _a;
      if (((_a = this.options.live) == null ? void 0 : _a.cutOnBreakEnd) === false && this.linearBreakActive) {
        this.scte35BreakActive = false;
        return;
      }
      this.endScte35Break();
    });
    /**
     * initialize() yalnızca 'play'e değil, player'a ilk dokunuşa da bağlı: preroll kullanıcı oynatmadan
     * adsManager.start()'a ulaşabiliyor ve initialize() önce çağrılmazsa IMA AdError 400 veriyor.
     */
    __publicField(this, "initializeDisplayContainerOnce", () => {
      var _a;
      if (this.displayContainerInitialized) return;
      this.displayContainerInitialized = true;
      (_a = this.adDisplayContainer) == null ? void 0 : _a.initialize();
    });
    __publicField(this, "onTimeUpdateForMidroll", () => {
      var _a;
      const interval = this.options.midrollIntervalSeconds ?? 0;
      if (interval <= 0 || !this.options.adTagMidroll || this.remote) return;
      if (this.options.iosFullscreen === "defer" && ((_a = this.surfaceGuard) == null ? void 0 : _a.current())) return;
      const currentTime = this.ctx.videoEl.currentTime;
      if (currentTime > 60 && currentTime - this.lastMidrollTime >= interval) {
        this.lastMidrollTime = currentTime;
        this.requestAd("Midroll", this.options.adTagMidroll);
      }
    });
    __publicField(this, "onContentEnded", () => {
      var _a;
      if (this.postrollShown || this.remote) return;
      if (this.options.adTagVmap) {
        this.postrollShown = true;
        (_a = this.adsLoader) == null ? void 0 : _a.contentComplete();
        return;
      }
      if (!this.options.adTagPostroll) return;
      this.postrollShown = true;
      this.requestAd("Postroll", this.options.adTagPostroll);
    });
    __publicField(this, "onAdsManagerLoaded", (event) => {
      var _a, _b, _c, _d;
      if (!this.ima) return;
      const isPreroll = this.currentBreakType === "Preroll";
      if (isPreroll && this.prerollAbandoned) {
        event.getAdsManager(this.ctx.videoEl).destroy();
        return;
      }
      this.adsManager = event.getAdsManager(this.ctx.videoEl, {
        restoreCustomPlaybackStateOnAdBreakComplete: true,
        // VAST çözüldükten sonra creative'in yüklenmesi için üst sınır.
        loadVideoTimeout: this.options.loadVideoTimeoutMs ?? 1e4,
        enablePreloading: true,
        // false: IMA'nın KENDİ styled linear ad UI'ı (skip/sayaç
        // kutusu) yerine bizim ControlBar'ımız (ad mode) kullanılıyor —
        // ikisi üst üste binmesin diye.
        useStyledLinearAds: false,
        useStyledNonLinearAds: true
      });
      const AdEvent = this.ima.AdEvent;
      this.adsManager.addEventListener(AdEvent.Type.CONTENT_PAUSE_REQUESTED, this.onContentPauseRequested);
      this.adsManager.addEventListener(AdEvent.Type.CONTENT_RESUME_REQUESTED, this.onContentResumeRequested);
      this.adsManager.addEventListener(AdEvent.Type.ALL_ADS_COMPLETED, this.onAllAdsCompleted);
      this.adsManager.addEventListener(AdEvent.Type.LOADED, this.onAdLoaded);
      this.adsManager.addEventListener(AdEvent.Type.STARTED, this.onAdStarted);
      this.adsManager.addEventListener(AdEvent.Type.COMPLETE, this.stopAdProgress);
      this.adsManager.addEventListener(AdEvent.Type.SKIPPED, this.stopAdProgress);
      const host = this.ctx.hostEl;
      this.adsManager.addEventListener(AdEvent.Type.CLICK, () => host.dispatchEvent(new CustomEvent("hp:adclick", { detail: { type: this.activeBreak } })));
      this.adsManager.addEventListener(AdEvent.Type.SKIPPED, () => host.dispatchEvent(new CustomEvent("hp:adskip", { detail: { type: this.activeBreak } })));
      const quartiles = [
        [AdEvent.Type.FIRST_QUARTILE, 25],
        [AdEvent.Type.MIDPOINT, 50],
        [AdEvent.Type.THIRD_QUARTILE, 75]
      ];
      for (const [type, quartile] of quartiles) {
        if (type) this.adsManager.addEventListener(type, () => host.dispatchEvent(new CustomEvent("hp:adprogress", { detail: { type: this.activeBreak, quartile } })));
      }
      if (AdEvent.Type.USER_CLOSE) this.adsManager.addEventListener(AdEvent.Type.USER_CLOSE, this.endNonLinear);
      this.adsManager.addEventListener(this.ima.AdErrorEvent.Type.AD_ERROR, this.onAdsManagerError);
      this.adsManager.addEventListener(AdEvent.Type.PAUSED, this.onAdPaused);
      this.adsManager.addEventListener(AdEvent.Type.RESUMED, this.onAdResumed);
      const gate = this.ctx.prerollGate;
      if (isPreroll && (gate == null ? void 0 : gate.isArmed)) {
        const cuePoints = ((_b = (_a = this.adsManager).getCuePoints) == null ? void 0 : _b.call(_a)) ?? [];
        if (cuePoints.length > 0 && !cuePoints.includes(0)) {
          (_c = this.notice) == null ? void 0 : _c.empty(true);
          gate.release(true);
          this.startAdsManager();
          return;
        }
        if (!gate.hasPlayIntent) {
          this.prerollStartPending = true;
          (_d = this.notice) == null ? void 0 : _d.hide();
          return;
        }
      }
      this.startAfterCountdown();
    });
    /** Preroll kapısında ilk oynatma isteği: IMA'yı kullanıcı jestiyle hazırla, hazır bekleyen preroll'u başlat. */
    __publicField(this, "onPrerollPlayIntent", () => {
      var _a, _b;
      this.initializeDisplayContainerOnce();
      if (!this.initialRequestFired) {
        this.fireInitialRequest();
        return;
      }
      if (!this.prerollStartPending) {
        if (!this.adsManager && !this.prerollAbandoned) (_a = this.notice) == null ? void 0 : _a.loading();
        return;
      }
      this.prerollStartPending = false;
      if (Date.now() - this.prerollRequestedAt > PREROLL_MAX_AGE_MS) {
        (_b = this.adsManager) == null ? void 0 : _b.destroy();
        this.adsManager = null;
        this.initialRequestFired = false;
        this.vmapRequested = false;
        this.fireInitialRequest();
        return;
      }
      this.startAfterCountdown();
    });
    /** Preroll süresinde gelmedi: bekleyen istekleri bırak, içerik reklamsız başlasın (kapı kendisi açılır). */
    __publicField(this, "onPrerollTimeout", () => {
      var _a, _b, _c, _d;
      this.prerollAbandoned = true;
      this.prerollStartPending = false;
      this.retry.cancelPending();
      if (this.currentBreakType === "Preroll") {
        (_a = this.adsManager) == null ? void 0 : _a.destroy();
        this.adsManager = null;
      }
      const timeoutMs = this.options.prerollTimeoutMs ?? 8e3;
      (_b = this.notice) == null ? void 0 : _b.empty(true);
      (_d = (_c = this.ctx).log) == null ? void 0 : _d.call(_c, { message: `Preroll did not arrive within ${timeoutMs} ms — content started without it`, details: { prerollTimeoutMs: timeoutMs } });
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:aderror", { detail: { message: "preroll-timeout", breakType: "preroll" } }));
      this.maybeRequestVmapAfterPreroll();
    });
    __publicField(this, "onAdPaused", () => {
      var _a, _b;
      this.adPaused = true;
      (_b = (_a = this.ctx).onAdPlayStateChange) == null ? void 0 : _b.call(_a);
    });
    __publicField(this, "onAdResumed", () => {
      var _a, _b;
      this.adPaused = false;
      (_b = (_a = this.ctx).onAdPlayStateChange) == null ? void 0 : _b.call(_a);
    });
    __publicField(this, "onContentPauseRequested", (event) => {
      var _a, _b, _c;
      this.linearBreakActive = true;
      this.activeBreak = this.breakTypeOf(event);
      if (this.activeBreak === "preroll") (_a = this.ctx.prerollGate) == null ? void 0 : _a.release(false);
      this.ctx.videoEl.pause();
      this.adPaused = false;
      this.ctx.hideChrome();
      this.ctx.adLayerEl.classList.remove("hp:hidden");
      this.ctx.adLayerEl.classList.add("hp:block");
      this.retry.reset();
      if (this.scte35BreakActive && this.scte35BreakTimeout) {
        clearTimeout(this.scte35BreakTimeout);
        this.scte35BreakTimeout = null;
      }
      (_b = this.notice) == null ? void 0 : _b.hide();
      (_c = this.surfaceGuard) == null ? void 0 : _c.onBreakStart();
      markLinearAd(this.ctx.hostEl, this.ctx.adLayerEl, true);
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adstart", { detail: { type: this.activeBreak } }));
    });
    __publicField(this, "onContentResumeRequested", () => {
      var _a;
      this.stopAdProgress();
      this.hideAdLayer();
      const finished = this.activeBreak;
      if (this.linearBreakActive) {
        this.linearBreakActive = false;
        (_a = this.surfaceGuard) == null ? void 0 : _a.onBreakEnd(finished !== "postroll");
        markLinearAd(this.ctx.hostEl, this.ctx.adLayerEl, false);
        this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adend", { detail: { type: finished } }));
      }
      const fromScte35 = this.scte35BreakActive || this.scte35ReturnToLive;
      this.scte35BreakActive = false;
      if (this.scte35BreakTimeout) {
        clearTimeout(this.scte35BreakTimeout);
        this.scte35BreakTimeout = null;
      }
      if (fromScte35 && finished === "midroll") {
        this.resumeAfterScte35();
        return;
      }
      if (finished === "preroll") {
        this.maybeRequestVmapAfterPreroll();
      }
      if (finished !== "postroll") {
        this.ctx.videoEl.play().catch(() => {
        });
      }
    });
    __publicField(this, "onAllAdsCompleted", () => {
      var _a;
      this.stopAdProgress();
      this.endNonLinear();
      (_a = this.adsManager) == null ? void 0 : _a.destroy();
      this.adsManager = null;
    });
    /**
     * Overlay (non-linear) reklam yüklendi: içeriği DURDURMAZ (CONTENT_PAUSE_REQUESTED gelmez) — preroll kapısı onu
     * beklerse içerik zaman aşımına kadar bekliyor, overlay de hiç gösterilmiyordu. Kapı hemen açılır, içerik başlar;
     * reklam katmanı içerikle birlikte görünür, kontrol çubuğunun üstünde durur ve yalnızca overlay tıklanabilir.
     */
    __publicField(this, "onAdLoaded", (event) => {
      var _a, _b, _c, _d;
      const ad = (_a = event == null ? void 0 : event.getAd) == null ? void 0 : _a.call(event);
      if (!ad || typeof ad.isLinear !== "function" || ad.isLinear()) return;
      this.nonLinearActive = true;
      const layer = this.ctx.adLayerEl;
      this.nonLinearCreativeHeight = ((_b = ad.getHeight) == null ? void 0 : _b.call(ad)) || 0;
      layer.setAttribute("data-nonlinear", "");
      layer.classList.remove("hp:hidden");
      layer.classList.add("hp:block");
      this.resizeAd();
      (_c = this.notice) == null ? void 0 : _c.reveal();
      if (this.currentBreakType === "Preroll") (_d = this.ctx.prerollGate) == null ? void 0 : _d.release(true);
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adstart", { detail: { type: this.breakTypeOf(event), linear: false } }));
    });
    /** Boyut değişimleri (ResizeObserver) kare başına bire indirilir — pencere sürüklenirken IMA'yı boğmasın. */
    __publicField(this, "scheduleResize", () => {
      cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = requestAnimationFrame(() => this.resizeAd());
    });
    /** Overlay kapandı (kullanıcı kapattı / süresi doldu): katman gizlenir. */
    __publicField(this, "endNonLinear", () => {
      if (!this.nonLinearActive) return;
      this.nonLinearActive = false;
      this.ctx.adLayerEl.removeAttribute("data-nonlinear");
      this.ctx.adLayerEl.style.removeProperty("--hp-nonlinear-ad-height");
      this.ctx.adLayerEl.classList.add("hp:hidden");
      this.ctx.adLayerEl.classList.remove("hp:block");
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adend", { detail: { type: this.activeBreak, linear: false } }));
    });
    __publicField(this, "onAdsLoaderError", (event) => {
      var _a;
      (_a = this.adsManager) == null ? void 0 : _a.destroy();
      this.adsManager = null;
      if (this.scte35BreakActive) {
        this.endScte35Break();
        return;
      }
      this.giveUpOrRetry(this.currentBreakType, this.recordAdError(event));
    });
    __publicField(this, "onAdsManagerError", (event) => {
      var _a;
      this.stopAdProgress();
      (_a = this.adsManager) == null ? void 0 : _a.destroy();
      this.adsManager = null;
      if (this.scte35BreakActive) {
        this.endScte35Break();
        return;
      }
      this.giveUpOrRetry(this.currentBreakType, this.recordAdError(event));
    });
    /** Lineer reklam başladı: pod bilgisi + kalan süre toolbar'a (geri sayım). */
    __publicField(this, "onAdStarted", (event) => {
      var _a, _b, _c;
      const ad = (_a = event == null ? void 0 : event.getAd) == null ? void 0 : _a.call(event);
      if (!ad || typeof ad.isLinear === "function" && !ad.isLinear()) return;
      try {
        const pod = ad.getAdPodInfo();
        this.podPosition = pod.getAdPosition() || 1;
        this.podTotal = pod.getTotalAds() || 1;
      } catch {
        this.podPosition = 1;
        this.podTotal = 1;
      }
      this.stopAdProgress();
      (_b = this.notice) == null ? void 0 : _b.reveal();
      this.reportAdProgress();
      this.progressTimer = setInterval(this.reportAdProgress, AD_PROGRESS_INTERVAL_MS);
      let contentType = "";
      try {
        contentType = ((_c = ad.getContentType) == null ? void 0 : _c.call(ad)) ?? "";
      } catch {
      }
      this.ctx.adLayerEl.toggleAttribute("data-audio-ad", contentType.startsWith("audio/"));
    });
    __publicField(this, "reportAdProgress", () => {
      var _a, _b, _c;
      const remaining = ((_a = this.adsManager) == null ? void 0 : _a.getRemainingTime()) ?? -1;
      (_c = (_b = this.ctx).onAdProgress) == null ? void 0 : _c.call(_b, { remaining, position: this.podPosition, total: this.podTotal });
    });
    __publicField(this, "stopAdProgress", () => {
      var _a, _b;
      if (this.progressTimer) clearInterval(this.progressTimer);
      this.progressTimer = null;
      (_b = (_a = this.ctx).onAdProgress) == null ? void 0 : _b.call(_a, null);
    });
    this.ctx = ctx;
    this.options = options;
    this.retry = new RetryController(options.retry ?? {});
    this.prebidIdSuffix = ctx.hostEl.id || Math.random().toString(36).slice(2, 8);
    this.surfaceGuard = ctx.surface ? new AdSurfaceGuard(ctx.surface) : null;
    const notices = resolveNotices(options.notices);
    const area = ctx.adLayerEl.closest(".video-area");
    this.notice = notices && area && ctx.labels ? new AdNotice(area, ctx.adLayerEl.parentElement, ctx.labels, notices) : null;
  }
  async install() {
    var _a, _b, _c, _d, _e, _f;
    let ima;
    const gate = this.ctx.prerollGate;
    if (gate) {
      gate.onPlayIntent = this.onPrerollPlayIntent;
      gate.onTimeout = this.onPrerollTimeout;
    }
    try {
      ima = await loadImaSdk();
    } catch (err) {
      gate == null ? void 0 : gate.release(true);
      (_b = (_a = this.ctx).log) == null ? void 0 : _b.call(_a, { message: `IMA SDK failed to load: ${String(err)}`, details: { hint: "ad blocker / network" } });
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:aderror", { detail: { message: String(err), errorType: "sdkLoadError" } }));
      return;
    }
    this.ima = ima;
    try {
      ima.settings.setLocale(this.ctx.locale);
    } catch {
    }
    try {
      ima.settings.setNumRedirects(this.options.numRedirects ?? 15);
    } catch {
    }
    try {
      ima.settings.setDisableCustomPlaybackForIOS10Plus(true);
    } catch {
    }
    try {
      if ((_c = ima.ImaSdkSettings) == null ? void 0 : _c.VpaidMode) {
        ima.settings.setVpaidMode(ima.ImaSdkSettings.VpaidMode.ENABLED);
      }
    } catch {
    }
    initConsentAware(this.options, this.ima);
    if (this.ctx.audioPoster) {
      try {
        (_e = (_d = ima.settings).setFeatureFlags) == null ? void 0 : _e.call(_d, { audioPosterImageEnabled: true, audioPosterImageDefaultUrl: this.ctx.audioPoster });
      } catch {
      }
    }
    this.adDisplayContainer = new ima.AdDisplayContainer(this.ctx.adLayerEl, this.ctx.videoEl);
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(this.scheduleResize);
      this.resizeObserver.observe(this.ctx.videoEl);
    }
    this.adsLoader = new ima.AdsLoader(this.adDisplayContainer);
    this.adsLoader.addEventListener(ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, this.onAdsManagerLoaded);
    this.adsLoader.addEventListener(ima.AdErrorEvent.Type.AD_ERROR, this.onAdsLoaderError);
    this.ctx.videoEl.addEventListener("play", this.initializeDisplayContainerOnce, { signal: this.abort.signal });
    const hasPageLevelUserActivation = typeof navigator !== "undefined" && "userActivation" in navigator && navigator.userActivation.hasBeenActive;
    if (!this.ctx.videoEl.paused || hasPageLevelUserActivation || (gate == null ? void 0 : gate.hasPlayIntent)) {
      this.initializeDisplayContainerOnce();
    }
    this.ctx.videoEl.addEventListener("ended", this.onContentEnded, { signal: this.abort.signal });
    if (this.options.adTagMidroll && !this.options.adTagVmap && this.options.midrollIntervalSeconds) {
      this.ctx.videoEl.addEventListener("timeupdate", this.onTimeUpdateForMidroll, { signal: this.abort.signal });
    }
    this.requestInitialPrerollOrVmap();
    if ((_f = this.options.live) == null ? void 0 : _f.adTagLive) {
      this.ctx.hostEl.addEventListener("hp:adbreakstart", this.onScte35AdBreakStart, { signal: this.abort.signal });
      this.ctx.hostEl.addEventListener("hp:adbreakend", this.onScte35AdBreakEnd, { signal: this.abort.signal });
      this.ctx.videoEl.addEventListener("playing", this.onFirstPlaying, { signal: this.abort.signal });
    }
  }
  /**
   * İlk preroll/VMAP isteğinin zamanı (requestWhen):
   * - 'visible' (varsayılan): player ekrana yaklaşınca — uzun bir makalenin sonundaki player için, oraya hiç inmeyen
   *   ziyaretçi adına boşa istek atılmaz (raporlarda istek/gösterim oranı düşmez, teklifler bayatlamaz); kullanıcı
   *   player'a ulaştığında reklam çoğunlukla hazırdır.
   * - 'load': hemen. - 'play': oynatma isteğinde (en geç; bekleme istek süresi kadar uzar).
   * Hangi moddan olursa olsun oynatma isteği geldiğinde istek hâlâ atılmadıysa hemen atılır.
   */
  requestInitialPrerollOrVmap() {
    if (!this.options.adTagPreroll && !this.options.adTagVmap) return;
    const when = this.options.requestWhen ?? (this.options.requestOnPlay ? "play" : "visible");
    if (when === "load" || !this.ctx.videoEl.paused) {
      this.fireInitialRequest();
      return;
    }
    if (when === "visible" && typeof IntersectionObserver !== "undefined") {
      this.visibilityObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) this.fireInitialRequest();
        },
        { rootMargin: VISIBLE_ROOT_MARGIN }
      );
      this.visibilityObserver.observe(this.ctx.hostEl);
      return;
    }
    if (when === "visible") {
      this.fireInitialRequest();
      return;
    }
    if (!this.ctx.prerollGate) this.ctx.videoEl.addEventListener("play", () => this.fireInitialRequest(), { once: true, signal: this.abort.signal });
  }
  fireInitialRequest() {
    var _a;
    (_a = this.visibilityObserver) == null ? void 0 : _a.disconnect();
    this.visibilityObserver = null;
    if (this.initialRequestFired) return;
    this.initialRequestFired = true;
    this.prerollRequestedAt = Date.now();
    if (this.options.adTagPreroll) {
      this.requestAd("Preroll", this.options.adTagPreroll);
    } else if (this.options.adTagVmap) {
      this.vmapRequested = true;
      this.requestAd("Preroll", this.options.adTagVmap, 0, true);
    }
  }
  /** Playlist/story item değişiminde: önceki item'ın reklam durumunu sıfırla. */
  resetForNewItem(newPrerollTag) {
    var _a, _b;
    this.retry.reset();
    this.vmapRequested = false;
    this.postrollShown = false;
    this.lastMidrollTime = 0;
    this.prerollAbandoned = false;
    this.prerollStartPending = false;
    (_a = this.notice) == null ? void 0 : _a.hide();
    (_b = this.notice) == null ? void 0 : _b.reveal();
    if (newPrerollTag !== void 0) this.options.adTagPreroll = newPrerollTag;
    this.initialRequestFired = true;
    this.prerollRequestedAt = Date.now();
    if (this.options.adTagPreroll) {
      void this.requestAd("Preroll", this.options.adTagPreroll);
    } else if (this.options.adTagVmap) {
      this.vmapRequested = true;
      void this.requestAd("Preroll", this.options.adTagVmap, 0, true);
    }
  }
  destroy() {
    var _a, _b, _c, _d, _e, _f, _g;
    this.abort.abort();
    if (this.ctx.prerollGate) {
      this.ctx.prerollGate.onPlayIntent = null;
      this.ctx.prerollGate.onTimeout = null;
      this.ctx.prerollGate.release(false);
    }
    (_a = this.visibilityObserver) == null ? void 0 : _a.disconnect();
    this.visibilityObserver = null;
    this.stopAdProgress();
    (_b = this.notice) == null ? void 0 : _b.destroy();
    (_c = this.surfaceGuard) == null ? void 0 : _c.destroy();
    (_d = this.resizeObserver) == null ? void 0 : _d.disconnect();
    this.resizeObserver = null;
    cancelAnimationFrame(this.resizeFrame);
    this.retry.cancelPending();
    (_e = this.adsManager) == null ? void 0 : _e.destroy();
    (_f = this.adsLoader) == null ? void 0 : _f.destroy();
    (_g = this.adDisplayContainer) == null ? void 0 : _g.destroy();
    if (this.scte35BreakTimeout) clearTimeout(this.scte35BreakTimeout);
  }
  endScte35Break() {
    var _a, _b, _c, _d;
    if (!this.scte35BreakActive) return;
    this.scte35BreakActive = false;
    if (this.scte35BreakTimeout) {
      clearTimeout(this.scte35BreakTimeout);
      this.scte35BreakTimeout = null;
    }
    const adWasPlaying = this.linearBreakActive;
    (_a = this.adsManager) == null ? void 0 : _a.destroy();
    this.adsManager = null;
    this.hideAdLayer();
    (_b = this.notice) == null ? void 0 : _b.empty(false);
    (_c = this.notice) == null ? void 0 : _c.reveal();
    if (adWasPlaying) {
      this.linearBreakActive = false;
      (_d = this.surfaceGuard) == null ? void 0 : _d.onBreakEnd(true);
      markLinearAd(this.ctx.hostEl, this.ctx.adLayerEl, false);
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adend", { detail: { type: this.activeBreak } }));
      this.resumeAfterScte35();
    }
  }
  /** SCTE-35 reklamından sonra yayına dön: ara başında canlıdaysa canlı uca, değilse kaldığı yerden. */
  resumeAfterScte35() {
    var _a, _b;
    this.scte35LastAdAt = Date.now();
    if (this.scte35ReturnToLive) (_b = (_a = this.ctx).seekToLiveEdge) == null ? void 0 : _b.call(_a);
    this.scte35ReturnToLive = false;
    if (this.ctx.videoEl.paused) this.ctx.videoEl.play().catch(() => {
    });
  }
  /** Preroll: options.prebid, Midroll: options.prebid.midroll. Postroll'da prebid yok. */
  getPrebidConfigFor(type) {
    var _a;
    const prebid = this.options.prebid;
    if (!prebid) return null;
    if (type === "Preroll") return prebid.enabled ? prebid : null;
    if (type === "Midroll") {
      if (!((_a = prebid.midroll) == null ? void 0 : _a.enabled)) return null;
      const custParams = { ...toCustRecord(prebid.custParams), ...toCustRecord(prebid.midroll.custParams) };
      return { ...prebid, ...prebid.midroll, custParams };
    }
    return null;
  }
  async getOrCreatePrebidInstance(type, config) {
    var _a;
    const existing = this.prebidInstances[type];
    if (existing) return existing;
    const { VideoPrebid: VideoPrebidClass } = await import("./prebid-C2-4gyJg.js");
    const defaultCode = type === "Midroll" ? "hope-video-midroll" : "hope-video-preroll";
    const instance = new VideoPrebidClass({
      ...config,
      adUnitCode: `${config.adUnitCode || defaultCode}-${this.prebidIdSuffix}`,
      consentManagement: (_a = this.options.prebid) == null ? void 0 : _a.consentManagement
    });
    this.prebidInstances[type] = instance;
    return instance;
  }
  async requestAd(type, rawTag, attempt = 0, skipUrlProcessing = false) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    if (!this.adsLoader || !this.ima || this.remote) return;
    await privacyReady();
    if (!this.adsLoader || !this.ima) return;
    if (!getPrivacy().ads) return this.resumeContentAfterGiveUp(type, "privacy: no consent for ads");
    this.currentBreakType = type;
    this.lastRequestIsVmap = skipUrlProcessing;
    if (this.userAwaits(type)) (_a = this.notice) == null ? void 0 : _a.loading();
    const tag = Array.isArray(rawTag) ? rawTag[0] : rawTag;
    let vastUrl = skipUrlProcessing ? tag : generateVastUrl(tag, { includeRefreshCount: !!((_b = this.options.retry) == null ? void 0 : _b.enabled), adRefreshCount: attempt });
    const prebidConfig = skipUrlProcessing || !getPrivacy().personalizedAds ? null : this.getPrebidConfigFor(type);
    if (prebidConfig == null ? void 0 : prebidConfig.custParams) vastUrl = mergeCustParams(vastUrl, prebidConfig.custParams);
    if (!skipUrlProcessing && attempt === 0) {
      if (prebidConfig) {
        const instance = await this.getOrCreatePrebidInstance(type, prebidConfig);
        if (instance.isAvailable()) {
          vastUrl = await instance.runAuction(vastUrl);
        }
      }
    }
    if (this.ctx.transformTag) vastUrl = await this.ctx.transformTag(vastUrl, type.toLowerCase());
    vastUrl = privacyAdTag(vastUrl);
    if (!this.adsLoader || !this.ima) return;
    const request = new this.ima.AdsRequest();
    request.adTagUrl = vastUrl;
    request.linearAdSlotWidth = this.ctx.videoEl.clientWidth || 640;
    request.linearAdSlotHeight = this.ctx.videoEl.clientHeight || 360;
    request.nonLinearAdSlotWidth = this.ctx.videoEl.clientWidth || 640;
    request.nonLinearAdSlotHeight = Math.round((this.ctx.videoEl.clientHeight || 360) / 3);
    request.vastLoadTimeout = this.options.vastLoadTimeoutMs ?? 1e4;
    try {
      (_d = request.setAdWillAutoPlay) == null ? void 0 : _d.call(request, this.ctx.videoEl.autoplay || !!((_c = this.ctx.prerollGate) == null ? void 0 : _c.hasPlayIntent) || !this.ctx.videoEl.paused);
      (_e = request.setAdWillPlayMuted) == null ? void 0 : _e.call(request, this.ctx.videoEl.muted);
      (_h = request.setContinuousPlayback) == null ? void 0 : _h.call(request, !!((_g = (_f = this.ctx).isContinuousPlayback) == null ? void 0 : _g.call(_f)));
    } catch {
    }
    const omid = this.omidRules();
    if (omid) request.omidAccessModeRules = omid;
    try {
      this.adsLoader.requestAds(request);
    } catch (err) {
      this.giveUpOrRetry(type, String(err));
    }
  }
  /**
   * Open Measurement erişim kuralları: her ölçüm firması için mod (varsayılan 'full').
   * IMA'nın enum'ları yoksa (eski SDK) hiçbir şey ayarlanmaz — IMA kendi varsayılanını kullanır.
   */
  omidRules() {
    var _a, _b;
    const vendors = (_a = this.ima) == null ? void 0 : _a.OmidVerificationVendor;
    const modes = (_b = this.ima) == null ? void 0 : _b.OmidAccessMode;
    if (!vendors || !modes) return null;
    const cfg = this.options.omidAccessMode ?? "full";
    const toMode = (m) => m === "full" ? modes.FULL : m === "domain" ? modes.DOMAIN : m === "limited" ? modes.LIMITED : void 0;
    const perVendor = typeof cfg === "string" ? {} : cfg;
    const fallback = toMode(typeof cfg === "string" ? cfg : cfg.default ?? "full") ?? modes.FULL;
    const rules = {};
    for (const [name, id] of Object.entries(vendors)) {
      if (typeof id === "number") rules[id] = toMode(perVendor[name]) ?? fallback;
    }
    return rules;
  }
  /** Bu istekte kullanıcı reklamı bekliyor mu: preroll'da oynat'a basıldıysa; VMAP takip isteği hariç. */
  userAwaits(type) {
    if (type === "Midroll") return !this.lastRequestIsVmap;
    if (type === "Postroll") return true;
    const gate = this.ctx.prerollGate;
    return !(gate == null ? void 0 : gate.isArmed) || gate.isWaiting;
  }
  /** ads.notices: reklam dolu geldi — geri sayım + geçiş, sonra başlar. VMAP'in kendi araları ve SCTE-35 beklemez. */
  startAfterCountdown() {
    var _a;
    const n = this.notice;
    if (!n || this.scte35BreakActive || this.lastRequestIsVmap && this.currentBreakType === "Midroll") {
      n == null ? void 0 : n.hide();
      return this.startAdsManager();
    }
    const preroll = this.currentBreakType === "Preroll";
    if (preroll) (_a = this.ctx.prerollGate) == null ? void 0 : _a.hold();
    const gate = this.ctx.prerollGate;
    const cancelled = () => {
      if (!preroll || !(gate == null ? void 0 : gate.isArmed) || gate.hasPlayIntent) return false;
      this.prerollStartPending = true;
      n.reveal();
      return true;
    };
    n.countdown(
      () => {
        if (!this.adsManager) return n.reveal();
        if (!cancelled()) this.startAdsManager();
      },
      cancelled
    );
  }
  startAdsManager() {
    if (!this.adsManager || !this.ima) return;
    try {
      this.adsManager.init(this.ctx.videoEl.clientWidth || 640, this.ctx.videoEl.clientHeight || 360, this.viewMode());
      this.adsManager.start();
    } catch (err) {
      this.giveUpOrRetry(this.currentBreakType, String(err));
    }
  }
  /** Toolbar'daki oynat/duraklat butonunun (reklam modunda) hedefi — content videoEl yerine bu çağrılır. */
  toggleAdPlayPause() {
    if (!this.adsManager) return;
    if (this.adPaused) this.adsManager.resume();
    else this.adsManager.pause();
    this.adPaused = !this.adPaused;
  }
  isAdPaused() {
    return this.adPaused;
  }
  getAdVolume() {
    var _a;
    return ((_a = this.adsManager) == null ? void 0 : _a.getVolume()) ?? 1;
  }
  setAdVolume(volume) {
    var _a;
    (_a = this.adsManager) == null ? void 0 : _a.setVolume(Math.min(1, Math.max(0, volume)));
  }
  isAdMuted() {
    return this.getAdVolume() === 0;
  }
  /** VolumePanel'deki `onToggleMute` ile AYNI desen: 0 ↔ son bilinen (ya da varsayılan 0.5) ses seviyesi arasında geçiş. */
  toggleAdMute() {
    if (!this.adsManager) return;
    const current = this.adsManager.getVolume();
    if (current > 0) {
      this.adVolumeBeforeMute = current;
      this.adsManager.setVolume(0);
    } else {
      this.adsManager.setVolume(this.adVolumeBeforeMute > 0 ? this.adVolumeBeforeMute : 0.5);
    }
  }
  viewMode() {
    const doc = document;
    const host = this.ctx.hostEl;
    const full = document.fullscreenElement === host || doc.webkitFullscreenElement === host || host.hasAttribute("data-hp-fullscreen");
    return full ? this.ima.ViewMode.FULLSCREEN : this.ima.ViewMode.NORMAL;
  }
  /**
   * Reklamı player'ın şimdiki boyutuna getirir: tam ekrana giriş/çıkış, pencere küçültme, cihaz döndürme.
   * IMA boyutu yalnızca init()'te alır; resize() çağrılmazsa reklam eski boyutunda kalıyordu.
   */
  resizeAd() {
    if (!this.adsManager || !this.ima) return;
    const video = this.ctx.videoEl;
    if (!video.clientWidth || !video.clientHeight) return;
    try {
      if (this.nonLinearActive) {
        const layer = this.ctx.adLayerEl;
        const slotHeight = Math.round(video.clientHeight / 3);
        const creativeHeight = this.nonLinearCreativeHeight || slotHeight;
        layer.style.setProperty("--hp-nonlinear-ad-height", `${Math.min(slotHeight + 40, creativeHeight + 24)}px`);
        this.adsManager.resize(layer.clientWidth || video.clientWidth, layer.clientHeight || slotHeight, this.viewMode());
      } else {
        this.adsManager.resize(video.clientWidth, video.clientHeight, this.viewMode());
      }
    } catch {
    }
  }
  /** IMA hatasının kodlarını çıkarır, hata kaydına yazar (yeniden denenecek olsa da) ve mesajı döndürür. */
  recordAdError(event) {
    var _a, _b, _c, _d, _e, _f, _g;
    const err = (_a = event.getError) == null ? void 0 : _a.call(event);
    const info = {
      message: ((_b = err == null ? void 0 : err.getMessage) == null ? void 0 : _b.call(err)) ?? "ad-error",
      code: (_c = err == null ? void 0 : err.getErrorCode) == null ? void 0 : _c.call(err),
      vastCode: (_d = err == null ? void 0 : err.getVastErrorCode) == null ? void 0 : _d.call(err),
      errorType: (_e = err == null ? void 0 : err.getType) == null ? void 0 : _e.call(err)
    };
    if (info.vastCode !== void 0 && info.vastCode <= 0) info.vastCode = void 0;
    this.lastAdError = info;
    (_g = (_f = this.ctx).log) == null ? void 0 : _g.call(_f, {
      message: info.message,
      details: { code: info.code, vastCode: info.vastCode, errorType: info.errorType, break: this.breakTypeLower() }
    });
    return info.message;
  }
  giveUpOrRetry(type, message) {
    if (type === "Preroll" && this.prerollAbandoned) return;
    if (this.scte35BreakActive) {
      this.endScte35Break();
      return;
    }
    const rawTag = tagConfigFor(this.options, type);
    if (!rawTag) {
      this.resumeContentAfterGiveUp(type, message);
      return;
    }
    this.retry.retry(
      type,
      rawTag,
      (tag, attempt) => this.requestAd(type, tag, attempt),
      () => this.resumeContentAfterGiveUp(type, message)
    );
  }
  resumeContentAfterGiveUp(type, message) {
    var _a, _b;
    this.hideAdLayer();
    (_a = this.notice) == null ? void 0 : _a.reveal();
    (_b = this.notice) == null ? void 0 : _b.empty(type === "Preroll");
    const last = this.lastAdError;
    this.lastAdError = null;
    this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:aderror", {
        detail: {
          message: message ?? (last == null ? void 0 : last.message) ?? "ad-error",
          code: last == null ? void 0 : last.code,
          vastCode: last == null ? void 0 : last.vastCode,
          errorType: last == null ? void 0 : last.errorType,
          breakType: type.toLowerCase()
        }
      })
    );
    if (type === "Preroll") this.maybeRequestVmapAfterPreroll();
    const gate = this.ctx.prerollGate;
    if (type === "Preroll" && (gate == null ? void 0 : gate.isArmed)) {
      gate.release(true);
      return;
    }
    if (type !== "Postroll" && this.ctx.videoEl.paused) {
      this.ctx.videoEl.play().catch(() => {
      });
    }
  }
  /** VMAP split: preroll (başarılı ya da vazgeçilerek) bitince, VMAP TAM OLARAK BİR KEZ, değiştirilmeden istenir. */
  maybeRequestVmapAfterPreroll() {
    if (this.vmapRequested || !this.options.adTagVmap) return;
    this.vmapRequested = true;
    this.requestAd("Midroll", this.options.adTagVmap, 0, true);
  }
  /**
   * Chromecast oturumu başladı / bitti. Başlayınca yerel IMA askıya alınır: süren reklam arası kapanır, VMAP takibi
   * (adsManager) bırakılır — aralar TV'de oynar. Dönüşte VMAP yeniden istenmez (aralar TV'de oynandı); aralıklı
   * midroll ve postroll yerelde kaldığı yerden devam eder.
   */
  setRemote(on) {
    var _a, _b, _c, _d, _e;
    if (this.remote === on) return;
    this.remote = on;
    if (!on) return;
    this.stopAdProgress();
    this.endNonLinear();
    (_a = this.notice) == null ? void 0 : _a.hide();
    (_b = this.notice) == null ? void 0 : _b.reveal();
    (_c = this.adsManager) == null ? void 0 : _c.destroy();
    this.adsManager = null;
    (_d = this.ctx.prerollGate) == null ? void 0 : _d.release(false);
    this.initialRequestFired = true;
    this.vmapRequested = true;
    this.hideAdLayer();
    if (this.linearBreakActive) {
      this.linearBreakActive = false;
      (_e = this.surfaceGuard) == null ? void 0 : _e.onBreakEnd(false);
      markLinearAd(this.ctx.hostEl, this.ctx.adLayerEl, false);
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adend", { detail: { type: this.activeBreak } }));
    }
  }
  hideAdLayer() {
    this.ctx.adLayerEl.removeAttribute("data-audio-ad");
    if (!this.nonLinearActive) {
      this.ctx.adLayerEl.classList.add("hp:hidden");
      this.ctx.adLayerEl.classList.remove("hp:block");
    }
    this.ctx.showChrome();
  }
  /**
   * Başlayan aranın gerçek tipi. VMAP tek istekle preroll + midroll + postroll getirir; isteğin tipi (currentBreakType)
   * yalnızca ilk arayı anlatır — midroll'lar "preroll" diye bildiriliyor, VMAP postroll'undan sonra video baştan
   * başlıyordu. IMA reklamın arasındaki konumu verir: 0 preroll, -1 postroll, diğerleri midroll.
   */
  breakTypeOf(event) {
    var _a, _b, _c, _d, _e;
    if (!this.lastRequestIsVmap) return this.breakTypeLower();
    try {
      const offset = (_e = (_d = (_c = (_b = (_a = event == null ? void 0 : event.getAd) == null ? void 0 : _a.call(event)) == null ? void 0 : _b.getAdPodInfo) == null ? void 0 : _c.call(_b)) == null ? void 0 : _d.getTimeOffset) == null ? void 0 : _e.call(_d);
      if (typeof offset === "number") return offset === 0 ? "preroll" : offset < 0 ? "postroll" : "midroll";
    } catch {
    }
    return this.breakTypeLower();
  }
  breakTypeLower() {
    return this.currentBreakType.toLowerCase();
  }
}
const strings = {
  tr: {
    adNoticeLoading: "Reklam yükleniyor…",
    adNoticeEmpty: (preroll) => preroll ? "Reklam yok, video başlıyor" : "Reklam yok, keyifli seyirler",
    adNoticeCountdown: (s) => `Reklama ${s} saniye kaldı`
  },
  en: {
    adNoticeLoading: "Loading ad…",
    adNoticeEmpty: (preroll) => preroll ? "No ad, starting the video" : "No ad, enjoy the video",
    adNoticeCountdown: (s) => `Ad starts in ${s}`
  }
};
registerLocaleStrings(strings);
async function installAds(ctx, options) {
  const controller = new AdsController(ctx, options);
  await controller.install();
  return controller;
}
export {
  AdsController,
  generateVastUrl,
  installAds,
  markLinearAd,
  mergeCustParams,
  toCustRecord
};
