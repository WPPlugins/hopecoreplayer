/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, e as storageGet, b as storageSet, h as formatTime, c as createIcon, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { s as showToast } from "./toast-DF7JAJ3i.js";
const strings = {
  tr: {
    courseNotes: "Notlar",
    courseAddNote: "Not ekle",
    courseNotePlaceholder: "Bu ana not ekleyin…",
    courseNoNotes: "Henüz not yok. Yazdığınız not videonun o anına eklenir.",
    courseDeleteNote: "Notu sil",
    courseBlocked: "Henüz izlemediğiniz kısma geçemezsiniz",
    courseCompleted: "Ders tamamlandı",
    courseProgress: (percent) => `%${percent} izlendi`
  },
  en: {
    courseNotes: "Notes",
    courseAddNote: "Add note",
    courseNotePlaceholder: "Add a note at this moment…",
    courseNoNotes: "No notes yet. A note is pinned to the current moment of the video.",
    courseDeleteNote: "Delete note",
    courseBlocked: "You can't skip ahead to a part you haven't watched yet",
    courseCompleted: "Lesson completed",
    courseProgress: (percent) => `${percent}% watched`
  }
};
const css = `/* ── Eğitim modu (options.course) ── */
.hp-course-watched {
    position: absolute;
    inset-inline: 0;
    top: 50%;
    height: var(--hp-seek-track-h);
    transform: translateY(-50%);
    pointer-events: none;
}
.hp-course-watched i {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--hp-color-on-surface) 45%, transparent);
}
.hp-seek-marker.hp-course-note-marker {
    background: #ffd166;
}
.hp-course-notes {
    position: absolute;
    right: 12px;
    bottom: 76px;
    z-index: 26;
    display: grid;
    grid-template-rows: auto auto minmax(0, 1fr);
    gap: 8px;
    width: min(340px, calc(100% - 24px));
    max-height: calc(100% - 100px);
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 12px;
    background: var(--hp-panel-bg);
    backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    color: var(--hp-panel-text);
    box-shadow: var(--hp-card-shadow, 0 16px 40px -12px rgba(0, 0, 0, 0.6));
    font: 13px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    animation: hp-redirect-fade 0.2s ease-out;
}
.hp-course-head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 15px;
}
.hp-course-head small {
    flex: 1;
    font-weight: 400;
    font-size: 12px;
    opacity: 0.7;
}
.hp-course-icon {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex: none;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font-size: 12px;
    cursor: pointer;
}
.hp-course-icon:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 14%, transparent);
}
.hp-course-form {
    display: flex;
    gap: 6px;
}
.hp-course-form input {
    flex: 1;
    min-width: 0;
    padding: 7px 10px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 8px;
    background: color-mix(in srgb, var(--hp-panel-text) 8%, transparent);
    color: inherit;
    font: inherit;
}
.hp-course-form button {
    padding: 6px 12px;
    border: 0;
    border-radius: 8px;
    background: var(--hp-color-accent);
    color: var(--hp-color-on-accent);
    font: inherit;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
}
.hp-course-list {
    display: grid;
    align-content: start;
    gap: 4px;
    margin: 0;
    padding: 0;
    overflow-y: auto;
    list-style: none;
}
.hp-course-list li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 4px 2px;
}
.hp-course-list li span {
    flex: 1;
    overflow-wrap: anywhere;
    padding-top: 3px;
}
.hp-course-time {
    flex: none;
    padding: 3px 8px;
    border: 0;
    border-radius: 6px;
    background: color-mix(in srgb, var(--hp-color-accent) 22%, transparent);
    color: inherit;
    font: inherit;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
}
.hp-course-empty {
    opacity: 0.7;
}
`;
const BOOKMARK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 2h11A1.5 1.5 0 0 1 19 3.5v17.6a.9.9 0 0 1 -1.4.7L12 18l-5.6 3.8a.9.9 0 0 1 -1.4 -.7V3.5A1.5 1.5 0 0 1 6.5 2Z"/></svg>';
const MAX_STEP = 1.5;
const SLACK = 1;
function mergeRanges(list) {
  const sorted = list.filter((r) => Array.isArray(r) && r[1] > r[0]).sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [s, e] of sorted) {
    const last = out[out.length - 1];
    if (last && s <= last[1] + 0.25) last[1] = Math.max(last[1], e);
    else out.push([s, e]);
  }
  return out;
}
class Course {
  constructor(ctx, options) {
    __publicField(this, "ranges", []);
    __publicField(this, "notes", []);
    __publicField(this, "hit", /* @__PURE__ */ new Set());
    __publicField(this, "done", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "lastTime", 0);
    __publicField(this, "saveTimer", null);
    __publicField(this, "watchedEl", null);
    __publicField(this, "noteMarkers", []);
    __publicField(this, "button", null);
    __publicField(this, "panel", null);
    __publicField(this, "key");
    __publicField(this, "saveNow", () => {
      if (this.saveTimer) clearTimeout(this.saveTimer);
      this.saveTimer = null;
      try {
        storageSet(this.key, JSON.stringify({ ranges: this.ranges, notes: this.notes, hit: [...this.hit], done: this.done }));
      } catch {
      }
    });
    __publicField(this, "onTime", () => {
      const v = this.ctx.videoEl;
      const t = v.currentTime;
      const step = t - this.lastTime;
      if (step > 0 && step <= MAX_STEP && !this.ctx.isAdActive() && !this.ctx.isLive()) {
        this.ranges = mergeRanges([...this.ranges, [this.lastTime, t]]);
        this.save();
        this.check();
        this.renderWatched();
      }
      this.lastTime = t;
    });
    __publicField(this, "onSeeking", () => {
      if (this.options.preventSkip === false || this.ctx.isLive() || this.ctx.isAdActive()) return;
      const v = this.ctx.videoEl;
      const target = v.currentTime;
      const inRange = this.ranges.some(([s, e]) => target >= s - SLACK && target <= e + SLACK);
      const limit = this.reachable(this.lastTime);
      if (inRange || target <= limit + SLACK) return;
      v.currentTime = limit;
      this.lastTime = limit;
      this.emit("blocked", { time: target });
      showToast(this.ctx.overlayEl, this.ctx.i18n.courseBlocked);
    });
    __publicField(this, "onRate", () => {
      const max = this.options.maxRate;
      const v = this.ctx.videoEl;
      if (max && max > 0 && v.playbackRate > max) v.playbackRate = max;
    });
    // ── Çizim ──
    __publicField(this, "renderAll", () => {
      this.renderWatched();
      this.renderNoteMarkers();
    });
    __publicField(this, "list", null);
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "course", css);
    adoptStyle(ctx.seekBarEl, "course", css);
    this.key = `hp-course:${options.id}`;
    this.load();
    const v = ctx.videoEl;
    this.lastTime = v.currentTime;
    const { signal } = this.abort;
    v.addEventListener("timeupdate", this.onTime, { signal });
    v.addEventListener("seeking", this.onSeeking, { signal });
    v.addEventListener("ratechange", this.onRate, { signal });
    v.addEventListener("pause", this.saveNow, { signal });
    v.addEventListener("ended", this.onTime, { signal });
    v.addEventListener("loadedmetadata", this.renderAll, { signal });
    if (options.showWatched !== false) {
      this.watchedEl = document.createElement("div");
      this.watchedEl.className = "hp-course-watched";
      this.watchedEl.setAttribute("part", "course-watched");
      ctx.seekBarEl.prepend(this.watchedEl);
    }
    if (options.notes !== false) {
      const { btn } = ctx.addButton(ctx.i18n.courseNotes, BOOKMARK_ICON, () => this.toggleNotes());
      btn.setAttribute("aria-expanded", "false");
      this.button = btn;
    }
    window.addEventListener("pagehide", this.saveNow, { signal });
    this.onRate();
    this.renderAll();
  }
  // ── Kalıcılık ──
  load() {
    let saved = {};
    try {
      saved = JSON.parse(storageGet(this.key) ?? "{}");
    } catch {
    }
    const init = this.options.initial ?? {};
    this.ranges = mergeRanges([...saved.ranges ?? [], ...init.ranges ?? []].map((r) => [Number(r[0]), Number(r[1])]));
    const notes = /* @__PURE__ */ new Map();
    for (const n of [...init.notes ?? [], ...saved.notes ?? []]) if ((n == null ? void 0 : n.id) && typeof n.time === "number") notes.set(n.id, { id: n.id, time: n.time, text: String(n.text ?? "") });
    this.notes = [...notes.values()].sort((a, b) => a.time - b.time);
    this.hit = new Set(saved.hit ?? []);
    this.done = !!saved.done;
  }
  save() {
    this.saveTimer ?? (this.saveTimer = setTimeout(this.saveNow, 2e3));
  }
  destroy() {
    var _a, _b;
    this.saveNow();
    this.abort.abort();
    this.closeNotes();
    (_a = this.watchedEl) == null ? void 0 : _a.remove();
    for (const m of this.noteMarkers) m.remove();
    (_b = this.button) == null ? void 0 : _b.remove();
  }
  refreshLabels() {
    var _a;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", this.ctx.i18n.courseNotes);
    if (this.panel) {
      this.closeNotes();
      this.openNotes();
    }
  }
  // ── İlerleme ──
  get duration() {
    const d = this.ctx.videoEl.duration;
    return Number.isFinite(d) && d > 0 ? d : 0;
  }
  getProgress() {
    const watched = this.ranges.reduce((a, [s, e]) => a + (e - s), 0);
    const d = this.duration;
    const percent = d ? Math.min(100, Math.round(watched / d * 1e3) / 10) : 0;
    return { watched: Math.round(watched * 10) / 10, percent, completed: this.done, ranges: this.ranges.map((r) => [r[0], r[1]]), notes: this.notes.map((n) => ({ ...n })) };
  }
  emit(state, extra = {}) {
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:course", { detail: { state, ...extra, progress: this.getProgress() } }));
  }
  check() {
    const p = this.getProgress();
    for (const m of [...this.options.milestones ?? [25, 50, 75, 100]].sort((a, b) => a - b)) {
      if (p.percent + 0.05 >= m && !this.hit.has(m)) {
        this.hit.add(m);
        this.emit("progress", { milestone: m });
      }
    }
    const at = Math.min(1, Math.max(0.1, this.options.completeAt ?? 0.9)) * 100;
    if (!this.done && p.percent + 0.05 >= at) {
      this.done = true;
      this.saveNow();
      this.emit("complete");
      showToast(this.ctx.overlayEl, this.ctx.i18n.courseCompleted, 3e3);
    }
  }
  /** Sarmanın gidebileceği en ileri nokta: baştan kesintisiz izlenen kısmın sonu ya da sarmadan önceki konum. */
  reachable(from) {
    let end = 0;
    for (const [s, e] of this.ranges) {
      if (s <= end + 0.5) end = Math.max(end, e);
      else break;
    }
    return Math.max(end, from);
  }
  renderWatched() {
    const el = this.watchedEl;
    const d = this.duration;
    if (!el || !d) return;
    el.replaceChildren(
      ...this.ranges.map(([s, e]) => {
        const seg = document.createElement("i");
        seg.style.left = `${s / d * 100}%`;
        seg.style.width = `${(e - s) / d * 100}%`;
        return seg;
      })
    );
  }
  renderNoteMarkers() {
    for (const m of this.noteMarkers) m.remove();
    this.noteMarkers = [];
    const d = this.duration;
    if (!d) return;
    for (const n of this.notes) this.noteMarkers.push(this.ctx.addSeekBarMarker(Math.min(1, n.time / d), "hp-course-note-marker", n.text || formatTime(n.time)));
  }
  // ── Notlar ──
  toggleNotes(force) {
    const open = force ?? !this.panel;
    if (open) this.openNotes();
    else this.closeNotes();
  }
  addNote(text, time = this.ctx.videoEl.currentTime) {
    const note = { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, time: Math.max(0, time), text: text.slice(0, 500) };
    this.notes = [...this.notes, note].sort((a, b) => a.time - b.time);
    this.saveNow();
    this.renderNoteMarkers();
    this.renderNoteList();
    this.emit("note");
    return note;
  }
  removeNote(id) {
    this.notes = this.notes.filter((n) => n.id !== id);
    this.saveNow();
    this.renderNoteMarkers();
    this.renderNoteList();
    this.emit("note");
  }
  openNotes() {
    var _a;
    if (this.panel || this.options.notes === false) return;
    const t = this.ctx.i18n;
    const panel = document.createElement("div");
    panel.className = "hp-course-notes";
    panel.setAttribute("part", "course-notes");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", t.courseNotes);
    const head = document.createElement("div");
    head.className = "hp-course-head";
    const h = document.createElement("span");
    h.textContent = t.courseNotes;
    const progress = document.createElement("small");
    progress.textContent = t.courseProgress(Math.round(this.getProgress().percent));
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hp-course-icon";
    close.setAttribute("aria-label", t.close);
    close.appendChild(createIcon("close"));
    close.addEventListener("click", () => this.closeNotes());
    head.append(h, progress, close);
    const form = document.createElement("form");
    form.className = "hp-course-form";
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 500;
    input.placeholder = t.courseNotePlaceholder;
    input.setAttribute("aria-label", t.courseNotePlaceholder);
    const add = document.createElement("button");
    add.type = "submit";
    add.textContent = t.courseAddNote;
    form.append(input, add);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      this.addNote(text);
    });
    const list = document.createElement("ol");
    list.className = "hp-course-list";
    panel.append(head, form, list);
    for (const ev of ["pointerdown", "click", "dblclick"]) panel.addEventListener(ev, (e) => e.stopPropagation());
    panel.addEventListener("keydown", (e) => {
      var _a2;
      if (e.key === "Escape") {
        this.closeNotes();
        (_a2 = this.button) == null ? void 0 : _a2.focus();
      }
      e.stopPropagation();
    });
    this.ctx.overlayEl.appendChild(panel);
    this.panel = panel;
    this.list = list;
    this.renderNoteList();
    this.ctx.holdChrome(true);
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-expanded", "true");
    input.focus({ preventScroll: true });
  }
  closeNotes() {
    var _a;
    if (!this.panel) return;
    this.panel.remove();
    this.panel = null;
    this.list = null;
    this.ctx.holdChrome(false);
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-expanded", "false");
  }
  renderNoteList() {
    const list = this.list;
    if (!list) return;
    const t = this.ctx.i18n;
    if (!this.notes.length) {
      const empty = document.createElement("li");
      empty.className = "hp-course-empty";
      empty.textContent = t.courseNoNotes;
      list.replaceChildren(empty);
      return;
    }
    list.replaceChildren(
      ...this.notes.map((n) => {
        const li = document.createElement("li");
        const time = document.createElement("button");
        time.type = "button";
        time.className = "hp-course-time";
        time.textContent = formatTime(n.time);
        time.addEventListener("click", () => {
          this.ctx.videoEl.currentTime = n.time;
        });
        const text = document.createElement("span");
        text.textContent = n.text;
        const del = document.createElement("button");
        del.type = "button";
        del.className = "hp-course-icon";
        del.setAttribute("aria-label", t.courseDeleteNote);
        del.appendChild(createIcon("close"));
        del.addEventListener("click", () => this.removeNote(n.id));
        li.append(time, text, del);
        return li;
      })
    );
  }
}
registerLocaleStrings(strings);
function installCourse(ctx, options) {
  return new Course(ctx, options);
}
export {
  Course,
  installCourse
};
