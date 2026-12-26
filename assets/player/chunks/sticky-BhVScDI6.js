/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { i as isScrubbing } from "./scrub-COgEm0Sa.js";
import { e as storageGet, a as adoptStyle, b as storageSet } from "./player-Fg5MUbEH.js";
const css = `/* Sticky dock: sürükle-bırak (köşeye oturur) ve köşeden boyutlandırma. Ana CSS'teki :host([data-sticky]) kurallarını ezer. */
:host([data-sticky][data-sticky-w]) {
    width: min(var(--hp-sticky-w), calc(100vw - 32px)) !important;
}
:host([data-sticky][data-sticky-draggable]) {
    /* Mini player'a dokunup sürüklerken sayfa kaymasın. */
    touch-action: none;
    cursor: grab;
}
:host([data-sticky][data-sticky-drag]) {
    left: var(--hp-sticky-x) !important;
    top: var(--hp-sticky-y) !important;
    right: auto !important;
    bottom: auto !important;
    cursor: grabbing;
    user-select: none;
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.55);
}
:host([data-sticky-resizing]) {
    user-select: none;
}
/* Köşe tutamacı yalnızca sticky iken; ekrana yapışık köşede yok. */
.hp-sticky-resize {
    display: none;
    position: absolute;
    z-index: 40;
    width: 18px;
    height: 18px;
    touch-action: none;
}
:host([data-sticky]) .hp-sticky-resize {
    display: block;
}
:host([data-sticky-corner='tl']) .hp-sticky-resize[data-c='tl'],
:host([data-sticky-corner='tr']) .hp-sticky-resize[data-c='tr'],
:host([data-sticky-corner='bl']) .hp-sticky-resize[data-c='bl'],
:host([data-sticky-corner='br']) .hp-sticky-resize[data-c='br'],
:host([data-sticky-drag]) .hp-sticky-resize {
    display: none !important;
}
.hp-sticky-resize[data-c='tl'] { top: 0; left: 0; cursor: nwse-resize; }
.hp-sticky-resize[data-c='br'] { bottom: 0; right: 0; cursor: nwse-resize; }
.hp-sticky-resize[data-c='tr'] { top: 0; right: 0; cursor: nesw-resize; }
.hp-sticky-resize[data-c='bl'] { bottom: 0; left: 0; cursor: nesw-resize; }
/* Köşede ince L işareti — üzerine gelince belirir. */
.hp-sticky-resize::after {
    content: '';
    position: absolute;
    inset: 4px;
    border: 0 solid rgba(255, 255, 255, 0.85);
    opacity: 0;
    transition: opacity 0.15s;
}
.hp-sticky-resize[data-c='tl']::after { border-top-width: 2px; border-left-width: 2px; border-top-left-radius: 4px; }
.hp-sticky-resize[data-c='tr']::after { border-top-width: 2px; border-right-width: 2px; border-top-right-radius: 4px; }
.hp-sticky-resize[data-c='bl']::after { border-bottom-width: 2px; border-left-width: 2px; border-bottom-left-radius: 4px; }
.hp-sticky-resize[data-c='br']::after { border-bottom-width: 2px; border-right-width: 2px; border-bottom-right-radius: 4px; }
:host(:hover) .hp-sticky-resize::after,
:host([data-sticky-resizing]) .hp-sticky-resize::after {
    opacity: 1;
}
/* Kapat butonu sol üstte, tutamacın içinde: sağ üstteki ayarlar / PiP butonlarının üstüne binmez. */
:host([data-sticky-resizable]) [part='sticky-close-button'] {
    top: 14px;
    left: 14px;
    right: auto;
}
@media (pointer: coarse) {
    .hp-sticky-resize {
        width: 28px;
        height: 28px;
    }
}
@media (prefers-reduced-motion: reduce) {
    .hp-sticky-resize::after {
        transition: none;
    }
}
`;
const CORNER_KEY = "hope_sticky_corner";
const WIDTH_KEY = "hope_sticky_width";
const MARGIN = 16;
const DRAG_PX = 6;
const CORNERS = ["tl", "tr", "bl", "br"];
const INTERACTIVE = 'button, a, input, select, textarea, [role="slider"], [role="menu"], [role="menuitem"], [role="dialog"], .hp-seekbar, .hp-sticky-resize';
const SURFACE = '[part="center-play-button"]';
function savedDock() {
  const c = storageGet(CORNER_KEY);
  const w = Number(storageGet(WIDTH_KEY));
  return { corner: c && CORNERS.includes(c) ? c : void 0, width: w > 0 ? w : void 0 };
}
function enableDock(host, mount, dock, o) {
  adoptStyle(mount, "sticky-dock", css);
  const off = [];
  const ac = new AbortController();
  const on = (el, type, fn, opt) => {
    el.addEventListener(type, fn, { ...opt, signal: ac.signal });
  };
  const save = (key, value) => {
    if (o.remember) storageSet(key, value);
  };
  const clampW = (w) => Math.round(Math.max(o.minWidth, Math.min(o.maxWidth, innerWidth - 2 * MARGIN, w)));
  const setWidth = (w) => {
    host.style.setProperty("--hp-sticky-w", `${clampW(w)}px`);
    host.setAttribute("data-sticky-w", "");
  };
  if (dock.width) setWidth(dock.width);
  if (o.draggable) {
    host.setAttribute("data-sticky-draggable", "");
    let start = null;
    let dragging = false;
    let tracking = null;
    const track = (add) => {
      tracking == null ? void 0 : tracking.abort();
      tracking = add ? new AbortController() : null;
      if (!tracking) return;
      const signal = tracking.signal;
      addEventListener("pointermove", move, { signal });
      addEventListener("pointerup", end, { signal });
      addEventListener("pointercancel", end, { signal });
    };
    on(host, "pointerdown", (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      if (e.composedPath().some((n) => n instanceof Element && n.matches(INTERACTIVE) && !n.matches(SURFACE))) return;
      const r = host.getBoundingClientRect();
      start = { x: e.clientX, y: e.clientY, left: r.left, top: r.top, id: e.pointerId };
      dragging = false;
      track(true);
    });
    off.push(() => track(false));
    const move = (e) => {
      var _a;
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (!dragging) {
        if (Math.hypot(dx, dy) < DRAG_PX) return;
        dragging = true;
        (_a = host.setPointerCapture) == null ? void 0 : _a.call(host, e.pointerId);
        host.setAttribute("data-sticky-drag", "");
      }
      const r = host.getBoundingClientRect();
      const x = Math.max(0, Math.min(innerWidth - r.width, start.left + dx));
      const y = Math.max(0, Math.min(innerHeight - r.height, start.top + dy));
      host.style.setProperty("--hp-sticky-x", `${x}px`);
      host.style.setProperty("--hp-sticky-y", `${y}px`);
    };
    const end = (e) => {
      if (!start || e.pointerId !== start.id) return;
      start = null;
      track(false);
      if (!dragging) return;
      dragging = false;
      const from = host.getBoundingClientRect();
      const c = `${from.top + from.height / 2 < innerHeight / 2 ? "t" : "b"}${from.left + from.width / 2 < innerWidth / 2 ? "l" : "r"}`;
      host.removeAttribute("data-sticky-drag");
      dock.setCorner(c);
      save(CORNER_KEY, c);
      const to = host.getBoundingClientRect();
      const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced && typeof host.animate === "function") {
        host.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
      }
      const swallow = (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      host.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => host.removeEventListener("click", swallow, { capture: true }), 0);
    };
  }
  if (o.resizable) {
    host.setAttribute("data-sticky-resizable", "");
    for (const c of CORNERS) {
      const h = document.createElement("div");
      h.className = "hp-sticky-resize";
      h.setAttribute("data-c", c);
      h.setAttribute("aria-hidden", "true");
      mount.appendChild(h);
      off.push(() => h.remove());
      let id = null;
      let from = { x: 0, y: 0, w: 0, ratio: 16 / 9 };
      on(h, "pointerdown", (e) => {
        var _a;
        if (e.button !== 0) return;
        e.stopPropagation();
        e.preventDefault();
        id = e.pointerId;
        (_a = h.setPointerCapture) == null ? void 0 : _a.call(h, e.pointerId);
        const r = host.getBoundingClientRect();
        from = { x: e.clientX, y: e.clientY, w: r.width, ratio: r.width / r.height || 16 / 9 };
        host.setAttribute("data-sticky-resizing", "");
      });
      on(h, "pointermove", (e) => {
        if (id !== e.pointerId) return;
        if (e.clientX < 0 || e.clientY < 0 || e.clientX > innerWidth || e.clientY > innerHeight) return;
        const anchor = dock.corner();
        const sx = anchor.endsWith("r") ? -1 : 1;
        const sy = anchor.startsWith("b") ? -1 : 1;
        const dx = (e.clientX - from.x) * sx;
        const dy = (e.clientY - from.y) * sy * from.ratio;
        setWidth(from.w + (Math.abs(dx) >= Math.abs(dy) ? dx : dy));
      });
      const stop = (e) => {
        if (id !== e.pointerId) return;
        id = null;
        host.removeAttribute("data-sticky-resizing");
        const w = Math.round(host.getBoundingClientRect().width);
        dock.setWidth(w);
        save(WIDTH_KEY, String(w));
      };
      on(h, "pointerup", stop);
      on(h, "pointercancel", stop);
      on(h, "click", (e) => e.stopPropagation());
    }
  }
  return () => {
    ac.abort();
    for (const f of off) f();
    for (const a of ["data-sticky-draggable", "data-sticky-resizable", "data-sticky-drag", "data-sticky-resizing", "data-sticky-w"]) host.removeAttribute(a);
    for (const p of ["--hp-sticky-w", "--hp-sticky-x", "--hp-sticky-y"]) host.style.removeProperty(p);
  };
}
const DURATION_MS = 320;
const EASING = "cubic-bezier(.2,.8,.2,1)";
const inView = (r) => r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
const running = /* @__PURE__ */ new WeakMap();
function flyFrom(el, from) {
  const cur = running.get(el);
  if (cur) {
    running.delete(el);
    cur.restore();
    cur.anim.cancel();
  }
  if (typeof el.animate !== "function") return;
  if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const to = el.getBoundingClientRect();
  if (!inView(to)) return;
  const frames = inView(from) ? [
    { transformOrigin: "0 0", translate: `${from.left - to.left}px ${from.top - to.top}px`, scale: `${from.width / to.width} ${from.height / to.height}` },
    { transformOrigin: "0 0", translate: "0 0", scale: "1" }
  ] : (
    // Eski yer çoktan ekran dışında (hızlı kaydırma): ekranı boydan boya geçmesin, yerinde süzülerek belirir.
    [
      { opacity: 0, translate: "0 16px" },
      { opacity: 1, translate: "0 0" }
    ]
  );
  const s = el.style;
  const prev = [s.position, s.zIndex];
  if (getComputedStyle(el).position === "static") s.position = "relative";
  if (!s.zIndex) s.zIndex = "2147483000";
  const anim = el.animate(frames, { duration: DURATION_MS, easing: EASING });
  const restore = () => {
    [s.position, s.zIndex] = prev;
  };
  running.set(el, { anim, restore });
  anim.addEventListener("finish", () => {
    var _a;
    if (((_a = running.get(el)) == null ? void 0 : _a.anim) !== anim) return;
    running.delete(el);
    restore();
  });
}
const GESTURE_WINDOW_MS = 1200;
const USER_PAUSED_MAX_MS = 3e4;
const PROGRAMMATIC_PAUSE_MS = 800;
const BLOCK_RESUME_MS = 1200;
const STORAGE_KEY = "hope_sticky_dismissed_until";
const STORAGE_KEY_FOREVER = "hope_sticky_dismissed_forever";
class StickyManagerImpl {
  constructor() {
    __publicField(this, "items", /* @__PURE__ */ new Map());
    __publicField(this, "activeKey", null);
    __publicField(this, "observer", null);
    __publicField(this, "lastUserGestureAt", 0);
    __publicField(this, "lastGestureType", null);
    __publicField(this, "gestureListenersAttached", false);
    __publicField(this, "dismissedUntil", 0);
    __publicField(this, "dismissedForever", false);
    __publicField(this, "dismissLoaded", false);
    /** İzleyicinin sürükleyip seçtiği köşe ve boyut (sayfa boyunca; rememberPosition ile kalıcı). */
    __publicField(this, "dockCorner", null);
    __publicField(this, "dockWidth");
    __publicField(this, "dockLoaded", false);
  }
  register(ctx, options) {
    var _a;
    this.ensureGestureListeners();
    this.loadDismissState();
    const resolved = {
      enabled: options.enabled ?? true,
      corner: options.corner ?? "br",
      requirePlaying: options.requirePlaying ?? true,
      closeOnEnd: options.closeOnEnd ?? true,
      minPlayMs: options.minPlayMs ?? 800,
      onlyOneSticky: options.onlyOneSticky ?? true,
      closeActiveStickyOnAnotherPlay: options.closeActiveStickyOnAnotherPlay ?? true,
      userGestureWindowMs: options.userGestureWindowMs ?? GESTURE_WINDOW_MS,
      adCanTriggerSticky: options.adCanTriggerSticky ?? "preroll-only",
      dismissMode: options.dismissMode ?? "cooldown",
      cooldownMinutes: options.cooldownMinutes ?? 5,
      storage: options.storage ?? "local",
      closeButton: options.closeButton ?? true,
      draggable: options.draggable ?? true,
      resizable: options.resizable ?? true,
      minWidth: options.minWidth ?? 200,
      maxWidth: options.maxWidth ?? 640,
      rememberPosition: options.rememberPosition ?? true,
      animate: options.animate ?? true
    };
    if (!resolved.enabled) return () => {
    };
    if (resolved.rememberPosition && !this.dockLoaded) {
      this.dockLoaded = true;
      const d = savedDock();
      this.dockCorner = d.corner ?? null;
      this.dockWidth = d.width;
    }
    const sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText = "position:relative;width:1px;height:1px;pointer-events:none;opacity:0;";
    (_a = ctx.wrapperEl.parentNode) == null ? void 0 : _a.insertBefore(sentinel, ctx.wrapperEl);
    const item = {
      ctx,
      options: resolved,
      sentinelEl: sentinel,
      state: {
        inView: true,
        playing: false,
        sticky: false,
        hasEverBeenInView: false,
        hasEverBeenInViewWhilePlaying: false,
        watchMsInView: 0,
        lastTickAt: 0,
        minPlaySatisfied: false,
        userPaused: false,
        userPausedAt: 0,
        adStartedOnce: false,
        contentStartedOnce: false,
        blockResumeUntil: 0,
        programmaticPauseUntil: 0,
        placeholderEl: null,
        closeBtnEl: null,
        dockOff: null
      }
    };
    this.items.set(ctx.key, item);
    this.ensureObserver().observe(sentinel);
    const onPlay = () => this.handlePlay(item);
    const onPause = () => {
      if (!isScrubbing(ctx.videoEl)) this.handlePauseOrEnded(item, "pause");
    };
    const onEnded = () => this.handlePauseOrEnded(item, "ended");
    const onAdStart = () => this.handleAdStart(item);
    const onAdEnd = () => this.handleAdEnd(item);
    const ac = new AbortController();
    const signal = ac.signal;
    ctx.videoEl.addEventListener("play", onPlay, { signal });
    ctx.videoEl.addEventListener("pause", onPause, { signal });
    ctx.videoEl.addEventListener("ended", onEnded, { signal });
    ctx.hostEl.addEventListener("hp:adstart", onAdStart, { signal });
    ctx.hostEl.addEventListener("hp:adend", onAdEnd, { signal });
    if (!ctx.videoEl.paused && !ctx.videoEl.ended) {
      this.handlePlay(item);
    }
    const unregister = () => {
      var _a2;
      if (item.state.sticky) this.unstick(ctx.key, "destroy");
      ac.abort();
      (_a2 = this.observer) == null ? void 0 : _a2.unobserve(sentinel);
      sentinel.remove();
      this.items.delete(ctx.key);
    };
    unregister.refreshLabels = () => {
      if (item.state.closeBtnEl) {
        item.state.closeBtnEl.setAttribute("aria-label", ctx.i18n.close);
      }
    };
    return unregister;
  }
  // ── gesture tracking (tüm sayfa için tek dinleyici) ──
  ensureGestureListeners() {
    if (this.gestureListenersAttached || typeof window === "undefined") return;
    this.gestureListenersAttached = true;
    window.addEventListener(
      "pointerdown",
      (e) => {
        var _a;
        this.lastUserGestureAt = Date.now();
        const target = e.composedPath()[0] ?? e.target;
        const btn = (_a = target == null ? void 0 : target.closest) == null ? void 0 : _a.call(target, 'button,[role="button"]');
        if (btn == null ? void 0 : btn.querySelector(".hp-icon-pause")) this.lastGestureType = "pause";
        else if (btn == null ? void 0 : btn.querySelector(".hp-icon-play")) this.lastGestureType = "play";
        else this.lastGestureType = "other";
      },
      { capture: true, passive: true }
    );
    window.addEventListener(
      "keydown",
      () => {
        this.lastUserGestureAt = Date.now();
        this.lastGestureType = "other";
      },
      { capture: true }
    );
  }
  // ── intersection observer (tüm sticky item'lar için tek instance) ──
  ensureObserver() {
    if (this.observer) return this.observer;
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const item = [...this.items.values()].find((i) => i.sentinelEl === entry.target);
          if (!item) continue;
          this.onIntersect(item, entry);
        }
      },
      { threshold: [0.35], rootMargin: "0px 0px -20% 0px" }
    );
    return this.observer;
  }
  onIntersect(item, entry) {
    this.accumulateWatch(item);
    const inView2 = entry.isIntersecting && entry.intersectionRatio >= 0.35;
    item.state.inView = inView2;
    if (inView2) {
      item.state.hasEverBeenInView = true;
      if (item.state.playing) item.state.hasEverBeenInViewWhilePlaying = true;
      if (item.state.sticky) this.unstick(item.ctx.key, "back_in_view");
    } else {
      if (!item.state.hasEverBeenInView) return;
      const isActive = item.state.playing;
      if (item.options.requirePlaying && !isActive) return;
      this.maybeStick(item, "out_of_view");
    }
  }
  // ── player event handlers ──
  handlePlay(item) {
    if (item.state.blockResumeUntil && Date.now() < item.state.blockResumeUntil) {
      item.ctx.videoEl.pause();
      item.state.playing = false;
      return;
    }
    if (item.ctx.isAdActive()) return;
    item.state.contentStartedOnce = true;
    const wasPlaying = item.state.playing;
    item.state.playing = true;
    if (!wasPlaying) {
      item.state.lastTickAt = Date.now();
      item.state.watchMsInView = 0;
    }
    if (item.state.inView) item.state.hasEverBeenInViewWhilePlaying = true;
    const gestureWindow = item.options.userGestureWindowMs;
    let userInitiated = Date.now() - this.lastUserGestureAt <= gestureWindow;
    if (this.lastGestureType === "pause") userInitiated = false;
    if (item.state.userPaused && Date.now() - item.state.userPausedAt <= 1500) userInitiated = false;
    if (userInitiated) {
      item.state.userPaused = false;
      item.state.userPausedAt = 0;
      this.lastGestureType = "play";
    }
    this.handleBecameActive(item, "content", userInitiated);
  }
  handlePauseOrEnded(item, kind) {
    this.accumulateWatch(item);
    if (item.ctx.isAdActive()) {
      item.state.playing = true;
      return;
    }
    item.state.playing = false;
    const now = Date.now();
    if (item.state.programmaticPauseUntil && now < item.state.programmaticPauseUntil) {
      item.state.programmaticPauseUntil = 0;
      item.state.userPaused = false;
      item.state.userPausedAt = 0;
      return;
    }
    if (kind === "pause") {
      const isUserPause = now - this.lastUserGestureAt <= item.options.userGestureWindowMs;
      if (isUserPause) {
        item.state.userPaused = true;
        item.state.userPausedAt = now;
        this.lastGestureType = "pause";
      }
    } else if (item.state.sticky && item.options.closeOnEnd) {
      this.unstick(item.ctx.key, "ended");
    }
  }
  handleAdStart(item) {
    const mode = item.options.adCanTriggerSticky;
    const isCurrentlySticky = this.activeKey === item.ctx.key;
    const isFirstAdEver = !item.state.adStartedOnce;
    item.state.adStartedOnce = true;
    item.state.lastTickAt = Date.now();
    item.state.playing = true;
    let allow = false;
    if (mode === "always") allow = true;
    else if (mode === "never") allow = false;
    else allow = isCurrentlySticky || isFirstAdEver && !item.state.contentStartedOnce;
    if (!allow) return;
    this.handleBecameActive(item, "ad", false);
  }
  handleAdEnd(item) {
    this.accumulateWatch(item);
    item.state.playing = !item.ctx.videoEl.paused && !item.ctx.videoEl.ended;
    item.state.lastTickAt = Date.now();
  }
  handleBecameActive(item, source, userInitiated) {
    item.state.playing = true;
    if (userInitiated) {
      item.state.userPaused = false;
      item.state.userPausedAt = 0;
      this.lastGestureType = "play";
    }
    const now = Date.now();
    if (!item.state.lastTickAt) item.state.lastTickAt = now;
    if (item.state.inView) {
      item.state.hasEverBeenInView = true;
      item.state.hasEverBeenInViewWhilePlaying = true;
    }
    if (item.options.closeActiveStickyOnAnotherPlay && userInitiated && this.activeKey && this.activeKey !== item.ctx.key) {
      this.pauseAndUnstick(this.activeKey, "another_played");
    }
    if (!item.state.inView) this.maybeStick(item, source === "ad" ? "play_ad" : "play");
  }
  accumulateWatch(item) {
    const now = Date.now();
    const last = item.state.lastTickAt || now;
    item.state.lastTickAt = now;
    if (!item.state.playing || !item.state.inView) return;
    item.state.watchMsInView += now - last;
    if (!item.state.minPlaySatisfied && item.options.minPlayMs > 0 && item.state.watchMsInView >= item.options.minPlayMs) {
      item.state.minPlaySatisfied = true;
    }
  }
  // ── stick / unstick ──
  maybeStick(item, _trigger) {
    var _a, _b;
    if ((_b = (_a = item.ctx).isSuspended) == null ? void 0 : _b.call(_a)) return;
    const maxMs = USER_PAUSED_MAX_MS;
    if (item.state.userPaused && Date.now() - item.state.userPausedAt > maxMs) {
      item.state.userPaused = false;
      item.state.userPausedAt = 0;
    }
    if (!item.state.hasEverBeenInView) return;
    const needPlay = item.options.requirePlaying;
    if (needPlay && !item.state.hasEverBeenInViewWhilePlaying) return;
    if (needPlay && item.state.userPaused) return;
    const now = Date.now();
    if (item.options.dismissMode === "never" && this.dismissedForever) return;
    if (item.options.dismissMode === "cooldown" && this.dismissedUntil && now < this.dismissedUntil) return;
    if (item.options.requirePlaying && !item.state.playing) return;
    if (item.state.sticky) return;
    if (needPlay && item.options.minPlayMs > 0 && !item.state.minPlaySatisfied) return;
    if (item.options.onlyOneSticky && this.activeKey && this.activeKey !== item.ctx.key) {
      this.pauseAndUnstick(this.activeKey, "replaced");
    }
    this.stick(item);
  }
  stick(item) {
    var _a;
    const wrapper = item.ctx.wrapperEl;
    const corner = this.dockCorner ?? item.options.corner;
    const fly = this.flyStart(item);
    if (!item.state.placeholderEl) {
      const ph = document.createElement("div");
      ph.setAttribute("data-hope-sticky-placeholder", "1");
      const rect = wrapper.getBoundingClientRect();
      ph.style.height = `${rect.height}px`;
      (_a = wrapper.parentNode) == null ? void 0 : _a.insertBefore(ph, wrapper);
      item.state.placeholderEl = ph;
    }
    wrapper.setAttribute("data-sticky", "1");
    wrapper.setAttribute("data-sticky-corner", corner);
    if (item.options.closeButton && !item.state.closeBtnEl) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("part", "sticky-close-button");
      btn.setAttribute("aria-label", item.ctx.i18n.close);
      btn.className = "hp:absolute hp:top-1 hp:right-1 hp:z-30 hp:flex hp:items-center hp:justify-center hp:w-6 hp:h-6 hp:rounded-full hp:bg-black/60 hp:text-white hp:border-0 hp:cursor-pointer";
      btn.innerHTML = '<i class="hp-icon hp-icon-close" aria-hidden="true"></i>';
      btn.addEventListener("click", () => {
        this.applyGlobalDismiss(item.options);
        this.pauseAndUnstick(item.ctx.key, "closed");
      });
      item.ctx.closeButtonMountEl.appendChild(btn);
      item.state.closeBtnEl = btn;
    }
    const o = item.options;
    if ((o.draggable || o.resizable) && wrapper === item.ctx.hostEl && !item.state.dockOff) {
      item.state.dockOff = enableDock(
        wrapper,
        item.ctx.closeButtonMountEl,
        {
          corner: () => wrapper.getAttribute("data-sticky-corner") || corner,
          setCorner: (c) => {
            this.dockCorner = c;
            wrapper.setAttribute("data-sticky-corner", c);
            item.ctx.hostEl.dispatchEvent(new CustomEvent("hp:sticky", { detail: { sticky: true, corner: c } }));
          },
          width: this.dockWidth,
          setWidth: (w) => this.dockWidth = w
        },
        { draggable: o.draggable, resizable: o.resizable, minWidth: o.minWidth, maxWidth: Math.max(o.minWidth, o.maxWidth), remember: o.rememberPosition && o.storage !== "memory" }
      );
    }
    fly == null ? void 0 : fly();
    item.state.sticky = true;
    this.activeKey = item.ctx.key;
    item.ctx.hostEl.dispatchEvent(new CustomEvent("hp:sticky", { detail: { sticky: true, corner } }));
  }
  /** Geçiş açıksa ve köşeye giden player'ın kendisiyse: eski yeri ölçer, değişiklikten sonra çağrılacak fonksiyonu döner. */
  flyStart(item) {
    const el = item.ctx.wrapperEl;
    if (!item.options.animate || el !== item.ctx.hostEl) return null;
    const from = el.getBoundingClientRect();
    return () => flyFrom(el, from);
  }
  unstick(key, _reason) {
    var _a, _b, _c, _d;
    const item = this.items.get(key);
    if (!item) return;
    const wrapper = item.ctx.wrapperEl;
    const fly = this.flyStart(item);
    wrapper.removeAttribute("data-sticky");
    wrapper.removeAttribute("data-sticky-corner");
    (_a = item.state.closeBtnEl) == null ? void 0 : _a.remove();
    item.state.closeBtnEl = null;
    (_c = (_b = item.state).dockOff) == null ? void 0 : _c.call(_b);
    item.state.dockOff = null;
    (_d = item.state.placeholderEl) == null ? void 0 : _d.remove();
    item.state.placeholderEl = null;
    fly == null ? void 0 : fly();
    item.state.sticky = false;
    if (this.activeKey === key) this.activeKey = null;
    item.ctx.hostEl.dispatchEvent(new CustomEvent("hp:sticky", { detail: { sticky: false } }));
  }
  pauseAndUnstick(key, reason) {
    const item = this.items.get(key);
    if (!item) return;
    const now = Date.now();
    item.state.blockResumeUntil = now + BLOCK_RESUME_MS;
    item.state.programmaticPauseUntil = now + PROGRAMMATIC_PAUSE_MS;
    item.ctx.videoEl.pause();
    item.state.playing = false;
    this.unstick(key, reason);
  }
  // ── global dismiss (localStorage/sessionStorage) ──
  loadDismissState() {
    if (this.dismissLoaded) return;
    this.dismissLoaded = true;
    this.dismissedUntil = Number(storageGet(STORAGE_KEY) || 0) || 0;
    this.dismissedForever = storageGet(STORAGE_KEY_FOREVER) === "1";
  }
  applyGlobalDismiss(options) {
    if (options.dismissMode === "none") return;
    const save = (key, value) => {
      if (options.storage !== "memory") storageSet(key, value, options.storage === "session");
    };
    if (options.dismissMode === "never") {
      this.dismissedForever = true;
      save(STORAGE_KEY_FOREVER, "1");
      return;
    }
    const until = Date.now() + options.cooldownMinutes * 6e4;
    this.dismissedUntil = until;
    save(STORAGE_KEY, String(until));
  }
}
const stickyManager = new StickyManagerImpl();
function installSticky(ctx, options) {
  return stickyManager.register(ctx, options);
}
export {
  installSticky
};
