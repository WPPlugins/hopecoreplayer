/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { i as isAudioOutputError, c as createIcon } from "./player-Fg5MUbEH.js";
const DEFAULTS = {
  startMode: "after_current",
  startIndex: 0,
  loop: false,
  autoplayNext: true,
  preferHls: true,
  adsOnItemChange: true
};
class PlaylistRunner {
  constructor(ctx, rawOptions) {
    /** Paylaşılan video / host üzerindeki dinleyiciler — destroy'da hepsi birden kalkar. */
    __publicField(this, "abort", new AbortController());
    __publicField(this, "options");
    __publicField(this, "items");
    __publicField(this, "index");
    __publicField(this, "destroyed", false);
    __publicField(this, "switching", false);
    __publicField(this, "playlistActive", false);
    __publicField(this, "startPendingAfterCurrent", false);
    __publicField(this, "attemptId", 0);
    __publicField(this, "attempt", null);
    __publicField(this, "lastErrorAt", 0);
    __publicField(this, "lastAdsIndex", null);
    __publicField(this, "lastDispatchedIndex", null);
    __publicField(this, "userHasStartedPlayback", false);
    __publicField(this, "ui");
    __publicField(this, "onUserPlay", () => {
      this.userHasStartedPlayback = true;
    });
    __publicField(this, "onEnded", () => {
      var _a, _b;
      if ((_b = (_a = this.ctx).isAdActive) == null ? void 0 : _b.call(_a)) {
        const host = this.ctx.hostEl;
        const resume = () => {
          host.removeEventListener("hp:adend", resume);
          if (!this.destroyed && this.ctx.videoEl.ended) this.onEnded();
        };
        host.addEventListener("hp:adend", resume, { signal: this.abort.signal });
        return;
      }
      if (this.startPendingAfterCurrent && !this.playlistActive) {
        this.startPendingAfterCurrent = false;
        this.playlistActive = true;
        this.setActive(this.index);
        void this.loadAndPlay(this.index, { userInitiated: true, isPlaylistStart: true });
        return;
      }
      if (this.playlistActive) this.next();
    });
    __publicField(this, "onError", () => {
      if (this.destroyed || !this.playlistActive) return;
      if (isAudioOutputError(this.ctx.videoEl.error)) return;
      const now = Date.now();
      if (now - this.lastErrorAt < 200) return;
      this.lastErrorAt = now;
      void this.fallbackOrSkip();
    });
    __publicField(this, "onTimeUpdate", () => {
      this.updateProgress();
    });
    this.ctx = ctx;
    this.rawOptions = rawOptions;
    this.options = { ...DEFAULTS, ...rawOptions };
    this.items = Array.isArray(rawOptions.items) ? rawOptions.items : [];
    this.index = this.clampIndex(this.options.startIndex);
    this.ui = this.buildUi();
    this.bindPlayerEvents();
    this.init();
  }
  // ── lifecycle ──
  init() {
    if (!this.items.length) return;
    if (this.options.startMode === "after_current") {
      this.startPendingAfterCurrent = true;
      this.playlistActive = false;
      this.setActive(this.index);
      return;
    }
    this.playlistActive = true;
    void this.loadAndPlay(this.index, { userInitiated: false, isPlaylistStart: true });
  }
  refreshLabels() {
    this.ui.titleEl.textContent = this.playlistTitleText();
    this.ui.prevBtn.setAttribute("aria-label", this.ctx.i18n.playlistPrev);
    this.ui.nextBtn.setAttribute("aria-label", this.ctx.i18n.playlistNext);
    this.ui.itemEls.forEach((entry, idx) => {
      const item = this.items[idx];
      if (item && !item.title) entry.titleRow.textContent = this.ctx.i18n.videoFallbackTitle(idx);
    });
  }
  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.abort.abort();
    this.ui.root.remove();
  }
  // ── public api ──
  start(opts = {}) {
    if (this.destroyed || !this.items.length) return;
    this.startPendingAfterCurrent = false;
    this.playlistActive = true;
    this.index = this.clampIndex(opts.index ?? this.index);
    this.setActive(this.index);
    void this.loadAndPlay(this.index, { userInitiated: false, isPlaylistStart: true });
  }
  next() {
    if (this.destroyed || !this.items.length) return;
    if (!this.playlistActive) return this.start({ index: this.index });
    if (this.index < this.items.length - 1) this.index++;
    else if (this.options.loop) this.index = 0;
    else return;
    this.setActive(this.index);
    void this.loadAndPlay(this.index, { userInitiated: true });
  }
  prev() {
    if (this.destroyed || !this.items.length) return;
    if (!this.playlistActive) return this.start({ index: this.index });
    if (this.index === 0) return;
    this.index--;
    this.setActive(this.index);
    void this.loadAndPlay(this.index, { userInitiated: true });
  }
  setIndex(i) {
    if (this.destroyed || !this.items.length) return;
    this.index = this.clampIndex(i);
    this.setActive(this.index);
    if (!this.playlistActive) return this.start({ index: this.index });
    void this.loadAndPlay(this.index, { userInitiated: true });
  }
  getIndex() {
    return this.index;
  }
  isActive() {
    return this.playlistActive;
  }
  // ── player events ──
  bindPlayerEvents() {
    const opts = { signal: this.abort.signal };
    this.ctx.videoEl.addEventListener("ended", this.onEnded, opts);
    this.ctx.videoEl.addEventListener("error", this.onError, opts);
    this.ctx.videoEl.addEventListener("play", this.onUserPlay, opts);
    this.ctx.videoEl.addEventListener("timeupdate", this.onTimeUpdate, opts);
  }
  // ── core load ──
  async loadAndPlay(i, opts = {}) {
    var _a, _b;
    if (this.destroyed || this.switching || !this.playlistActive) return;
    this.switching = true;
    const item = this.items[i];
    if (!item) {
      this.switching = false;
      return;
    }
    const attemptId = ++this.attemptId;
    const mode = opts.forceMode ?? this.resolveMode(item);
    let tried = /* @__PURE__ */ new Set([mode]);
    let mp4Index = opts.forceMp4Index ?? 0;
    if (opts.isFallback && ((_a = this.attempt) == null ? void 0 : _a.index) === i && ((_b = this.attempt) == null ? void 0 : _b.tried)) {
      tried = new Set(this.attempt.tried);
      tried.add(mode);
      if (opts.forceMp4Index == null) mp4Index = this.attempt.mp4Index ?? 0;
    }
    this.attempt = { id: attemptId, index: i, mode, tried, mp4Index };
    try {
      const payload = this.buildPayload(item, mode, mp4Index);
      if (!payload) throw new Error("No playable source");
      this.setActive(i);
      this.ctx.videoEl.pause();
      if (item.image) this.ctx.setPoster(item.image);
      await this.ctx.loadSource(payload.src, payload.type);
      if (this.options.adsOnItemChange) this.maybeRequestAds(i, item, !!opts.isFallback);
      if (this.shouldAutoPlay(!!opts.userInitiated)) {
        try {
          await this.ctx.videoEl.play();
        } catch {
        }
      }
      this.updateProgress();
    } finally {
      this.switching = false;
    }
  }
  async fallbackOrSkip() {
    if (this.destroyed || !this.attempt) return;
    const item = this.items[this.attempt.index];
    if (!item) return;
    if (this.attempt.mode === "mp4") {
      const mp4List = (item.mp4 || []).filter((v) => v == null ? void 0 : v.src);
      const nextMp4 = (this.attempt.mp4Index ?? 0) + 1;
      if (nextMp4 < mp4List.length) {
        await this.loadAndPlay(this.attempt.index, { forceMode: "mp4", forceMp4Index: nextMp4, isFallback: true });
        return;
      }
    }
    const otherMode = this.attempt.mode === "hls" ? "mp4" : "hls";
    if (this.hasMode(item, otherMode) && !this.attempt.tried.has(otherMode)) {
      await this.loadAndPlay(this.attempt.index, { forceMode: otherMode, isFallback: true });
      return;
    }
    this.next();
  }
  // ── ads ──
  maybeRequestAds(index, item, _isFallback) {
    if (this.lastAdsIndex === index) return;
    this.lastAdsIndex = index;
    this.ctx.requestFreshAd(item.adTagPreroll || this.rawOptions.adTagPreroll);
  }
  // ── sources ──
  resolveMode(item) {
    if (this.options.preferHls) return this.hasMode(item, "hls") ? "hls" : this.hasMode(item, "mp4") ? "mp4" : "hls";
    return this.hasMode(item, "mp4") ? "mp4" : this.hasMode(item, "hls") ? "hls" : "mp4";
  }
  hasMode(item, mode) {
    return Array.isArray(item[mode]) && item[mode].some((v) => v == null ? void 0 : v.src);
  }
  buildPayload(item, mode, mp4Index = 0) {
    const list = (item[mode] || []).filter((v) => v == null ? void 0 : v.src);
    if (!list.length) return null;
    const src = mode === "mp4" ? mp4Index > 0 ? list[mp4Index] || list[0] : list.find((v) => v.selected) || list[0] : list[0];
    return { src: src.src, type: src.type || (mode === "hls" ? "application/x-mpegURL" : "video/mp4") };
  }
  shouldAutoPlay(userInitiated) {
    if (userInitiated) return true;
    return this.options.autoplayNext && this.userHasStartedPlayback;
  }
  clampIndex(i) {
    if (!Number.isFinite(i) || !this.items.length) return 0;
    return Math.max(0, Math.min(this.items.length - 1, Math.trunc(i)));
  }
  // ── ui ──
  buildUi() {
    const ui = this.rawOptions.ui ?? {};
    const root = document.createElement("div");
    root.setAttribute("part", "playlist-panel");
    root.className = "hp:flex hp:flex-col hp:gap-2 hp:p-3 hp:bg-surface-elev hp:max-h-80 hp:overflow-y-auto";
    const header = document.createElement("div");
    header.className = "hp:flex hp:items-center hp:justify-between hp:gap-2 hp:mb-1";
    const titleEl = document.createElement("div");
    titleEl.className = "hp:text-sm hp:font-semibold hp:text-on-surface";
    titleEl.textContent = this.playlistTitleText();
    header.appendChild(titleEl);
    const navWrap = document.createElement("div");
    navWrap.className = "hp:flex hp:gap-1";
    const prevBtn = this.navButton("chevron-left", this.ctx.i18n.playlistPrev, () => this.prev());
    const nextBtn = this.navButton("chevron-left", this.ctx.i18n.playlistNext, () => this.next());
    nextBtn.style.transform = "rotate(180deg)";
    navWrap.append(prevBtn, nextBtn);
    header.appendChild(navWrap);
    root.appendChild(header);
    const listEl = document.createElement("ul");
    listEl.className = "hp:flex hp:flex-col hp:gap-1 hp:list-none hp:m-0 hp:p-0";
    root.appendChild(listEl);
    const itemEls = [];
    this.items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "hp:flex hp:items-center hp:gap-2 hp:p-2 hp:rounded hp:cursor-pointer hp:text-on-surface-muted hp:text-sm hp:hover:bg-on-surface/5 hp:data-[active=true]:bg-accent/15 hp:data-[active=true]:text-on-surface";
      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.loading = "lazy";
        img.className = "hp:w-16 hp:aspect-video hp:object-cover hp:rounded hp:shrink-0";
        li.appendChild(img);
      }
      const body = document.createElement("div");
      body.className = "hp:flex-1 hp:min-w-0";
      const titleRow = document.createElement("div");
      titleRow.className = "hp:truncate hp:font-medium";
      titleRow.textContent = item.title || this.ctx.i18n.videoFallbackTitle(idx);
      body.appendChild(titleRow);
      let progressFill = null;
      let timeEl = null;
      if (ui.showMeta !== false) {
        const metaRow = document.createElement("div");
        metaRow.className = "hp:flex hp:items-center hp:gap-2 hp:text-xs hp:opacity-70 hp:mt-0.5";
        timeEl = document.createElement("span");
        timeEl.textContent = "";
        metaRow.appendChild(timeEl);
        const bar = document.createElement("div");
        bar.className = "hp:flex-1 hp:h-0.5 hp:bg-on-surface/20 hp:rounded-full hp:overflow-hidden";
        progressFill = document.createElement("div");
        progressFill.className = "hp:h-full hp:bg-accent";
        progressFill.style.width = "0%";
        bar.appendChild(progressFill);
        metaRow.appendChild(bar);
        body.appendChild(metaRow);
      }
      li.appendChild(body);
      li.addEventListener("click", () => this.setIndex(idx));
      listEl.appendChild(li);
      itemEls.push({ li, titleRow, progressFill, timeEl });
    });
    this.ctx.panelEl.appendChild(root);
    return { root, titleEl, listEl, prevBtn, nextBtn, itemEls };
  }
  playlistTitleText() {
    const ui = this.rawOptions.ui ?? {};
    const title = ui.title || this.ctx.i18n.playlistTitle;
    return ui.showCount === false ? title : `${title} (${this.items.length})`;
  }
  navButton(iconName, label, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", label);
    btn.className = "hp:flex hp:items-center hp:justify-center hp:w-6 hp:h-6 hp:text-on-surface hp:bg-transparent hp:border-0 hp:cursor-pointer";
    btn.appendChild(createIcon(iconName, "hp:text-sm"));
    btn.addEventListener("click", onClick);
    return btn;
  }
  setActive(index) {
    this.ui.itemEls.forEach((entry, idx) => {
      if (idx === index) entry.li.setAttribute("data-active", "true");
      else entry.li.removeAttribute("data-active");
    });
    if (this.lastDispatchedIndex !== index) {
      this.lastDispatchedIndex = index;
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:itemchange", { detail: { index, source: "playlist" } }));
    }
  }
  updateProgress() {
    const active = this.ui.itemEls[this.index];
    if (!active) return;
    const duration = this.ctx.videoEl.duration;
    const current = this.ctx.videoEl.currentTime;
    if (active.timeEl) active.timeEl.textContent = this.formatTime(current);
    if (active.progressFill && Number.isFinite(duration) && duration > 0) {
      active.progressFill.style.width = `${Math.min(100, current / duration * 100)}%`;
    }
  }
  formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }
}
function installPlaylist(ctx, options) {
  return new PlaylistRunner(ctx, options);
}
export {
  PlaylistRunner,
  installPlaylist
};
