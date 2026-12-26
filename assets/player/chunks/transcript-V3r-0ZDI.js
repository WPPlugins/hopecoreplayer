/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, c as createIcon, t as trackCues, h as formatTime, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const strings = {
  tr: {
    transcript: "Transkript",
    transcriptSearch: "Transkriptte ara",
    transcriptClose: "Transkripti kapat",
    transcriptTrack: "Transkript dili",
    transcriptEmpty: "Bu video için altyazı yok.",
    transcriptNoResults: "Sonuç bulunamadı.",
    transcriptWaiting: "Altyazılar yükleniyor…"
  },
  en: {
    transcript: "Transcript",
    transcriptSearch: "Search transcript",
    transcriptClose: "Close transcript",
    transcriptTrack: "Transcript language",
    transcriptEmpty: "No captions for this video.",
    transcriptNoResults: "No results.",
    transcriptWaiting: "Loading captions…"
  }
};
const css = `/* ── Transkript paneli (options.transcript): kontrol çubuğunun üstünde yan panel ── */
.hp-transcript {
    position: absolute;
    top: 12px;
    bottom: 76px;
    z-index: 24;
    display: flex;
    flex-direction: column;
    width: min(340px, 45%);
    overflow: hidden;
    border: 1px solid var(--hp-panel-border);
    border-radius: 12px;
    background: var(--hp-panel-bg);
    backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    color: var(--hp-panel-text);
    box-shadow: var(--hp-card-shadow, 0 8px 28px rgba(0, 0, 0, 0.35));
    font: 13px/1.45 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    transition: bottom 0.2s ease;
}
.hp-transcript[hidden],
.hp-transcript[data-ad],
.hp-transcript [hidden] {
    display: none;
}
.hp-transcript[data-position='right'] {
    right: 12px;
}
.hp-transcript[data-position='left'] {
    left: 12px;
}
.video-area[data-chrome-hidden] .hp-transcript {
    bottom: 12px;
}
.video-area[data-compact] .hp-transcript {
    top: 8px;
    bottom: 56px;
    left: 8px;
    right: 8px;
    width: auto;
}
.video-area[data-compact][data-chrome-hidden] .hp-transcript {
    bottom: 8px;
}
.hp-transcript-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 10px 6px 14px;
}
.hp-transcript-title {
    flex: 1;
    font-weight: 600;
    font-size: 14px;
}
.hp-transcript-select,
.hp-transcript-search {
    border: 1px solid var(--hp-panel-border);
    border-radius: 8px;
    background: color-mix(in srgb, var(--hp-panel-text) 8%, transparent);
    color: inherit;
    font: inherit;
}
.hp-transcript-select {
    max-width: 45%;
    padding: 3px 6px;
    font-size: 12px;
}
.hp-transcript-select option {
    color: #000;
}
.hp-transcript-close {
    display: grid;
    place-items: center;
    flex: none;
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
.hp-transcript-close:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 14%, transparent);
}
.hp-transcript-search {
    margin: 0 10px 8px;
    padding: 6px 10px;
    outline: none;
}
.hp-transcript-search:focus-visible,
.hp-transcript-select:focus-visible,
.hp-transcript-close:focus-visible,
.hp-transcript-line button:focus-visible {
    outline: 2px solid var(--hp-panel-text);
    outline-offset: -2px;
}
.hp-transcript-list {
    position: relative;
    flex: 1;
    margin: 0;
    padding: 0 6px 8px;
    overflow-y: auto;
    overscroll-behavior: contain;
    list-style: none;
}
.hp-transcript-line button {
    display: flex;
    gap: 10px;
    width: 100%;
    padding: 6px 8px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
}
.hp-transcript-line button:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 10%, transparent);
}
.hp-transcript-line[data-active] button {
    background: color-mix(in srgb, var(--hp-panel-text) 16%, transparent);
    font-weight: 500;
}
.hp-transcript-time {
    flex: none;
    min-width: 3.2em;
    padding-top: 1px;
    color: var(--hp-panel-text-muted, var(--hp-panel-text));
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}
.hp-transcript-text mark {
    border-radius: 3px;
    background: color-mix(in srgb, var(--hp-panel-text) 24%, transparent);
    color: inherit;
}
.hp-transcript-status {
    margin: 0;
    padding: 4px 14px 14px;
    opacity: 0.7;
    font-size: 12px;
}
.hp-transcript-btn[aria-pressed='true'] {
    color: var(--hp-color-accent, #fff);
}
@media (prefers-reduced-motion: reduce) {
    .hp-transcript {
        transition: none;
    }
}
`;
const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&nbsp;": " ", "&quot;": '"', "&#39;": "'" };
function cleanCueText(raw) {
  return raw.replace(/<[^>]*>/g, "").replace(/&(amp|lt|gt|nbsp|quot|#39);/g, (m) => ENTITIES[m] ?? m).replace(/\s+/g, " ").trim();
}
function fold(s) {
  return s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "");
}
class Transcript {
  constructor(ctx, options) {
    __publicField(this, "panel");
    __publicField(this, "list");
    __publicField(this, "status");
    __publicField(this, "select");
    __publicField(this, "search", null);
    __publicField(this, "titleEl");
    __publicField(this, "closeBtn");
    __publicField(this, "button", null);
    __publicField(this, "lines", []);
    __publicField(this, "activeIndex", -1);
    __publicField(this, "sourceLabel", null);
    __publicField(this, "sourceTrack", null);
    __publicField(this, "cueCount", -1);
    __publicField(this, "query", "");
    __publicField(this, "open", false);
    __publicField(this, "userScrollUntil", 0);
    __publicField(this, "lastSync", 0);
    __publicField(this, "autoScroll");
    __publicField(this, "abort", new AbortController());
    /** Altyazı listesi / seçimi değişti — kaynak iz yeniden seçilir. */
    __publicField(this, "onTracksChanged", () => {
      const tracks = this.ctx.getTracks();
      const prev = this.select.value;
      this.select.replaceChildren(
        ...tracks.map((t) => {
          const o = document.createElement("option");
          o.value = o.textContent = t.label;
          return o;
        })
      );
      this.select.hidden = tracks.length < 2;
      const want = this.options.track;
      const byOption = want ? tracks.find((t) => t.label === want || t.track.language === want) : void 0;
      const keep = this.sourceLabel ? tracks.find((t) => t.label === this.sourceLabel) : void 0;
      const active = this.ctx.activeLabel();
      const pick = keep ?? (active ? tracks.find((t) => t.label === active) : void 0) ?? byOption ?? tracks[0];
      if (pick) this.select.value = pick.label;
      if ((pick == null ? void 0 : pick.track) !== this.sourceTrack || prev !== this.select.value || this.cueCount < 0) this.load();
      else this.syncCues();
    });
    __publicField(this, "onAd", (e) => {
      this.panel.toggleAttribute("data-ad", e.type === "hp:adstart");
    });
    __publicField(this, "onTimeUpdate", () => {
      var _a, _b, _c, _d;
      const now = performance.now();
      if (this.sourceTrack && this.cueCount >= 0 && now - this.lastSync > 1e3) {
        this.lastSync = now;
        this.syncCues();
      }
      const t = this.ctx.videoEl.currentTime;
      let index = -1;
      for (let i = 0; i < this.lines.length; i++) {
        if (this.lines[i].start > t) break;
        index = i;
      }
      if (index >= 0 && t > this.lines[index].end + 3) index = -1;
      if (index === this.activeIndex) return;
      if (this.activeIndex >= 0) {
        const prev = (_a = this.lines[this.activeIndex]) == null ? void 0 : _a.row;
        prev == null ? void 0 : prev.removeAttribute("data-active");
        (_b = prev == null ? void 0 : prev.firstElementChild) == null ? void 0 : _b.removeAttribute("aria-current");
      }
      this.activeIndex = index;
      const row = (_c = this.lines[index]) == null ? void 0 : _c.row;
      row == null ? void 0 : row.setAttribute("data-active", "");
      (_d = row == null ? void 0 : row.firstElementChild) == null ? void 0 : _d.setAttribute("aria-current", "true");
      this.scrollToActive(false);
    });
    this.ctx = ctx;
    this.options = options;
    this.autoScroll = options.autoScroll !== false;
    adoptStyle(ctx.overlayEl, "transcript", css);
    const panel = document.createElement("aside");
    panel.className = "hp-transcript";
    panel.setAttribute("part", "transcript");
    panel.setAttribute("data-position", options.position === "left" ? "left" : "right");
    panel.hidden = true;
    const head = document.createElement("div");
    head.className = "hp-transcript-head";
    this.titleEl = document.createElement("span");
    this.titleEl.className = "hp-transcript-title";
    this.select = document.createElement("select");
    this.select.className = "hp-transcript-select";
    this.select.addEventListener("change", () => {
      this.sourceLabel = this.select.value;
      this.load();
    });
    this.closeBtn = document.createElement("button");
    this.closeBtn.type = "button";
    this.closeBtn.className = "hp-transcript-close";
    this.closeBtn.appendChild(createIcon("close"));
    this.closeBtn.addEventListener("click", () => this.setOpen(false));
    head.append(this.titleEl, this.select, this.closeBtn);
    panel.appendChild(head);
    if (options.search !== false) {
      const search = document.createElement("input");
      search.type = "search";
      search.className = "hp-transcript-search";
      search.addEventListener("input", () => {
        this.query = search.value;
        this.applyFilter();
      });
      this.search = search;
      panel.appendChild(search);
    }
    this.list = document.createElement("ol");
    this.list.className = "hp-transcript-list";
    for (const ev of ["wheel", "touchmove"]) {
      this.list.addEventListener(ev, () => this.userScrollUntil = performance.now() + 4e3, { passive: true });
    }
    this.status = document.createElement("p");
    this.status.className = "hp-transcript-status";
    this.status.setAttribute("aria-live", "polite");
    panel.append(this.list, this.status);
    for (const ev of ["pointerdown", "click", "dblclick"]) panel.addEventListener(ev, (e) => e.stopPropagation());
    panel.addEventListener("keydown", (e) => {
      var _a;
      if (e.key === "Escape") {
        this.setOpen(false);
        (_a = this.button) == null ? void 0 : _a.focus();
      }
      e.stopPropagation();
    });
    ctx.overlayEl.appendChild(panel);
    this.panel = panel;
    if (options.button !== false) {
      const { btn } = ctx.addButton(ctx.i18n.transcript, "transcript", () => this.setOpen(!this.open));
      btn.classList.add("hp-transcript-btn");
      btn.setAttribute("aria-pressed", "false");
      this.button = btn;
    }
    this.refreshLabels();
    const { signal } = this.abort;
    ctx.videoEl.addEventListener("timeupdate", this.onTimeUpdate, { signal });
    ctx.videoEl.addEventListener("seeked", this.onTimeUpdate, { signal });
    ctx.videoEl.addEventListener("hp-internal:subtitle-loaded", this.onTracksChanged, { signal });
    ctx.hostEl.addEventListener("hp:adstart", this.onAd, { signal });
    ctx.hostEl.addEventListener("hp:adend", this.onAd, { signal });
    this.onTracksChanged();
    if (options.open) this.setOpen(true, false);
  }
  get isOpen() {
    return this.open;
  }
  setOpen(open, emit = true) {
    var _a;
    if (open === this.open) return;
    this.open = open;
    this.panel.hidden = !open;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-pressed", String(open));
    this.ctx.overlayEl.toggleAttribute("data-transcript-open", open);
    if (open) {
      this.onTracksChanged();
      this.scrollToActive(true);
    }
    if (emit) this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:transcript", { detail: { state: open ? "open" : "close" } }));
  }
  refreshLabels() {
    var _a;
    const i18n = this.ctx.i18n;
    this.titleEl.textContent = i18n.transcript;
    this.panel.setAttribute("aria-label", i18n.transcript);
    this.select.setAttribute("aria-label", i18n.transcriptTrack);
    this.closeBtn.setAttribute("aria-label", i18n.transcriptClose);
    if (this.search) {
      this.search.placeholder = i18n.transcriptSearch;
      this.search.setAttribute("aria-label", i18n.transcriptSearch);
    }
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", i18n.transcript);
    this.updateStatus();
  }
  destroy() {
    var _a;
    this.abort.abort();
    this.ctx.overlayEl.removeAttribute("data-transcript-open");
    this.panel.remove();
    (_a = this.button) == null ? void 0 : _a.remove();
  }
  /** Seçili izin cue'larını baştan kurar. */
  load() {
    var _a;
    const label = this.select.value || null;
    this.sourceTrack = ((_a = this.ctx.getTracks().find((t) => t.label === label)) == null ? void 0 : _a.track) ?? null;
    this.cueCount = -1;
    this.syncCues();
  }
  /** Cue sayısı değiştiyse (yayın izi parça parça dolar) satırları yeniden çizer. */
  syncCues() {
    const cues = this.sourceTrack ? trackCues(this.sourceTrack) : null;
    const count = (cues == null ? void 0 : cues.length) ?? 0;
    if (count === this.cueCount) return;
    this.cueCount = count;
    const sorted = (cues ?? []).slice().sort((a, b) => a.start - b.start);
    const lines = [];
    for (const c of sorted) {
      const text = cleanCueText(c.text);
      if (!text) continue;
      const last = lines[lines.length - 1];
      if (last && last.text === text) {
        last.end = Math.max(last.end, c.end);
        continue;
      }
      lines.push(this.buildLine(c.start, c.end, text));
    }
    this.lines = lines;
    this.activeIndex = -1;
    this.list.replaceChildren(...lines.map((l) => l.row));
    this.applyFilter();
    this.onTimeUpdate();
  }
  buildLine(start, end, text) {
    const row = document.createElement("li");
    row.className = "hp-transcript-line";
    const btn = document.createElement("button");
    btn.type = "button";
    const time = document.createElement("span");
    time.className = "hp-transcript-time";
    time.textContent = formatTime(start);
    const textEl = document.createElement("span");
    textEl.className = "hp-transcript-text";
    textEl.textContent = text;
    btn.append(time, textEl);
    btn.addEventListener("click", () => {
      const v = this.ctx.videoEl;
      v.currentTime = start;
      this.userScrollUntil = 0;
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:transcript", { detail: { state: "seek", time: start } }));
    });
    row.appendChild(btn);
    return { start, end, text, row, textEl };
  }
  scrollToActive(force) {
    var _a;
    if (!this.open || !force && (!this.autoScroll || performance.now() < this.userScrollUntil)) return;
    const row = (_a = this.lines[this.activeIndex]) == null ? void 0 : _a.row;
    if (!row || row.hidden) return;
    const list = this.list;
    const top = row.offsetTop - list.offsetTop;
    if (force || top < list.scrollTop || top + row.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = Math.max(0, top - list.clientHeight / 3);
    }
  }
  /** Arama: eşleşmeyen satırlar gizlenir, eşleşen kısım <mark> ile vurgulanır. */
  applyFilter() {
    const q = fold(this.query.trim());
    let shown = 0;
    for (const line of this.lines) {
      if (!q) {
        line.row.hidden = false;
        line.textEl.textContent = line.text;
        shown++;
        continue;
      }
      const at = fold(line.text).indexOf(q);
      line.row.hidden = at < 0;
      if (at < 0) continue;
      shown++;
      if (fold(line.text).length !== line.text.length) {
        line.textEl.textContent = line.text;
        continue;
      }
      const mark = document.createElement("mark");
      mark.textContent = line.text.slice(at, at + q.length);
      line.textEl.replaceChildren(line.text.slice(0, at), mark, line.text.slice(at + q.length));
    }
    this.updateStatus(shown);
  }
  updateStatus(shown = this.lines.filter((l) => !l.row.hidden).length) {
    const i18n = this.ctx.i18n;
    let msg = "";
    if (!this.ctx.getTracks().length) msg = i18n.transcriptEmpty;
    else if (!this.lines.length) msg = i18n.transcriptWaiting;
    else if (!shown) msg = i18n.transcriptNoResults;
    this.status.textContent = msg;
    this.status.hidden = !msg;
  }
}
registerLocaleStrings(strings);
function installTranscript(ctx, options) {
  return new Transcript(ctx, options);
}
export {
  Transcript,
  installTranscript
};
