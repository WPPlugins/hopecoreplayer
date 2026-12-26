/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
const SVG_NS = "http://www.w3.org/2000/svg";
let uid = 0;
function grooves() {
  let out = "";
  for (let r = 40; r <= 95; r += 1.25) {
    const gap = Math.abs(r - 58) < 0.7 || Math.abs(r - 74) < 0.7;
    const alpha = gap ? 0 : 0.035 + r * 7 % 5 * 8e-3;
    out += `<circle cx="100" cy="100" r="${r}" fill="none" stroke="rgba(255,255,255,${alpha.toFixed(3)})" stroke-width="0.45"/>`;
  }
  return out;
}
function createDisc() {
  const id = `hp-vinyl-${++uid}`;
  const wrap = document.createElement("div");
  wrap.innerHTML = `
<svg xmlns="${SVG_NS}" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="${id}-disc" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#1c1c1f"/>
      <stop offset="0.45" stop-color="#101012"/>
      <stop offset="0.97" stop-color="#151518"/>
      <stop offset="1" stop-color="#2a2a2e"/>
    </radialGradient>
    <clipPath id="${id}-label"><circle cx="100" cy="100" r="34"/></clipPath>
  </defs>
  <circle cx="100" cy="100" r="99.5" fill="url(#${id}-disc)"/>
  ${grooves()}
  <circle cx="100" cy="100" r="96.5" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="0.6"/>
  <circle cx="100" cy="100" r="38" fill="none" stroke="#050506" stroke-width="3"/>
  <g class="hp-vinyl-label">
    <circle cx="100" cy="100" r="34" fill="var(--hp-color-accent, #e5484d)"/>
    <image class="hp-vinyl-cover" x="66" y="66" width="68" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-label)"/>
    <circle cx="100" cy="100" r="34" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>
    <text class="hp-vinyl-text" x="100" y="80" text-anchor="middle" font-size="6.5" font-weight="700" fill="rgba(0,0,0,0.72)" font-family="system-ui, sans-serif"></text>
    <circle cx="100" cy="122" r="2.2" fill="rgba(255,255,255,0.85)"/>
  </g>
  <circle cx="100" cy="100" r="3.6" fill="#0b0b0c"/>
  <circle cx="100" cy="100" r="3.6" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="0.6"/>
</svg>`;
  const svg = wrap.firstElementChild;
  const image = svg.querySelector(".hp-vinyl-cover");
  const text = svg.querySelector(".hp-vinyl-text");
  return {
    el: svg,
    setLabel(cover, label) {
      if (cover) {
        image.setAttribute("href", cover);
        image.style.display = "";
      } else {
        image.removeAttribute("href");
        image.style.display = "none";
      }
      text.textContent = cover ? "" : label.slice(0, 22);
    }
  };
}
function createTonearm() {
  const wrap = document.createElement("div");
  wrap.innerHTML = `
<svg xmlns="${SVG_NS}" viewBox="0 0 100 200" aria-hidden="true" focusable="false">
  <circle cx="70" cy="22" r="15" fill="#2b2b30" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
  <circle cx="70" cy="22" r="7" fill="#9a9aa2"/>
  <path d="M70 22 L66 120 L40 162" fill="none" stroke="#c9c9cf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="26" y="156" width="20" height="28" rx="3" transform="rotate(32 36 170)" fill="#3a3a40" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
</svg>`;
  return wrap.firstElementChild;
}
const DEFAULT_SIZE = 0.78;
const DEFAULT_RPM = 100 / 3;
const SHORT_STAGE_PX = 230;
const TAP_DEGREES = 4;
const TAP_MS = 250;
const MEDIA_SESSION_SEEK_SECONDS = 10;
function resolveVinyl(v) {
  if (v === false) return null;
  const o = v === true || v === void 0 ? {} : v;
  const size = typeof o.size === "number" && Number.isFinite(o.size) ? Math.min(1, Math.max(0.3, o.size)) : DEFAULT_SIZE;
  const rpm = typeof o.rpm === "number" && o.rpm > 0 ? o.rpm : DEFAULT_RPM;
  return {
    position: o.position === "center" || o.position === "left" ? o.position : "right",
    size,
    rpm,
    scratch: o.scratch !== false,
    scratchSound: o.scratchSound === true,
    tonearm: o.tonearm !== false
  };
}
function wrapDegrees(d) {
  return ((d + 180) % 360 + 360) % 360 - 180;
}
const _AudioStage = class _AudioStage {
  constructor(ctx) {
    __publicField(this, "el");
    __publicField(this, "backdropImg");
    __publicField(this, "sleeve");
    __publicField(this, "sleeveImg");
    __publicField(this, "vinylEl");
    __publicField(this, "discEl");
    __publicField(this, "armHolder");
    __publicField(this, "titleEl");
    __publicField(this, "artistEl");
    __publicField(this, "areaEl");
    __publicField(this, "resizeObserver");
    __publicField(this, "disc");
    __publicField(this, "options", {});
    __publicField(this, "vinyl", null);
    __publicField(this, "frame", 0);
    __publicField(this, "lastAriaSecond", -1);
    __publicField(this, "lastPositionState", 0);
    // Scratch durumu
    __publicField(this, "dragging", false);
    __publicField(this, "dragPointer", -1);
    __publicField(this, "center", { x: 0, y: 0 });
    __publicField(this, "lastPointerAngle", 0);
    __publicField(this, "accum", 0);
    __publicField(this, "dragStartTime", 0);
    __publicField(this, "dragStartAngle", 0);
    __publicField(this, "moved", false);
    __publicField(this, "wasPlaying", false);
    __publicField(this, "downAt", 0);
    __publicField(this, "seekFrame", 0);
    __publicField(this, "pendingSeek", null);
    /** vinyl.scratchSound — ayrı parça olarak yalnızca açıksa yüklenir. */
    __publicField(this, "sound", null);
    __publicField(this, "soundImport", null);
    __publicField(this, "prepareTimer", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "render", () => {
      if (!this.vinyl || this.dragging) return;
      this.discEl.style.transform = `rotate(${this.angleForTime(this.ctx.videoEl.currentTime || 0)}deg)`;
    });
    __publicField(this, "loop", () => {
      this.render();
      this.frame = requestAnimationFrame(this.loop);
    });
    __publicField(this, "onPlay", () => {
      this.el.setAttribute("data-playing", "");
      this.schedulePrepareSound();
      cancelAnimationFrame(this.frame);
      if (this.vinyl) this.frame = requestAnimationFrame(this.loop);
      if (this.options.mediaSession !== false && "mediaSession" in navigator) {
        this.applyMediaSession();
        navigator.mediaSession.playbackState = "playing";
      }
    });
    __publicField(this, "onPause", () => {
      if (!this.dragging) this.el.removeAttribute("data-playing");
      cancelAnimationFrame(this.frame);
      this.render();
      if (this.ownsMediaSession()) navigator.mediaSession.playbackState = "paused";
    });
    __publicField(this, "onTimeUpdate", () => {
      const v = this.ctx.videoEl;
      if (v.paused) this.render();
      const second = Math.floor(v.currentTime || 0);
      if (second !== this.lastAriaSecond) {
        this.lastAriaSecond = second;
        this.vinylEl.setAttribute("aria-valuenow", String(second));
      }
      const now = performance.now();
      if (now - this.lastPositionState > 1e3) this.updatePositionState();
    });
    __publicField(this, "onDurationChange", () => {
      const d = this.ctx.videoEl.duration;
      const finite = Number.isFinite(d) && d > 0;
      if (finite) this.vinylEl.setAttribute("aria-valuemax", String(Math.floor(d)));
      else this.vinylEl.removeAttribute("aria-valuemax");
      this.vinylEl.toggleAttribute("data-live", !finite && d === Infinity);
      this.updatePositionState();
    });
    __publicField(this, "onPointerDown", (e) => {
      var _a;
      if (!this.vinyl || this.dragging) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();
      const rect = this.vinylEl.getBoundingClientRect();
      this.center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      this.dragging = true;
      this.dragPointer = e.pointerId;
      this.lastPointerAngle = this.pointerAngle(e);
      this.accum = 0;
      this.moved = false;
      this.dragStartTime = this.ctx.videoEl.currentTime || 0;
      this.dragStartAngle = this.angleForTime(this.dragStartTime);
      this.wasPlaying = !this.ctx.videoEl.paused;
      this.downAt = performance.now();
      if (this.wasPlaying && this.canScratch()) this.ctx.videoEl.pause();
      if (this.vinyl.scratchSound && this.canScratch()) {
        if ((_a = this.sound) == null ? void 0 : _a.ready) this.sound.start(this.dragStartTime);
        else void this.loadSound().then((s) => s == null ? void 0 : s.prepare());
      }
      try {
        this.vinylEl.setPointerCapture(e.pointerId);
      } catch {
      }
    });
    __publicField(this, "onPointerMove", (e) => {
      var _a;
      if (!this.dragging || e.pointerId !== this.dragPointer) return;
      e.stopPropagation();
      const angle = this.pointerAngle(e);
      const delta = wrapDegrees(angle - this.lastPointerAngle);
      this.lastPointerAngle = angle;
      if (!this.canScratch()) {
        this.accum += delta;
        if (Math.abs(this.accum) > TAP_DEGREES) this.moved = true;
        return;
      }
      const spt = this.secondsPerTurn;
      const duration = this.ctx.videoEl.duration;
      const minAccum = -this.dragStartTime / spt * 360;
      const maxAccum = (duration - this.dragStartTime) / spt * 360;
      this.accum = Math.min(maxAccum, Math.max(minAccum, this.accum + delta));
      if (!this.moved && Math.abs(this.accum) > TAP_DEGREES) {
        this.moved = true;
        this.el.setAttribute("data-scratching", "");
      }
      if (!this.moved) return;
      this.discEl.style.transform = `rotate(${this.dragStartAngle + this.accum}deg)`;
      this.pendingSeek = this.dragStartTime + this.accum / 360 * spt;
      (_a = this.sound) == null ? void 0 : _a.setTarget(this.pendingSeek);
      if (!this.seekFrame) this.seekFrame = requestAnimationFrame(this.flushSeek);
    });
    __publicField(this, "flushSeek", () => {
      this.seekFrame = 0;
      if (this.pendingSeek === null) return;
      this.ctx.videoEl.currentTime = this.pendingSeek;
      this.pendingSeek = null;
    });
    __publicField(this, "onPointerUp", (e) => {
      var _a;
      if (!this.dragging || e.pointerId !== this.dragPointer) return;
      e.stopPropagation();
      this.dragging = false;
      this.dragPointer = -1;
      this.el.removeAttribute("data-scratching");
      (_a = this.sound) == null ? void 0 : _a.stop();
      if (this.seekFrame) {
        cancelAnimationFrame(this.seekFrame);
        this.flushSeek();
      }
      if (!this.moved && this.canScratch() && this.wasPlaying) {
        const held = performance.now() - this.downAt >= TAP_MS;
        if (held || e.type !== "pointerup") this.ctx.play();
        else {
          this.el.removeAttribute("data-playing");
          this.render();
        }
        return;
      }
      if (!this.moved) {
        if (e.type === "pointerup") this.ctx.togglePlay();
        return;
      }
      if (this.wasPlaying) this.ctx.play();
      else this.render();
    });
    __publicField(this, "updatePositionState", () => {
      if (!this.ownsMediaSession()) return;
      this.lastPositionState = performance.now();
      const v = this.ctx.videoEl;
      const duration = v.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      try {
        navigator.mediaSession.setPositionState({
          duration,
          playbackRate: v.playbackRate || 1,
          position: Math.min(duration, Math.max(0, v.currentTime || 0))
        });
      } catch {
      }
    });
    var _a, _b;
    this.ctx = ctx;
    const el = document.createElement("div");
    el.className = "hp-audio";
    el.setAttribute("part", "audio-stage");
    el.innerHTML = `
            <div class="hp-audio-backdrop"><img alt="" decoding="async"></div>
            <div class="hp-audio-meta"><div class="hp-audio-title" part="audio-title"></div><div class="hp-audio-artist" part="audio-artist"></div></div>
            <div class="hp-audio-area">
                <div class="hp-audio-deck">
                    <div class="hp-audio-sleeve" part="audio-cover"><img alt="" decoding="async"></div>
                    <div class="hp-vinyl" part="vinyl" role="slider" tabindex="-1" aria-valuemin="0" aria-valuenow="0">
                        <div class="hp-vinyl-disc"></div>
                        <div class="hp-vinyl-sheen"></div>
                        <div class="hp-tonearm-holder"><div class="hp-tonearm"></div></div>
                    </div>
                </div>
            </div>`;
    this.el = el;
    this.backdropImg = el.querySelector(".hp-audio-backdrop img");
    this.sleeve = el.querySelector(".hp-audio-sleeve");
    this.sleeveImg = this.sleeve.querySelector("img");
    this.vinylEl = el.querySelector(".hp-vinyl");
    this.discEl = el.querySelector(".hp-vinyl-disc");
    this.armHolder = el.querySelector(".hp-tonearm-holder");
    this.titleEl = el.querySelector(".hp-audio-title");
    this.artistEl = el.querySelector(".hp-audio-artist");
    this.disc = createDisc();
    this.discEl.appendChild(this.disc.el);
    el.querySelector(".hp-tonearm").appendChild(createTonearm());
    for (const img of [this.backdropImg, this.sleeveImg]) {
      img.addEventListener("error", () => img.removeAttribute("src"));
    }
    const v = ctx.videoEl;
    v.addEventListener("play", this.onPlay, { signal: this.abort.signal });
    v.addEventListener("pause", this.onPause, { signal: this.abort.signal });
    v.addEventListener("ended", this.onPause, { signal: this.abort.signal });
    v.addEventListener("seeked", this.render, { signal: this.abort.signal });
    v.addEventListener("timeupdate", this.onTimeUpdate, { signal: this.abort.signal });
    v.addEventListener("durationchange", this.onDurationChange, { signal: this.abort.signal });
    v.addEventListener("ratechange", this.updatePositionState, { signal: this.abort.signal });
    v.addEventListener("emptied", this.render, { signal: this.abort.signal });
    this.vinylEl.addEventListener("pointerdown", this.onPointerDown);
    this.vinylEl.addEventListener("pointermove", this.onPointerMove);
    this.vinylEl.addEventListener("pointerup", this.onPointerUp);
    this.vinylEl.addEventListener("pointercancel", this.onPointerUp);
    this.vinylEl.addEventListener("lostpointercapture", this.onPointerUp);
    for (const type of ["click", "mousedown", "mouseup", "touchstart", "touchend", "dblclick"]) {
      this.vinylEl.addEventListener(type, (e) => e.stopPropagation());
    }
    ctx.layerEl.insertBefore(el, ctx.videoEl.nextSibling);
    this.areaEl = el.querySelector(".hp-audio-area");
    this.resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => this.layout()) : null;
    (_a = this.resizeObserver) == null ? void 0 : _a.observe(el);
    (_b = this.resizeObserver) == null ? void 0 : _b.observe(this.areaEl);
    this.refreshLabels();
  }
  update(options) {
    this.options = options;
    const compact = options.layout === "compact";
    this.el.setAttribute("data-layout", compact ? "compact" : "full");
    this.ctx.setBarMeta(
      compact ? { title: options.title ?? "", subtitle: [options.artist, options.album].filter(Boolean).join(" · ") } : null
    );
    this.vinyl = compact ? null : resolveVinyl(options.vinyl);
    const cover = options.cover || this.ctx.poster() || "";
    for (const img of [this.backdropImg, this.sleeveImg]) {
      if (cover) img.src = cover;
      else img.removeAttribute("src");
    }
    this.el.toggleAttribute("data-cover", !!cover);
    this.titleEl.textContent = options.title ?? "";
    this.artistEl.textContent = [options.artist, options.album].filter(Boolean).join(" · ");
    this.el.toggleAttribute("data-meta", !!(options.title || options.artist || options.album));
    const vinyl = this.vinyl;
    this.el.setAttribute("data-position", vinyl ? vinyl.position : "none");
    this.el.style.setProperty("--hp-vinyl-size", String((vinyl == null ? void 0 : vinyl.size) ?? DEFAULT_SIZE));
    this.vinylEl.hidden = !vinyl;
    this.sleeve.hidden = !!vinyl && vinyl.position === "center";
    this.disc.setLabel(cover || null, options.title || "HopeCore");
    this.armHolder.hidden = !(vinyl == null ? void 0 : vinyl.tonearm);
    this.vinylEl.toggleAttribute("data-scratch", !!(vinyl == null ? void 0 : vinyl.scratch));
    this.vinylEl.tabIndex = vinyl ? 0 : -1;
    if (!(vinyl == null ? void 0 : vinyl.scratchSound)) this.disableSound();
    else if (!this.ctx.videoEl.paused) this.schedulePrepareSound();
    this.applyMediaSession();
    this.onDurationChange();
    this.layout();
    this.render();
    if (!this.ctx.videoEl.paused) this.onPlay();
  }
  /** Kapak / plak yüksekliği: alan yüksekliğinin `size` katı, genişliğe sığacak kadar (kılıf + yarım plak ≈ 1,46 H). */
  layout() {
    var _a, _b;
    if (!this.el.isConnected) return;
    const w = this.areaEl.clientWidth;
    const h = this.areaEl.clientHeight;
    const size = ((_a = this.vinyl) == null ? void 0 : _a.size) ?? ((_b = resolveVinyl(this.options.vinyl)) == null ? void 0 : _b.size) ?? DEFAULT_SIZE;
    const withSleeveAndVinyl = !!this.vinyl && this.vinyl.position !== "center";
    const deck = Math.max(0, Math.min(size * h, (withSleeveAndVinyl ? 0.62 : 0.9) * w));
    this.el.style.setProperty("--hp-deck-h", `${Math.round(deck * 10) / 10}px`);
    if (deck > 0 && !this.el.hasAttribute("data-laid-out")) {
      requestAnimationFrame(() => requestAnimationFrame(() => this.el.setAttribute("data-laid-out", "")));
    }
    this.el.toggleAttribute("data-short", this.el.clientHeight > 0 && this.el.clientHeight < SHORT_STAGE_PX);
  }
  // ── Scratch sesi ────────────────────────────────────────────────────
  loadSound() {
    if (this.sound) return Promise.resolve(this.sound);
    this.soundImport ?? (this.soundImport = import("./audioScratchSound-CJS5Fyp2.js").then(({ ScratchSound }) => {
      var _a;
      if (!((_a = this.vinyl) == null ? void 0 : _a.scratchSound) || !ScratchSound.isSupported()) {
        this.el.setAttribute("data-scratch-sound", "unsupported");
        return null;
      }
      this.sound ?? (this.sound = new ScratchSound(this.ctx.videoEl));
      this.sound.onStateChange = (state) => this.el.setAttribute("data-scratch-sound", state);
      return this.sound;
    }).catch(() => null).finally(() => {
      this.soundImport = null;
    }));
    return this.soundImport;
  }
  /** Çalma başlayınca, boşta: sesi önceden çöz ki ilk scratch gecikmesin. */
  schedulePrepareSound() {
    var _a, _b;
    if (!((_a = this.vinyl) == null ? void 0 : _a.scratchSound) || this.prepareTimer || ((_b = this.sound) == null ? void 0 : _b.ready)) return;
    this.prepareTimer = setTimeout(() => {
      this.prepareTimer = null;
      const run = () => void this.loadSound().then((s) => s == null ? void 0 : s.prepare());
      if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 2e3 });
      else run();
    }, 300);
  }
  disableSound() {
    var _a;
    if (this.prepareTimer) clearTimeout(this.prepareTimer);
    this.prepareTimer = null;
    (_a = this.sound) == null ? void 0 : _a.destroy();
    this.sound = null;
    this.el.removeAttribute("data-scratch-sound");
  }
  refreshLabels() {
    this.vinylEl.setAttribute("aria-label", this.ctx.i18n.audioVinyl);
  }
  // ── Dönüş ────────────────────────────────────────────────────────────
  get secondsPerTurn() {
    var _a;
    return 60 / (((_a = this.vinyl) == null ? void 0 : _a.rpm) ?? DEFAULT_RPM);
  }
  angleForTime(t) {
    return t / this.secondsPerTurn * 360 % 360;
  }
  // ── Scratch ──────────────────────────────────────────────────────────
  canScratch() {
    var _a;
    const d = this.ctx.videoEl.duration;
    return !!((_a = this.vinyl) == null ? void 0 : _a.scratch) && Number.isFinite(d) && d > 0;
  }
  pointerAngle(e) {
    return Math.atan2(e.clientY - this.center.y, e.clientX - this.center.x) * 180 / Math.PI;
  }
  // ── Media Session ───────────────────────────────────────────────────
  ownsMediaSession() {
    return this.options.mediaSession !== false && "mediaSession" in navigator && _AudioStage.sessionOwner === this;
  }
  applyMediaSession() {
    if (this.options.mediaSession === false || !("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    const owner = _AudioStage.sessionOwner;
    if (owner && owner !== this && !owner.ctx.videoEl.paused && this.ctx.videoEl.paused) return;
    _AudioStage.sessionOwner = this;
    const o = this.options;
    const cover = o.cover || this.ctx.poster();
    const ms = navigator.mediaSession;
    ms.metadata = new MediaMetadata({
      title: o.title ?? "",
      artist: o.artist ?? "",
      album: o.album ?? "",
      artwork: cover ? [{ src: new URL(cover, document.baseURI).href }] : []
    });
    const v = this.ctx.videoEl;
    const set = (action, handler) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
      }
    };
    set("play", () => this.ctx.play());
    set("pause", () => v.pause());
    set("seekbackward", (d) => v.currentTime = Math.max(0, v.currentTime - (d.seekOffset ?? MEDIA_SESSION_SEEK_SECONDS)));
    set("seekforward", (d) => v.currentTime = Math.min(v.duration || Infinity, v.currentTime + (d.seekOffset ?? MEDIA_SESSION_SEEK_SECONDS)));
    set("seekto", (d) => {
      if (typeof d.seekTime === "number") v.currentTime = d.seekTime;
    });
    this.updatePositionState();
  }
  releaseMediaSession() {
    if (_AudioStage.sessionOwner !== this) return;
    _AudioStage.sessionOwner = null;
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    ms.metadata = null;
    for (const action of ["play", "pause", "seekbackward", "seekforward", "seekto"]) {
      try {
        ms.setActionHandler(action, null);
      } catch {
      }
    }
  }
  destroy() {
    var _a;
    cancelAnimationFrame(this.frame);
    cancelAnimationFrame(this.seekFrame);
    this.abort.abort();
    this.releaseMediaSession();
    this.disableSound();
    (_a = this.resizeObserver) == null ? void 0 : _a.disconnect();
    this.ctx.setBarMeta(null);
    this.el.remove();
  }
};
__publicField(_AudioStage, "sessionOwner", null);
let AudioStage = _AudioStage;
const css = `/* Ses modu sahnesi (kapak, plak, pikap kolu) ve ince çubuk başlığı; düzeni etkileyen kurallar tailwind.css'te. */
.hp-audio {
    position: absolute;
    inset: 0;
    z-index: 1;
    /* Sayfanın metin hizalaması (ör. ortalı bir hero) shadow DOM'a miras geçmesin. */
    text-align: left;
    overflow: hidden;
    pointer-events: none;
    color: #fff;
    /* color-mix() iOS 16.2 öncesi Safari'de yok — önce düz bir zemin, destekleyen tarayıcıda üzerine yazılır. */
    background: linear-gradient(160deg, #2a1f2b, #0c0c10);
    background:
        radial-gradient(80% 90% at 20% 10%, color-mix(in srgb, var(--hp-color-accent, #e5484d) 38%, transparent), transparent 70%),
        linear-gradient(160deg, #1d1d24, #0c0c10);
}
.hp-audio-backdrop {
    position: absolute;
    inset: -8%;
}
.hp-audio-backdrop img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: blur(28px) saturate(1.3) brightness(0.55);
    transform: scale(1.08);
}
.hp-audio:not([data-cover]) .hp-audio-backdrop,
.hp-audio:not([data-cover]) .hp-audio-sleeve img {
    display: none;
}
.hp-audio-meta {
    position: absolute;
    top: 12px;
    left: 14px;
    right: 64px;
    z-index: 3;
    display: none;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
    line-height: 1.25;
}
.hp-audio[data-meta] .hp-audio-meta {
    display: block;
}
.hp-audio-title {
    font-weight: 700;
    font-size: 15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.hp-audio-artist {
    margin-top: 2px;
    font-size: 12.5px;
    opacity: 0.8;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
/* Kontrol çubuğunun üstünde kalan alan — plak bu alanda ortalanır ve onunla orantılı büyür. */
.hp-audio-area {
    position: absolute;
    inset: 0 0 var(--hp-audio-bottom-space, 66px) 0;
    display: flex;
    align-items: center;
    justify-content: center;
}
.hp-audio[data-meta] .hp-audio-area {
    top: 44px;
}
/* --hp-deck-h AudioStage.layout()'tan (px) — konteyner sorgu birimleri eski Safari'de yok. */
.hp-audio-deck {
    position: relative;
    display: flex;
    align-items: center;
    flex: none;
    height: var(--hp-deck-h, 0px);
}
.hp-audio[data-position='left'] .hp-audio-deck {
    flex-direction: row-reverse;
}
.hp-audio-sleeve {
    position: relative;
    z-index: 2;
    flex: none;
    /* Açık genişlik + yükseklik: Safari esnek kutuda yüzde yükseklik + aspect-ratio'dan genişliği hesaplayamıyordu. */
    width: var(--hp-deck-h, 0px);
    height: var(--hp-deck-h, 0px);
    border-radius: 6px;
    overflow: hidden;
    background: radial-gradient(70% 70% at 30% 25%, #e5484d, transparent 75%), #26262d;
    background:
        radial-gradient(70% 70% at 30% 25%, color-mix(in srgb, var(--hp-color-accent, #e5484d) 70%, #fff 0%), transparent 75%),
        #26262d;
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
.hp-audio-sleeve img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.hp-audio-sleeve[hidden],
.hp-vinyl[hidden],
.hp-tonearm-holder[hidden] {
    display: none;
}
.hp-vinyl {
    position: relative;
    z-index: 1;
    flex: none;
    width: calc(var(--hp-deck-h, 0px) * 0.96);
    height: calc(var(--hp-deck-h, 0px) * 0.96);
    border-radius: 50%;
    pointer-events: auto;
    touch-action: none;
    -webkit-tap-highlight-color: transparent;
    outline: none;
    filter: drop-shadow(0 14px 26px rgba(0, 0, 0, 0.6));
    transition: margin 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
/* Kılıftan yarısı çıkmış plak; çalarken biraz daha dışarı kayar. */
.hp-audio[data-position='right'] .hp-vinyl {
    margin-left: calc(var(--hp-deck-h) * -0.56);
}
.hp-audio[data-position='left'] .hp-vinyl {
    margin-right: calc(var(--hp-deck-h) * -0.56);
}
.hp-audio[data-position='right'][data-playing] .hp-vinyl {
    margin-left: calc(var(--hp-deck-h) * -0.46);
}
.hp-audio[data-position='left'][data-playing] .hp-vinyl {
    margin-right: calc(var(--hp-deck-h) * -0.46);
}
.hp-audio:not([data-laid-out]) .hp-vinyl {
    transition: none;
}
.hp-vinyl[data-scratch]:not([data-live]) {
    cursor: grab;
}
.hp-audio[data-scratching] .hp-vinyl {
    cursor: grabbing;
}
.hp-vinyl:focus-visible {
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.7);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--hp-color-accent, #e5484d) 80%, transparent);
}
.hp-vinyl-disc {
    position: absolute;
    inset: 0;
    will-change: transform;
}
.hp-vinyl-disc svg,
.hp-tonearm svg {
    display: block;
    width: 100%;
    height: 100%;
}
/* Işık yansıması sabit kalır — dönüş böylece okunur. */
.hp-vinyl-sheen {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    pointer-events: none;
    background: conic-gradient(
        from 200deg,
        transparent 0deg,
        rgba(255, 255, 255, 0.13) 22deg,
        transparent 48deg,
        transparent 180deg,
        rgba(255, 255, 255, 0.09) 205deg,
        transparent 232deg
    );
    -webkit-mask: radial-gradient(circle, transparent 0 35%, #000 36% 99%, transparent 100%);
    mask: radial-gradient(circle, transparent 0 35%, #000 36% 99%, transparent 100%);
}
.hp-tonearm-holder {
    position: absolute;
    inset: 0;
    pointer-events: none;
}
.hp-audio[data-position='left'] .hp-tonearm-holder {
    transform: scaleX(-1);
}
.hp-tonearm {
    position: absolute;
    top: -6%;
    right: -14%;
    width: 46%;
    height: 92%;
    transform-origin: 70% 11%;
    transform: rotate(-26deg);
    transition: transform 0.6s cubic-bezier(0.3, 0.7, 0.2, 1);
    filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.5));
}
.hp-audio[data-playing] .hp-tonearm {
    transform: rotate(0deg);
}
@media (prefers-reduced-motion: reduce) {
    .hp-vinyl,
    .hp-tonearm {
        transition: none;
    }
}
/* Kısa player (ör. mobilde 16:9): başlık gizlenir, plak alanı büyür — data-short AudioStage.layout()'tan. */
.hp-audio[data-short][data-meta] .hp-audio-meta {
    display: none;
}
.hp-audio[data-short][data-meta] .hp-audio-area {
    top: 6px;
}
/* Ses modu: renkli zeminde seek bar'ın arka izi (%25 beyaz) kayboluyor, yalnızca buffer parçası görünüyordu —
   kontrollerin arkasına koyu bir geçiş, video modundaki kadar kontrast. */
.hp-audio::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: min(140px, 45%);
    background: linear-gradient(to top, rgba(0, 0, 0, 0.62), rgba(0, 0, 0, 0.28) 55%, transparent);
    pointer-events: none;
    z-index: 2;
}

:host([data-audio-compact]) .hp-audio {
    border-radius: var(--hp-radius);
    background: linear-gradient(120deg, #24242c, #141418);
    background:
        linear-gradient(120deg, color-mix(in srgb, var(--hp-color-accent, #e5484d) 16%, transparent), transparent 60%),
        var(--hp-color-surface, #141418);
}
.hp-bar-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    padding: 0 6px;
    color: var(--hp-color-on-surface, #fff);
    pointer-events: none;
}
.hp-bar-meta[data-empty] .hp-bar-text {
    display: none;
}
.hp-bar-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.25;
}
.hp-bar-title {
    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.hp-bar-sub {
    font-size: 11.5px;
    opacity: 0.72;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.hp-bar-sub:empty {
    display: none;
}
/* Çalarken küçük ekolayzır; duraklayınca alçak ve durgun. */
.hp-bar-eq {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    flex: none;
    width: 14px;
    height: 14px;
}
.hp-bar-eq i {
    flex: 1;
    height: 30%;
    border-radius: 1px;
    background: var(--hp-color-accent, #fff);
    transition: height 0.2s;
}
.hp-bar-meta[data-playing] .hp-bar-eq i {
    animation: hp-bar-eq 0.9s ease-in-out infinite alternate;
}
.hp-bar-meta[data-playing] .hp-bar-eq i:nth-child(2) {
    animation-duration: 0.7s;
    animation-delay: -0.3s;
}
.hp-bar-meta[data-playing] .hp-bar-eq i:nth-child(3) {
    animation-duration: 1.1s;
    animation-delay: -0.6s;
}
@keyframes hp-bar-eq {
    from {
        height: 25%;
    }
    to {
        height: 100%;
    }
}
@media (prefers-reduced-motion: reduce) {
    .hp-bar-meta[data-playing] .hp-bar-eq i {
        animation: none;
        height: 70%;
    }
}

/* İnce çubukta sahne gizli (sonda: .hp-audio[data-meta] .hp-audio-meta ile aynı özgüllük). */
:host([data-audio-compact]) .hp-audio > *,
:host([data-audio-compact]) .hp-audio::after {
    display: none;
}
`;
function installAudioStage(ctx, options) {
  adoptStyle(ctx.layerEl, "audio", css);
  const stage = new AudioStage(ctx);
  stage.update(options);
  return stage;
}
export {
  AudioStage,
  installAudioStage
};
