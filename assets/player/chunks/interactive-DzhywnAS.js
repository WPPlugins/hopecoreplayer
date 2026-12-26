/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, e as storageGet, b as storageSet, c as createIcon, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { i as isSafeUrl } from "./safe-url-Cesbfod-.js";
const strings = {
  tr: {
    interactivePoll: "Anket",
    interactiveQuiz: "Soru",
    interactiveCorrect: "Doğru!",
    interactiveWrong: "Yanlış",
    interactiveBuy: "Satın al",
    interactiveGo: "Git",
    interactiveSponsored: "Sponsorlu",
    interactiveClose: "Kapat",
    interactiveVotes: (percent) => `%${percent}`
  },
  en: {
    interactivePoll: "Poll",
    interactiveQuiz: "Quiz",
    interactiveCorrect: "Correct!",
    interactiveWrong: "Wrong",
    interactiveBuy: "Buy now",
    interactiveGo: "Open",
    interactiveSponsored: "Sponsored",
    interactiveClose: "Close",
    interactiveVotes: (percent) => `${percent}%`
  }
};
const css = `/* ── Etkileşimli içerik (options.interactive): anket, quiz, ürün / bağlantı kartı ── */
.hp-ia {
    position: absolute;
    z-index: 24;
    width: min(320px, calc(100% - 24px));
    max-height: calc(100% - 100px);
    overflow-y: auto;
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid var(--hp-card-border, rgba(255, 255, 255, 0.12));
    border-radius: 12px;
    background: var(--hp-card-bg, rgba(14, 14, 18, 0.88));
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: var(--hp-card-text, #fff);
    box-shadow: var(--hp-card-shadow, 0 16px 36px -14px rgba(0, 0, 0, 0.85));
    font: 13px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    animation: hp-redirect-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.hp-ia[data-position='top-right'] {
    top: 12px;
    right: 12px;
}
.hp-ia[data-position='top-left'] {
    top: 12px;
    left: 12px;
}
.hp-ia[data-position='bottom-right'] {
    right: 12px;
    bottom: 76px;
}
.hp-ia[data-position='bottom-left'] {
    left: 12px;
    bottom: 76px;
}
.hp-ia[data-position='center'] {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation: hp-redirect-fade 0.25s ease-out;
}
.video-area[data-chrome-hidden] .hp-ia[data-position^='bottom'] {
    bottom: 12px;
}
.video-area[data-compact] .hp-ia {
    width: calc(100% - 16px);
    max-height: calc(100% - 64px);
    padding: 10px;
}
.video-area[data-compact] .hp-ia[data-position$='right'],
.video-area[data-compact] .hp-ia[data-position$='left'] {
    left: 8px;
    right: 8px;
}
.video-area[data-compact] .hp-ia[data-position^='top'] {
    top: 8px;
}
.video-area[data-compact] .hp-ia[data-position^='bottom'] {
    bottom: 56px;
}
.hp-ia-close {
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.12));
    color: var(--hp-card-text, #fff);
    font-size: 12px;
    cursor: pointer;
}
.hp-ia-close:hover {
    background: var(--hp-card-control-bg-hover, rgba(255, 255, 255, 0.24));
}
.hp-ia-label {
    display: block;
    margin-bottom: 4px;
    color: var(--hp-color-accent, #fff);
    font: 700 10px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    letter-spacing: 0.1em;
    text-transform: uppercase;
}
.hp-ia-question {
    margin: 0 28px 10px 0;
    font-weight: 600;
    font-size: 14px;
}
.hp-ia-choices {
    display: grid;
    gap: 6px;
}
.hp-ia-choice {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    overflow: hidden;
    padding: 8px 10px;
    border: 1px solid var(--hp-card-border, rgba(255, 255, 255, 0.16));
    border-radius: 8px;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.06));
    color: var(--hp-card-text, #fff);
    font: inherit;
    text-align: start;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
}
.hp-ia-choice:hover:not(:disabled) {
    background: var(--hp-card-control-bg-hover, rgba(255, 255, 255, 0.14));
}
.hp-ia-choice:disabled {
    cursor: default;
}
/* Anket sonucu: seçeneğin arkasında yüzde kadar dolan çubuk */
.hp-ia-choice[data-result]::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: var(--hp-ia-pct, 0%);
    background: rgba(255, 255, 255, 0.14);
    transition: width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.hp-ia-choice > span {
    position: relative;
}
.hp-ia-choice[data-picked] {
    border-color: var(--hp-color-accent, #fff);
}
.hp-ia-choice[data-correct] {
    border-color: var(--hp-color-success, #2fbf71);
    background: color-mix(in srgb, var(--hp-color-success, #2fbf71) 22%, transparent);
}
.hp-ia-choice[data-wrong] {
    border-color: var(--hp-color-danger, #e5484d);
    background: color-mix(in srgb, var(--hp-color-danger, #e5484d) 22%, transparent);
}
.hp-ia-pct {
    flex: none;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}
.hp-ia-status {
    margin: 8px 0 0;
    font-size: 12.5px;
    opacity: 0.85;
}
.hp-ia-status:empty {
    display: none;
}
.hp-ia[data-type='product'],
.hp-ia[data-type='link'] {
    padding: 0;
}
.hp-ia-card {
    display: flex;
    gap: 10px;
    padding: 8px;
    padding-right: 34px;
    color: var(--hp-card-text, #fff);
    text-decoration: none;
}
.hp-ia-image {
    flex: none;
    width: 72px;
    height: 72px;
    border-radius: 8px;
    object-fit: cover;
    background: #111;
}
.hp-ia-body {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
}
.hp-ia-body .hp-ia-label {
    margin-bottom: 0;
}
.hp-ia-title {
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    font-weight: 600;
}
.hp-ia-sub {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    opacity: 0.7;
    font-size: 12px;
}
.hp-ia-price {
    display: flex;
    gap: 6px;
    align-items: baseline;
}
.hp-ia-price s {
    opacity: 0.55;
    font-size: 12px;
}
.hp-ia-cta {
    align-self: flex-start;
    margin-top: 4px;
    padding: 5px 12px;
    border-radius: 999px;
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #000);
    font-weight: 600;
    font-size: 12px;
}
.hp-ia-card:hover .hp-ia-cta {
    filter: brightness(0.92);
}
.hp-ia-choice:focus-visible,
.hp-ia-close:focus-visible,
.hp-ia-card:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
.hp-seek-marker.hp-ia-marker {
    background: var(--hp-ia-marker-color, #f5c518);
}
@media (prefers-reduced-motion: reduce) {
    .hp-ia,
    .hp-ia-choice[data-result]::before {
        animation: none;
        transition: none;
    }
}
`;
const STORE = "hp-interactive:";
const LATE = 1.5;
function choiceOf(c, i) {
  return typeof c === "string" ? { id: String(i), text: c } : { id: c.id ?? String(i), text: c.text };
}
function el(tag, className, text) {
  const e = document.createElement(tag);
  e.className = className;
  if (text !== void 0) e.textContent = text;
  return e;
}
class Interactive {
  constructor(ctx, options) {
    __publicField(this, "entries", []);
    __publicField(this, "active", null);
    __publicField(this, "markers", []);
    __publicField(this, "closeTimer", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "drawMarkers", () => {
      for (const m of this.markers) m.remove();
      this.markers = [];
      const d = this.ctx.videoEl.duration;
      if (this.options.markers === false || !Number.isFinite(d) || d <= 0) return;
      for (const e of this.entries) {
        if (e.item.time < 0 || e.item.time > d) continue;
        const m = this.ctx.addSeekBarMarker(e.item.time / d, "hp-ia-marker", "question" in e.item ? e.item.question : e.item.title);
        const color = e.item.markerColor ?? this.options.markerColor;
        if (color) m.style.backgroundColor = color;
        this.markers.push(m);
      }
    });
    /** Yeni kaynak: oturum durumu sıfırlanır. */
    __publicField(this, "onEmptied", () => {
      this.hide(null);
      for (const e of this.entries) e.done = false;
    });
    __publicField(this, "onAdStart", () => {
      if (this.active && !this.active.answered) this.hide("timeout");
    });
    /** Geri sarınca sonraki öğeler yeniden gösterilebilir (cevaplanmış anket / quiz yine sorulmaz). */
    __publicField(this, "onSeeked", () => {
      var _a;
      const t = this.ctx.videoEl.currentTime;
      for (const e of this.entries) if (e.item.time > t + 0.1 && e !== ((_a = this.active) == null ? void 0 : _a.entry)) e.done = false;
      this.onTime();
    });
    __publicField(this, "onTime", () => {
      const t = this.ctx.videoEl.currentTime;
      const a = this.active;
      if (a) {
        if (t < a.entry.item.time - 0.5) this.hide("seek");
        else if (!a.answered && t >= a.shownAt + this.duration(a.entry.item)) this.hide("timeout");
        else if (a.answered && this.entries.some((e) => !e.done && t >= e.item.time && t - e.item.time <= LATE)) this.hide(null);
        else return;
      }
      if (this.ctx.isAdActive()) return;
      for (const e of this.entries) {
        if (e.done || t < e.item.time) continue;
        e.done = true;
        if (t - e.item.time > LATE || this.remembered(e)) continue;
        this.show(e, t);
        return;
      }
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "interactive", css);
    this.entries = options.items.map((item, i) => ({ item, id: item.id ?? `i${i}`, done: false }));
    const v = ctx.videoEl;
    const { signal } = this.abort;
    v.addEventListener("timeupdate", this.onTime, { signal });
    v.addEventListener("seeked", this.onSeeked, { signal });
    v.addEventListener("loadedmetadata", this.drawMarkers, { signal });
    v.addEventListener("emptied", this.onEmptied, { signal });
    ctx.hostEl.addEventListener("hp:adstart", this.onAdStart, { signal });
    if (v.readyState >= 1) this.drawMarkers();
  }
  /** Yalnızca fonksiyonlar değişti (ör. React'te her render'da yeni onAnswer). */
  setOptions(options) {
    this.options = options;
  }
  refreshLabels() {
    var _a, _b;
    (_b = (_a = this.active) == null ? void 0 : _a.el.querySelector(".hp-ia-close")) == null ? void 0 : _b.setAttribute("aria-label", this.ctx.i18n.interactiveClose);
  }
  destroy() {
    this.abort.abort();
    this.hide(null);
    for (const m of this.markers) m.remove();
    this.markers = [];
  }
  emit(state, entry, extra = {}) {
    return this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:interactive", { detail: { state, id: entry.id, type: entry.item.type, ...extra }, cancelable: state === "click" })
    );
  }
  remembered(entry) {
    if (this.options.rememberAnswers === false || entry.item.type !== "poll" && entry.item.type !== "quiz") return false;
    try {
      return storageGet(STORE + entry.id) !== null;
    } catch {
      return false;
    }
  }
  remember(entry, choice) {
    if (this.options.rememberAnswers === false) return;
    try {
      storageSet(STORE + entry.id, String(choice));
    } catch {
    }
  }
  duration(item) {
    return item.duration ?? (item.type === "poll" || item.type === "quiz" ? 15 : 8);
  }
  show(entry, t) {
    const item = entry.item;
    const box = el("div", "hp-ia");
    box.setAttribute("part", `interactive interactive-${item.type}`);
    box.setAttribute("data-type", item.type);
    box.setAttribute("data-position", item.position ?? (item.type === "poll" || item.type === "quiz" ? "top-right" : "bottom-right"));
    box.setAttribute("role", "group");
    for (const ev of ["pointerdown", "click", "dblclick"]) box.addEventListener(ev, (e) => e.stopPropagation());
    box.addEventListener("keydown", (e) => e.stopPropagation());
    if (item.dismissible !== false) {
      const close = el("button", "hp-ia-close");
      close.type = "button";
      close.setAttribute("aria-label", this.ctx.i18n.interactiveClose);
      close.appendChild(createIcon("close"));
      close.addEventListener("click", () => this.hide("user"));
      box.appendChild(close);
    }
    if (item.type === "poll" || item.type === "quiz") this.buildQuestion(box, entry);
    else this.buildCard(box, entry, item);
    this.ctx.overlayEl.appendChild(box);
    const v = this.ctx.videoEl;
    const pausedByUs = !!item.pause && !v.paused;
    if (pausedByUs) v.pause();
    this.active = { entry, el: box, shownAt: t, pausedByUs, answered: false };
    this.emit("shown", entry);
  }
  buildQuestion(box, entry) {
    const item = entry.item;
    const i18n = this.ctx.i18n;
    box.appendChild(el("span", "hp-ia-label", item.type === "poll" ? i18n.interactivePoll : i18n.interactiveQuiz));
    const q = el("p", "hp-ia-question", item.question);
    q.id = `hp-ia-q-${entry.id}`;
    box.setAttribute("aria-labelledby", q.id);
    box.appendChild(q);
    const list = el("div", "hp-ia-choices");
    const choices = item.choices.map(choiceOf);
    const buttons = choices.map((c, i) => {
      const b = el("button", "hp-ia-choice");
      b.type = "button";
      b.appendChild(el("span", "hp-ia-choice-text", c.text));
      b.addEventListener("click", () => void this.answer(entry, i, choices[i].id, buttons));
      list.appendChild(b);
      return b;
    });
    box.appendChild(list);
    const status = el("p", "hp-ia-status");
    status.setAttribute("aria-live", "polite");
    box.appendChild(status);
  }
  async answer(entry, choice, choiceId, buttons) {
    var _a, _b, _c, _d, _e, _f;
    const a = this.active;
    if (!a || a.entry !== entry || a.answered) return;
    a.answered = true;
    const item = entry.item;
    const correct = item.type === "quiz" ? choice === item.answer : void 0;
    this.remember(entry, choice);
    for (const b of buttons) b.disabled = true;
    (_a = buttons[choice]) == null ? void 0 : _a.setAttribute("data-picked", "");
    const status = a.el.querySelector(".hp-ia-status");
    this.emit("answer", entry, { choice, choiceId, ...correct !== void 0 ? { correct } : {} });
    let results;
    try {
      results = await ((_c = (_b = this.options).onAnswer) == null ? void 0 : _c.call(_b, { item, id: entry.id, choice, choiceId, correct }));
    } catch {
      results = void 0;
    }
    if (((_d = this.active) == null ? void 0 : _d.entry) !== entry) return;
    if (item.type === "quiz") {
      (_e = buttons[item.answer]) == null ? void 0 : _e.setAttribute("data-correct", "");
      if (!correct) (_f = buttons[choice]) == null ? void 0 : _f.setAttribute("data-wrong", "");
      if (status) status.textContent = `${correct ? this.ctx.i18n.interactiveCorrect : this.ctx.i18n.interactiveWrong}${item.explanation ? ` ${item.explanation}` : ""}`;
    } else {
      const base = Array.isArray(results) ? results : item.results ? item.results.map((n, i) => n + (i === choice ? 1 : 0)) : null;
      if (base) {
        const total = base.reduce((s, n) => s + (Number.isFinite(n) && n > 0 ? n : 0), 0) || 1;
        buttons.forEach((b, i) => {
          const pct = Math.round((base[i] ?? 0) / total * 100);
          b.style.setProperty("--hp-ia-pct", `${pct}%`);
          b.setAttribute("data-result", "");
          b.appendChild(el("span", "hp-ia-pct", this.ctx.i18n.interactiveVotes(pct)));
        });
      }
    }
    this.closeTimer = setTimeout(() => this.hide(null), item.type === "quiz" ? 5e3 : 3500);
  }
  buildCard(box, entry, item) {
    const i18n = this.ctx.i18n;
    const link = el("a", "hp-ia-card");
    if (isSafeUrl(item.url)) link.href = item.url;
    if (item.newTab !== false) {
      link.target = "_blank";
      link.rel = "noopener";
    }
    if (item.image) {
      const img = el("img", "hp-ia-image");
      img.src = item.image;
      img.alt = "";
      img.decoding = "async";
      img.addEventListener("error", () => img.remove());
      link.appendChild(img);
    }
    const body = el("span", "hp-ia-body");
    if (item.sponsored) body.appendChild(el("span", "hp-ia-label", i18n.interactiveSponsored));
    body.appendChild(el("span", "hp-ia-title", item.title));
    if (item.subtitle) body.appendChild(el("span", "hp-ia-sub", item.subtitle));
    if (item.price || item.oldPrice) {
      const price = el("span", "hp-ia-price");
      if (item.price) price.appendChild(el("strong", "", item.price));
      if (item.oldPrice) price.appendChild(el("s", "", item.oldPrice));
      body.appendChild(price);
    }
    body.appendChild(el("span", "hp-ia-cta", item.cta ?? (item.type === "product" ? i18n.interactiveBuy : i18n.interactiveGo)));
    link.appendChild(body);
    link.addEventListener("click", (e) => {
      if (!this.emit("click", entry, { url: item.url })) e.preventDefault();
    });
    box.setAttribute("aria-label", item.title);
    box.appendChild(link);
  }
  hide(reason) {
    if (this.closeTimer) clearTimeout(this.closeTimer);
    this.closeTimer = null;
    const a = this.active;
    if (!a) return;
    this.active = null;
    a.el.remove();
    if (reason) this.emit("dismiss", a.entry, { reason });
    if (a.pausedByUs && reason !== "seek") void this.ctx.videoEl.play().catch(() => {
    });
  }
}
registerLocaleStrings(strings);
function installInteractive(ctx, options) {
  return new Interactive(ctx, options);
}
export {
  Interactive,
  installInteractive
};
