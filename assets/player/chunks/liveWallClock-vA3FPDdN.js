/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const DEFAULTS = {
  locale: "tr-TR",
  timeZone: "UTC",
  showSeconds: true,
  tooltipMode: "clock"
};
class LiveWallClock {
  constructor(ctx, options = {}) {
    __publicField(this, "clockEl");
    __publicField(this, "tooltipEl");
    __publicField(this, "options");
    __publicField(this, "clockTimer", null);
    __publicField(this, "tooltipTimer", null);
    __publicField(this, "isHovering", false);
    __publicField(this, "lastSeekBarPoint", null);
    __publicField(this, "abort", new AbortController());
    // ── seekbar hover tooltip ──
    __publicField(this, "onSeekEnter", () => {
      this.isHovering = true;
      this.renderTooltip();
      this.startTooltipTick();
    });
    __publicField(this, "onSeekLeave", () => {
      this.isHovering = false;
      this.lastSeekBarPoint = null;
      this.stopTooltipTick();
      this.hideTooltip();
    });
    __publicField(this, "onSeekMove", (e) => {
      const rect = this.ctx.seekBarEl.getBoundingClientRect();
      const ratio = rect.width > 0 ? (e.clientX - rect.left) / rect.width : null;
      this.lastSeekBarPoint = ratio === null ? null : Math.max(0, Math.min(1, ratio));
      this.renderTooltip();
      this.startTooltipTick();
    });
    this.ctx = ctx;
    this.options = { ...DEFAULTS, ...options };
    this.clockEl = document.createElement("span");
    this.clockEl.setAttribute("part", "live-clock");
    this.clockEl.setAttribute("role", "status");
    this.clockEl.setAttribute("aria-label", ctx.i18n.liveClock);
    this.clockEl.className = "hp:hidden hp:text-xs hp:text-on-surface hp:opacity-90 hp:tabular-nums hp:whitespace-nowrap hp:ml-1";
    ctx.addControlElement(this.clockEl);
    this.tooltipEl = document.createElement("div");
    this.tooltipEl.setAttribute("part", "live-tooltip");
    this.tooltipEl.className = "hp:hidden hp:absolute hp:bottom-full hp:mb-2 hp-center-x hp:px-2 hp:py-1 hp:rounded hp:bg-surface-elev hp:text-on-surface hp:text-xs hp:tabular-nums hp:whitespace-nowrap hp:pointer-events-none hp:z-20";
    ctx.seekBarEl.appendChild(this.tooltipEl);
    const signal = this.abort.signal;
    ctx.seekBarEl.addEventListener("mouseenter", this.onSeekEnter, { signal });
    ctx.seekBarEl.addEventListener("mouseleave", this.onSeekLeave, { signal });
    ctx.seekBarEl.addEventListener("mousemove", this.onSeekMove, { signal });
    this.startClockTick();
  }
  refreshLabels() {
    this.clockEl.setAttribute("aria-label", this.ctx.i18n.liveClock);
  }
  destroy() {
    this.stopClockTick();
    this.stopTooltipTick();
    this.abort.abort();
    this.clockEl.remove();
    this.tooltipEl.remove();
  }
  /** Canlılık için duration === Infinity yeterli — native HLS'te DVR'sız canlıda seekable boş kalabiliyor. */
  isLive() {
    return this.ctx.videoEl.duration === Infinity;
  }
  /** Canlı edge'in media-time'ı (saniye) — seekable aralığının sonu; seekable boşsa (bkz. isLive notu) buffered aralığının sonu. */
  liveEdge() {
    const { seekable, buffered } = this.ctx.videoEl;
    if (seekable.length) return seekable.end(seekable.length - 1);
    if (buffered.length) return buffered.end(buffered.length - 1);
    return null;
  }
  /** Geri sarılabilir pencerenin başı — kayan pencereli canlıda 0 değil (ör. 3600). */
  windowStart() {
    const { seekable, buffered } = this.ctx.videoEl;
    if (seekable.length) return seekable.start(0);
    if (buffered.length) return buffered.start(0);
    return 0;
  }
  /** `mediaTime` anının duvar saati (ms) — PROGRAM-DATE-TIME varsa ondan, yoksa canlı uca göre tahmin. */
  wallClockAt(mediaTime, liveEdge) {
    var _a, _b;
    const playing = (_b = (_a = this.ctx).getPlayingDate) == null ? void 0 : _b.call(_a);
    if (playing && Number.isFinite(playing.getTime())) return playing.getTime() + (mediaTime - this.ctx.videoEl.currentTime) * 1e3;
    return Date.now() - Math.max(0, liveEdge - mediaTime) * 1e3;
  }
  // ── saat ──
  startClockTick() {
    const tick = () => {
      this.renderClock();
      const delay = 1e3 - Date.now() % 1e3;
      this.clockTimer = setTimeout(tick, delay);
    };
    tick();
  }
  stopClockTick() {
    if (this.clockTimer) {
      clearTimeout(this.clockTimer);
      this.clockTimer = null;
    }
  }
  renderClock() {
    if (!this.isLive()) {
      this.clockEl.classList.add("hp:hidden");
      return;
    }
    const liveNow = this.liveEdge();
    const ct = this.ctx.videoEl.currentTime;
    if (liveNow === null || !Number.isFinite(ct)) {
      this.clockEl.textContent = "--:--:--";
      this.clockEl.classList.remove("hp:hidden");
      return;
    }
    this.clockEl.textContent = this.formatClock(new Date(this.wallClockAt(ct, liveNow)));
    this.clockEl.classList.remove("hp:hidden");
  }
  startTooltipTick() {
    if (this.tooltipTimer) return;
    const tick = () => {
      if (!this.isHovering || this.lastSeekBarPoint == null) {
        this.tooltipTimer = null;
        return;
      }
      this.renderTooltip();
      const delay = 1e3 - Date.now() % 1e3;
      this.tooltipTimer = setTimeout(tick, delay);
    };
    tick();
  }
  stopTooltipTick() {
    if (this.tooltipTimer) {
      clearTimeout(this.tooltipTimer);
      this.tooltipTimer = null;
    }
  }
  renderTooltip() {
    if (!this.isLive() || this.lastSeekBarPoint == null) {
      this.hideTooltip();
      return;
    }
    const liveEdge = this.liveEdge();
    if (liveEdge === null || liveEdge <= 0) {
      this.hideTooltip();
      return;
    }
    const start = Math.min(this.windowStart(), liveEdge);
    const hoveredTime = start + this.lastSeekBarPoint * (liveEdge - start);
    const secondsBehind = Math.max(0, liveEdge - hoveredTime);
    const wallClock = this.formatClock(new Date(this.wallClockAt(hoveredTime, liveEdge)));
    const minus = `-${this.formatDuration(secondsBehind)}`;
    this.tooltipEl.innerHTML = "";
    if (this.options.tooltipMode === "behind") {
      this.tooltipEl.textContent = minus;
    } else if (this.options.tooltipMode === "both") {
      const line1 = document.createElement("div");
      line1.textContent = wallClock;
      const line2 = document.createElement("div");
      line2.textContent = minus;
      line2.className = "hp:opacity-70";
      this.tooltipEl.append(line1, line2);
    } else {
      this.tooltipEl.textContent = wallClock;
    }
    this.tooltipEl.style.left = `${this.lastSeekBarPoint * 100}%`;
    this.tooltipEl.classList.remove("hp:hidden");
  }
  hideTooltip() {
    this.tooltipEl.classList.add("hp:hidden");
  }
  // ── format ──
  formatClock(date) {
    const fmtOpts = this.options.showSeconds ? { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: this.options.timeZone } : { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: this.options.timeZone };
    try {
      return new Intl.DateTimeFormat(this.options.locale, fmtOpts).format(date);
    } catch {
      const pad = (n) => String(n).padStart(2, "0");
      const base = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
      return this.options.showSeconds ? `${base}:${pad(date.getSeconds())}` : base;
    }
  }
  formatDuration(totalSeconds) {
    const s = Math.floor(totalSeconds);
    const hh = Math.floor(s / 3600);
    const mm = Math.floor(s % 3600 / 60);
    const ss = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hh > 0 ? `${pad(hh)}:${pad(mm)}:${pad(ss)}` : `${pad(mm)}:${pad(ss)}`;
  }
}
function installLiveWallClock(ctx, options) {
  return new LiveWallClock(ctx, options);
}
export {
  LiveWallClock,
  installLiveWallClock
};
