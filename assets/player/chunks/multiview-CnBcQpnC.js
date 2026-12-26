/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const strings = {
  tr: {
    multiviewLayout: "Bölünmüş ekran",
    multiviewCameras: "Kameralar",
    multiviewWatching: "İzleniyor",
    multiviewSwitch: (label) => `${label} kamerasına geç`,
    multiviewNotStarted: "Henüz başlamadı"
  },
  en: {
    multiviewLayout: "Split view",
    multiviewCameras: "Cameras",
    multiviewWatching: "Watching",
    multiviewSwitch: (label) => `Switch to ${label}`,
    multiviewNotStarted: "Not started yet"
  }
};
const css = `/* ── Çoklu kamera (options.multiview) ── */
.hp-mv {
    position: absolute;
    z-index: 19;
    pointer-events: none;
}
.hp-mv[data-ad] {
    display: none;
}
.hp-mv-tile {
    position: relative;
    display: block;
    overflow: hidden;
    padding: 0;
    border: 2px solid transparent;
    border-radius: 8px;
    background: #0b0b0f;
    color: #fff;
    font: 600 12px/1.3 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
    pointer-events: auto;
    transition:
        border-color 0.15s,
        transform 0.15s,
        opacity 0.2s;
}
.hp-mv-tile:hover {
    border-color: rgba(255, 255, 255, 0.55);
}
.hp-mv-tile[data-active] {
    border-color: var(--hp-color-accent, #fff);
    cursor: default;
}
.hp-mv-tile:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
.hp-mv-media {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
}
.hp-mv-tile[data-waiting] .hp-mv-media {
    opacity: 0.35;
}
.hp-mv-label,
.hp-mv-badge {
    position: absolute;
    max-width: calc(100% - 12px);
    overflow: hidden;
    padding: 2px 6px;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.6);
    white-space: nowrap;
    text-overflow: ellipsis;
    line-height: 1.4;
}
.hp-mv-label {
    left: 6px;
    bottom: 6px;
}
.hp-mv-badge {
    top: 6px;
    right: 6px;
    font-size: 10.5px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}
.hp-mv-badge:empty {
    display: none;
}
.hp-mv-tile[data-active] .hp-mv-badge {
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #000);
}

/* Odak görünümü: kontrol çubuğunun üstünde küçük ekran şeridi; kontroller gizlenince çekilir. */
.hp-mv[data-layout='focus'] {
    display: flex;
    gap: 8px;
    left: 12px;
    right: 12px;
    bottom: 76px;
    justify-content: center;
    transition: opacity 0.2s ease;
}
.hp-mv[data-layout='focus'] .hp-mv-tile {
    flex: 0 1 140px;
    min-width: 84px;
    aspect-ratio: 16 / 9;
}
.video-area[data-chrome-hidden] .hp-mv[data-layout='focus'] {
    opacity: 0;
}
.video-area[data-chrome-hidden] .hp-mv[data-layout='focus'] .hp-mv-tile {
    pointer-events: none;
}
.hp-mv[data-layout='focus'][data-thumbs='right'] {
    flex-direction: column;
    left: auto;
    top: 12px;
    width: min(140px, 22%);
    justify-content: flex-start;
}
.hp-mv[data-layout='focus'][data-thumbs='right'] .hp-mv-tile {
    flex: none;
    width: 100%;
    min-width: 0;
}
.video-area[data-compact] .hp-mv[data-layout='focus'] {
    bottom: 56px;
    left: 8px;
    right: 8px;
    gap: 6px;
}

/* Bölünmüş ekran: hücreler % ile; ana video ilk hücrede. */
.hp-mv[data-layout='grid'] {
    inset: 0;
}
.hp-mv[data-layout='grid'] .hp-mv-tile {
    position: absolute;
    border-radius: 0;
    border-width: 1px;
    border-color: rgba(0, 0, 0, 0.6);
}
.hp-mv[data-layout='grid'] .hp-mv-tile:hover {
    border-color: rgba(255, 255, 255, 0.55);
}
.hp-mv[data-layout='grid'] .hp-mv-media {
    object-fit: contain;
}
.video-area[data-mv-grid] .media-layer {
    background: #000;
}
.video-area[data-mv-grid] .media-layer > video {
    position: absolute;
    left: var(--hp-mv-x);
    top: var(--hp-mv-y);
    width: var(--hp-mv-w);
    height: var(--hp-mv-h);
}
/* Grid'de sesi açık hücre: vurgu çerçevesi + ad */
.hp-mv-frame {
    position: absolute;
    box-sizing: border-box;
    border: 2px solid var(--hp-color-accent, #fff);
    pointer-events: none;
}
.hp-mv-frame .hp-mv-label {
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #000);
    font: 600 12px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}

/* Dar player: küçük ekranlar küçülür, durum yazısı yerine çerçeve */
.video-area[data-compact] .hp-mv[data-layout='focus'] .hp-mv-tile {
    min-width: 60px;
    border-radius: 6px;
    font-size: 10px;
}
.video-area[data-compact] .hp-mv[data-layout='focus'] .hp-mv-badge {
    display: none;
}
.video-area[data-compact] .hp-mv-label {
    left: 3px;
    bottom: 3px;
    padding: 1px 4px;
}
@media (prefers-reduced-motion: reduce) {
    .hp-mv-tile,
    .hp-mv[data-layout='focus'] {
        transition: none;
    }
}
`;
const GRID = {
  2: [
    [0, 25, 50, 50],
    [50, 25, 50, 50]
  ],
  3: [
    [0, 0, 50, 50],
    [50, 0, 50, 50],
    [25, 50, 50, 50]
  ],
  4: [
    [0, 0, 50, 50],
    [50, 0, 50, 50],
    [0, 50, 50, 50],
    [50, 50, 50, 50]
  ]
};
const DRIFT = 0.6;
const isHls = (cam) => cam.type === "application/x-mpegURL" || /\.m3u8(\?|#|$)/i.test(cam.src);
function clockOf(video, hls) {
  var _a, _b, _c, _d, _e;
  if (hls) {
    const details = ((_b = (_a = hls.levels) == null ? void 0 : _a[Math.max(0, hls.currentLevel)]) == null ? void 0 : _b.details) ?? ((_d = (_c = hls.levels) == null ? void 0 : _c.find((l) => l.details)) == null ? void 0 : _d.details);
    const frag = details == null ? void 0 : details.fragments.find((f) => f.programDateTime);
    return (frag == null ? void 0 : frag.programDateTime) ? { pos: frag.start, date: frag.programDateTime } : null;
  }
  const start = (_e = video.getStartDate) == null ? void 0 : _e.call(video);
  const t = start == null ? void 0 : start.getTime();
  return t !== void 0 && Number.isFinite(t) ? { pos: 0, date: t } : null;
}
function clamp(video, pos) {
  const s = video.seekable;
  if (!s.length) return Math.max(0, pos);
  return Math.min(Math.max(pos, s.start(0)), Math.max(s.start(0), s.end(s.length - 1) - 0.3));
}
class Multiview {
  constructor(ctx, options) {
    __publicField(this, "cams");
    __publicField(this, "active");
    __publicField(this, "layout");
    __publicField(this, "root");
    __publicField(this, "frame");
    __publicField(this, "frameLabel");
    __publicField(this, "tiles", /* @__PURE__ */ new Map());
    __publicField(this, "button", null);
    __publicField(this, "syncTimer", null);
    __publicField(this, "posterTimer", null);
    __publicField(this, "switching", false);
    __publicField(this, "destroyed", false);
    __publicField(this, "HlsCtor", null);
    __publicField(this, "ro");
    __publicField(this, "abort", new AbortController());
    /** Önizlemeleri ana kameranın anına hizalar; oynat / duraklat / hızı izler. */
    __publicField(this, "sync", () => {
      if (this.destroyed || this.switching || this.options.sync === false) return;
      const main = this.ctx.videoEl;
      const clock = clockOf(main, this.ctx.mainHls());
      const mainDate = clock ? clock.date + (main.currentTime - clock.pos) * 1e3 : null;
      const mainEvent = main.currentTime + (this.active.offset ?? 0);
      for (const t of this.tiles.values()) {
        const v = t.video;
        if (!v || v.readyState < 1) continue;
        const c = clockOf(v, t.hls);
        const want = mainDate !== null && c ? c.pos + (mainDate - c.date) / 1e3 : mainEvent - (t.cam.offset ?? 0);
        const s = v.seekable;
        const before = s.length ? want < s.start(0) - 0.2 : want < -0.2;
        const after = s.length ? want > s.end(s.length - 1) + 0.2 : false;
        const waiting = before || after;
        if (t.el.hasAttribute("data-waiting") !== waiting) {
          t.el.toggleAttribute("data-waiting", waiting);
          this.labelTile(t);
        }
        if (waiting) {
          if (!v.paused) v.pause();
          continue;
        }
        if (v.readyState >= 3 && !v.seeking && Math.abs(v.currentTime - want) > DRIFT) v.currentTime = clamp(v, want);
        v.playbackRate = main.playbackRate || 1;
        if (main.paused || this.ctx.isAdActive()) {
          if (!v.paused) v.pause();
        } else if (v.paused) {
          void v.play().catch(() => {
          });
        }
      }
    });
    __publicField(this, "onMainPlay", () => this.sync());
    __publicField(this, "onMainPause", () => {
      var _a;
      for (const t of this.tiles.values()) (_a = t.video) == null ? void 0 : _a.pause();
    });
    __publicField(this, "onRate", () => this.sync());
    __publicField(this, "onAdStart", () => {
      this.root.setAttribute("data-ad", "");
      this.onMainPause();
    });
    __publicField(this, "onAdEnd", () => {
      this.root.removeAttribute("data-ad");
      this.sync();
    });
    /** Canlı yayın posterleri: önbelleği atlayarak yenile. */
    __publicField(this, "refreshPosters", () => {
      for (const t of this.tiles.values()) {
        if (!t.img || !t.cam.poster) continue;
        const u = new URL(t.cam.poster, location.href);
        u.searchParams.set("_hp", String(Date.now()));
        t.img.src = u.toString();
      }
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.videoAreaEl, "multiview", css);
    this.cams = options.sources.filter((c) => c.id && c.src);
    this.active = this.cams.find((c) => c.id === options.start) ?? this.cams[0];
    this.layout = options.layout === "grid" ? "grid" : "focus";
    this.root = document.createElement("div");
    this.root.className = "hp-mv";
    this.root.setAttribute("part", "multiview");
    this.root.setAttribute("data-thumbs", options.thumbnails === "right" ? "right" : "bottom");
    this.root.setAttribute("role", "group");
    this.frame = document.createElement("div");
    this.frame.className = "hp-mv-frame";
    this.frameLabel = document.createElement("span");
    this.frameLabel.className = "hp-mv-label";
    this.frame.appendChild(this.frameLabel);
    for (const ev of ["pointerdown", "click", "dblclick"]) this.root.addEventListener(ev, (e) => e.stopPropagation());
    ctx.videoAreaEl.appendChild(this.root);
    if (options.button !== false && this.cams.length > 1) {
      const { btn } = ctx.addButton(ctx.i18n.multiviewLayout, "grid", () => this.setLayout(this.layout === "grid" ? "focus" : "grid"));
      btn.setAttribute("aria-pressed", "false");
      this.button = btn;
    }
    const v = ctx.videoEl;
    const { signal } = this.abort;
    v.addEventListener("play", this.onMainPlay, { signal });
    v.addEventListener("pause", this.onMainPause, { signal });
    v.addEventListener("seeked", this.sync, { signal });
    v.addEventListener("ratechange", this.onRate, { signal });
    ctx.hostEl.addEventListener("hp:adstart", this.onAdStart, { signal });
    ctx.hostEl.addEventListener("hp:adend", this.onAdEnd, { signal });
    this.ro = new ResizeObserver(() => this.render());
    this.ro.observe(ctx.videoAreaEl);
    if (options.sync !== false) this.syncTimer = setInterval(this.sync, 1e3);
    if (options.posterRefresh && options.posterRefresh > 0) this.posterTimer = setInterval(this.refreshPosters, options.posterRefresh * 1e3);
    this.refreshLabels();
    this.render();
  }
  get activeId() {
    return this.active.id;
  }
  refreshLabels() {
    var _a;
    const i18n = this.ctx.i18n;
    this.root.setAttribute("aria-label", i18n.multiviewCameras);
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", i18n.multiviewLayout);
    for (const t of this.tiles.values()) this.labelTile(t);
  }
  setLayout(layout) {
    if (layout === this.layout) return;
    this.layout = layout;
    this.render();
    this.emit("layout");
  }
  /** Kamerayı değiştir: yeni yayın mevcut kameranın gerçek saatine hizalanır. */
  async switchTo(id) {
    const next = this.cams.find((c) => c.id === id);
    if (!next || next === this.active || this.switching || this.ctx.isAdActive()) return;
    this.switching = true;
    const v = this.ctx.videoEl;
    const from = this.active;
    const wasPaused = v.paused;
    const rate = v.playbackRate || 1;
    const startedAt = performance.now();
    const clock = clockOf(v, this.ctx.mainHls());
    const nowDate = clock ? clock.date + (v.currentTime - clock.pos) * 1e3 : null;
    const nowEvent = v.currentTime + (from.offset ?? 0);
    this.active = next;
    this.dropTile(next.id);
    this.render();
    try {
      await this.ctx.loadSource(next.src, next.type);
      await this.waitFor(v, "loadedmetadata", 1e4);
      if (this.options.sync !== false) {
        const c = nowDate !== null ? await this.waitClock(v) : null;
        const target = () => {
          const elapsed = wasPaused ? 0 : (performance.now() - startedAt) / 1e3 * rate;
          return clamp(v, nowDate !== null && c ? c.pos + (nowDate + elapsed * 1e3 - c.date) / 1e3 : nowEvent + elapsed - (next.offset ?? 0));
        };
        await this.waitFor(v, "canplay", 5e3);
        for (let i = 0; i < 3; i++) {
          v.currentTime = target();
          await this.waitFor(v, "seeked", 3e3);
          if (Math.abs(v.currentTime - target()) <= DRIFT) break;
        }
      }
      v.playbackRate = rate;
      if (!wasPaused) await v.play().catch(() => {
      });
    } finally {
      this.switching = false;
    }
    if (this.destroyed) return;
    this.render();
    this.emit("switch", from.id);
  }
  destroy() {
    var _a;
    this.destroyed = true;
    this.abort.abort();
    if (this.syncTimer) clearInterval(this.syncTimer);
    if (this.posterTimer) clearInterval(this.posterTimer);
    this.ro.disconnect();
    for (const id of [...this.tiles.keys()]) this.dropTile(id);
    this.root.remove();
    (_a = this.button) == null ? void 0 : _a.remove();
    this.setMainRect(null);
  }
  emit(state, from) {
    this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:multiview", { detail: { state, id: this.active.id, ...from ? { from } : {}, layout: this.layout } })
    );
  }
  /** Dar / dokunmatik ekran: akış sayısı sınırlı, önizleme poster. */
  isMobile() {
    return this.ctx.videoAreaEl.clientWidth < 560 || matchMedia("(pointer: coarse)").matches;
  }
  wantsVideo() {
    const p = this.options.previews ?? "auto";
    return p === "video" || p === "auto" && !this.isMobile();
  }
  /** Görünür kameralar: grid'de ana dahil en fazla 4 (mobilde maxMobileStreams); focus'ta hepsi. */
  visibleOthers() {
    const others = this.cams.filter((c) => c !== this.active);
    if (this.layout === "focus") return others;
    const max = this.isMobile() ? Math.max(2, this.options.maxMobileStreams ?? 2) : 4;
    return others.slice(0, max - 1);
  }
  render() {
    var _a;
    if (this.destroyed) return;
    const grid = this.layout === "grid" && this.cams.length > 1;
    this.root.setAttribute("data-layout", grid ? "grid" : "focus");
    this.ctx.videoAreaEl.setAttribute("data-mv", grid ? "grid" : "focus");
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-pressed", String(grid));
    const others = this.visibleOthers();
    const keep = new Set(others.map((c) => c.id));
    if (!grid) keep.add(this.active.id);
    for (const id of [...this.tiles.keys()]) if (!keep.has(id)) this.dropTile(id);
    const order = grid ? others : this.cams;
    const cells = GRID[others.length + 1];
    this.setMainRect(grid && cells ? cells[0] : null);
    if (grid && cells) {
      const [x, y, w, h] = cells[0];
      Object.assign(this.frame.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
      this.frameLabel.textContent = `${this.active.label} · ${this.ctx.i18n.multiviewWatching}`;
      this.root.appendChild(this.frame);
    } else {
      this.frame.remove();
    }
    order.forEach((cam, i) => {
      const tile = this.tiles.get(cam.id) ?? this.makeTile(cam);
      const isActive = cam === this.active;
      tile.el.toggleAttribute("data-active", isActive);
      tile.el.setAttribute("aria-pressed", String(isActive));
      if (grid && cells) {
        const [x, y, w, h] = cells[i + 1];
        Object.assign(tile.el.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
      } else {
        tile.el.style.cssText = "";
      }
      this.root.appendChild(tile.el);
      this.setPreview(tile, !isActive && (grid || this.wantsVideo()));
    });
    this.labelTiles();
    this.sync();
  }
  /** Grid'de ana videonun hücresi (CSS değişkenleri); null → tam alan. */
  setMainRect(rect) {
    const area = this.ctx.videoAreaEl;
    if (!rect) {
      area.removeAttribute("data-mv-grid");
      for (const k of ["x", "y", "w", "h"]) area.style.removeProperty(`--hp-mv-${k}`);
      if (!this.destroyed) return;
      area.removeAttribute("data-mv");
      return;
    }
    area.setAttribute("data-mv-grid", "");
    const [x, y, w, h] = rect;
    area.style.setProperty("--hp-mv-x", `${x}%`);
    area.style.setProperty("--hp-mv-y", `${y}%`);
    area.style.setProperty("--hp-mv-w", `${w}%`);
    area.style.setProperty("--hp-mv-h", `${h}%`);
  }
  makeTile(cam) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "hp-mv-tile";
    el.setAttribute("data-cam", cam.id);
    const label = document.createElement("span");
    label.className = "hp-mv-label";
    label.textContent = cam.label;
    const badge = document.createElement("span");
    badge.className = "hp-mv-badge";
    el.append(label, badge);
    el.addEventListener("click", () => void this.switchTo(cam.id));
    const tile = { cam, el, video: null, hls: null, img: null };
    this.tiles.set(cam.id, tile);
    return tile;
  }
  labelTile(t) {
    const i18n = this.ctx.i18n;
    const active = t.cam === this.active;
    t.el.setAttribute("aria-label", active ? `${t.cam.label} — ${i18n.multiviewWatching}` : i18n.multiviewSwitch(t.cam.label));
    const badge = t.el.querySelector(".hp-mv-badge");
    badge.textContent = active ? i18n.multiviewWatching : t.el.hasAttribute("data-waiting") ? i18n.multiviewNotStarted : "";
  }
  labelTiles() {
    for (const t of this.tiles.values()) this.labelTile(t);
  }
  dropTile(id) {
    const t = this.tiles.get(id);
    if (!t) return;
    this.stopVideo(t);
    t.el.remove();
    this.tiles.delete(id);
  }
  stopVideo(t) {
    var _a;
    (_a = t.hls) == null ? void 0 : _a.destroy();
    t.hls = null;
    if (t.video) {
      t.video.pause();
      t.video.removeAttribute("src");
      t.video.load();
      t.video.remove();
      t.video = null;
    }
  }
  /** Önizleme: video (sessiz, en düşük kalite) ya da poster. */
  setPreview(t, video) {
    if (!video) {
      this.stopVideo(t);
      if (!t.img && t.cam.poster) {
        const img = document.createElement("img");
        img.className = "hp-mv-media";
        img.alt = "";
        img.decoding = "async";
        img.src = t.cam.poster;
        img.addEventListener("error", () => img.remove());
        t.el.prepend(img);
        t.img = img;
      }
      return;
    }
    if (t.video) return;
    const v = document.createElement("video");
    v.className = "hp-mv-media";
    v.muted = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.preload = "auto";
    if (t.cam.poster) v.poster = t.cam.poster;
    t.el.prepend(v);
    t.video = v;
    void this.attach(t, v);
  }
  async attach(t, v) {
    const cam = t.cam;
    const mse = typeof window.MediaSource !== "undefined" || "ManagedMediaSource" in window;
    if (isHls(cam) && mse) {
      if (!this.HlsCtor) this.HlsCtor = (await import("./hlsLight-DYj7r3EU.js")).default;
      if (t.video !== v) return;
      const hls = new this.HlsCtor({ startLevel: 0, capLevelToPlayerSize: true, maxBufferLength: 8, maxMaxBufferLength: 16, backBufferLength: 4 });
      hls.on("hlsManifestParsed", () => {
        hls.autoLevelCapping = 0;
      });
      hls.attachMedia(v);
      hls.loadSource(cam.src);
      t.hls = hls;
    } else {
      v.src = cam.src;
    }
    v.addEventListener("loadedmetadata", () => this.sync(), { once: true });
  }
  waitFor(target, type, ms) {
    const v = target;
    if (type === "loadedmetadata" && v.readyState >= 1 || type === "canplay" && v.readyState >= 3 || type === "seeked" && !v.seeking) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        target.removeEventListener(type, done);
        resolve();
      };
      const timer = setTimeout(done, ms);
      target.addEventListener(type, done, { once: true });
    });
  }
  /** Yeni yayının saat bilgisi (hls.js'te playlist yüklenince gelir) — en fazla 2 sn beklenir. */
  async waitClock(v) {
    var _a;
    for (let i = 0; i < 20; i++) {
      const hls = this.ctx.mainHls();
      const c = clockOf(v, hls);
      if (c) return c;
      if (!hls || ((_a = hls.levels) == null ? void 0 : _a.some((l) => l.details))) return null;
      await new Promise((r) => setTimeout(r, 100));
    }
    return null;
  }
}
registerLocaleStrings(strings);
function installMultiview(ctx, options) {
  return new Multiview(ctx, options);
}
export {
  Multiview,
  installMultiview
};
