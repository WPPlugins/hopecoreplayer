/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, h as formatTime } from "./player-Fg5MUbEH.js";
const css = `/* ── Sprite önizlemesi (sprite-thumbnails plugin'i) — seek bar'ın üstünde,
   kare + altında zaman. Konum JS'te translateX(px) ile (kenarlarda taşmıyor). */
.hp-sprite-tooltip {
    position: absolute;
    bottom: calc(100% + 8px);
    left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    pointer-events: none;
    visibility: hidden;
    z-index: 20;
}
.hp-sprite-tooltip[data-visible] {
    visibility: visible;
}
.hp-sprite-image {
    border-radius: calc(var(--hp-radius) * 0.75);
    border: 2px solid color-mix(in srgb, var(--hp-color-on-surface) 85%, transparent);
    background-repeat: no-repeat;
    box-shadow: var(--hp-pop-shadow, 0 4px 14px rgba(0, 0, 0, 0.35));
    background-color: #000;
}
.hp-sprite-time {
    padding: 2px 6px;
    border-radius: 4px;
    background: var(--hp-tooltip-bg);
    color: var(--hp-tooltip-text);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}
`;
const MAX_CACHED_SHEETS = 8;
const SHEET_TEMPLATE = /%(0(\d+))?d/;
class SpriteThumbnails {
  constructor(ctx, options) {
    __publicField(this, "tooltip");
    __publicField(this, "imageEl");
    __publicField(this, "timeEl");
    __publicField(this, "sheets", /* @__PURE__ */ new Map());
    __publicField(this, "vttCues", null);
    __publicField(this, "vttLoading", null);
    /** Çok parçalı modda otomatik hesaplanan sheet süresi (ilk sheet yüklenince). */
    __publicField(this, "derivedSheetDuration", null);
    /** `lowRes` sheet'i — LRU dışında, hep bellekte. */
    __publicField(this, "lowSheet", null);
    /** Son çizilen asıl karenin genişliği (VTT'de `width` yok). */
    __publicField(this, "lastFrameWidth", 0);
    __publicField(this, "warmed", false);
    __publicField(this, "hovering", false);
    __publicField(this, "lastClientX", 0);
    __publicField(this, "rafId", null);
    __publicField(this, "destroyed", false);
    __publicField(this, "abort", new AbortController());
    // ── olaylar ──
    __publicField(this, "onPointerEnter", (e) => {
      this.hovering = true;
      this.lastClientX = e.clientX;
      this.warm();
      this.scheduleRender();
    });
    __publicField(this, "onPointerMove", (e) => {
      this.hovering = true;
      this.lastClientX = e.clientX;
      this.scheduleRender();
    });
    __publicField(this, "onPointerLeave", () => {
      this.hovering = false;
      this.tooltip.removeAttribute("data-visible");
    });
    /** İlk ihtiyaç anında (hover / oynatma) kaynağı hazırla — kurulumda hiçbir şey indirilmiyor. */
    __publicField(this, "warm", () => {
      var _a;
      if (this.warmed || this.destroyed) return;
      this.warmed = true;
      if ((_a = this.options.lowRes) == null ? void 0 : _a.url) this.lowSheet = this.createSheet(this.options.lowRes.url, () => this.hovering && this.scheduleRender());
      if (this.options.vtt) {
        void this.loadVtt();
        return;
      }
      const duration = this.ctx.videoEl.duration;
      const t = Number.isFinite(duration) ? this.ctx.videoEl.currentTime : 0;
      void this.ensureSheet(this.sheetUrl(this.isMultiSheet() && this.sheetDuration() === null ? 0 : this.sheetIndexAt(t)));
    });
    this.ctx = ctx;
    this.options = options;
    this.tooltip = document.createElement("div");
    this.tooltip.setAttribute("part", "sprite-tooltip");
    this.tooltip.className = "hp-sprite-tooltip";
    this.imageEl = document.createElement("div");
    this.imageEl.className = "hp-sprite-image";
    this.timeEl = document.createElement("div");
    this.timeEl.className = "hp-sprite-time";
    this.tooltip.append(this.imageEl, this.timeEl);
    adoptStyle(ctx.seekBar.el, "sprite-thumbnails", css);
    ctx.seekBar.el.appendChild(this.tooltip);
    ctx.seekBar.suppressHoverTime("sprite", true);
    const signal = this.abort.signal;
    ctx.seekBar.el.addEventListener("pointerenter", this.onPointerEnter, { signal });
    ctx.seekBar.el.addEventListener("pointermove", this.onPointerMove, { signal });
    ctx.seekBar.el.addEventListener("pointerleave", this.onPointerLeave, { signal });
    ctx.videoEl.addEventListener("play", this.warm, { signal });
  }
  destroy() {
    this.destroyed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.abort.abort();
    this.tooltip.remove();
    this.ctx.seekBar.suppressHoverTime("sprite", false);
    for (const sheet of this.sheets.values()) sheet.img.src = "";
    if (this.lowSheet) this.lowSheet.img.src = "";
    this.sheets.clear();
  }
  scheduleRender() {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      this.render();
    });
  }
  // ── çizim ──
  render() {
    var _a, _b, _c;
    if (!this.hovering || this.destroyed) return;
    const duration = this.ctx.videoEl.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;
    const seconds = this.ctx.seekBar.ratioAtClientX(this.lastClientX) * duration;
    const label = (_b = (_a = this.ctx.seekBar).markerLabelAt) == null ? void 0 : _b.call(_a, this.lastClientX);
    this.timeEl.textContent = label ? `${label} · ${formatTime(seconds)}` : formatTime(seconds);
    const hi = this.isNetworkEligible() ? this.frameAt(seconds, duration) : null;
    if (hi) this.lastFrameWidth = hi.w;
    const frame = hi ?? this.lowResFrameAt(seconds, duration);
    const img = hi ? this.sheets.get(hi.url).img : (_c = this.lowSheet) == null ? void 0 : _c.img;
    if (frame && img) {
      const target = (this.options.displayWidth ?? (hi ? hi.w : this.options.width || this.lastFrameWidth || frame.w)) * this.scale();
      const k = target / frame.w;
      this.imageEl.style.display = "";
      this.imageEl.toggleAttribute("data-lowres", !hi);
      this.imageEl.style.width = `${target}px`;
      this.imageEl.style.height = `${frame.h * k}px`;
      this.imageEl.style.backgroundImage = `url("${frame.url}")`;
      this.imageEl.style.backgroundSize = `${img.naturalWidth * k}px ${img.naturalHeight * k}px`;
      this.imageEl.style.backgroundPosition = `${-frame.x * k}px ${-frame.y * k}px`;
    } else if (!this.imageEl.style.backgroundImage) {
      this.imageEl.style.display = "none";
    }
    this.tooltip.setAttribute("data-visible", "");
    const barRect = this.ctx.seekBar.el.getBoundingClientRect();
    const tipWidth = this.tooltip.offsetWidth;
    const x = Math.min(Math.max(this.lastClientX - barRect.left - tipWidth / 2, 0), Math.max(barRect.width - tipWidth, 0));
    this.tooltip.style.transform = `translateX(${x}px)`;
  }
  scale() {
    const responsive = this.options.responsive;
    const playerWidth = this.ctx.playerWidth();
    return responsive && playerWidth && playerWidth < responsive ? playerWidth / responsive : 1;
  }
  isNetworkEligible() {
    var _a;
    const nav = navigator;
    const downlink = (_a = nav.connection) == null ? void 0 : _a.downlink;
    const anyReady = Array.from(this.sheets.values()).some((s) => s.ready);
    return downlink === void 0 || downlink >= (this.options.downlink ?? 2) || anyReady;
  }
  // ── kare çözümleme ──
  /** `lowRes` sheet'inden saniyedeki kare (hazır değilse null). */
  lowResFrameAt(seconds, duration) {
    var _a;
    const o = this.options.lowRes;
    const img = ((_a = this.lowSheet) == null ? void 0 : _a.ready) ? this.lowSheet.img : null;
    if (!o || !img || !o.width || !o.height) return null;
    const columns = Math.max(1, Math.floor(img.naturalWidth / o.width));
    const count = columns * Math.max(1, Math.floor(img.naturalHeight / o.height));
    const interval = o.interval || duration / count;
    const i = Math.min(count - 1, Math.max(0, Math.floor(seconds / interval)));
    return { url: o.url, x: i % columns * o.width, y: Math.floor(i / columns) * o.height, w: o.width, h: o.height };
  }
  /** Saniyedeki kareyi döner; gereken sheet hazır değilse yüklemeyi başlatıp null döner (yüklenince render tekrar çağrılır). */
  frameAt(seconds, duration) {
    return this.options.vtt ? this.vttFrameAt(seconds) : this.gridFrameAt(seconds, duration);
  }
  isMultiSheet() {
    var _a;
    return !!((_a = this.options.sheets) == null ? void 0 : _a.length) || SHEET_TEMPLATE.test(this.options.url ?? "");
  }
  /** Tek sheet → Infinity (tüm video); çok parçalı → verilen ya da ilk sheet'ten hesaplanan süre; henüz bilinmiyorsa null. */
  sheetDuration() {
    if (!this.isMultiSheet()) return Infinity;
    return this.options.sheetDuration ?? this.derivedSheetDuration;
  }
  sheetIndexAt(seconds) {
    var _a;
    const d = this.sheetDuration();
    if (d === null || d === Infinity) return 0;
    let index = Math.floor(Math.max(0, seconds) / d);
    if ((_a = this.options.sheets) == null ? void 0 : _a.length) index = Math.min(index, this.options.sheets.length - 1);
    return index;
  }
  /** 0 tabanlı sheet index'inden URL. */
  sheetUrl(index) {
    var _a;
    if ((_a = this.options.sheets) == null ? void 0 : _a.length) return this.options.sheets[Math.min(index, this.options.sheets.length - 1)];
    const url = this.options.url ?? "";
    const number = index + (this.options.firstSheetIndex ?? 1);
    return url.replace(SHEET_TEMPLATE, (_m, _p, width) => String(number).padStart(width ? Number(width) : 0, "0"));
  }
  gridFrameAt(seconds, duration) {
    const { width, height } = this.options;
    if (!width || !height) return null;
    const interval = this.options.interval || 1;
    const sheetDuration = this.sheetDuration();
    if (sheetDuration === null) {
      void this.ensureSheet(this.sheetUrl(0));
      return null;
    }
    const lastIndex = sheetDuration === Infinity ? 0 : this.sheetIndexAt(Math.max(0, duration - 1e-3));
    const index = Math.min(this.sheetIndexAt(seconds), lastIndex);
    const url = this.sheetUrl(index);
    this.preloadAround(index, lastIndex);
    const sheet = this.sheets.get(url);
    if (!(sheet == null ? void 0 : sheet.ready)) {
      void this.ensureSheet(url);
      return null;
    }
    this.touch(url);
    const columns = Math.max(1, Math.floor(sheet.img.naturalWidth / width));
    const rows = Math.max(1, Math.floor(sheet.img.naturalHeight / height));
    const local = sheetDuration === Infinity ? seconds : seconds - index * sheetDuration;
    const frameIndex = Math.min(Math.max(0, Math.floor(local / interval)), columns * rows - 1);
    return { url, x: frameIndex % columns * width, y: Math.floor(frameIndex / columns) * height, w: width, h: height };
  }
  preloadAround(index, lastIndex) {
    const n = this.options.preloadSheets ?? 1;
    for (let d = 1; d <= n; d++) {
      if (index + d <= lastIndex) void this.ensureSheet(this.sheetUrl(index + d));
      if (index - d >= 0) void this.ensureSheet(this.sheetUrl(index - d));
    }
  }
  vttFrameAt(seconds) {
    if (!this.vttCues) {
      void this.loadVtt();
      return null;
    }
    const cues = this.vttCues;
    if (!cues.length) return null;
    let lo = 0;
    let hi = cues.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (cues[mid].start <= seconds) lo = mid;
      else hi = mid - 1;
    }
    const cue = cues[lo];
    const neighbours = [cues[lo + 1], cues[lo - 1]].filter((c) => !!c && c.url !== cue.url);
    neighbours.forEach((c) => void this.ensureSheet(c.url));
    const sheet = this.sheets.get(cue.url);
    if (!(sheet == null ? void 0 : sheet.ready)) {
      void this.ensureSheet(cue.url);
      return null;
    }
    this.touch(cue.url);
    const rect = cue.rect ?? { x: 0, y: 0, w: sheet.img.naturalWidth, h: sheet.img.naturalHeight };
    return { url: cue.url, ...rect };
  }
  // ── yükleme / cache ──
  ensureSheet(url) {
    if (!url) return Promise.resolve();
    const existing = this.sheets.get(url);
    if (existing) return existing.promise;
    const sheet = this.createSheet(url, (img) => {
      this.learnSheetDuration(img);
      if (this.hovering) this.scheduleRender();
    });
    this.sheets.set(url, sheet);
    this.evict();
    return sheet.promise;
  }
  /** Görseli yükler; decode bitmeden hazır sayılmaz (sheet geçişinde titreme olmasın). */
  createSheet(url, onReady) {
    const img = new Image();
    img.decoding = "async";
    const sheet = { img, ready: false, failed: false, promise: Promise.resolve() };
    sheet.promise = new Promise((resolve) => {
      img.onload = () => {
        const done = () => {
          if (this.destroyed) return resolve();
          sheet.ready = true;
          onReady(img);
          resolve();
        };
        img.decode ? img.decode().then(done, done) : done();
      };
      img.onerror = () => {
        sheet.failed = true;
        resolve();
      };
    });
    img.src = url;
    return sheet;
  }
  /** Çok parçalı modda `sheetDuration` verilmediyse ilk yüklenen sheet'in ızgara kapasitesinden hesapla. */
  learnSheetDuration(img) {
    if (this.derivedSheetDuration !== null || this.options.vtt || !this.isMultiSheet() || this.options.sheetDuration) return;
    const { width, height } = this.options;
    if (!width || !height) return;
    const capacity = Math.max(1, Math.floor(img.naturalWidth / width)) * Math.max(1, Math.floor(img.naturalHeight / height));
    this.derivedSheetDuration = capacity * (this.options.interval || 1);
  }
  /** LRU: kullanılan sheet'i sona taşı. */
  touch(url) {
    const sheet = this.sheets.get(url);
    if (!sheet) return;
    this.sheets.delete(url);
    this.sheets.set(url, sheet);
  }
  evict() {
    while (this.sheets.size > MAX_CACHED_SHEETS) {
      const oldest = this.sheets.keys().next().value;
      const sheet = this.sheets.get(oldest);
      sheet.img.onload = null;
      sheet.img.onerror = null;
      this.sheets.delete(oldest);
    }
  }
  loadVtt() {
    if (this.vttLoading) return this.vttLoading;
    const vttUrl = this.options.vtt;
    this.vttLoading = fetch(vttUrl).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.text();
    }).then((text) => {
      if (this.destroyed) return;
      this.vttCues = parseThumbnailVtt(text, new URL(vttUrl, document.baseURI).href);
      if (this.vttCues.length) void this.ensureSheet(this.vttCues[0].url);
      if (this.hovering) this.scheduleRender();
    }).catch((err) => {
      console.warn("[HopePlayer sprite-thumbnails] VTT yüklenemedi:", err);
      this.vttCues = [];
    });
    return this.vttLoading;
  }
}
function parseVttTime(value) {
  const parts = value.trim().split(":").map(Number);
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}
function parseThumbnailVtt(text, baseUrl) {
  var _a;
  const cues = [];
  const blocks = text.replace(/\r/g, "").split(/\n\n+/);
  for (const block of blocks) {
    const lines = block.split("\n").filter(Boolean);
    const timingIndex = lines.findIndex((l) => l.includes("-->"));
    if (timingIndex === -1) continue;
    const [startStr, endStr] = lines[timingIndex].split("-->");
    const target = (_a = lines[timingIndex + 1]) == null ? void 0 : _a.trim();
    if (!startStr || !endStr || !target) continue;
    const [path, hash] = target.split("#");
    const match = hash == null ? void 0 : hash.match(/xywh=(\d+),(\d+),(\d+),(\d+)/);
    cues.push({
      start: parseVttTime(startStr),
      end: parseVttTime(endStr.trim().split(/\s+/)[0]),
      url: new URL(path, baseUrl).href,
      rect: match ? { x: +match[1], y: +match[2], w: +match[3], h: +match[4] } : null
    });
  }
  return cues.sort((a, b) => a.start - b.start);
}
function installSpriteThumbnails(ctx, options) {
  return new SpriteThumbnails(ctx, options);
}
export {
  SpriteThumbnails,
  installSpriteThumbnails
};
