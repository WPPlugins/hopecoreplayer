/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
import { i as isScrubbing } from "./scrub-COgEm0Sa.js";
import { l as loadGpt } from "./gpt-BmA6629r.js";
const css = `/* ── Pause reklamı (plugins/pause-ad). Açıkken video ve tüm katmanları --hp-pause-ad-w kadar sola
   sıkışır; video cover'a geçer (oran bozulmaz, dış kenarlar kırpılır), panel sağdan kayarak gelir. */
.video-area[data-pause-ad-ready] > :is(.media-layer, .hp-chrome, .hp-center-play, .hp-caption-layer, .hp-error-screen, .hp-mini-progress) {
    right: var(--hp-pause-ad-w, 0px);
    transition: right 380ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 200ms ease;
}
.video-area[data-pause-ad] .media-layer video {
    object-fit: cover;
}
.hp-pause-ad {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 25;
    width: var(--hp-pause-ad-panel-w, 332px);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 10px;
    padding: 12px 16px;
    background: var(--hp-color-surface, #0a0a0a);
    color: var(--hp-color-on-surface, #fff);
    transform: translateX(100%);
    visibility: hidden;
    transition: transform 380ms cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s linear 380ms;
}
.hp-pause-ad[data-open] {
    transform: none;
    visibility: visible;
    transition: transform 380ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.hp-pause-ad-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}
.hp-pause-ad-label {
    font-size: 13px;
    font-weight: 600;
    color: var(--hp-color-on-surface-muted, rgba(255, 255, 255, 0.7));
}
.hp-pause-ad-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 9999px;
    background: transparent;
    color: var(--hp-color-on-surface, #fff);
    cursor: pointer;
    transition: background-color 150ms ease;
}
.hp-pause-ad-close:hover {
    background: var(--hp-chip-bg-hover);
}
.hp-pause-ad-body {
    display: flex;
    justify-content: center;
    overflow: hidden;
    border-radius: 8px;
}
.hp-pause-ad-resume {
    align-self: stretch;
    padding: 9px 14px;
    border: 1px solid var(--hp-chip-border);
    border-radius: 9999px;
    background: var(--hp-chip-bg);
    color: var(--hp-color-on-surface, #fff);
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 150ms ease, border-color 150ms ease;
}
.hp-pause-ad-resume:hover {
    background: var(--hp-chip-bg-hover);
    border-color: var(--hp-chip-border-hover);
}
.hp-pause-ad-close:focus-visible,
.hp-pause-ad-resume:focus-visible {
    outline: 2px solid var(--hp-color-accent);
    outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
    .video-area[data-pause-ad-ready] > :is(.media-layer, .hp-chrome, .hp-center-play, .hp-caption-layer, .hp-error-screen, .hp-mini-progress),
    .hp-pause-ad,
    .hp-pause-ad[data-open] {
        transition: none;
    }
}
`;
const DEFAULT_SIZES = [
  [300, 250],
  [336, 280],
  [250, 250],
  [200, 200]
];
const PANEL_PADDING_X = 16;
const PANEL_CHROME_Y = 104;
const SLOT_NAME = "hp-pause-ad";
const SHIFT_TRANSITION_MS = 420;
let instanceCount = 0;
class PauseAd {
  constructor(ctx, options) {
    __publicField(this, "panel");
    __publicField(this, "adHost");
    __publicField(this, "labelEl");
    __publicField(this, "closeBtn");
    __publicField(this, "resumeBtn");
    __publicField(this, "divId");
    __publicField(this, "googletag", null);
    __publicField(this, "slot", null);
    __publicField(this, "slotSizesKey", "");
    __publicField(this, "lastFetchAt", 0);
    __publicField(this, "lastFilled", false);
    __publicField(this, "waitingForRender", false);
    __publicField(this, "delayTimer", null);
    __publicField(this, "coverTimer", null);
    __publicField(this, "open", false);
    __publicField(this, "destroyed", false);
    __publicField(this, "abort", new AbortController());
    // ── olaylar ──
    __publicField(this, "onPause", () => {
      if (isScrubbing(this.ctx.videoEl)) return;
      if (this.delayTimer) clearTimeout(this.delayTimer);
      this.delayTimer = setTimeout(() => void this.request(), this.options.delayMs ?? 300);
    });
    __publicField(this, "onPlay", () => {
      if (this.delayTimer) clearTimeout(this.delayTimer);
      this.waitingForRender = false;
      this.hide("resumed");
    });
    __publicField(this, "onRenderEnded", (e) => {
      if (e.slot !== this.slot) return;
      this.lastFilled = !e.isEmpty;
      const wasWaiting = this.waitingForRender;
      this.waitingForRender = false;
      if (e.isEmpty) {
        this.emit("empty");
        return;
      }
      if (!wasWaiting || !this.ctx.videoEl.paused || this.ctx.isBlocked()) return;
      const width = Array.isArray(e.size) && typeof e.size[0] === "number" ? e.size[0] : null;
      this.show(width ? width + PANEL_PADDING_X * 2 : void 0, e.size);
    });
    this.ctx = ctx;
    this.options = options;
    this.divId = `hp-pause-ad-${++instanceCount}`;
    this.panel = document.createElement("div");
    this.panel.className = "hp-pause-ad";
    this.panel.setAttribute("part", "pause-ad");
    this.panel.setAttribute("aria-hidden", "true");
    const header = document.createElement("div");
    header.className = "hp-pause-ad-header";
    this.labelEl = document.createElement("span");
    this.labelEl.className = "hp-pause-ad-label";
    this.closeBtn = document.createElement("button");
    this.closeBtn.type = "button";
    this.closeBtn.className = "hp-pause-ad-close";
    this.closeBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    this.closeBtn.addEventListener("click", () => this.hide("closed"));
    header.append(this.labelEl, this.closeBtn);
    const body = document.createElement("div");
    body.className = "hp-pause-ad-body";
    const slotEl = document.createElement("slot");
    slotEl.name = SLOT_NAME;
    body.appendChild(slotEl);
    this.resumeBtn = document.createElement("button");
    this.resumeBtn.type = "button";
    this.resumeBtn.className = "hp-pause-ad-resume";
    this.resumeBtn.addEventListener("click", () => void this.ctx.videoEl.play());
    if (options.showResumeButton === false) this.resumeBtn.style.display = "none";
    this.panel.append(header, body, this.resumeBtn);
    this.panel.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.panel.addEventListener("click", (e) => e.stopPropagation());
    ctx.videoArea.appendChild(this.panel);
    ctx.videoArea.setAttribute("data-pause-ad-ready", "");
    this.adHost = document.createElement("div");
    this.adHost.slot = SLOT_NAME;
    this.adHost.id = this.divId;
    ctx.hostEl.appendChild(this.adHost);
    this.refreshLabels();
    ctx.videoEl.addEventListener("pause", this.onPause, { signal: this.abort.signal });
    ctx.videoEl.addEventListener("play", this.onPlay, { signal: this.abort.signal });
  }
  refreshLabels() {
    this.labelEl.textContent = this.options.label ?? this.ctx.i18n.pauseAdLabel;
    this.closeBtn.setAttribute("aria-label", this.ctx.i18n.pauseAdClose);
    this.resumeBtn.textContent = this.ctx.i18n.pauseAdResume;
  }
  destroy() {
    var _a, _b, _c, _d;
    this.destroyed = true;
    if (this.delayTimer) clearTimeout(this.delayTimer);
    this.abort.abort();
    (_c = (_a = this.googletag) == null ? void 0 : (_b = _a.pubads()).removeEventListener) == null ? void 0 : _c.call(_b, "slotRenderEnded", this.onRenderEnded);
    if (this.slot) (_d = this.googletag) == null ? void 0 : _d.destroySlots([this.slot]);
    this.setShift(0);
    if (this.coverTimer) clearTimeout(this.coverTimer);
    this.ctx.videoArea.removeAttribute("data-pause-ad");
    this.ctx.videoArea.removeAttribute("data-pause-ad-ready");
    this.panel.remove();
    this.adHost.remove();
  }
  // ── istek / gösterim ──
  /** Alana sığan reklam boyutları (genişlik oranı + dikey alan) — hiçbiri sığmazsa gösterilmez. */
  fittingSizes() {
    const area = this.ctx.videoArea.getBoundingClientRect();
    if (area.width < (this.options.minPlayerWidth ?? 640)) return [];
    const maxW = area.width * (this.options.maxWidthRatio ?? 0.5) - PANEL_PADDING_X * 2;
    const maxH = area.height - PANEL_CHROME_Y;
    return (this.options.sizes ?? DEFAULT_SIZES).filter(([w, h]) => w <= maxW && h <= maxH);
  }
  async request() {
    const v = this.ctx.videoEl;
    if (this.destroyed || !v.paused || v.ended || v.seeking || this.ctx.isBlocked()) return;
    const sizes = this.fittingSizes();
    if (!sizes.length) return;
    const panelW = Math.max(...sizes.map(([w]) => w)) + PANEL_PADDING_X * 2;
    this.panel.style.setProperty("--hp-pause-ad-panel-w", `${panelW}px`);
    const refreshMs = (this.options.refreshIntervalSec ?? 30) * 1e3;
    const sizesKey = JSON.stringify(sizes);
    if (this.slot && this.lastFilled && sizesKey === this.slotSizesKey && Date.now() - this.lastFetchAt < refreshMs) {
      this.show(panelW);
      return;
    }
    try {
      this.googletag = this.googletag ?? await loadGpt();
    } catch (err) {
      console.warn("[HopePlayer pause-ad]", err);
      return;
    }
    if (this.destroyed || !v.paused) return;
    const gt = this.googletag;
    this.waitingForRender = true;
    gt.cmd.push(() => {
      if (this.destroyed) return;
      if (!this.slot || sizesKey !== this.slotSizesKey) {
        if (this.slot) gt.destroySlots([this.slot]);
        this.slot = gt.defineSlot(this.options.adUnitPath, sizes, this.divId);
        if (!this.slot) return;
        this.slot.addService(gt.pubads());
        for (const [k, val] of Object.entries(this.options.targeting ?? {})) this.slot.setTargeting(k, val);
        this.slotSizesKey = sizesKey;
        gt.pubads().addEventListener("slotRenderEnded", this.onRenderEnded);
        gt.enableServices();
        gt.display(this.divId);
        if (gt.pubads().isInitialLoadDisabled()) gt.pubads().refresh([this.slot]);
      } else {
        gt.pubads().refresh([this.slot]);
      }
      this.lastFetchAt = Date.now();
    });
  }
  show(panelW, size) {
    if (panelW) this.panel.style.setProperty("--hp-pause-ad-panel-w", `${panelW}px`);
    const w = parseFloat(this.panel.style.getPropertyValue("--hp-pause-ad-panel-w")) || 332;
    this.open = true;
    this.panel.setAttribute("data-open", "");
    this.panel.setAttribute("aria-hidden", "false");
    this.setShift(w);
    this.emit("shown", size);
  }
  hide(reason) {
    if (!this.open) return;
    this.open = false;
    this.panel.removeAttribute("data-open");
    this.panel.setAttribute("aria-hidden", "true");
    this.setShift(0);
    this.emit("hidden", void 0, reason);
  }
  /** Video ve kontrolleri panel genişliği kadar sola sıkıştırır (tailwind.css `.video-area[data-pause-ad]`). */
  setShift(px) {
    const area = this.ctx.videoArea;
    if (this.coverTimer) clearTimeout(this.coverTimer);
    this.coverTimer = null;
    area.style.setProperty("--hp-pause-ad-w", `${px}px`);
    if (px > 0) {
      area.setAttribute("data-pause-ad", "");
    } else if (area.hasAttribute("data-pause-ad")) {
      this.coverTimer = setTimeout(() => {
        this.coverTimer = null;
        area.removeAttribute("data-pause-ad");
      }, SHIFT_TRANSITION_MS);
    }
  }
  emit(state, size, reason) {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:pausead", { detail: { state, size, reason } }));
  }
}
function installPauseAd(ctx, options) {
  adoptStyle(ctx.videoEl, "pause-ad", css);
  return new PauseAd(ctx, options);
}
export {
  PauseAd,
  installPauseAd
};
