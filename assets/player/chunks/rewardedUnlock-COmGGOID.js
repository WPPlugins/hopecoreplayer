/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { e as storageGet, b as storageSet, L as LOCK_SVG, a as adoptStyle } from "./player-Fg5MUbEH.js";
import { m as makeModal } from "./modal-BfUWWpso.js";
const css = `/* ── Ödüllü reklam: kalite kilidi ─────────────────────────────────────────── */
.hp-lock {
    display: inline-block;
    vertical-align: -2px;
}
.hp-rw-button {
    position: absolute;
    top: 12px;
    left: 12px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border: 1px solid var(--hp-card-border, rgba(255, 255, 255, 0.22));
    border-radius: 999px;
    background: var(--hp-card-bg, rgba(12, 12, 16, 0.72));
    color: var(--hp-card-text, #fff);
    font: 600 12.5px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;
    box-shadow: var(--hp-card-shadow, 0 6px 18px -8px rgba(0, 0, 0, 0.7));
}
.hp-rw-button:hover {
    background: var(--hp-card-bg-hover, rgba(12, 12, 16, 0.88));
}
.hp-rw-button[hidden] {
    display: none;
}
.hp-rw-button .hp-lock {
    color: var(--hp-color-accent, #fff);
}
.hp-rw-dialog {
    position: absolute;
    inset: 0;
    z-index: 45;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    background: var(--hp-screen-scrim, rgba(0, 0, 0, 0.62));
    color: var(--hp-card-text, #fff);
    text-align: center;
    animation: hp-rw-fade 0.18s ease-out;
}
.hp-rw-card {
    width: min(360px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 18px 16px;
    border: 1px solid var(--hp-card-border, rgba(255, 255, 255, 0.14));
    border-radius: 14px;
    background: var(--hp-card-bg, rgba(20, 20, 26, 0.96));
    box-shadow: var(--hp-card-shadow, 0 20px 50px -20px rgba(0, 0, 0, 0.8));
}
.hp-rw-icon {
    display: inline-flex;
    padding: 9px;
    border-radius: 50%;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.08));
    color: var(--hp-color-accent, #fff);
}
.hp-rw-icon .hp-lock {
    width: 18px;
    height: 18px;
}
.hp-rw-title {
    margin-top: 10px;
    font-size: 15px;
    font-weight: 700;
}
.hp-rw-text {
    margin-top: 6px;
    font-size: 13px;
    line-height: 1.45;
    opacity: 0.82;
}
.hp-rw-actions {
    display: flex;
    gap: 8px;
    justify-content: center;
    margin-top: 14px;
}
.hp-rw-actions:empty {
    display: none;
}
.hp-rw-btn {
    padding: 8px 14px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 999px;
    background: transparent;
    color: var(--hp-card-text, #fff);
    font: 600 13px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
}
.hp-rw-btn-primary {
    border-color: transparent;
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #0a0a0a);
}
.hp-rw-spinner {
    width: 22px;
    height: 22px;
    margin: 4px auto 0;
    border: 2px solid rgba(255, 255, 255, 0.25);
    border-top-color: #fff;
    border-radius: 50%;
    animation: hp-rw-spin 0.8s linear infinite;
}
.hp-rw-toast {
    position: absolute;
    top: 12px;
    left: 50%;
    z-index: 45;
    transform: translateX(-50%);
    padding: 8px 14px;
    border-radius: 999px;
    background: var(--hp-card-bg, rgba(12, 12, 16, 0.85));
    color: var(--hp-card-text, #fff);
    font: 600 13px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    pointer-events: none;
    animation: hp-rw-fade 0.2s ease-out;
}
@keyframes hp-rw-fade {
    from {
        opacity: 0;
    }
}
@keyframes hp-rw-spin {
    to {
        transform: rotate(360deg);
    }
}
.hp-settings-panel [data-locked],
.hp-chip-panel [data-locked] {
    opacity: 0.85;
}

@media (prefers-reduced-motion: reduce) {
    .hp-rw-dialog,
    .hp-rw-toast {
        animation: none;
    }
}
/* Dokunmatikte "Sesi aç" rozeti de sol üstte — görünürken ödül butonu altına kayar. */
@media (hover: none) and (pointer: coarse) {
    .video-area:has(.hp-unmute-badge[data-visible]) .hp-rw-button {
        top: 52px;
    }
}
/* Küçük player'da onay penceresi sıkı: ikon yok, boşluklar ve yazılar küçük. */
.video-area[data-compact] .hp-rw-icon {
    display: none;
}
.video-area[data-compact] .hp-rw-card {
    padding: 12px 14px;
}
.video-area[data-compact] .hp-rw-title {
    margin-top: 0;
    font-size: 14px;
}
.video-area[data-compact] .hp-rw-text {
    font-size: 12px;
    line-height: 1.4;
}
.video-area[data-compact] .hp-rw-actions {
    margin-top: 10px;
}
`;
const GPT_SRC = "https://securepubads.g.doubleclick.net/tag/js/gpt.js";
let gptLoading = null;
function loadGpt() {
  var _a;
  const w = window;
  w.googletag ?? (w.googletag = { cmd: [] });
  (_a = w.googletag).cmd ?? (_a.cmd = []);
  if (w.googletag.apiReady || document.querySelector('script[src*="/tag/js/gpt.js"]')) return Promise.resolve();
  gptLoading ?? (gptLoading = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.async = true;
    s.src = GPT_SRC;
    s.onload = () => resolve();
    s.onerror = () => {
      gptLoading = null;
      s.remove();
      reject(new Error("gpt.js could not be loaded (ad blocker / network / certificate)"));
    };
    document.head.appendChild(s);
  }));
  return gptLoading;
}
function showGptRewarded(adUnitPath, timeoutMs, signal) {
  return new Promise((resolve) => {
    let done = false;
    let granted = false;
    let videoCompleted = false;
    let slot = null;
    let googletag = null;
    const listeners = [];
    const finish = (result) => {
      var _a;
      if (done) return;
      done = true;
      clearTimeout(timer);
      signal == null ? void 0 : signal.removeEventListener("abort", onAbort);
      if (googletag) {
        const pubads = googletag.pubads();
        for (const [type, fn] of listeners) (_a = pubads.removeEventListener) == null ? void 0 : _a.call(pubads, type, fn);
        if (slot) {
          try {
            googletag.destroySlots([slot]);
          } catch {
          }
        }
      }
      resolve(result);
    };
    const onAbort = () => finish("closed");
    const timer = setTimeout(() => finish("nofill"), timeoutMs);
    if (signal == null ? void 0 : signal.aborted) {
      finish("closed");
      return;
    }
    signal == null ? void 0 : signal.addEventListener("abort", onAbort);
    loadGpt().then(() => {
      if (done) return;
      const gt = window.googletag;
      gt.cmd.push(() => {
        if (done) return;
        googletag = gt;
        slot = gt.defineOutOfPageSlot(adUnitPath, gt.enums.OutOfPageFormat.REWARDED);
        if (!slot) {
          finish("nofill");
          return;
        }
        slot.addService(gt.pubads());
        const pubads = gt.pubads();
        const on = (type, fn) => {
          listeners.push([type, fn]);
          pubads.addEventListener(type, fn);
        };
        on("rewardedSlotReady", (e) => {
          var _a;
          if (e.slot !== slot || done) return;
          clearTimeout(timer);
          signal == null ? void 0 : signal.removeEventListener("abort", onAbort);
          (_a = e.makeRewardedVisible) == null ? void 0 : _a.call(e);
        });
        on("rewardedSlotGranted", (e) => {
          if (e.slot !== slot) return;
          granted = true;
          if (videoCompleted) finish("granted");
        });
        on("rewardedSlotVideoCompleted", (e) => {
          if (e.slot !== slot) return;
          videoCompleted = true;
          if (granted) finish("granted");
        });
        on("rewardedSlotClosed", (e) => {
          if (e.slot === slot) finish(granted ? "granted" : "closed");
        });
        on("slotRenderEnded", (e) => {
          if (e.slot === slot && e.isEmpty) finish("nofill");
        });
        gt.enableServices();
        gt.display(slot);
      });
    }).catch(() => finish("nofill"));
  });
}
const DEFAULT_MAX_FREE_HEIGHT = 480;
const DEFAULT_STORAGE_KEY = "hope-rewarded-unlock";
const DEFAULT_GPT_TIMEOUT_MS = 8e3;
const TOAST_MS = 2600;
let dialogSeq = 0;
class RewardedUnlock {
  constructor(ctx, options) {
    __publicField(this, "options");
    __publicField(this, "button");
    __publicField(this, "dialog", null);
    __publicField(this, "toast", null);
    __publicField(this, "toastTimer", null);
    __publicField(this, "phase", "idle");
    /** 'video' modunda kilidin açık olduğu içerik (kaynak listesi — kalite dosyası değil). */
    __publicField(this, "videoUnlockedKey", null);
    __publicField(this, "lastKey", "");
    /** Kaynak değişti: 'video' modunda kilit yeniden kapanır; süreli kilit dolduysa menüler güncellenir. */
    __publicField(this, "onSourceChange", () => {
      const key = this.ctx.contentKey();
      if (key === this.lastKey) return;
      this.lastKey = key;
      this.onQualitiesChanged();
    });
    __publicField(this, "resumeAfterDialog", false);
    /** Reklam hazırlanırken "Vazgeç" — sağlayıcıya iletilir (GPT slotu temizlenir). */
    __publicField(this, "abort", null);
    __publicField(this, "life", new AbortController());
    this.ctx = ctx;
    this.options = options;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hp-rw-button";
    btn.setAttribute("part", "rewarded-button");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.requestUnlock();
    });
    btn.addEventListener("pointerdown", (e) => e.stopPropagation());
    ctx.chromeEl.appendChild(btn);
    this.button = btn;
    ctx.videoEl.addEventListener("loadstart", this.onSourceChange, { signal: this.life.signal });
    this.refreshLabels();
    this.onQualitiesChanged();
  }
  update(options) {
    const before = this.unlocked;
    this.options = options;
    if (before !== this.unlocked) this.ctx.onLockChange(false);
    this.onQualitiesChanged();
  }
  // ── Kilit durumu ────────────────────────────────────────────────────
  get maxFreeHeight() {
    const h = this.options.maxFreeHeight;
    return typeof h === "number" && h > 0 ? h : DEFAULT_MAX_FREE_HEIGHT;
  }
  get storageKey() {
    return this.options.storageKey || DEFAULT_STORAGE_KEY;
  }
  get unlockFor() {
    const u = this.options.unlockFor;
    return typeof u === "number" && u > 0 ? u : u === "video" ? "video" : "session";
  }
  get unlocked() {
    const mode = this.unlockFor;
    if (mode === "video") return !!this.videoUnlockedKey && this.videoUnlockedKey === this.ctx.contentKey();
    try {
      if (mode === "session") return storageGet(this.storageKey, true) === "1";
      const until = Number(storageGet(this.storageKey));
      return Number.isFinite(until) && until > Date.now();
    } catch {
      return false;
    }
  }
  grant() {
    const mode = this.unlockFor;
    if (mode === "video") this.videoUnlockedKey = this.ctx.contentKey();
    try {
      if (mode === "session") storageSet(this.storageKey, "1", true);
      else if (typeof mode === "number") storageSet(this.storageKey, String(Date.now() + mode * 6e4));
    } catch {
      this.videoUnlockedKey = this.ctx.contentKey();
    }
  }
  /** Player için: bu yükseklikteki kalite kilitli mi? */
  isLocked(height) {
    if (this.unlocked) return false;
    return height !== null && height > this.maxFreeHeight;
  }
  /** Player kalite listesi değişince çağırır: buton yalnızca kilitli kalite varken görünür. */
  onQualitiesChanged() {
    const label = this.ctx.lockedQualityLabel();
    const show = this.options.button !== false && !!label && !this.unlocked;
    this.button.hidden = !show;
    if (!show) return;
    const text = this.fill(this.ctx.i18n.rewardedButton, label);
    this.button.innerHTML = `${LOCK_SVG}<span>${escapeHtml(text)}</span>`;
    this.button.setAttribute("aria-label", text);
  }
  // ── Akış ────────────────────────────────────────────────────────────
  /** Kilitli kaliteye ya da butona dokunuldu: onay penceresi. */
  requestUnlock() {
    if (this.unlocked || this.phase !== "idle") return;
    const label = this.ctx.lockedQualityLabel() ?? "HD";
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:rewardedprompt", { detail: { quality: label } }));
    this.showDialog("prompt", label);
  }
  async watch(label) {
    const v = this.ctx.videoEl;
    const wasPlaying = !v.paused;
    v.pause();
    this.ctx.exitFullscreen();
    this.abort = new AbortController();
    const signal = this.abort.signal;
    this.showDialog("loading", label);
    let result;
    try {
      result = await this.runProvider(signal);
    } catch (err) {
      this.ctx.log({ message: `Rewarded ad failed: ${String(err)}` });
      result = "nofill";
    }
    this.abort = null;
    if (signal.aborted) {
      this.closeDialog();
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:rewardedclosed", { detail: { granted: false, cancelled: true } }));
      if (wasPlaying) this.ctx.play();
      return;
    }
    let noAd = false;
    if (result === "nofill" && this.options.grantOnNoFill !== false) {
      this.ctx.log({ message: "Rewarded ad: no ad available (no fill / error / timeout) — unlocked anyway (grantOnNoFill)" });
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:rewardednofill", { detail: { granted: true } }));
      result = "granted";
      noAd = true;
    }
    if (result === "granted") {
      this.grant();
      this.closeDialog();
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:rewardedgranted", { detail: { quality: label, noAd } }));
      this.ctx.onLockChange(true);
      this.onQualitiesChanged();
      this.showToast(this.fill(noAd ? this.ctx.i18n.rewardedUnlockedNoAd : this.ctx.i18n.rewardedUnlocked, label));
      if (wasPlaying) this.ctx.play();
      return;
    }
    if (result === "nofill") {
      this.ctx.log({ message: "Rewarded ad: no ad available (no fill / unsupported page / timeout)" });
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:rewardednofill", { detail: { granted: false } }));
      this.showDialog("nofill", label);
      this.resumeAfterDialog = wasPlaying;
      return;
    }
    this.closeDialog();
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:rewardedclosed", { detail: { granted: false } }));
    if (wasPlaying) this.ctx.play();
  }
  async runProvider(signal) {
    const p = this.options.provider;
    if ((p == null ? void 0 : p.type) === "gpt") return showGptRewarded(p.adUnitPath, p.timeoutMs ?? DEFAULT_GPT_TIMEOUT_MS, signal);
    if ((p == null ? void 0 : p.type) === "custom") {
      const aborted = new Promise((resolve) => signal.addEventListener("abort", () => resolve("closed"), { once: true }));
      const r = await Promise.race([p.show({ signal }), aborted]);
      return r === true ? "granted" : r === false ? "closed" : r;
    }
    throw new Error("rewardedUnlock.provider is missing");
  }
  // ── Arayüz ─────────────────────────────────────────────────────────
  fill(template, quality) {
    const mode = this.unlockFor;
    const i = this.ctx.i18n;
    const duration = mode === "video" ? i.rewardedForVideo : mode === "session" ? i.rewardedForSession : i.rewardedForMinutes.replace("{n}", String(mode));
    return template.replace("{quality}", quality).replace("{duration}", duration);
  }
  showDialog(phase, label) {
    this.phase = phase;
    const i = this.ctx.i18n;
    if (!this.dialog) {
      const d2 = document.createElement("div");
      d2.className = "hp-rw-dialog";
      d2.setAttribute("part", "rewarded-dialog");
      d2.setAttribute("role", "dialog");
      d2.setAttribute("aria-modal", "true");
      for (const t of ["click", "pointerdown", "dblclick"]) d2.addEventListener(t, (e) => e.stopPropagation());
      d2.addEventListener("keydown", (e) => {
        var _a;
        e.stopPropagation();
        if (e.key !== "Escape") return;
        if (this.phase === "loading") (_a = this.abort) == null ? void 0 : _a.abort();
        else this.dismiss();
      });
      this.ctx.overlayEl.appendChild(d2);
      makeModal(d2);
      this.dialog = d2;
    }
    const d = this.dialog;
    d.setAttribute("data-phase", phase);
    d.innerHTML = "";
    const card = document.createElement("div");
    card.className = "hp-rw-card";
    const icon = document.createElement("div");
    icon.className = "hp-rw-icon";
    icon.innerHTML = LOCK_SVG;
    const title = document.createElement("div");
    title.className = "hp-rw-title";
    title.id = `hp-rw-title-${++dialogSeq}`;
    d.setAttribute("aria-labelledby", title.id);
    const text = document.createElement("div");
    text.className = "hp-rw-text";
    const actions = document.createElement("div");
    actions.className = "hp-rw-actions";
    card.append(icon, title, text, actions);
    d.appendChild(card);
    const button = (labelText, primary, onClick) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = primary ? "hp-rw-btn hp-rw-btn-primary" : "hp-rw-btn";
      b.textContent = labelText;
      b.addEventListener("click", onClick);
      actions.appendChild(b);
      return b;
    };
    if (phase === "prompt") {
      title.textContent = this.fill(i.rewardedTitle, label);
      text.textContent = this.fill(i.rewardedBody, label);
      button(i.rewardedDecline, false, () => this.dismiss());
      button(i.rewardedWatch, true, () => void this.watch(label)).focus();
    } else if (phase === "loading") {
      title.textContent = i.rewardedLoading;
      const spin = document.createElement("div");
      spin.className = "hp-rw-spinner";
      text.appendChild(spin);
      button(i.rewardedDecline, false, () => {
        var _a;
        return (_a = this.abort) == null ? void 0 : _a.abort();
      });
    } else {
      title.textContent = this.fill(i.rewardedTitle, label);
      text.textContent = i.rewardedNoFill;
      button(i.rewardedOk, true, () => this.dismiss()).focus();
    }
  }
  dismiss() {
    const wasNoFill = this.phase === "nofill";
    this.closeDialog();
    if (!wasNoFill) this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:rewardedclosed", { detail: { granted: false, declined: true } }));
    if (this.resumeAfterDialog) this.ctx.play();
    this.resumeAfterDialog = false;
  }
  closeDialog() {
    var _a;
    this.phase = "idle";
    (_a = this.dialog) == null ? void 0 : _a.remove();
    this.dialog = null;
  }
  showToast(message) {
    var _a;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    (_a = this.toast) == null ? void 0 : _a.remove();
    const t = document.createElement("div");
    t.className = "hp-rw-toast";
    t.setAttribute("part", "rewarded-toast");
    t.setAttribute("role", "status");
    t.textContent = message;
    this.ctx.overlayEl.appendChild(t);
    this.toast = t;
    this.toastTimer = setTimeout(() => {
      var _a2;
      (_a2 = this.toast) == null ? void 0 : _a2.remove();
      this.toast = null;
    }, TOAST_MS);
  }
  refreshLabels() {
    this.onQualitiesChanged();
  }
  destroy() {
    var _a, _b;
    (_a = this.abort) == null ? void 0 : _a.abort();
    this.life.abort();
    if (this.toastTimer) clearTimeout(this.toastTimer);
    (_b = this.toast) == null ? void 0 : _b.remove();
    this.closeDialog();
    this.button.remove();
  }
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function installRewardedUnlock(ctx, options) {
  adoptStyle(ctx.videoEl, "rewarded", css);
  return new RewardedUnlock(ctx, options);
}
export {
  RewardedUnlock,
  installRewardedUnlock
};
