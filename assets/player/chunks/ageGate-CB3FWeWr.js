/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, e as storageGet, s as storageRemove, b as storageSet, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { m as makeModal } from "./modal-BfUWWpso.js";
import { i as isSafeUrl } from "./safe-url-Cesbfod-.js";
const strings = {
  tr: {
    ageGateTitle: (age) => `Bu içerik ${age} yaş ve üzeri içindir`,
    ageGateText: "Devam etmek için doğum tarihinizi girin.",
    ageGateDay: "Gün",
    ageGateMonth: "Ay",
    ageGateYear: "Yıl",
    ageGateFormat: "GG/AA/YYYY",
    ageGateSubmit: "Onayla",
    ageGateInvalid: "Lütfen geçerli bir tarih girin.",
    ageGateDeniedTitle: "Erişim kısıtlı",
    ageGateDenied: (age) => `Üzgünüz, bu içeriği izlemek için en az ${age} yaşında olmalısınız.`,
    ageGateRetry: "Tarihi düzelt",
    ageGatePassed: "Teşekkürler, iyi seyirler!"
  },
  en: {
    ageGateTitle: (age) => `This content is for viewers ${age}+`,
    ageGateText: "Enter your date of birth to continue.",
    ageGateDay: "Day",
    ageGateMonth: "Month",
    ageGateYear: "Year",
    ageGateFormat: "DD/MM/YYYY",
    ageGateSubmit: "Confirm",
    ageGateInvalid: "Please enter a valid date.",
    ageGateDeniedTitle: "Access restricted",
    ageGateDenied: (age) => `Sorry, you must be at least ${age} to watch this content.`,
    ageGateRetry: "Fix the date",
    ageGatePassed: "Thanks, enjoy the show!"
  }
};
const css = `/* ── Yaş doğrulama (options.ageGate) ── */
.hp-age {
    --hp-age-accent: var(--hp-color-accent, #6ee7b7);
    --hp-age-deny: #f87171;
    position: absolute;
    inset: 0;
    z-index: 45;
    display: grid;
    place-items: safe center;
    padding: 16px;
    /* Işık katmanı taşar (inset: -40%) — kaydırma çubuğu çıkmasın. */
    overflow: hidden;
    container-type: size;
    background: var(--hp-screen-scrim, rgba(6, 8, 12, 0.72));
    backdrop-filter: blur(18px) saturate(150%);
    -webkit-backdrop-filter: blur(18px) saturate(150%);
    color: var(--hp-card-text, #fff);
    font: 14px/1.45 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    text-align: center;
    animation: hp-age-fade 0.35s ease-out both;
}
.hp-age-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.28;
    filter: blur(6px);
    transform: scale(1.06);
}
.hp-age-aurora {
    position: absolute;
    inset: -40%;
    background:
        radial-gradient(closest-side at 30% 35%, color-mix(in srgb, var(--hp-age-accent) 30%, transparent), transparent 70%),
        radial-gradient(closest-side at 70% 65%, color-mix(in srgb, var(--hp-age-accent) 18%, #6366f1 14%), transparent 70%);
    filter: blur(20px);
    opacity: 0.75;
    animation: hp-age-aurora 14s ease-in-out infinite alternate;
    pointer-events: none;
}
.hp-age[data-state='denied'] .hp-age-aurora {
    background: radial-gradient(closest-side at 50% 45%, rgba(248, 113, 113, 0.28), transparent 70%);
}
.hp-age-card {
    position: relative;
    display: grid;
    justify-items: center;
    gap: 8px;
    width: min(380px, 100%);
    padding: 26px 24px 22px;
    border: 1px solid var(--hp-card-border, rgba(255, 255, 255, 0.12));
    border-radius: 22px;
    background: linear-gradient(160deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.03));
    box-shadow: var(--hp-card-shadow, 0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.12));
    animation: hp-age-in 0.55s cubic-bezier(0.2, 0.9, 0.3, 1.15) both;
}

/* Rozet: çizilen halka + "18+", başarıda onay, retçe kilit */
.hp-age-badge {
    position: relative;
    display: grid;
    place-items: center;
    width: 74px;
    height: 74px;
    margin-bottom: 4px;
    border-radius: 999px;
    color: var(--hp-age-accent);
    background: color-mix(in srgb, var(--hp-age-accent) 12%, transparent);
    animation: hp-age-halo 2.6s ease-in-out 0.9s infinite;
}
.hp-age-ring {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
}
.hp-age-ring circle {
    fill: none;
    stroke: currentColor;
    stroke-width: 4;
    stroke-linecap: round;
    stroke-dasharray: 283;
    stroke-dashoffset: 283;
    animation: hp-age-draw 0.9s cubic-bezier(0.65, 0, 0.35, 1) 0.15s forwards;
}
.hp-age-num {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: var(--hp-card-text, #fff);
    animation: hp-age-pop 0.5s cubic-bezier(0.3, 1.6, 0.5, 1) 0.45s both;
}
.hp-age-mark,
.hp-age-lock {
    position: absolute;
    width: 34px;
    height: 34px;
    opacity: 0;
}
.hp-age-mark path {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 24;
    stroke-dashoffset: 24;
}
.hp-age-title {
    margin: 2px 0 0;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.25;
    animation: hp-age-rise 0.45s ease-out 0.25s both;
}
.hp-age-text {
    margin: 0;
    opacity: 0.8;
    animation: hp-age-rise 0.45s ease-out 0.32s both;
}

/* Form */
.hp-age-form {
    display: grid;
    gap: 10px;
    width: 100%;
    margin-top: 10px;
}
.hp-age-form[data-invalid] {
    animation: hp-age-shake 0.42s cubic-bezier(0.36, 0.07, 0.19, 0.97);
}
.hp-age-fields {
    display: grid;
    grid-template-columns: 1fr 1fr 1.5fr;
    gap: 8px;
}
.hp-age-field {
    display: grid;
    gap: 4px;
    text-align: left;
    animation: hp-age-rise 0.45s ease-out both;
    animation-delay: calc(0.4s + var(--i, 0) * 0.07s);
}
.hp-age-field span {
    padding-left: 2px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    opacity: 0.65;
}
.hp-age-field input {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 11px 10px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 12px;
    background: rgba(0, 0, 0, 0.35);
    color: var(--hp-card-text, #fff);
    font: 600 16px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.08em;
    text-align: center;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background-color 0.2s, transform 0.2s;
}
.hp-age-field input::placeholder {
    color: rgba(255, 255, 255, 0.3);
}
.hp-age-field input:focus {
    border-color: var(--hp-age-accent);
    background: rgba(0, 0, 0, 0.5);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--hp-age-accent) 22%, transparent);
    transform: translateY(-1px);
}
.hp-age-field input.filled {
    border-color: color-mix(in srgb, var(--hp-age-accent) 55%, rgba(255, 255, 255, 0.18));
}
.hp-age-form[data-invalid] input {
    border-color: var(--hp-age-deny);
}
.hp-age-error {
    min-height: 0;
    margin: 0;
    color: var(--hp-age-deny);
    font-size: 13px;
}
.hp-age-error:empty {
    display: none;
}
.hp-age-error:not(:empty) {
    animation: hp-age-rise 0.25s ease-out both;
}
.hp-age-submit {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 12px 18px;
    border: 0;
    border-radius: 999px;
    background: var(--hp-age-accent);
    color: var(--hp-color-on-accent, #062b1f);
    font: 700 15px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
    overflow: hidden;
    animation: hp-age-rise 0.45s ease-out 0.62s both;
    transition: transform 0.15s, filter 0.15s;
}
.hp-age-submit::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.45) 50%, transparent 70%);
    transform: translateX(-100%);
    animation: hp-age-shine 3.2s ease-in-out 1.4s infinite;
}
.hp-age-submit:hover {
    filter: brightness(1.08);
}
.hp-age-submit:active {
    transform: scale(0.98);
}
.hp-age-submit:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
}
.hp-age-submit.secondary {
    margin-top: 10px;
    border: 1px solid rgba(255, 255, 255, 0.4);
    background: transparent;
    color: var(--hp-card-text, #fff);
}
.hp-age-submit.secondary::after {
    display: none;
}
.hp-age-spin {
    display: none;
    width: 14px;
    height: 14px;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 999px;
    animation: hp-age-spin 0.7s linear infinite;
}
.hp-age-form[data-busy] .hp-age-spin {
    display: inline-block;
}
.hp-age-form[data-busy] .hp-age-submit {
    pointer-events: none;
    opacity: 0.85;
}
.hp-age-note {
    margin: 6px 0 0;
    font-size: 11.5px;
    opacity: 0.55;
}

/* Başarı: halka dolar, sayı kaybolur, onay çizilir, ekran büyüyerek söner */
.hp-age[data-state='passed'] .hp-age-num {
    animation: hp-age-vanish 0.25s ease-in forwards;
}
.hp-age[data-state='passed'] .hp-age-mark {
    opacity: 1;
}
.hp-age[data-state='passed'] .hp-age-mark path {
    animation: hp-age-check 0.35s ease-out 0.15s forwards;
}
.hp-age[data-state='passed'] .hp-age-badge {
    animation: hp-age-burst 0.6s ease-out;
    background: color-mix(in srgb, var(--hp-age-accent) 22%, transparent);
}
.hp-age[data-state='passed'] .hp-age-text,
.hp-age[data-state='passed'] .hp-age-note,
.hp-age[data-state='passed'] .hp-age-form {
    animation: hp-age-vanish 0.25s ease-in forwards;
    pointer-events: none;
}
.hp-age[data-state='passed'] {
    animation: hp-age-out 0.4s ease-in 0.5s forwards;
}

/* Ret: kırmızı halka, kilit, sallanma */
.hp-age[data-state='denied'] .hp-age-badge {
    color: var(--hp-age-deny);
    background: rgba(248, 113, 113, 0.12);
    animation: hp-age-shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) 0.5s;
}
.hp-age[data-state='denied'] .hp-age-num {
    display: none;
}
.hp-age[data-state='denied'] .hp-age-lock {
    opacity: 1;
    width: 28px;
    height: 28px;
    animation: hp-age-pop 0.45s cubic-bezier(0.3, 1.6, 0.5, 1) 0.45s both;
}

/* Alçak player: açıklama ve not gizlenir, rozet küçülür */
@container (max-height: 380px) {
    .hp-age-card {
        gap: 6px;
        padding: 16px 18px 14px;
    }
    .hp-age-badge {
        width: 52px;
        height: 52px;
        margin-bottom: 0;
    }
    .hp-age-num {
        font-size: 17px;
    }
    .hp-age-title {
        font-size: 16px;
    }
    .hp-age-text,
    .hp-age-note {
        display: none;
    }
    .hp-age[data-state='denied'] .hp-age-text {
        display: block;
    }
    .hp-age-form {
        margin-top: 4px;
    }
}

/* Küçük player (mobil, kart içi): rozet ve etiketler gizlenir, alanlar ve buton tek satır */
@container (max-height: 250px) or (max-width: 380px) {
    .hp-age {
        padding: 8px;
    }
    .hp-age-card {
        gap: 6px;
        padding: 12px;
        border-radius: 14px;
    }
    .hp-age-badge,
    .hp-age-field span,
    .hp-age-text,
    .hp-age-note {
        display: none;
    }
    .hp-age-title {
        font-size: 14px;
    }
    .hp-age-form {
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 6px;
        margin-top: 2px;
    }
    .hp-age-error {
        grid-column: 1 / -1;
        grid-row: 2;
        font-size: 12px;
    }
    .hp-age-fields {
        gap: 5px;
    }
    .hp-age-field input {
        padding: 8px 4px;
        border-radius: 10px;
    }
    .hp-age-submit {
        width: auto;
        padding: 9px 14px;
        font-size: 14px;
    }
    .hp-age-submit.secondary {
        margin-top: 4px;
    }
    .hp-age[data-state='denied'] .hp-age-text {
        display: block;
        font-size: 12px;
    }
}

/* Çok küçük player (≈ 256×144): hata satırı dahil sığsın */
@container (max-height: 160px) {
    .hp-age-card {
        gap: 4px;
        padding: 8px 10px;
    }
    .hp-age-title {
        font-size: 13px;
    }
    .hp-age-field input {
        padding: 6px 4px;
        font-size: 14px;
    }
    .hp-age-submit {
        padding: 7px 12px;
        font-size: 13px;
    }
    .hp-age-error {
        font-size: 11px;
        line-height: 1.2;
    }
}

@keyframes hp-age-fade {
    from {
        opacity: 0;
    }
}
@keyframes hp-age-in {
    from {
        opacity: 0;
        transform: translateY(18px) scale(0.94);
    }
}
@keyframes hp-age-rise {
    from {
        opacity: 0;
        transform: translateY(8px);
    }
}
@keyframes hp-age-draw {
    to {
        stroke-dashoffset: 0;
    }
}
@keyframes hp-age-pop {
    from {
        opacity: 0;
        transform: scale(0.4);
    }
}
@keyframes hp-age-halo {
    0%,
    100% {
        box-shadow: 0 0 0 0 color-mix(in srgb, currentColor 35%, transparent);
    }
    50% {
        box-shadow: 0 0 0 12px transparent;
    }
}
@keyframes hp-age-aurora {
    from {
        transform: translate(-4%, -3%) rotate(0deg);
    }
    to {
        transform: translate(4%, 3%) rotate(25deg);
    }
}
@keyframes hp-age-shake {
    10%,
    90% {
        transform: translateX(-2px);
    }
    20%,
    80% {
        transform: translateX(4px);
    }
    30%,
    50%,
    70% {
        transform: translateX(-7px);
    }
    40%,
    60% {
        transform: translateX(7px);
    }
}
@keyframes hp-age-shine {
    0%,
    60% {
        transform: translateX(-100%);
    }
    100% {
        transform: translateX(100%);
    }
}
@keyframes hp-age-spin {
    to {
        transform: rotate(360deg);
    }
}
@keyframes hp-age-vanish {
    to {
        opacity: 0;
        transform: scale(0.9);
    }
}
@keyframes hp-age-check {
    to {
        stroke-dashoffset: 0;
    }
}
@keyframes hp-age-burst {
    0% {
        box-shadow: 0 0 0 0 color-mix(in srgb, currentColor 55%, transparent);
    }
    100% {
        box-shadow: 0 0 0 26px transparent;
    }
}
@keyframes hp-age-out {
    to {
        opacity: 0;
        transform: scale(1.04);
        backdrop-filter: blur(0);
        -webkit-backdrop-filter: blur(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .hp-age,
    .hp-age *,
    .hp-age *::after {
        animation: none !important;
        transition: none !important;
    }
    .hp-age-ring circle {
        stroke-dashoffset: 0;
    }
}
`;
const KEY = "hp-age-gate";
const RING = '<svg class="hp-age-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/></svg>';
const CHECK = '<svg class="hp-age-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const LOCK = '<svg class="hp-age-lock" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3Z"/></svg>';
const OUT_MS = 900;
function ageFrom(y, m, d, now = /* @__PURE__ */ new Date()) {
  const date = new Date(y, m - 1, d);
  if (y < 1900 || date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d || date > now) return null;
  let age = now.getFullYear() - y;
  if (now.getMonth() < m - 1 || now.getMonth() === m - 1 && now.getDate() < d) age--;
  return age;
}
function ageGroupOf(age) {
  if (age < 13) return "0-12";
  if (age < 18) return "13-17";
  if (age >= 65) return "65+";
  const lo = age < 25 ? 18 : Math.floor((age - 5) / 10) * 10 + 5;
  return `${lo}-${lo === 18 ? 24 : lo + 9}`;
}
class AgeGate {
  constructor(ctx, options) {
    __publicField(this, "resolved", false);
    __publicField(this, "callbacks", []);
    __publicField(this, "wrap", null);
    __publicField(this, "card", null);
    __publicField(this, "view", "wait");
    __publicField(this, "busy", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "reduced", typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);
    __publicField(this, "onPlay", () => {
      if (!this.resolved) this.ctx.videoEl.pause();
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayContainerEl, "age-gate", css);
    ctx.videoEl.addEventListener("play", this.onPlay, { signal: this.abort.signal });
    const stored = this.read();
    if ((stored == null ? void 0 : stored.ok) && stored.age >= this.minAge) {
      this.finish("remembered");
      return;
    }
    this.mount();
    if (stored && !this.options.retry) {
      this.render("denied");
      this.emit("denied", "remembered");
      return;
    }
    const check = this.options.checkAge;
    if (!check) {
      this.showForm();
      return;
    }
    void Promise.resolve().then(() => check()).catch(() => false).then((ok) => {
      if (this.resolved || !this.wrap) return;
      if (ok === true) this.finish("check");
      else this.showForm();
    });
  }
  get minAge() {
    return Math.max(0, Math.floor(this.options.minAge ?? 18));
  }
  isComplete() {
    return this.resolved;
  }
  onComplete(cb) {
    if (this.resolved) cb();
    else this.callbacks.push(cb);
  }
  /** Aynı ayarların yeni callback'leri (React yeniden render). */
  setOptions(options) {
    if (options && typeof options === "object") this.options = options;
  }
  refreshLabels() {
    if (this.view !== "wait" && !this.busy) this.render(this.view);
  }
  destroy() {
    this.abort.abort();
    if (this.wrap) {
      this.wrap.remove();
      this.wrap = null;
      this.ctx.unblockChrome();
    }
  }
  emit(state, source, age) {
    const detail = { state, source, minAge: this.minAge, ...age === void 0 ? {} : { age, ageGroup: ageGroupOf(age) } };
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:agegate", { detail }));
  }
  read() {
    if (this.options.remember === false) return null;
    try {
      const raw = storageGet(KEY, true) ?? storageGet(KEY);
      const s = raw ? JSON.parse(raw) : null;
      if (!s || typeof s.age !== "number") return null;
      if (s.until && s.until < Date.now()) {
        storageRemove(KEY);
        return null;
      }
      return s;
    } catch {
      return null;
    }
  }
  save(age, ok) {
    const r = this.options.remember ?? "session";
    if (r === false) return;
    const days = typeof r === "number" && r > 0 ? r : 0;
    storageSet(KEY, JSON.stringify({ age, ok, until: days ? Date.now() + days * 864e5 : 0 }), !days);
  }
  /** Geçti: kapı açılır, beklenen oynatma başlar. */
  finish(source, age) {
    var _a;
    if (this.resolved) return;
    this.resolved = true;
    this.emit("passed", source, age);
    const done = () => {
      var _a2;
      (_a2 = this.wrap) == null ? void 0 : _a2.remove();
      if (this.wrap) this.ctx.unblockChrome();
      this.wrap = null;
      for (const cb of this.callbacks.splice(0)) cb();
    };
    if (source !== "input" || this.reduced || !this.wrap) return done();
    this.wrap.dataset.state = "passed";
    const h = (_a = this.card) == null ? void 0 : _a.querySelector(".hp-age-title");
    if (h) h.textContent = this.ctx.i18n.ageGatePassed;
    setTimeout(done, OUT_MS);
  }
  /** Perde hemen kurulur: video karesi / poster kart gelmeden görünmesin. */
  mount() {
    const t = this.ctx.i18n;
    const wrap = document.createElement("div");
    wrap.className = "hp-age";
    wrap.setAttribute("part", "age-gate");
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", this.options.title || t.ageGateTitle(this.minAge));
    const img = this.options.image;
    if (img && isSafeUrl(img)) {
      const bg = document.createElement("img");
      bg.className = "hp-age-bg";
      bg.src = img;
      bg.alt = "";
      wrap.appendChild(bg);
    }
    const aurora = document.createElement("div");
    aurora.className = "hp-age-aurora";
    wrap.appendChild(aurora);
    for (const ev of ["pointerdown", "click", "dblclick", "keydown"]) wrap.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.overlayContainerEl.appendChild(wrap);
    makeModal(wrap);
    this.wrap = wrap;
    this.ctx.blockChrome();
    if (!this.ctx.videoEl.paused) this.ctx.videoEl.pause();
  }
  showForm() {
    this.render("form");
    this.emit("shown");
  }
  render(view) {
    var _a, _b;
    const wrap = this.wrap;
    if (!wrap) return;
    const t = this.ctx.i18n;
    const o = this.options;
    this.view = view;
    wrap.dataset.state = view;
    (_a = this.card) == null ? void 0 : _a.remove();
    const card = document.createElement("div");
    card.className = "hp-age-card";
    const badge = document.createElement("div");
    badge.className = "hp-age-badge";
    badge.innerHTML = `${RING}<span class="hp-age-num">${this.minAge}+</span>${CHECK}${LOCK}`;
    const h = document.createElement("h3");
    h.className = "hp-age-title";
    const p = document.createElement("p");
    p.className = "hp-age-text";
    card.append(badge, h, p);
    if (view === "denied") {
      h.textContent = t.ageGateDeniedTitle;
      p.textContent = t.ageGateDenied(this.minAge);
      if (o.retry) {
        const again = document.createElement("button");
        again.type = "button";
        again.className = "hp-age-submit secondary";
        again.textContent = t.ageGateRetry;
        again.addEventListener("click", () => {
          storageRemove(KEY, true);
          storageRemove(KEY);
          this.showForm();
        });
        card.appendChild(again);
      }
    } else {
      h.textContent = o.title || t.ageGateTitle(this.minAge);
      p.textContent = o.text || t.ageGateText;
      card.appendChild(this.form());
    }
    if (o.note) {
      const note = document.createElement("p");
      note.className = "hp-age-note";
      note.textContent = o.note;
      card.appendChild(note);
    }
    wrap.appendChild(card);
    this.card = card;
    const active = document.activeElement;
    if (!active || active === document.body || this.ctx.hostEl.contains(active))
      (_b = card.querySelector("input, button")) == null ? void 0 : _b.focus({ preventScroll: true });
  }
  form() {
    const t = this.ctx.i18n;
    const form = document.createElement("form");
    form.className = "hp-age-form";
    form.noValidate = true;
    const fields = document.createElement("div");
    fields.className = "hp-age-fields";
    const holders = t.ageGateFormat.split("/");
    const spec = [
      [t.ageGateDay, 2, "bday-day"],
      [t.ageGateMonth, 2, "bday-month"],
      [t.ageGateYear, 4, "bday-year"]
    ];
    const inputs = spec.map(([label, len, auto], i) => {
      const wrap = document.createElement("label");
      wrap.className = `hp-age-field${len === 4 ? " wide" : ""}`;
      wrap.style.setProperty("--i", String(i));
      const span = document.createElement("span");
      span.textContent = label;
      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "numeric";
      input.autocomplete = auto;
      input.maxLength = len;
      input.placeholder = holders[i] ?? "";
      input.setAttribute("aria-label", label);
      wrap.append(span, input);
      fields.appendChild(wrap);
      return input;
    });
    const error = document.createElement("p");
    error.className = "hp-age-error";
    error.setAttribute("role", "alert");
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "hp-age-submit";
    submit.innerHTML = '<span class="hp-age-spin" aria-hidden="true"></span>';
    submit.prepend(t.ageGateSubmit);
    inputs.forEach((input, i) => {
      input.addEventListener("input", () => {
        const parts = input.value.match(/\d+/g);
        if (parts && parts.length === 3) {
          const [a, b, c] = parts;
          const [d, m, y] = a.length === 4 ? [c, b, a] : [a, b, c];
          inputs[0].value = d.slice(0, 2);
          inputs[1].value = m.slice(0, 2);
          inputs[2].value = y.slice(0, 4);
          inputs[2].focus();
        } else input.value = input.value.replace(/\D/g, "").slice(0, input.maxLength);
        input.classList.toggle("filled", input.value.length > 0);
        error.textContent = "";
        form.removeAttribute("data-invalid");
        if (input.value.length === input.maxLength && i < 2) inputs[i + 1].focus();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && i > 0) inputs[i - 1].focus();
      });
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (this.busy) return;
      const [d, m, y] = inputs.map((x) => Number(x.value));
      const age = inputs[2].value.length === 4 ? ageFrom(y, m, d) : null;
      if (age === null) {
        error.textContent = t.ageGateInvalid;
        form.removeAttribute("data-invalid");
        void form.offsetWidth;
        form.dataset.invalid = "";
        return;
      }
      const result = {
        dateOfBirth: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
        age,
        ageGroup: ageGroupOf(age),
        passed: age >= this.minAge
      };
      void this.submit(result, form);
    });
    form.append(fields, error, submit);
    return form;
  }
  async submit(result, form) {
    let ok = result.passed;
    const cb = this.options.onSubmit;
    if (cb) {
      this.busy = true;
      form.dataset.busy = "";
      const r = await Promise.resolve().then(() => cb(result)).catch(() => void 0);
      this.busy = false;
      delete form.dataset.busy;
      if (r === false) ok = false;
    }
    if (!this.wrap) return;
    this.save(result.age, ok);
    if (ok) return this.finish("input", result.age);
    this.render("denied");
    this.emit("denied", "input", result.age);
  }
}
registerLocaleStrings(strings);
function installAgeGate(ctx, options) {
  return new AgeGate(ctx, options === true ? {} : options || {});
}
export {
  AgeGate,
  installAgeGate
};
