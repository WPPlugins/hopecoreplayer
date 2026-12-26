/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
import { f as firePixels } from "./trackingPixel-C1yES1kW.js";
import { s as safeUrl } from "./safe-url-Cesbfod-.js";
const css = `/* ── Sponsorluk katmanı ───────────────────────────────────────────────────── */
.hp-sponsor-logo {
    position: absolute;
    z-index: 21;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    width: var(--hp-sponsor-logo-w, 96px);
    color: #fff;
    text-decoration: none;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.55));
    transition:
        opacity 0.25s,
        right 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
        bottom 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
    animation: hp-rw-fade 0.4s ease-out;
}
.hp-sponsor-logo[data-position='top-left'] {
    top: 12px;
    left: 12px;
}
.hp-sponsor-logo[data-position='top-right'] {
    top: 12px;
    right: var(--hp-sponsor-avoid-right, 12px);
}
.hp-sponsor-logo[data-position='bottom-left'] {
    bottom: var(--hp-sponsor-avoid-bottom, 76px);
    left: 12px;
}
.hp-sponsor-logo[data-position='bottom-right'] {
    bottom: var(--hp-sponsor-avoid-bottom, 76px);
    right: 12px;
}
/* Kontroller gizliyken (üst çubuk ve seek bar yok) logo köşesine döner. */
.video-area[data-chrome-hidden] .hp-sponsor-logo[data-position='top-right'] {
    right: 12px;
}
.video-area[data-chrome-hidden] .hp-sponsor-logo[data-position='bottom-left'],
.video-area[data-chrome-hidden] .hp-sponsor-logo[data-position='bottom-right'] {
    bottom: 12px;
}
.hp-sponsor-logo img {
    display: block;
    width: 100%;
    height: auto;
}
.hp-sponsor-label {
    max-width: 100%;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font: 600 10px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.85;
}
/* Ödüllü reklam butonu sol üstteyse sponsor logosu sola gelirse alta kayar. */
.video-area:has(.hp-rw-button:not([hidden])) .hp-sponsor-logo[data-position='top-left'] {
    top: 52px;
}
.hp-sponsor-intro {
    position: absolute;
    left: 50%;
    bottom: 84px;
    z-index: 22;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: calc(100% - 32px);
    padding: 8px 16px 8px 8px;
    border-radius: 999px;
    background: var(--hp-card-bg, rgba(12, 12, 16, 0.82));
    color: var(--hp-card-text, #fff);
    font: 600 14px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    transform: translateX(-50%);
    box-shadow: var(--hp-card-shadow, 0 12px 30px -12px rgba(0, 0, 0, 0.8));
    pointer-events: none;
    animation: hp-sponsor-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
    transition:
        opacity 0.35s,
        transform 0.35s;
}
.hp-sponsor-intro[data-leaving] {
    opacity: 0;
    transform: translate(-50%, 8px);
}
.hp-sponsor-intro img {
    height: 28px;
    width: auto;
    max-width: 96px;
    border-radius: 6px;
}
.hp-sponsor-intro span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
@keyframes hp-sponsor-in {
    from {
        opacity: 0;
        transform: translate(-50%, 12px) scale(0.96);
    }
}
:host([data-sponsor-hidden]) .hp-sponsor-logo,
:host([data-sponsor-hidden]) .hp-sponsor-intro {
    display: none;
}

@media (prefers-reduced-motion: reduce) {
    .hp-sponsor-intro {
        animation: none;
    }
}
/* Dokunmatikte "Sesi aç" rozeti sol üstte — görünürken sol üst sponsor logosu altına kayar (ödül butonu da varsa daha aşağı). */
@media (hover: none) and (pointer: coarse) {
    .video-area:has(.hp-unmute-badge[data-visible]) .hp-sponsor-logo[data-position='top-left'] {
        top: 52px;
    }
    .video-area:has(.hp-unmute-badge[data-visible]):has(.hp-rw-button:not([hidden])) .hp-sponsor-logo[data-position='top-left'] {
        top: 92px;
    }
}
/* Dar player: sponsor logosu küçük (kontrollerle aynı satırda / seek bar'ın üstünde yer kalsın). */
.hp-sponsor-logo[data-compact] {
    width: min(var(--hp-sponsor-logo-w, 96px), 48px);
    gap: 2px;
}
.hp-sponsor-logo[data-compact] .hp-sponsor-label {
    font-size: 8.5px;
}
:host([data-sponsor-intro]) .hp-sponsor-logo {
    opacity: 0 !important;
    pointer-events: none;
}
`;
const DEFAULT_TIMEOUT_MS = 5e3;
const DEFAULT_LOGO_WIDTH = 96;
const DEFAULT_INTRO_MS = 3500;
const THEME_TOKENS = {
  accent: "--hp-color-accent",
  onAccent: "--hp-color-on-accent",
  surface: "--hp-color-surface",
  onSurface: "--hp-color-on-surface"
};
const POSITIONS = ["top-left", "top-right", "bottom-left", "bottom-right"];
function safeColor(value) {
  return typeof value === "string" && value.length < 64 && CSS.supports("color", value) ? value : null;
}
function clamp(n, min, max, fallback) {
  return typeof n === "number" && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}
function normalizeSponsorship(raw) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  if (r.active !== true || !r.sponsor || typeof r.sponsor.name !== "string" || !r.sponsor.name.trim()) return null;
  const now = Date.now();
  const from = r.validFrom ? Date.parse(r.validFrom) : NaN;
  const until = r.validUntil ? Date.parse(r.validUntil) : NaN;
  if (Number.isFinite(from) && now < from || Number.isFinite(until) && now > until) return null;
  const theme = {};
  for (const key of Object.keys(THEME_TOKENS)) {
    const c = safeColor((_a = r.theme) == null ? void 0 : _a[key]);
    if (c) theme[key] = c;
  }
  const urls = (list) => Array.isArray(list) ? list.map(safeUrl).filter((u) => !!u).slice(0, 10) : [];
  return {
    active: true,
    id: typeof r.id === "string" ? r.id.slice(0, 120) : void 0,
    sponsor: {
      name: r.sponsor.name.slice(0, 80),
      logo: safeUrl(r.sponsor.logo) ?? void 0,
      url: safeUrl(r.sponsor.url) ?? void 0
    },
    theme,
    logo: {
      position: POSITIONS.includes((_b = r.logo) == null ? void 0 : _b.position) ? r.logo.position : "top-left",
      width: clamp((_c = r.logo) == null ? void 0 : _c.width, 32, 240, DEFAULT_LOGO_WIDTH),
      opacity: clamp((_d = r.logo) == null ? void 0 : _d.opacity, 0.2, 1, 0.9),
      label: typeof ((_e = r.logo) == null ? void 0 : _e.label) === "string" ? r.logo.label.slice(0, 40) : void 0
    },
    intro: r.intro ? {
      text: typeof r.intro.text === "string" ? r.intro.text.slice(0, 120) : void 0,
      durationMs: clamp(r.intro.durationMs, 1e3, 15e3, DEFAULT_INTRO_MS),
      repeatMinutes: typeof r.intro.repeatMinutes === "number" && r.intro.repeatMinutes > 0 ? Math.min(240, Math.max(1, r.intro.repeatMinutes)) : void 0,
      maxShows: typeof r.intro.maxShows === "number" && r.intro.maxShows >= 1 ? Math.min(100, Math.floor(r.intro.maxShows)) : void 0
    } : void 0,
    tracking: { impression: urls((_f = r.tracking) == null ? void 0 : _f.impression), click: urls((_g = r.tracking) == null ? void 0 : _g.click), intro: urls((_h = r.tracking) == null ? void 0 : _h.intro) }
  };
}
class SponsorshipLayer {
  constructor(ctx, options) {
    __publicField(this, "options");
    __publicField(this, "config", null);
    __publicField(this, "logoEl", null);
    __publicField(this, "introEl", null);
    __publicField(this, "introTimer", null);
    __publicField(this, "refreshTimer", null);
    /** Player boyutu / kontrol düzeni değişince logo kontrollerin üstüne binmesin diye yeniden konumlanır. */
    __publicField(this, "resizeObserver");
    /** Uygulanan tema değişkenlerinin önceki satır içi değerleri — katman kalkınca geri yüklenir. */
    __publicField(this, "previousTokens", /* @__PURE__ */ new Map());
    /** Gösterim pikseli kampanya başına bir kez. */
    __publicField(this, "impressed", /* @__PURE__ */ new Set());
    /** Kampanya başına giriş gösterim sayısı. */
    __publicField(this, "introCount", /* @__PURE__ */ new Map());
    /** Son girişten bu yana gerçek izleme süresi (ms) — intro.repeatMinutes için. */
    __publicField(this, "watchedSinceIntro", 0);
    __publicField(this, "lastTick", 0);
    __publicField(this, "tickTimer");
    __publicField(this, "destroyed", false);
    __publicField(this, "requestSeq", 0);
    __publicField(this, "abort", new AbortController());
    /** Oynatma başladı: kampanya başına bir kez gösterim pikseli + "X sunar" kartı. */
    __publicField(this, "onPlay", () => {
      var _a;
      const c = this.config;
      if (!c) return;
      const key = this.key(c);
      if (!this.impressed.has(key)) {
        this.impressed.add(key);
        firePixels((_a = c.tracking) == null ? void 0 : _a.impression);
        this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:sponsorimpression", { detail: { id: c.id, sponsor: c.sponsor.name } }));
      }
      if (c.intro && !this.introCount.has(key)) this.showIntro(c);
    });
    /**
     * intro.repeatMinutes: yalnızca gerçekten izlenirken sayar (oynuyor, sekme önde, reklam yok); süre dolunca giriş
     * tekrar gösterilir — maxShows'a kadar.
     */
    __publicField(this, "tick", () => {
      var _a, _b;
      const now = performance.now();
      const delta = Math.min(2e3, Math.max(0, now - this.lastTick));
      this.lastTick = now;
      const c = this.config;
      const repeat = (_a = c == null ? void 0 : c.intro) == null ? void 0 : _a.repeatMinutes;
      if (!c || !repeat) return;
      const watching = !this.ctx.videoEl.paused && !this.ctx.videoEl.ended && !document.hidden && !this.ctx.hostEl.hasAttribute("data-sponsor-hidden");
      if (!watching || !this.introCount.has(this.key(c))) return;
      this.watchedSinceIntro += delta;
      if (this.watchedSinceIntro < repeat * 6e4) return;
      const max = (_b = c.intro) == null ? void 0 : _b.maxShows;
      if (max && (this.introCount.get(this.key(c)) ?? 0) >= max) return;
      this.showIntro(c);
    });
    /** Lineer reklam sırasında logo / giriş gizlenir (reklamın üstüne binmesin). */
    __publicField(this, "onAdStart", (e) => {
      var _a;
      if (((_a = e.detail) == null ? void 0 : _a.linear) === false) return;
      this.ctx.hostEl.setAttribute("data-sponsor-hidden", "");
    });
    __publicField(this, "onAdEnd", (e) => {
      var _a;
      if (((_a = e.detail) == null ? void 0 : _a.linear) === false) return;
      this.ctx.hostEl.removeAttribute("data-sponsor-hidden");
    });
    var _a, _b;
    this.ctx = ctx;
    this.options = options;
    ctx.videoEl.addEventListener("play", this.onPlay, { signal: this.abort.signal });
    ctx.hostEl.addEventListener("hp:adstart", this.onAdStart, { signal: this.abort.signal });
    ctx.hostEl.addEventListener("hp:adend", this.onAdEnd, { signal: this.abort.signal });
    this.lastTick = performance.now();
    this.tickTimer = setInterval(this.tick, 1e3);
    this.resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => this.positionLogo()) : null;
    (_a = this.resizeObserver) == null ? void 0 : _a.observe(ctx.overlayEl);
    const topBar = ctx.overlayEl.querySelector(".hp-top-bar");
    if (topBar) (_b = this.resizeObserver) == null ? void 0 : _b.observe(topBar);
    void this.load();
    this.scheduleRefresh();
  }
  update(options) {
    const changed = options.endpoint !== this.options.endpoint || JSON.stringify(options.params) !== JSON.stringify(this.options.params);
    const refreshChanged = options.refreshSeconds !== this.options.refreshSeconds;
    this.options = options;
    if (changed) void this.load();
    if (refreshChanged) this.scheduleRefresh();
  }
  /** Şu an uygulanan kampanya (yoksa null). */
  get current() {
    return this.config;
  }
  scheduleRefresh() {
    if (this.refreshTimer) clearInterval(this.refreshTimer);
    this.refreshTimer = null;
    const s = this.options.refreshSeconds;
    if (typeof s === "number" && s >= 10) this.refreshTimer = setInterval(() => void this.load(), s * 1e3);
  }
  buildUrl() {
    const u = new URL(this.options.endpoint, document.baseURI);
    for (const [k, v] of Object.entries(this.options.params ?? {})) u.searchParams.set(k, v);
    return u.href;
  }
  async load() {
    const seq = ++this.requestSeq;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(() => ctrl == null ? void 0 : ctrl.abort(), this.options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
    let url = "";
    try {
      url = this.buildUrl();
      const res = await fetch(url, { ...this.options.fetchInit, signal: ctrl == null ? void 0 : ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (this.destroyed || seq !== this.requestSeq) return;
      this.apply(normalizeSponsorship(json));
    } catch (err) {
      if (this.destroyed || seq !== this.requestSeq) return;
      this.ctx.log({ message: `Sponsorship API failed: ${String(err)}`, details: { url } });
    } finally {
      clearTimeout(timer);
    }
  }
  apply(config) {
    const prevKey = this.key(this.config);
    this.config = config;
    this.applyTheme((config == null ? void 0 : config.theme) ?? null);
    this.renderLogo();
    this.ctx.hostEl.toggleAttribute("data-sponsored", !!config);
    if (this.key(config) !== prevKey) {
      this.watchedSinceIntro = 0;
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:sponsorship", { detail: { config } }));
      if (config && !this.ctx.videoEl.paused) this.onPlay();
    }
  }
  key(c) {
    return c ? c.id || c.sponsor.name : "";
  }
  applyTheme(theme) {
    const style = this.ctx.hostEl.style;
    for (const [prop, value] of this.previousTokens) {
      if (value) style.setProperty(prop, value);
      else style.removeProperty(prop);
    }
    this.previousTokens.clear();
    if (!theme) return;
    for (const [key, prop] of Object.entries(THEME_TOKENS)) {
      const value = theme[key];
      if (!value) continue;
      this.previousTokens.set(prop, style.getPropertyValue(prop));
      style.setProperty(prop, value);
    }
  }
  renderLogo() {
    var _a, _b, _c, _d, _e, _f;
    (_a = this.logoEl) == null ? void 0 : _a.remove();
    this.logoEl = null;
    const c = this.config;
    if (!c || !c.sponsor.logo && !((_b = c.logo) == null ? void 0 : _b.label)) return;
    const el = c.sponsor.url ? document.createElement("a") : document.createElement("div");
    el.className = "hp-sponsor-logo";
    el.setAttribute("part", "sponsor-logo");
    el.setAttribute("data-position", ((_c = c.logo) == null ? void 0 : _c.position) ?? "top-left");
    el.style.setProperty("--hp-sponsor-logo-w", `${((_d = c.logo) == null ? void 0 : _d.width) ?? DEFAULT_LOGO_WIDTH}px`);
    el.style.opacity = String(((_e = c.logo) == null ? void 0 : _e.opacity) ?? 0.9);
    if (el instanceof HTMLAnchorElement) {
      el.href = c.sponsor.url;
      el.target = "_blank";
      el.rel = "noopener sponsored";
      el.addEventListener("click", (e) => {
        var _a2;
        e.stopPropagation();
        firePixels((_a2 = c.tracking) == null ? void 0 : _a2.click);
        this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:sponsorclick", { detail: { id: c.id, sponsor: c.sponsor.name } }));
      });
    }
    el.setAttribute("aria-label", c.sponsor.name);
    if (c.sponsor.logo) {
      const img = document.createElement("img");
      img.src = c.sponsor.logo;
      img.alt = c.sponsor.name;
      img.decoding = "async";
      img.addEventListener("error", () => img.remove());
      el.appendChild(img);
    }
    if ((_f = c.logo) == null ? void 0 : _f.label) {
      const label = document.createElement("span");
      label.className = "hp-sponsor-label";
      label.textContent = c.logo.label;
      el.appendChild(label);
    }
    for (const t of ["pointerdown", "dblclick"]) el.addEventListener(t, (e) => e.stopPropagation());
    this.ctx.overlayEl.appendChild(el);
    this.logoEl = el;
    this.positionLogo();
  }
  /**
   * Logo kontrollerin üstüne binmesin: sağ üstte (dar player'da ayarlar / PiP oraya taşınır) üst çubuğun soluna,
   * altta seek bar'ın hemen üstüne yerleşir. Dar player'da logo en fazla 48 px.
   */
  positionLogo() {
    var _a, _b;
    const el = this.logoEl;
    if (!el) return;
    const area = this.ctx.overlayEl;
    const compact = area.hasAttribute("data-compact");
    const position = el.getAttribute("data-position");
    const a = area.getBoundingClientRect();
    let right = null;
    let bottom = null;
    let measured = position !== "top-right" && position !== "bottom-left" && position !== "bottom-right";
    if (position === "top-right") {
      const bar = (_a = area.querySelector(".hp-top-bar")) == null ? void 0 : _a.getBoundingClientRect();
      if (bar && bar.width > 0) right = `${Math.round(a.right - bar.left + 8)}px`;
      measured = right !== null;
    } else if (position === "bottom-left" || position === "bottom-right") {
      const seek = (_b = area.querySelector('[part="seek-bar"]')) == null ? void 0 : _b.getBoundingClientRect();
      if (seek && seek.height > 0) bottom = `${Math.round(a.bottom - seek.top + 6)}px`;
      measured = bottom !== null;
    }
    const first = !el.hasAttribute("data-placed");
    if (first) el.style.transition = "none";
    el.toggleAttribute("data-compact", compact);
    if (right) el.style.setProperty("--hp-sponsor-avoid-right", right);
    else el.style.removeProperty("--hp-sponsor-avoid-right");
    if (bottom) el.style.setProperty("--hp-sponsor-avoid-bottom", bottom);
    else el.style.removeProperty("--hp-sponsor-avoid-bottom");
    if (first && measured) {
      void el.offsetWidth;
      el.style.removeProperty("transition");
      el.setAttribute("data-placed", "");
    }
  }
  showIntro(c) {
    var _a, _b, _c, _d;
    const key = this.key(c);
    const count = (this.introCount.get(key) ?? 0) + 1;
    this.introCount.set(key, count);
    this.watchedSinceIntro = 0;
    firePixels((_a = c.tracking) == null ? void 0 : _a.intro);
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:sponsorintro", { detail: { id: c.id, sponsor: c.sponsor.name, count } }));
    if (this.introTimer) clearTimeout(this.introTimer);
    (_b = this.introEl) == null ? void 0 : _b.remove();
    const el = document.createElement("div");
    el.className = "hp-sponsor-intro";
    el.setAttribute("part", "sponsor-intro");
    el.setAttribute("role", "status");
    if (c.sponsor.logo) {
      const img = document.createElement("img");
      img.src = c.sponsor.logo;
      img.alt = "";
      img.addEventListener("error", () => img.remove());
      el.appendChild(img);
    }
    const text = document.createElement("span");
    text.textContent = ((_c = c.intro) == null ? void 0 : _c.text) || this.ctx.i18n.sponsorPresents.replace("{name}", c.sponsor.name);
    el.appendChild(text);
    this.ctx.overlayEl.appendChild(el);
    this.introEl = el;
    this.ctx.hostEl.setAttribute("data-sponsor-intro", "");
    this.introTimer = setTimeout(() => {
      el.setAttribute("data-leaving", "");
      this.ctx.hostEl.removeAttribute("data-sponsor-intro");
      this.introTimer = setTimeout(() => {
        el.remove();
        if (this.introEl === el) this.introEl = null;
      }, 400);
    }, ((_d = c.intro) == null ? void 0 : _d.durationMs) ?? DEFAULT_INTRO_MS);
  }
  destroy() {
    var _a, _b, _c;
    this.destroyed = true;
    clearInterval(this.tickTimer);
    (_a = this.resizeObserver) == null ? void 0 : _a.disconnect();
    if (this.refreshTimer) clearInterval(this.refreshTimer);
    if (this.introTimer) clearTimeout(this.introTimer);
    this.abort.abort();
    this.applyTheme(null);
    (_b = this.logoEl) == null ? void 0 : _b.remove();
    (_c = this.introEl) == null ? void 0 : _c.remove();
    this.ctx.hostEl.removeAttribute("data-sponsored");
    this.ctx.hostEl.removeAttribute("data-sponsor-hidden");
    this.ctx.hostEl.removeAttribute("data-sponsor-intro");
  }
}
function installSponsorship(ctx, options) {
  adoptStyle(ctx.videoEl, "sponsorship", css);
  return new SponsorshipLayer(ctx, options);
}
export {
  SponsorshipLayer,
  installSponsorship
};
