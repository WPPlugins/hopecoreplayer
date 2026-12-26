/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { m as makeModal } from "./modal-BfUWWpso.js";
import { e as storageGet, b as storageSet, a as adoptStyle, D as DEFAULT_HOTKEYS, q as keyLabel } from "./player-Fg5MUbEH.js";
import { c as canTapAudio, m as mediaAudio } from "./media-audio-DLdtx4Us.js";
const SIMULATE = {
  protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
  deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
  tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525]
};
const SHIFT = {
  protanopia: [0, 0, 0, 0.7, 1, 0, 0.7, 0, 1],
  deuteranopia: [0, 0, 0, 0.7, 1, 0, 0.7, 0, 1],
  tritanopia: [1, 0, 0.7, 0, 1, 0.7, 0, 0, 0]
};
const I = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function mul(a, b) {
  const r = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return r;
}
function daltonizeMatrix(kind) {
  const s = SIMULATE[kind];
  const err = I.map((v, i) => v - s[i]);
  const shifted = mul(SHIFT[kind], err);
  return I.map((v, i) => v + shifted[i]);
}
const cache = /* @__PURE__ */ new Map();
function colorBlindFilterUrl(kind) {
  let url = cache.get(kind);
  if (!url) {
    const m = daltonizeMatrix(kind).map((n) => Math.round(n * 1e3) / 1e3);
    const values = [m[0], m[1], m[2], 0, 0, m[3], m[4], m[5], 0, 0, m[6], m[7], m[8], 0, 0, 0, 0, 0, 1, 0].join(" ");
    const svg2 = `<svg xmlns='http://www.w3.org/2000/svg'><filter id='f' color-interpolation-filters='sRGB'><feColorMatrix type='matrix' values='${values}'/></filter></svg>`;
    url = `url("data:image/svg+xml,${encodeURIComponent(svg2)}#f")`;
    cache.set(kind, url);
  }
  return url;
}
const shortcutsCss = `/* Klavye kısayolları paneli (? tuşu). */
.hp-shortcuts {
    position: absolute;
    inset: 0;
    z-index: 40;
    display: grid;
    place-items: center;
    padding: 12px;
    background: var(--hp-screen-scrim, rgba(0, 0, 0, 0.55));
    animation: hp-redirect-fade 0.2s;
}
.hp-shortcuts-box {
    width: min(420px, 100%);
    max-height: 100%;
    overflow-y: auto;
    padding: 14px 16px 16px;
    border-radius: 12px;
    background: var(--hp-card-bg, rgba(14, 14, 18, 0.94));
    color: var(--hp-card-text, #fff);
    box-shadow: var(--hp-card-shadow, 0 18px 40px -14px rgba(0, 0, 0, 0.9));
    font: 400 13px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
}
.hp-shortcuts-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
}
.hp-shortcuts-head h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
}
.hp-shortcuts-close {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.12));
    color: var(--hp-card-text, #fff);
    font-size: 13px;
    cursor: pointer;
}
.hp-shortcuts-close:hover {
    background: var(--hp-card-control-bg-hover, rgba(255, 255, 255, 0.24));
}
.hp-shortcuts-close:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
.hp-shortcuts-list {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 8px 14px;
    align-items: center;
    margin: 0;
}
.hp-shortcuts-list dt {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    align-items: center;
    margin: 0;
    white-space: nowrap;
}
.hp-shortcuts-list dd {
    margin: 0;
    color: var(--hp-card-text-muted, rgba(255, 255, 255, 0.82));
}
.hp-shortcuts-list kbd {
    min-width: 22px;
    padding: 2px 6px;
    border: 1px solid var(--hp-card-border, rgba(255, 255, 255, 0.28));
    border-bottom-width: 2px;
    border-radius: 5px;
    background: rgba(255, 255, 255, 0.08);
    font: 600 11.5px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;
    text-align: center;
}
.video-area[data-compact] .hp-shortcuts-box {
    padding: 10px 12px 12px;
    font-size: 12px;
}
@media (prefers-reduced-motion: reduce) {
    .hp-shortcuts {
        animation: none;
    }
}
`;
const DEFAULT_ZOOM = [1, 1.25, 1.5, 2, 3];
const DEFAULT_BOOST = [1, 1.5, 2, 3];
const ALL_FILTERS = ["none", "grayscale", "daylight", "night", "contrast", "protanopia", "deuteranopia", "tritanopia"];
const STORAGE_KEY = "hp-accessibility";
const PAN_STEP = 0.15;
const SUBMENU_KEY = "accessibility";
const DRAG_THRESHOLD_PX = 6;
const CONTROL_SELECTOR = 'button:not(.hp-center-play), a, input, [role="slider"], [part="control-bar"], .hp-chip, .hp-chip-panel, .hp-shortcuts, .hp-top-bar';
const CSS_FILTERS = {
  none: "",
  grayscale: "grayscale(1)",
  // Aydınlık ortamda (gün ışığında ekran) seçilebilirlik: daha parlak, daha kontrastlı.
  daylight: "brightness(1.18) contrast(1.18) saturate(1.1)",
  // Gece: sıcak ton, mavi ışık azaltılmış, biraz karartılmış.
  night: "sepia(0.4) saturate(1.15) hue-rotate(-12deg) brightness(0.9)",
  contrast: "contrast(1.55) saturate(1.25)",
  protanopia: "",
  deuteranopia: "",
  tritanopia: ""
};
const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:var(--hp-ctrl-icon-size);height:var(--hp-ctrl-icon-size)">${body}</svg>`;
const QUICK_ICONS = {
  // Büyüteç + artı
  zoom: svg('<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.9-4.9M11 8.2v5.6M8.2 11h5.6"/>'),
  // Yarısı dolu daire (renk / kontrast)
  filter: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>'),
  // Tek dalgalı hoparlör + "1"
  mono: svg('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M19 8.5v7"/>'),
  // Hoparlör + artı
  boost: svg('<path d="M3 9.5h3.5L11 5.5v13l-4.5-4H3z"/><path d="M14.5 12h6M17.5 9v6"/>'),
  // Büyüyen kare (dışa oklar)
  largeControls: svg('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/><rect x="8.5" y="8.5" width="7" height="7" rx="1.2"/>')
};
class Accessibility {
  constructor(ctx, options) {
    __publicField(this, "state", { zoom: 1, filter: "none", mono: false, boost: 1, largeControls: false });
    __publicField(this, "zoomLevels");
    __publicField(this, "boostLevels");
    __publicField(this, "filters");
    /** Kaydırma — her eksende -1…1 (yakınlaştırılmış görüntünün kenarına kadar). */
    __publicField(this, "panX", 0);
    __publicField(this, "panY", 0);
    __publicField(this, "graph", null);
    __publicField(this, "shortcutsEl", null);
    __publicField(this, "drag", null);
    __publicField(this, "touches", /* @__PURE__ */ new Map());
    __publicField(this, "pinch", null);
    __publicField(this, "quickButtons", /* @__PURE__ */ new Map());
    __publicField(this, "abort", new AbortController());
    __publicField(this, "applyZoom", () => {
      const v = this.ctx.videoEl;
      const z = this.state.zoom;
      this.ctx.hostEl.toggleAttribute("data-zoomed", z > 1);
      if (this.zoomLevels.length > 1) {
        v.style.touchAction = z > 1 ? "none" : "pan-x pan-y";
      }
      if (z <= 1) {
        v.style.transform = "";
        return;
      }
      const maxX = (z - 1) * v.clientWidth / 2;
      const maxY = (z - 1) * v.clientHeight / 2;
      v.style.transformOrigin = "center center";
      v.style.transform = `translate(${(-this.panX * maxX).toFixed(1)}px, ${(-this.panY * maxY).toFixed(1)}px) scale(${z})`;
    });
    __publicField(this, "resumeAudio", () => {
      var _a;
      if (((_a = this.graph) == null ? void 0 : _a.ctx.state) === "suspended") void this.graph.ctx.resume().catch(() => {
      });
    });
    // ── Yakınlaştırma: sürükle, iki parmak ──
    __publicField(this, "onPointerDown", (e) => {
      const target = e.composedPath()[0];
      if (target instanceof Element && target.closest(CONTROL_SELECTOR)) return;
      if (e.pointerType === "touch") {
        this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.touches.size === 2) {
          this.pinch = { dist: this.touchDistance(), zoom: this.state.zoom };
          this.drag = null;
          return;
        }
      }
      if (this.state.zoom <= 1 || e.pointerType === "mouse" && e.button !== 0) return;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, panX: this.panX, panY: this.panY };
    });
    __publicField(this, "onPointerMove", (e) => {
      if (e.pointerType === "touch" && this.touches.has(e.pointerId)) this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pinch && this.touches.size === 2) {
        const max = this.zoomLevels[this.zoomLevels.length - 1];
        const z2 = Math.min(max, Math.max(1, this.pinch.zoom * this.touchDistance() / this.pinch.dist));
        this.state.zoom = Math.round(z2 * 100) / 100;
        if (this.state.zoom <= 1) this.panX = this.panY = 0;
        this.applyZoom();
        return;
      }
      if (!this.drag || this.drag.id !== e.pointerId) return;
      const v = this.ctx.videoEl;
      const z = this.state.zoom;
      const maxX = (z - 1) * v.clientWidth / 2 || 1;
      const maxY = (z - 1) * v.clientHeight / 2 || 1;
      this.panX = clamp(this.drag.panX - (e.clientX - this.drag.x) / maxX);
      this.panY = clamp(this.drag.panY - (e.clientY - this.drag.y) / maxY);
      this.applyZoom();
    });
    __publicField(this, "onPointerUp", (e) => {
      var _a;
      this.touches.delete(e.pointerId);
      if (this.pinch && this.touches.size < 2) {
        this.pinch = null;
        this.syncQuickButtons();
        this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:accessibility", { detail: { ...this.state, changed: "zoom" } }));
      }
      if (((_a = this.drag) == null ? void 0 : _a.id) === e.pointerId) {
        if (Math.hypot(e.clientX - this.drag.x, e.clientY - this.drag.y) > DRAG_THRESHOLD_PX) this.swallowNextClick();
        this.drag = null;
      }
    });
    // ── Klavye ──
    __publicField(this, "onKeyDown", (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (this.shortcutsEl && e.key === "Escape") {
        e.preventDefault();
        this.closeShortcuts();
        return;
      }
      if (e.key === "?" && this.options.shortcuts !== false) {
        e.preventDefault();
        if (this.shortcutsEl) this.closeShortcuts();
        else this.openShortcuts();
        return;
      }
      if (this.zoomLevels.length < 2) return;
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        this.setZoom(this.zoomLevels.find((z) => z > this.state.zoom + 1e-3) ?? this.state.zoom);
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        this.setZoom([...this.zoomLevels].reverse().find((z) => z < this.state.zoom - 1e-3) ?? 1);
      } else if (e.key === "0" && this.state.zoom > 1) {
        e.preventDefault();
        this.setZoom(1);
      } else if (e.shiftKey && this.state.zoom > 1 && e.key.startsWith("Arrow")) {
        e.preventDefault();
        if (e.key === "ArrowLeft") this.panX = clamp(this.panX - PAN_STEP);
        if (e.key === "ArrowRight") this.panX = clamp(this.panX + PAN_STEP);
        if (e.key === "ArrowUp") this.panY = clamp(this.panY - PAN_STEP);
        if (e.key === "ArrowDown") this.panY = clamp(this.panY + PAN_STEP);
        this.applyZoom();
      }
    });
    this.ctx = ctx;
    this.options = options;
    this.zoomLevels = options.zoom === false ? [] : normalizeLevels(Array.isArray(options.zoom) ? options.zoom : DEFAULT_ZOOM);
    this.boostLevels = options.audio === false ? [] : normalizeLevels(options.boostLevels ?? DEFAULT_BOOST);
    this.filters = options.filters === false ? [] : Array.isArray(options.filters) ? ["none", ...options.filters.filter((f) => f !== "none" && f in CSS_FILTERS)] : ALL_FILTERS;
    this.restore();
    ctx.registerSubmenu(this.menu());
    const { signal } = this.abort;
    ctx.hostEl.addEventListener("keydown", this.onKeyDown, { capture: true, signal });
    if (this.zoomLevels.length > 1) {
      const area = ctx.videoAreaEl;
      area.addEventListener("pointerdown", this.onPointerDown, { signal });
      area.addEventListener("pointermove", this.onPointerMove, { signal });
      area.addEventListener("pointerup", this.onPointerUp, { signal });
      area.addEventListener("pointercancel", this.onPointerUp, { signal });
      window.addEventListener("resize", this.applyZoom, { signal });
    }
    ctx.videoEl.addEventListener("play", this.resumeAudio, { signal });
    this.applyAll();
  }
  destroy() {
    const v = this.ctx.videoEl;
    this.ctx.unregisterSubmenu(SUBMENU_KEY);
    this.abort.abort();
    this.closeShortcuts();
    for (const btn of this.quickButtons.values()) btn.remove();
    this.quickButtons.clear();
    Object.assign(v.style, { transform: "", transformOrigin: "", filter: "", touchAction: "" });
    this.ctx.hostEl.removeAttribute("data-large-controls");
    this.ctx.hostEl.removeAttribute("data-zoomed");
    if (this.graph) {
      this.state.mono = false;
      this.state.boost = 1;
      this.applyAudio();
    }
  }
  /** Dil değişince alt menü yeni etiketlerle yeniden kaydedilir. */
  refreshLabels() {
    this.ctx.registerSubmenu(this.menu());
    this.syncQuickButtons();
    if (this.shortcutsEl) {
      this.closeShortcuts();
      this.openShortcuts();
    }
  }
  // ── Menü ──
  menu() {
    const t = this.ctx.i18n;
    return {
      key: SUBMENU_KEY,
      title: t.a11yMenu,
      getValueLabel: () => "",
      getItems: () => {
        const items = [];
        const sub = (label, value, children) => ({ label, value, active: false, onSelect: () => {
        }, children });
        if (this.zoomLevels.length > 1) items.push(sub(t.a11yZoom, pct(this.state.zoom), () => this.zoomDef()));
        if (this.filters.length > 1) items.push(sub(t.a11yFilter, this.filterLabel(this.state.filter), () => this.filterDef()));
        if (this.boostLevels.length) {
          const ok = this.audioAllowed();
          items.push({
            label: t.a11yMono,
            value: ok ? this.state.mono ? t.a11yOn : t.a11yOff : t.a11yUnavailable,
            active: this.state.mono,
            keepOpen: true,
            onSelect: () => {
              if (ok) this.set("mono", !this.state.mono);
            }
          });
          if (this.boostLevels.length > 1) items.push(sub(t.a11yBoost, ok ? pct(this.state.boost) : t.a11yUnavailable, () => this.boostDef()));
        }
        if (this.options.largeControls !== false)
          items.push({
            label: t.a11yLargeControls,
            value: this.state.largeControls ? t.a11yOn : t.a11yOff,
            active: this.state.largeControls,
            keepOpen: true,
            onSelect: () => this.set("largeControls", !this.state.largeControls)
          });
        if (this.options.shortcuts !== false)
          items.push({ label: t.a11yShortcuts, value: "?", active: false, onSelect: () => queueMicrotask(() => this.openShortcuts()) });
        return items;
      }
    };
  }
  // Özelliklerin kendi alt menüleri — hem Erişilebilirlik menüsünden hem hızlı erişim butonlarından açılır.
  zoomDef() {
    return {
      key: "a11y-zoom",
      title: this.ctx.i18n.a11yZoom,
      getValueLabel: () => "",
      getItems: () => this.zoomLevels.map((z) => ({ label: pct(z), active: Math.abs(this.state.zoom - z) < 1e-3, onSelect: () => this.setZoom(z) }))
    };
  }
  filterDef() {
    return {
      key: "a11y-filter",
      title: this.ctx.i18n.a11yFilter,
      getValueLabel: () => "",
      getItems: () => this.filters.map((f) => ({ label: this.filterLabel(f), active: this.state.filter === f, onSelect: () => this.set("filter", f) }))
    };
  }
  boostDef() {
    return {
      key: "a11y-boost",
      title: this.ctx.i18n.a11yBoost,
      getValueLabel: () => "",
      getItems: () => this.audioAllowed() ? this.boostLevels.map((b) => ({ label: pct(b), active: this.state.boost === b, onSelect: () => this.set("boost", b) })) : []
    };
  }
  /** Aç / kapa özellikleri (mono, büyük kontroller) için hızlı butonun açtığı iki satırlık menü. */
  toggleDef(key, title) {
    const t = this.ctx.i18n;
    return {
      key: `a11y-${key}`,
      title,
      getValueLabel: () => "",
      getItems: () => [
        { label: t.a11yOn, active: this.state[key], onSelect: () => this.set(key, true) },
        { label: t.a11yOff, active: !this.state[key], onSelect: () => this.set(key, false) }
      ]
    };
  }
  // ── Hızlı erişim butonları ──
  /**
   * Açık olan her özelliğin ayarlar butonunun sağında kendi butonu olur; basınca doğrudan o özelliğin ayarları açılır
   * (yakınlaştırma seviyeleri, filtre listesi…). Özellik kapanınca buton kalkar. "Geri" Erişilebilirlik menüsüne döner.
   */
  syncQuickButtons() {
    const t = this.ctx.i18n;
    const s = this.state;
    const specs = [
      { id: "zoom", on: s.zoom > 1.001, label: `${t.a11yZoom}: ${pct(s.zoom)}`, def: () => this.zoomDef() },
      { id: "filter", on: s.filter !== "none", label: `${t.a11yFilter}: ${this.filterLabel(s.filter)}`, def: () => this.filterDef() },
      { id: "mono", on: s.mono, label: `${t.a11yMono}: ${t.a11yOn}`, def: () => this.toggleDef("mono", t.a11yMono) },
      { id: "boost", on: s.boost !== 1, label: `${t.a11yBoost}: ${pct(s.boost)}`, def: () => this.boostDef() },
      { id: "largeControls", on: s.largeControls, label: `${t.a11yLargeControls}: ${t.a11yOn}`, def: () => this.toggleDef("largeControls", t.a11yLargeControls) }
    ];
    for (const spec of specs) {
      let btn = this.quickButtons.get(spec.id);
      if (!spec.on) {
        btn == null ? void 0 : btn.remove();
        this.quickButtons.delete(spec.id);
        continue;
      }
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hp-chip hp-a11y-quick hp:flex hp:items-center hp:justify-center hp:w-[var(--hp-ctrl-btn-size)] hp:h-[var(--hp-ctrl-btn-size)] hp:cursor-pointer";
        btn.setAttribute("part", `a11y-quick a11y-quick-${spec.id}`);
        btn.setAttribute("data-a11y", spec.id);
        btn.innerHTML = QUICK_ICONS[spec.id];
        this.ctx.addQuickButton(btn, spec.def, () => [this.menu()]);
        this.quickButtons.set(spec.id, btn);
      }
      btn.setAttribute("aria-label", spec.label);
    }
  }
  filterLabel(f) {
    const t = this.ctx.i18n;
    const labels = {
      none: t.a11yFilterNone,
      grayscale: t.a11yFilterGrayscale,
      daylight: t.a11yFilterDaylight,
      night: t.a11yFilterNight,
      contrast: t.a11yFilterContrast,
      protanopia: t.a11yFilterProtanopia,
      deuteranopia: t.a11yFilterDeuteranopia,
      tritanopia: t.a11yFilterTritanopia
    };
    return labels[f];
  }
  // ── Durum ──
  set(key, value) {
    if (this.state[key] === value) return;
    this.state[key] = value;
    this.applyAll();
    this.save();
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:accessibility", { detail: { ...this.state, changed: key } }));
  }
  setZoom(z) {
    if (z <= 1) {
      this.panX = 0;
      this.panY = 0;
    }
    this.set("zoom", z);
  }
  applyAll() {
    this.applyZoom();
    this.applyFilter();
    this.applyAudio();
    this.ctx.hostEl.toggleAttribute("data-large-controls", this.state.largeControls);
    this.syncQuickButtons();
  }
  applyFilter() {
    const f = this.state.filter;
    this.ctx.videoEl.style.filter = f === "protanopia" || f === "deuteranopia" || f === "tritanopia" ? colorBlindFilterUrl(f) : CSS_FILTERS[f];
  }
  // ── Ses (Web Audio) ──
  audioAllowed() {
    return canTapAudio(this.ctx.videoEl);
  }
  applyAudio() {
    const needed = this.state.mono || this.state.boost !== 1;
    if (!needed && !this.graph) return;
    if (!this.graph) {
      const g = mediaAudio(this.ctx.videoEl);
      if (!g) return;
      this.graph = { ctx: g.ctx, gain: g.out };
    }
    const { gain, ctx } = this.graph;
    gain.gain.value = this.state.boost;
    gain.channelCountMode = this.state.mono ? "explicit" : "max";
    gain.channelCount = this.state.mono ? 1 : 2;
    gain.channelInterpretation = "speakers";
    if (ctx.state === "suspended") void ctx.resume().catch(() => {
    });
  }
  // ── Kalıcılık ──
  restore() {
    if (this.options.remember === false) return;
    try {
      const saved = JSON.parse(storageGet(STORAGE_KEY) ?? "null");
      if (!saved) return;
      if (saved.filter && this.filters.includes(saved.filter)) this.state.filter = saved.filter;
      if (typeof saved.mono === "boolean" && this.boostLevels.length) this.state.mono = saved.mono;
      if (typeof saved.boost === "number" && this.boostLevels.includes(saved.boost)) this.state.boost = saved.boost;
      if (typeof saved.largeControls === "boolean" && this.options.largeControls !== false) this.state.largeControls = saved.largeControls;
    } catch {
    }
  }
  save() {
    if (this.options.remember === false) return;
    try {
      const { filter, mono, boost, largeControls } = this.state;
      storageSet(STORAGE_KEY, JSON.stringify({ filter, mono, boost, largeControls }));
    } catch {
    }
  }
  swallowNextClick() {
    const area = this.ctx.videoAreaEl;
    const swallow = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
    };
    area.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => area.removeEventListener("click", swallow, { capture: true }), 400);
  }
  touchDistance() {
    const [a, b] = [...this.touches.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) || 1 : 1;
  }
  // ── Kısayol paneli ──
  openShortcuts() {
    var _a, _b;
    if (this.shortcutsEl) return;
    const t = this.ctx.i18n;
    const el = document.createElement("div");
    el.className = "hp-shortcuts";
    el.setAttribute("part", "shortcuts");
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "hp-shortcuts-title");
    const box = document.createElement("div");
    box.className = "hp-shortcuts-box";
    const head = document.createElement("div");
    head.className = "hp-shortcuts-head";
    const title = document.createElement("h2");
    title.id = "hp-shortcuts-title";
    title.textContent = t.a11yShortcuts;
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hp-shortcuts-close";
    close.setAttribute("aria-label", t.a11yClose);
    close.textContent = "✕";
    close.addEventListener("click", () => this.closeShortcuts());
    head.append(title, close);
    const keys = (...actions) => actions.flatMap((a) => {
      var _a2, _b2;
      return (((_b2 = (_a2 = this.ctx).keysFor) == null ? void 0 : _b2.call(_a2, a)) ?? DEFAULT_HOTKEYS[a]).map(keyLabel);
    });
    const digits = keys("seekPercent");
    const rows = [
      [keys("togglePlay"), t.a11yKeyPlay],
      [keys("seekBack", "seekForward"), t.a11yKeySeek(this.ctx.seekStep())],
      [keys("volumeUp", "volumeDown"), t.a11yKeyVolume],
      [keys("toggleMute"), t.a11yKeyMute],
      [keys("toggleCaptions"), t.a11yKeyCaptions],
      [keys("toggleFullscreen"), t.a11yKeyFullscreen],
      [keys("togglePip"), t.a11yKeyPip],
      [keys("frameBack", "frameForward"), t.a11yKeyFrame],
      [keys("seekStart", "seekEnd"), t.a11yKeyStartEnd],
      [digits.length === 10 ? [`${digits[0]}–${digits[9]}`] : digits, t.a11yKeyJump],
      [keys("speedDown", "speedUp"), t.a11yKeySpeed]
    ].filter(([k]) => k.length);
    if (this.zoomLevels.length > 1) {
      rows.push([["+", "−", "0"], t.a11yKeyZoom]);
      rows.push([["Shift", "+", "←↑↓→"], t.a11yKeyPan]);
    }
    for (const s of ((_b = (_a = this.ctx).extraShortcuts) == null ? void 0 : _b.call(_a)) ?? []) rows.push([s.keys, s.description]);
    rows.push([["?"], t.a11yKeyShortcuts]);
    const list = document.createElement("dl");
    list.className = "hp-shortcuts-list";
    for (const [keys2, desc] of rows) {
      const dt = document.createElement("dt");
      for (const k of keys2) {
        if (k === "+" && keys2[0] === "Shift") {
          dt.append(" + ");
          continue;
        }
        const kbd = document.createElement("kbd");
        kbd.textContent = k;
        dt.appendChild(kbd);
      }
      const dd = document.createElement("dd");
      dd.textContent = desc;
      list.append(dt, dd);
    }
    box.append(head, list);
    el.appendChild(box);
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (e.target === el) this.closeShortcuts();
    });
    for (const ev of ["pointerdown", "mousedown", "mouseup", "touchstart", "touchend", "dblclick"]) el.addEventListener(ev, (e) => e.stopPropagation());
    el.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        close.focus();
      }
    });
    adoptStyle(this.ctx.videoAreaEl, "shortcuts", shortcutsCss);
    this.ctx.videoAreaEl.appendChild(el);
    makeModal(el);
    this.shortcutsEl = el;
    close.focus({ preventScroll: true });
  }
  closeShortcuts() {
    if (!this.shortcutsEl) return;
    const hadFocus = this.shortcutsEl.contains((this.ctx.hostEl.shadowRoot ?? document).activeElement);
    this.shortcutsEl.remove();
    this.shortcutsEl = null;
    if (hadFocus) this.ctx.hostEl.focus({ preventScroll: true });
  }
}
function normalizeLevels(levels) {
  const valid = levels.filter((n) => Number.isFinite(n) && n >= 1 && n <= 8);
  return [.../* @__PURE__ */ new Set([1, ...valid])].sort((a, b) => a - b);
}
const clamp = (n) => Math.min(1, Math.max(-1, n));
const pct = (n) => `${Math.round(n * 100)}%`;
function installAccessibility(ctx, options) {
  return new Accessibility(ctx, options);
}
export {
  Accessibility,
  installAccessibility
};
