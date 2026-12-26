/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, c as createIcon, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { i as isSafeUrl } from "./safe-url-Cesbfod-.js";
const strings = {
  tr: {
    redirectSuggestions: "Önerilen videolar",
    redirectReplay: "Tekrar izle",
    redirectCloseSuggestions: "Önerileri kapat"
  },
  en: {
    redirectSuggestions: "Recommended videos",
    redirectReplay: "Watch again",
    redirectCloseSuggestions: "Close suggestions"
  }
};
const css = `/* ── Yönlendirme (redirectScreen) — 'card': köşede "Sıradaki" kartı, 'screen': tam alan ekran, öneriler. ── */
.hp-redirect-thumb {
    position: relative;
    display: block;
    flex: none;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    border-radius: 8px;
    background: #111;
}
.hp-redirect-thumb img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
}
.hp-redirect-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 44px;
    height: 44px;
    transform: translate(-50%, -50%) rotate(-90deg);
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.6));
}
.hp-redirect-ring-track {
    fill: rgba(0, 0, 0, 0.45);
    stroke: rgba(255, 255, 255, 0.28);
    stroke-width: 3;
}
.hp-redirect-ring-bar {
    fill: none;
    stroke: var(--hp-color-accent, #fff);
    stroke-width: 3;
    stroke-linecap: round;
    transition: stroke-dashoffset 0.3s linear;
}
.hp-redirect-play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-45%, -50%);
    color: #fff;
    font-size: 18px;
    line-height: 1;
}
.hp-redirect-duration {
    position: absolute;
    right: 5px;
    bottom: 5px;
    padding: 1px 5px;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.78);
    color: #fff;
    font: 600 10px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}
.hp-redirect-label {
    color: var(--hp-color-accent, #fff);
    font: 700 10px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    letter-spacing: 0.1em;
    text-transform: uppercase;
}
.hp-redirect-title {
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    font: 600 13px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}
.hp-redirect-sub {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    opacity: 0.7;
    font: 500 11px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}

/* Kart */
.hp-redirect-card {
    position: absolute;
    z-index: 24;
    display: flex;
    align-items: stretch;
    width: min(340px, calc(100% - 24px));
    border-radius: 12px;
    background: var(--hp-card-bg, rgba(14, 14, 18, 0.9));
    color: var(--hp-card-text, #fff);
    box-shadow: var(--hp-card-shadow, 0 16px 36px -14px rgba(0, 0, 0, 0.85));
    backdrop-filter: blur(8px);
    animation: hp-redirect-in 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
    transition:
        bottom 0.25s,
        top 0.25s;
}
.hp-redirect-card[data-position='bottom-right'] {
    right: 12px;
    bottom: 76px;
}
.hp-redirect-card[data-position='bottom-left'] {
    left: 12px;
    bottom: 76px;
}
.hp-redirect-card[data-position='top-right'] {
    right: 12px;
    top: 12px;
}
.hp-redirect-card[data-position='top-left'] {
    left: 12px;
    top: 12px;
}
.video-area[data-chrome-hidden] .hp-redirect-card[data-position^='bottom'] {
    bottom: 12px;
}
.hp-redirect-card-main {
    display: flex;
    flex: 1;
    min-width: 0;
    gap: 10px;
    align-items: center;
    padding: 8px;
    border: 0;
    border-radius: 12px;
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
}
.hp-redirect-card-main .hp-redirect-thumb {
    width: 42%;
}
.hp-redirect-card-main:hover .hp-redirect-thumb img {
    transform: scale(1.04);
}
.hp-redirect-text {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    padding-right: 22px;
}
.hp-redirect-close {
    position: absolute;
    top: 6px;
    right: 6px;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.12));
    color: var(--hp-card-text, #fff);
    font-size: 13px;
    cursor: pointer;
}
.hp-redirect-close:hover {
    background: var(--hp-card-control-bg-hover, rgba(255, 255, 255, 0.24));
}
.hp-redirect-card-main:focus-visible,
.hp-redirect-close:focus-visible,
.hp-redirect-poster:focus-visible,
.hp-redirect-btn:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
.video-area[data-compact] .hp-redirect-card {
    width: min(260px, calc(100% - 16px));
}
.video-area[data-compact] .hp-redirect-card[data-position^='bottom'] {
    bottom: 56px;
}
.video-area[data-compact][data-chrome-hidden] .hp-redirect-card[data-position^='bottom'] {
    bottom: 8px;
}
.video-area[data-compact] .hp-redirect-card .hp-redirect-sub {
    display: none;
}
.video-area[data-compact] .hp-redirect-card .hp-redirect-ring {
    width: 34px;
    height: 34px;
}

/* Tam alan ekran */
.hp-redirect-screen {
    position: absolute;
    inset: 0;
    z-index: 30;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 16px;
    background: var(--hp-screen-scrim, rgba(6, 6, 9, 0.9));
    color: var(--hp-card-text, #fff);
    text-align: center;
    animation: hp-redirect-fade 0.3s ease-out;
}
.hp-redirect-bg {
    position: absolute;
    inset: -20px;
    width: calc(100% + 40px);
    height: calc(100% + 40px);
    object-fit: cover;
    opacity: 0.35;
    filter: blur(18px) saturate(1.2);
}
.hp-redirect-panel {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: min(420px, 100%);
}
.hp-redirect-poster {
    width: min(320px, 70%);
    padding: 0;
    border: 0;
    border-radius: 10px;
    background: transparent;
    cursor: pointer;
    box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.9);
}
.hp-redirect-poster .hp-redirect-thumb {
    width: 100%;
    border-radius: 10px;
}
.hp-redirect-poster .hp-redirect-ring {
    width: 64px;
    height: 64px;
}
.hp-redirect-poster .hp-redirect-play {
    font-size: 24px;
}
.hp-redirect-screen .hp-redirect-title {
    font-size: 16px;
}
.hp-redirect-counter {
    opacity: 0.75;
    font: 500 12px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}
.hp-redirect-actions {
    display: flex;
    gap: 8px;
    margin-top: 4px;
}
.hp-redirect-btn {
    padding: 7px 16px;
    border: 0;
    border-radius: 999px;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.14));
    color: var(--hp-card-text, #fff);
    font: 600 13px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
}
.hp-redirect-btn:hover {
    background: var(--hp-card-control-bg-hover, rgba(255, 255, 255, 0.24));
}
.hp-redirect-btn-primary,
.hp-redirect-btn-primary:hover {
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #000);
}
.video-area[data-compact] .hp-redirect-poster {
    width: min(200px, 55%);
}
.video-area[data-compact] .hp-redirect-screen .hp-redirect-sub,
.video-area[data-compact] .hp-redirect-counter {
    display: none;
}

/* Öneriler */
.hp-redirect-suggestions {
    position: absolute;
    inset: 0;
    z-index: 30;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
    padding: 16px clamp(16px, 4%, 40px);
    background: var(--hp-screen-scrim, rgba(6, 6, 9, 0.92));
    color: var(--hp-card-text, #fff);
    animation: hp-redirect-fade 0.25s ease-out;
}
.hp-redirect-grid-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}
.hp-redirect-grid-title {
    font: 600 15px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}
.hp-redirect-suggestions .hp-redirect-close {
    position: static;
}
.hp-redirect-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    align-content: center;
    gap: 14px 12px;
    flex: 1;
}
.hp-redirect-grid[data-count='1'],
.hp-redirect-grid[data-count='2'] {
    grid-template-columns: repeat(auto-fit, minmax(160px, 260px));
    justify-content: center;
}
.hp-redirect-grid[data-count='4'] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 640px;
    width: 100%;
    margin-inline: auto;
}
.hp-redirect-grid[data-count='3'],
.hp-redirect-grid[data-count='5'],
.hp-redirect-grid[data-count='6'] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}
.hp-redirect-suggestion {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    color: var(--hp-card-text, #fff);
    text-decoration: none;
}
.hp-redirect-replay {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    align-self: center;
}
.video-area[data-compact] .hp-redirect-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-content: start;
}
.video-area[data-compact] .hp-redirect-suggestion .hp-redirect-sub {
    display: none;
}
.hp-redirect-suggestion .hp-redirect-play {
    opacity: 0;
    font-size: 22px;
    transition: opacity 0.2s;
}
.hp-redirect-suggestion:hover .hp-redirect-play,
.hp-redirect-suggestion:focus-visible .hp-redirect-play {
    opacity: 1;
}
.hp-redirect-suggestion:hover .hp-redirect-thumb,
.hp-redirect-suggestion:focus-visible .hp-redirect-thumb {
    outline: 2px solid var(--hp-color-accent, #fff);
}
@media (prefers-reduced-motion: reduce) {
    .hp-redirect-card,
    .hp-redirect-screen {
        animation: none;
    }
}
`;
const SVG_NS = "http://www.w3.org/2000/svg";
const RING_R = 18;
const RING_C = 2 * Math.PI * RING_R;
const DEFAULT_SHOW_BEFORE = 10;
function ring(className) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 40 40");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", className);
  const track = document.createElementNS(SVG_NS, "circle");
  const bar = document.createElementNS(SVG_NS, "circle");
  for (const c of [track, bar]) {
    c.setAttribute("cx", "20");
    c.setAttribute("cy", "20");
    c.setAttribute("r", String(RING_R));
  }
  track.setAttribute("class", "hp-redirect-ring-track");
  bar.setAttribute("class", "hp-redirect-ring-bar");
  bar.setAttribute("stroke-dasharray", String(RING_C));
  svg.append(track, bar);
  return {
    el: svg,
    set: (fraction) => bar.setAttribute("stroke-dashoffset", String(RING_C * (1 - Math.min(1, Math.max(0, fraction)))))
  };
}
function thumb(image, duration, className) {
  const el = document.createElement("span");
  el.className = className;
  if (image) {
    const img = document.createElement("img");
    img.src = image;
    img.alt = "";
    img.decoding = "async";
    img.addEventListener("error", () => img.remove());
    el.appendChild(img);
  }
  const r = ring("hp-redirect-ring");
  const play = document.createElement("span");
  play.className = "hp-redirect-play";
  play.appendChild(createIcon("play"));
  el.append(r.el, play);
  if (duration) {
    const d = document.createElement("span");
    d.className = "hp-redirect-duration";
    d.textContent = duration;
    el.appendChild(d);
  }
  return { el, ring: r };
}
class RedirectScreen {
  constructor(ctx, options) {
    __publicField(this, "counterTimer", null);
    __publicField(this, "wrapper", null);
    __publicField(this, "card", null);
    __publicField(this, "cardRing", null);
    __publicField(this, "cardLabel", null);
    __publicField(this, "cancelled", false);
    __publicField(this, "waitingForAd", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "mode");
    __publicField(this, "onPlay", () => {
      this.remove();
    });
    __publicField(this, "onEnded", () => {
      if (this.ctx.isAdActive()) {
        this.waitForAd();
        return;
      }
      this.finish();
    });
    __publicField(this, "onAdEnd", () => {
      this.ctx.hostEl.removeEventListener("hp:adend", this.onAdEnd);
      this.waitingForAd = false;
      if (this.ctx.videoEl.ended) this.finish();
    });
    // ── 'card' modu ─────────────────────────────────────────────────────────
    __publicField(this, "onTimeUpdate", () => {
      var _a;
      const v = this.ctx.videoEl;
      const showBefore = Math.max(1, this.options.showBefore ?? DEFAULT_SHOW_BEFORE);
      const d = v.duration;
      if (!Number.isFinite(d) || d <= 0) return;
      const remaining = d - v.currentTime;
      if (remaining > showBefore) {
        if (remaining > showBefore + 1) this.cancelled = false;
        this.hideCard();
        return;
      }
      if (this.cancelled || this.ctx.isAdActive() || v.ended || remaining <= 0) {
        if (this.ctx.isAdActive()) this.hideCard();
        return;
      }
      if (!this.card) this.showCard();
      const secs = Math.ceil(remaining);
      (_a = this.cardRing) == null ? void 0 : _a.set(remaining / showBefore);
      if (this.cardLabel) this.cardLabel.textContent = `${this.options.label ?? this.ctx.i18n.redirectUpNext} · ${secs}`;
    });
    this.ctx = ctx;
    this.options = options;
    this.mode = options.mode === "card" || options.mode === "endScreen" ? options.mode : "screen";
    adoptStyle(ctx.overlayContainerEl, "redirect-screen", css);
    if (options.enabled === false) return;
    const { signal } = this.abort;
    ctx.videoEl.addEventListener("ended", this.onEnded, { signal });
    ctx.videoEl.addEventListener("play", this.onPlay, { signal });
    if (this.mode === "card") ctx.videoEl.addEventListener("timeupdate", this.onTimeUpdate, { signal });
  }
  /** Ekranlar her gösterimde güncel `ctx.i18n` ile kurulur; açık kartın etiketi burada tazelenir. */
  refreshLabels() {
    var _a, _b;
    (_b = (_a = this.card) == null ? void 0 : _a.querySelector(".hp-redirect-close")) == null ? void 0 : _b.setAttribute("aria-label", this.ctx.i18n.redirectCancelCard);
  }
  destroy() {
    this.abort.abort();
    this.remove();
    this.hideCard();
  }
  emit(state, reason, url = this.options.url ?? "", index) {
    return this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:redirect", { detail: { state, url, mode: this.mode, reason, index }, cancelable: state === "redirect" })
    );
  }
  go(reason) {
    this.remove();
    this.hideCard();
    const url = this.options.url;
    if (!this.emit("redirect", reason) || !isSafeUrl(url)) return;
    if (this.options.newTab) window.open(url, "_blank", "noopener");
    else window.location.href = url;
  }
  waitForAd() {
    if (this.waitingForAd) return;
    this.waitingForAd = true;
    this.ctx.hostEl.addEventListener("hp:adend", this.onAdEnd, { signal: this.abort.signal });
  }
  finish() {
    var _a, _b;
    if (this.mode === "endScreen") {
      if ((_a = this.options.suggestions) == null ? void 0 : _a.length) {
        this.showSuggestions(this.options.suggestions);
        this.emit("shown");
      }
      return;
    }
    if (this.mode === "card") {
      this.hideCard();
      if (!this.cancelled) this.go("auto");
      else if ((_b = this.options.suggestions) == null ? void 0 : _b.length) this.showSuggestions(this.options.suggestions);
      return;
    }
    this.createScreen();
  }
  showCard() {
    const o = this.options;
    const card = document.createElement("div");
    card.className = "hp-redirect-card";
    card.setAttribute("part", "redirect-card");
    card.setAttribute("data-position", o.position ?? "bottom-right");
    const main = document.createElement("button");
    main.type = "button";
    main.className = "hp-redirect-card-main";
    main.addEventListener("click", () => this.go("click"));
    const t = thumb(o.image, o.duration, "hp-redirect-thumb");
    const text = document.createElement("span");
    text.className = "hp-redirect-text";
    const label = document.createElement("span");
    label.className = "hp-redirect-label";
    text.appendChild(label);
    if (o.title) {
      const title = document.createElement("span");
      title.className = "hp-redirect-title";
      title.textContent = o.title;
      text.appendChild(title);
    }
    if (o.subtitle) {
      const sub = document.createElement("span");
      sub.className = "hp-redirect-sub";
      sub.textContent = o.subtitle;
      text.appendChild(sub);
    }
    t.el.setAttribute("aria-hidden", "true");
    const action = document.createElement("span");
    action.className = "hp-sr-only";
    action.textContent = ` — ${this.ctx.i18n.redirectPlayNow}`;
    text.appendChild(action);
    main.append(t.el, text);
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hp-redirect-close";
    close.setAttribute("aria-label", this.ctx.i18n.redirectCancelCard);
    close.appendChild(createIcon("close"));
    close.addEventListener("click", () => {
      this.cancelled = true;
      this.hideCard();
      this.emit("cancel");
    });
    card.append(main, close);
    for (const ev of ["pointerdown", "click", "dblclick"]) card.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.overlayContainerEl.appendChild(card);
    this.card = card;
    this.cardRing = t.ring;
    this.cardLabel = label;
    this.emit("shown");
  }
  hideCard() {
    var _a;
    (_a = this.card) == null ? void 0 : _a.remove();
    this.card = null;
    this.cardRing = null;
    this.cardLabel = null;
  }
  // ── 'screen' modu ───────────────────────────────────────────────────────
  remove() {
    var _a;
    if (this.counterTimer) {
      clearInterval(this.counterTimer);
      this.counterTimer = null;
    }
    (_a = this.wrapper) == null ? void 0 : _a.remove();
    this.wrapper = null;
  }
  createScreen() {
    this.remove();
    const o = this.options;
    const wrapper = document.createElement("div");
    wrapper.setAttribute("part", "redirect-screen");
    wrapper.className = "hp-redirect-screen";
    if (o.image) {
      const bg = document.createElement("img");
      bg.className = "hp-redirect-bg";
      bg.src = o.image;
      bg.alt = "";
      bg.addEventListener("error", () => bg.remove());
      wrapper.appendChild(bg);
    }
    const panel = document.createElement("div");
    panel.className = "hp-redirect-panel";
    const label = document.createElement("span");
    label.className = "hp-redirect-label";
    label.textContent = o.label ?? this.ctx.i18n.redirectUpNext;
    panel.appendChild(label);
    const poster = document.createElement("button");
    poster.type = "button";
    poster.className = "hp-redirect-poster";
    poster.setAttribute("aria-label", this.ctx.i18n.redirectPlayNow);
    const t = thumb(o.image, o.duration, "hp-redirect-thumb");
    poster.appendChild(t.el);
    poster.addEventListener("click", () => this.go("click"));
    panel.appendChild(poster);
    if (o.title) {
      const title = document.createElement("div");
      title.className = "hp-redirect-title";
      title.textContent = o.title;
      panel.appendChild(title);
    }
    if (o.subtitle) {
      const sub = document.createElement("div");
      sub.className = "hp-redirect-sub";
      sub.textContent = o.subtitle;
      panel.appendChild(sub);
    }
    const counter = document.createElement("div");
    counter.className = "hp-redirect-counter";
    counter.setAttribute("aria-live", "polite");
    panel.appendChild(counter);
    const actions = document.createElement("div");
    actions.className = "hp-redirect-actions";
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "hp-redirect-btn";
    cancelBtn.textContent = this.ctx.i18n.redirectCancel;
    const acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.className = "hp-redirect-btn hp-redirect-btn-primary";
    acceptBtn.textContent = this.ctx.i18n.redirectPlayNow;
    acceptBtn.addEventListener("click", () => this.go("click"));
    cancelBtn.addEventListener("click", () => {
      var _a;
      this.remove();
      this.emit("cancel");
      if ((_a = o.suggestions) == null ? void 0 : _a.length) this.showSuggestions(o.suggestions);
    });
    actions.append(cancelBtn, acceptBtn);
    panel.appendChild(actions);
    wrapper.appendChild(panel);
    for (const ev of ["pointerdown", "click", "dblclick"]) wrapper.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.overlayContainerEl.appendChild(wrapper);
    this.wrapper = wrapper;
    this.emit("shown");
    const total = Math.max(0, o.time ?? 10);
    let remaining = total;
    const render = () => {
      counter.textContent = this.ctx.i18n.redirectCountdown(remaining);
      t.ring.set(total > 0 ? remaining / total : 0);
    };
    render();
    this.counterTimer = setInterval(() => {
      remaining--;
      if (remaining > 0) {
        render();
        return;
      }
      if (this.counterTimer) clearInterval(this.counterTimer);
      this.counterTimer = null;
      counter.textContent = this.ctx.i18n.redirectNowPlaying;
      t.ring.set(0);
      this.go("auto");
    }, 1e3);
  }
  /** Öneri ızgarası (bitiş ekranı): başlık + kapat, kartlar, "Tekrar izle". */
  showSuggestions(items) {
    this.remove();
    const o = this.options;
    const i18n = this.ctx.i18n;
    const wrapper = document.createElement("div");
    wrapper.setAttribute("part", "redirect-suggestions");
    wrapper.className = "hp-redirect-suggestions";
    wrapper.setAttribute("role", "region");
    const heading = o.suggestionsTitle ?? i18n.redirectSuggestions;
    wrapper.setAttribute("aria-label", heading);
    const head = document.createElement("div");
    head.className = "hp-redirect-grid-head";
    const h = document.createElement("span");
    h.className = "hp-redirect-grid-title";
    h.textContent = heading;
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hp-redirect-close";
    close.setAttribute("aria-label", i18n.redirectCloseSuggestions);
    close.appendChild(createIcon("close"));
    close.addEventListener("click", () => this.remove());
    head.append(h, close);
    const grid = document.createElement("div");
    grid.className = "hp-redirect-grid";
    grid.setAttribute("data-count", String(Math.min(items.length, 6)));
    items.forEach((item, index) => {
      var _a;
      const box = document.createElement("a");
      if (isSafeUrl(item.url)) box.href = item.url;
      if (o.newTab) {
        box.target = "_blank";
        box.rel = "noopener";
      }
      box.className = "hp-redirect-suggestion";
      const t = thumb(item.image, item.duration, "hp-redirect-thumb");
      (_a = t.el.querySelector(".hp-redirect-ring")) == null ? void 0 : _a.remove();
      const title = document.createElement("span");
      title.className = "hp-redirect-title";
      title.textContent = item.title;
      box.append(t.el, title);
      if (item.subtitle) {
        const sub = document.createElement("span");
        sub.className = "hp-redirect-sub";
        sub.textContent = item.subtitle;
        box.appendChild(sub);
      }
      box.addEventListener("click", (e) => {
        if (!this.emit("redirect", "suggestion", item.url, index)) e.preventDefault();
      });
      grid.appendChild(box);
    });
    wrapper.append(head, grid);
    if (o.replay !== false) {
      const replay = document.createElement("button");
      replay.type = "button";
      replay.className = "hp-redirect-btn hp-redirect-replay";
      replay.append(createIcon("loop"), document.createTextNode(i18n.redirectReplay));
      replay.addEventListener("click", () => {
        this.remove();
        this.emit("replay");
        const v = this.ctx.videoEl;
        v.currentTime = 0;
        void v.play().catch(() => {
        });
      });
      wrapper.appendChild(replay);
    }
    for (const ev of ["pointerdown", "click", "dblclick"]) wrapper.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.overlayContainerEl.appendChild(wrapper);
    this.wrapper = wrapper;
  }
}
registerLocaleStrings(strings);
function installRedirectScreen(ctx, options) {
  return new RedirectScreen(ctx, options);
}
export {
  RedirectScreen,
  installRedirectScreen
};
