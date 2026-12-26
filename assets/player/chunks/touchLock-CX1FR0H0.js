/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const css = `/* Dokunma kilidi: tüm alanı kaplayan görünmez katman; dokununca kilit rozeti belirir. */
.hp-touch-lock {
    position: absolute;
    inset: 0;
    z-index: 70;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
}
.hp-touch-lock-badge {
    position: absolute;
    left: 50%;
    bottom: 16px;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: calc(100% - 24px);
    padding: 8px 14px 8px 10px;
    border-radius: 999px;
    border: 0;
    background: rgba(0, 0, 0, 0.62);
    color: #fff;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.2s;
    overflow: hidden;
    -webkit-tap-highlight-color: transparent;
}
.hp-touch-lock-badge > * {
    position: relative;
}
.hp-touch-lock-badge svg {
    flex: none;
    width: 18px;
    height: 18px;
}
.hp-touch-lock-badge span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.hp-touch-lock[data-hint] .hp-touch-lock-badge,
.hp-touch-lock-badge:focus-visible {
    opacity: 1;
}
/* Basılı tutarken soldan dolan ilerleme. */
.hp-touch-lock-badge::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.22);
    transform: scaleX(0);
    transform-origin: left;
}
.hp-touch-lock-badge[data-holding]::before {
    transform: scaleX(1);
    transition: transform var(--hp-hold, 800ms) linear;
}
.hp-touch-lock-badge:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
    .hp-touch-lock-badge {
        transition: none;
    }
}
`;
registerLocaleStrings({
  tr: { touchLock: "Ekranı kilitle", touchLocked: "Ekran kilitli — açmak için basılı tutun", touchUnlock: "Kilidi aç" },
  en: { touchLock: "Lock screen", touchLocked: "Screen locked — press and hold to unlock", touchUnlock: "Unlock" }
});
const LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z"/></svg>';
const KEY = "touch-lock";
const HINT_MS = 2500;
const SWALLOW = ["pointerdown", "pointerup", "click", "dblclick", "contextmenu", "touchstart", "touchend", "wheel"];
class TouchLock {
  constructor(ctx, options) {
    __publicField(this, "layer", null);
    __publicField(this, "hintTimer", null);
    __publicField(this, "holdTimer", null);
    __publicField(this, "holdMs", 800);
    __publicField(this, "swallow", (e) => {
      e.stopPropagation();
      if (e.cancelable && e.type !== "pointerdown" && e.type !== "touchstart") e.preventDefault();
    });
    /** Dokununca rozet bir süre görünür. */
    __publicField(this, "hint", () => {
      const l = this.layer;
      if (!l) return;
      l.setAttribute("data-hint", "");
      if (this.hintTimer) clearTimeout(this.hintTimer);
      this.hintTimer = setTimeout(() => {
        if (!l.querySelector("[data-holding]")) l.removeAttribute("data-hint");
      }, HINT_MS);
    });
    __publicField(this, "holdStart", (e) => {
      var _a;
      const badge = e.currentTarget;
      (_a = badge.setPointerCapture) == null ? void 0 : _a.call(badge, e.pointerId);
      badge.setAttribute("data-holding", "");
      if (this.holdTimer) clearTimeout(this.holdTimer);
      this.holdTimer = setTimeout(() => this.unlock(), this.holdMs);
    });
    __publicField(this, "holdEnd", (e) => {
      e.currentTarget.removeAttribute("data-holding");
      if (this.holdTimer) clearTimeout(this.holdTimer);
      this.holdTimer = null;
      this.hint();
    });
    this.ctx = ctx;
    adoptStyle(ctx.overlayEl, "touch-lock", css);
    this.setOptions(options);
    this.register();
  }
  setOptions(o) {
    this.holdMs = typeof o.holdMs === "number" && o.holdMs >= 0 ? Math.min(5e3, o.holdMs) : 800;
  }
  get locked() {
    return !!this.layer;
  }
  register() {
    this.ctx.registerToggle({
      key: KEY,
      label: this.ctx.i18n.touchLock,
      getValueLabel: () => "",
      onToggle: () => {
        this.ctx.closeMenu();
        this.lock();
      }
    });
  }
  lock() {
    if (this.layer) return;
    const t = this.ctx.i18n;
    const layer = document.createElement("div");
    layer.className = "hp-touch-lock";
    layer.setAttribute("part", "touch-lock");
    const badge = document.createElement("button");
    badge.type = "button";
    badge.className = "hp-touch-lock-badge";
    badge.setAttribute("aria-label", t.touchUnlock);
    badge.style.setProperty("--hp-hold", `${this.holdMs}ms`);
    badge.innerHTML = LOCK_ICON;
    const text = document.createElement("span");
    text.textContent = t.touchLocked;
    badge.appendChild(text);
    layer.appendChild(badge);
    for (const type of SWALLOW) layer.addEventListener(type, this.swallow, { passive: false });
    layer.addEventListener("pointerdown", this.hint);
    badge.addEventListener("pointerdown", this.holdStart);
    for (const type of ["pointerup", "pointercancel", "pointerleave"]) badge.addEventListener(type, this.holdEnd);
    badge.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        this.unlock();
      }
    });
    this.ctx.overlayEl.appendChild(layer);
    this.layer = layer;
    this.ctx.blockChrome();
    this.hint();
    this.emit();
  }
  unlock() {
    if (!this.layer) return;
    this.layer.remove();
    this.layer = null;
    if (this.hintTimer) clearTimeout(this.hintTimer);
    if (this.holdTimer) clearTimeout(this.holdTimer);
    this.ctx.unblockChrome();
    this.emit();
  }
  emit() {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:touchlock", { detail: { locked: this.locked } }));
  }
  refreshLabels() {
    this.register();
  }
  destroy() {
    this.unlock();
    this.ctx.unregisterToggle(KEY);
  }
}
function installTouchLock(ctx, options) {
  return new TouchLock(ctx, options);
}
export {
  TouchLock,
  installTouchLock
};
