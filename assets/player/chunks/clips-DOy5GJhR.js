/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, c as createIcon, h as formatTime, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { s as shareBaseUrl, c as copyText, N as NETWORK_NAMES, n as networkUrl } from "./shareNetworks-FWMBO88F.js";
import { s as seekWhenReady } from "./seekWhenReady-C3WbTl81.js";
const strings = {
  tr: {
    clip: "Klip oluştur",
    clipTitle: "Klip oluştur",
    clipStart: "Başlangıç",
    clipEnd: "Bitiş",
    clipLength: (time) => `Uzunluk ${time}`,
    clipPreview: "Önizle",
    clipCopy: "Kopyala",
    clipCopied: "Kopyalandı",
    clipClose: "Klibi kapat",
    clipMore: "Diğer…",
    clipBadge: (time) => `Klip · ${time}`,
    clipWatchAll: "Tüm videoyu izle"
  },
  en: {
    clip: "Create clip",
    clipTitle: "Create a clip",
    clipStart: "Start",
    clipEnd: "End",
    clipLength: (time) => `Length ${time}`,
    clipPreview: "Preview",
    clipCopy: "Copy",
    clipCopied: "Copied",
    clipClose: "Close clip",
    clipMore: "More…",
    clipBadge: (time) => `Clip · ${time}`,
    clipWatchAll: "Watch full video"
  }
};
const css = `/* ── Klip (options.clips) ── */
.hp-clip {
    position: absolute;
    top: 12px;
    left: 50%;
    z-index: 26;
    display: grid;
    gap: 10px;
    width: min(380px, calc(100% - 24px));
    max-height: calc(100% - 96px);
    overflow-y: auto;
    box-sizing: border-box;
    padding: 14px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 12px;
    background: var(--hp-panel-bg);
    backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    color: var(--hp-panel-text);
    box-shadow: var(--hp-card-shadow, 0 16px 40px -12px rgba(0, 0, 0, 0.6));
    font: 13px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    transform: translateX(-50%);
    animation: hp-redirect-fade 0.2s ease-out;
}
.hp-clip-head,
.hp-clip-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}
.hp-clip-title {
    font-weight: 600;
    font-size: 15px;
}
.hp-clip-icon {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font-size: 13px;
    cursor: pointer;
}
.hp-clip-icon:hover,
.hp-clip-net:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 14%, transparent);
}
.hp-clip-times {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
}
.hp-clip-time {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    padding: 6px 8px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 8px;
}
.hp-clip-time small {
    flex-basis: 100%;
    opacity: 0.7;
    font-size: 11px;
}
.hp-clip-value {
    flex: 1;
    text-align: center;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}
.hp-clip-time .hp-clip-net {
    width: 24px;
    padding: 2px 0;
}
.hp-clip-meta span {
    opacity: 0.8;
}
.hp-clip-preview,
.hp-clip-copy {
    padding: 6px 12px;
    border: 0;
    border-radius: 8px;
    background: var(--hp-color-accent);
    color: var(--hp-color-on-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
}
.hp-clip-link {
    display: flex;
    gap: 6px;
}
.hp-clip-link input {
    flex: 1;
    min-width: 0;
    padding: 7px 10px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 8px;
    background: color-mix(in srgb, var(--hp-panel-text) 8%, transparent);
    color: inherit;
    font: inherit;
}
.hp-clip-networks {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.hp-clip-net {
    padding: 5px 10px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
}

/* Seek bar üzerindeki aralık */
.hp-clip-range {
    position: absolute;
    top: 50%;
    z-index: 2;
    height: calc(var(--hp-seek-track-h) + 6px);
    box-sizing: border-box;
    border: 2px solid var(--hp-color-accent);
    border-radius: 4px;
    background: color-mix(in srgb, var(--hp-color-accent) 30%, transparent);
    transform: translateY(-50%);
    pointer-events: none;
}
.hp-clip-range[data-static] {
    height: calc(var(--hp-seek-track-h) + 2px);
    border-width: 1px;
}
.hp-clip-handle {
    position: absolute;
    top: 50%;
    width: 12px;
    height: 22px;
    border-radius: 4px;
    background: var(--hp-color-accent);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
    transform: translate(-50%, -50%);
    cursor: ew-resize;
    pointer-events: auto;
    touch-action: none;
}
.hp-clip-handle[data-edge='start'] {
    left: 0;
}
.hp-clip-handle[data-edge='end'] {
    left: 100%;
}
.hp-clip-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    z-index: 23;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 4px 4px 10px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.62);
    color: #fff;
    font: 600 12px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}
.hp-clip-badge button {
    padding: 3px 10px;
    border: 0;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
    color: inherit;
    font: inherit;
    cursor: pointer;
}
/* Dar player: kopyala satırı kaydırmadan görünsün. */
.video-area[data-compact] .hp-clip {
    top: 6px;
    gap: 6px;
    padding: 8px 10px;
    max-height: calc(100% - 64px);
}
.video-area[data-compact] .hp-clip-title {
    font-size: 13px;
}
.video-area[data-compact] .hp-clip-time {
    padding: 2px 6px;
}
.video-area[data-compact] .hp-clip-time small,
.video-area[data-compact] .hp-clip-networks {
    display: none;
}
.video-area[data-compact] .hp-clip-preview,
.video-area[data-compact] .hp-clip-copy {
    padding: 4px 10px;
}
.video-area[data-compact] .hp-clip-link input {
    padding: 4px 8px;
}
`;
const SCISSORS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z M4.3 6.5a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z M2.5 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z M4.3 17.5a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z M9.1 7.9L21 17.6L19.8 19L7.9 9.3Z M7.9 14.7L19.8 5L21 6.4L9.1 16.1Z"/></svg>';
const DEFAULT_NETWORKS = ["x", "whatsapp", "telegram", "email"];
function parseClipParam(raw) {
  if (!raw) return null;
  const m = /^\s*([\d.:]+)\s*[-~]\s*([\d.:]+)\s*$/.exec(raw);
  if (!m) return null;
  const sec = (v) => v.includes(":") ? v.split(":").reduce((a2, p) => a2 * 60 + Number(p), 0) : Number(v);
  const a = sec(m[1]);
  const b = sec(m[2]);
  return Number.isFinite(a) && Number.isFinite(b) && b > a && a >= 0 ? [a, b] : null;
}
const fmt = (n) => Math.abs(n - Math.round(n)) < 0.05 ? String(Math.round(n)) : n.toFixed(1);
class Clips {
  constructor(ctx, options) {
    __publicField(this, "button", null);
    __publicField(this, "editor", null);
    __publicField(this, "start", 0);
    __publicField(this, "end", 0);
    /** Önizleme ya da ?clip= oynatması: bu aralıkta kal. */
    __publicField(this, "bound", null);
    __publicField(this, "mark", null);
    __publicField(this, "badge", null);
    __publicField(this, "copyTimer", null);
    __publicField(this, "param");
    __publicField(this, "abort", new AbortController());
    // ── Oynatma sınırı ──
    __publicField(this, "onTime", () => {
      const b = this.bound;
      if (!b) return;
      const v = this.ctx.videoEl;
      if (v.currentTime >= b.end - 0.05) {
        if (b.loop) v.currentTime = b.start;
        else {
          v.pause();
          if (!this.badge) this.bound = null;
        }
      }
    });
    /** Aralığın dışına sarılırsa klip modundan çıkılır. */
    __publicField(this, "onSeeking", () => {
      const b = this.bound;
      if (!b || !this.badge) return;
      const t = this.ctx.videoEl.currentTime;
      if (t < b.start - 0.5 || t > b.end + 0.5) this.exitClip(true);
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "clips", css);
    adoptStyle(ctx.seekBarEl, "clips", css);
    this.param = options.param || "clip";
    if (options.button !== false) {
      const { btn } = ctx.addButton(ctx.i18n.clip, SCISSORS_ICON, () => this.editor ? this.close() : this.open());
      this.button = btn;
    }
    ctx.videoEl.addEventListener("timeupdate", this.onTime, { signal: this.abort.signal });
    ctx.videoEl.addEventListener("seeking", this.onSeeking, { signal: this.abort.signal });
    if (options.readParam !== false) this.applyParam();
  }
  get min() {
    return Math.max(1, this.options.minDuration ?? 3);
  }
  get max() {
    return Math.max(this.min, this.options.maxDuration ?? 60);
  }
  get duration() {
    const d = this.ctx.videoEl.duration;
    return Number.isFinite(d) ? d : 0;
  }
  refreshLabels() {
    var _a;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", this.ctx.i18n.clip);
    if (this.editor) {
      this.close();
      this.open();
    }
    if (this.badge && this.bound) this.showBadge(this.bound.end - this.bound.start);
  }
  destroy() {
    var _a;
    this.close();
    this.exitClip(false);
    (_a = this.button) == null ? void 0 : _a.remove();
    this.abort.abort();
  }
  url() {
    const u = new URL(shareBaseUrl(this.options.url, [this.param, "t"]));
    u.searchParams.set(this.param, `${fmt(this.start)}-${fmt(this.end)}`);
    return u.toString();
  }
  emit(state, network) {
    const b = this.bound && (state === "play" || state === "exit") ? this.bound : null;
    const start = b ? b.start : this.start;
    const end = b ? b.end : this.end;
    return this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:clip", { detail: { state, start, end, url: this.url(), network }, cancelable: state === "copy" || state === "share" })
    );
  }
  // ── Seçici ──
  /** Klip seçiciyi aç: aralık o anki saniyeden başlar. */
  open() {
    var _a;
    if (this.editor || this.ctx.isLive() || !this.duration) return;
    this.exitClip(false);
    const v = this.ctx.videoEl;
    v.pause();
    const len = Math.min(this.max, Math.max(this.min, this.options.defaultDuration ?? 15));
    this.start = Math.max(0, Math.min(Math.floor(v.currentTime), this.duration - this.min));
    this.end = Math.min(this.duration, this.start + len);
    const t = this.ctx.i18n;
    const panel = document.createElement("div");
    panel.className = "hp-clip";
    panel.setAttribute("part", "clip");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", t.clipTitle);
    const head = document.createElement("div");
    head.className = "hp-clip-head";
    const h = document.createElement("span");
    h.className = "hp-clip-title";
    h.textContent = t.clipTitle;
    const close = this.iconBtn("close", t.clipClose, () => this.close());
    head.append(h, close);
    const times = document.createElement("div");
    times.className = "hp-clip-times";
    const startEl = document.createElement("span");
    const endEl = document.createElement("span");
    times.append(this.timeBox(t.clipStart, startEl, "start"), this.timeBox(t.clipEnd, endEl, "end"));
    const meta = document.createElement("div");
    meta.className = "hp-clip-meta";
    const lengthEl = document.createElement("span");
    const preview = document.createElement("button");
    preview.type = "button";
    preview.className = "hp-clip-preview";
    preview.textContent = t.clipPreview;
    preview.addEventListener("click", () => this.preview());
    meta.append(lengthEl, preview);
    const row = document.createElement("div");
    row.className = "hp-clip-link";
    const input = document.createElement("input");
    input.type = "text";
    input.readOnly = true;
    input.setAttribute("aria-label", t.clipTitle);
    input.addEventListener("focus", () => input.select());
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "hp-clip-copy";
    copy.textContent = t.clipCopy;
    copy.addEventListener("click", () => {
      if (!this.emit("copy")) return;
      const done = () => {
        copy.textContent = t.clipCopied;
        if (this.copyTimer) clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() => copy.textContent = t.clipCopy, 2e3);
      };
      void copyText(input.value, input).then(done, done);
    });
    row.append(input, copy);
    panel.append(head, times, meta, row);
    const networks = this.options.networks ?? DEFAULT_NETWORKS;
    const native = typeof navigator.share === "function";
    if (networks.length || native) {
      const list = document.createElement("div");
      list.className = "hp-clip-networks";
      const title = this.options.title ?? document.title;
      for (const n of networks) {
        if (!NETWORK_NAMES[n]) continue;
        list.appendChild(
          this.textBtn(NETWORK_NAMES[n], () => {
            if (!this.emit("share", n)) return;
            const target = networkUrl(n, this.url(), title);
            if (n === "email") location.href = target;
            else window.open(target, "_blank", "noopener,width=640,height=560");
          })
        );
      }
      if (native)
        list.appendChild(
          this.textBtn(t.clipMore, () => {
            if (this.emit("share", "native")) void navigator.share({ url: this.url(), title }).catch(() => {
            });
          })
        );
      panel.appendChild(list);
    }
    for (const ev of ["pointerdown", "click", "dblclick"]) panel.addEventListener(ev, (e) => e.stopPropagation());
    panel.addEventListener("keydown", (e) => {
      var _a2;
      if (e.key === "Escape") {
        this.close();
        (_a2 = this.button) == null ? void 0 : _a2.focus();
      }
      e.stopPropagation();
    });
    const range = this.rangeEl(true);
    this.ctx.seekBarEl.appendChild(range);
    this.ctx.overlayEl.appendChild(panel);
    this.editor = { panel, range, startEl, endEl, lengthEl, input };
    this.ctx.holdChrome(true);
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-expanded", "true");
    this.render();
    copy.focus({ preventScroll: true });
    this.emit("open");
  }
  close() {
    var _a;
    if (!this.editor) return;
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.editor.panel.remove();
    this.editor.range.remove();
    this.editor = null;
    if (this.bound && !this.badge) this.bound = null;
    this.ctx.holdChrome(false);
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-expanded", "false");
  }
  iconBtn(icon, label, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hp-clip-icon";
    b.setAttribute("aria-label", label);
    b.appendChild(createIcon(icon));
    b.addEventListener("click", onClick);
    return b;
  }
  textBtn(text, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hp-clip-net";
    b.textContent = text;
    b.addEventListener("click", onClick);
    return b;
  }
  /** "Başlangıç 1:20 [−][+]" — klavye / dokunmatikle 1 sn ayar. */
  timeBox(label, valueEl, edge) {
    const box = document.createElement("div");
    box.className = "hp-clip-time";
    const l = document.createElement("small");
    l.textContent = label;
    valueEl.className = "hp-clip-value";
    const minus = this.textBtn("−", () => this.nudge(edge, -1));
    const plus = this.textBtn("+", () => this.nudge(edge, 1));
    minus.setAttribute("aria-label", `${label} −1`);
    plus.setAttribute("aria-label", `${label} +1`);
    box.append(l, minus, valueEl, plus);
    return box;
  }
  nudge(edge, delta) {
    this.setEdge(edge, (edge === "start" ? this.start : this.end) + delta);
  }
  /** Uç taşınır; uzunluk min–max arasında kalır (gerekirse diğer uç da kayar). */
  setEdge(edge, value) {
    const d = this.duration;
    if (edge === "start") {
      this.start = Math.max(0, Math.min(value, d - this.min));
      if (this.end - this.start < this.min) this.end = Math.min(d, this.start + this.min);
      if (this.end - this.start > this.max) this.end = this.start + this.max;
    } else {
      this.end = Math.min(d, Math.max(value, this.min));
      if (this.end - this.start < this.min) this.start = Math.max(0, this.end - this.min);
      if (this.end - this.start > this.max) this.start = this.end - this.max;
    }
    this.render();
  }
  render() {
    const e = this.editor;
    if (!e) return;
    const t = this.ctx.i18n;
    e.startEl.textContent = formatTime(this.start);
    e.endEl.textContent = formatTime(this.end);
    e.lengthEl.textContent = t.clipLength(formatTime(this.end - this.start));
    e.input.value = this.url();
    this.placeRange(e.range, this.start, this.end);
  }
  placeRange(el, start, end) {
    const d = this.duration || 1;
    el.style.left = `${start / d * 100}%`;
    el.style.width = `${(end - start) / d * 100}%`;
  }
  /** Seek bar üzerindeki aralık; `editable` ise iki tutamaç sürüklenebilir. */
  rangeEl(editable) {
    const range = document.createElement("div");
    range.className = "hp-clip-range";
    range.setAttribute("part", "clip-range");
    if (!editable) return range;
    for (const edge of ["start", "end"]) {
      const handle = document.createElement("div");
      handle.className = "hp-clip-handle";
      handle.setAttribute("data-edge", edge);
      handle.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        e.preventDefault();
        handle.setPointerCapture(e.pointerId);
        const move = (ev) => this.setEdge(edge, this.ctx.ratioAtClientX(ev.clientX) * this.duration);
        const up = () => {
          handle.removeEventListener("pointermove", move);
          handle.removeEventListener("pointerup", up);
          handle.removeEventListener("pointercancel", up);
        };
        handle.addEventListener("pointermove", move);
        handle.addEventListener("pointerup", up);
        handle.addEventListener("pointercancel", up);
      });
      range.appendChild(handle);
    }
    return range;
  }
  /** Seçili aralığı bir kez oynat. */
  preview() {
    this.bound = { start: this.start, end: this.end, loop: false };
    const v = this.ctx.videoEl;
    seekWhenReady(v, this.start, { done: () => void v.play().catch(() => {
    }) });
  }
  applyParam() {
    const r = parseClipParam(new URLSearchParams(location.search).get(this.param));
    if (!r) return;
    const v = this.ctx.videoEl;
    const startClip = () => {
      if (this.ctx.isLive()) return;
      const d = this.duration;
      const start = Math.min(r[0], Math.max(0, d - 1));
      const end = Math.min(r[1], d, start + this.max);
      if (end - start < 0.5) return;
      this.start = start;
      this.end = end;
      this.bound = { start, end, loop: this.options.loop !== false };
      this.mark = this.rangeEl(false);
      this.mark.setAttribute("data-static", "");
      this.placeRange(this.mark, start, end);
      this.ctx.seekBarEl.appendChild(this.mark);
      this.showBadge(end - start);
      seekWhenReady(v, start);
      this.emit("play");
    };
    if (v.readyState >= 1 && this.duration) startClip();
    else v.addEventListener("loadedmetadata", startClip, { once: true });
  }
  showBadge(length) {
    var _a;
    (_a = this.badge) == null ? void 0 : _a.remove();
    const t = this.ctx.i18n;
    const badge = document.createElement("div");
    badge.className = "hp-clip-badge";
    badge.setAttribute("part", "clip-badge");
    const label = document.createElement("span");
    label.textContent = t.clipBadge(formatTime(length));
    const all = document.createElement("button");
    all.type = "button";
    all.textContent = t.clipWatchAll;
    all.addEventListener("click", (e) => {
      e.stopPropagation();
      this.exitClip(true);
    });
    badge.append(label, all);
    this.ctx.overlayEl.appendChild(badge);
    this.badge = badge;
  }
  exitClip(emit) {
    var _a, _b;
    if (!this.badge && !this.mark) return;
    if (emit) this.emit("exit");
    this.bound = null;
    (_a = this.badge) == null ? void 0 : _a.remove();
    (_b = this.mark) == null ? void 0 : _b.remove();
    this.badge = null;
    this.mark = null;
  }
}
registerLocaleStrings(strings);
function installClips(ctx, options) {
  return new Clips(ctx, options);
}
export {
  Clips,
  installClips
};
