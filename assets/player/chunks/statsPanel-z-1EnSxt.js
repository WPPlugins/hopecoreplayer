/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
const css = `/* İstatistik paneli (sağ tık → İstatistikler); ortak panel zemini tailwind.css .hp-stats. */
.hp-stats {
    top: 10px;
    left: 10px;
    z-index: 28;
    width: min(360px, calc(100% - 20px));
    max-height: calc(100% - 20px);
    overflow: auto;
    padding: 8px 12px 10px;
    font-size: 11.5px;
}
.hp-stats-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
    font-size: 12px;
    font-weight: 700;
}
.hp-stats-body {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 3px 12px;
    margin: 0;
}
.hp-stats-body dt {
    color: var(--hp-panel-text-muted);
    white-space: nowrap;
}
.hp-stats-body dd {
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-variant-numeric: tabular-nums;
}
`;
const REFRESH_MS = 500;
class StatsPanel {
  constructor(ctx) {
    __publicField(this, "el");
    __publicField(this, "titleEl");
    __publicField(this, "closeBtn");
    __publicField(this, "body");
    __publicField(this, "timer", null);
    this.ctx = ctx;
    this.el = document.createElement("div");
    this.el.className = "hp-stats";
    this.el.setAttribute("part", "stats-panel");
    this.el.setAttribute("role", "dialog");
    const header = document.createElement("div");
    header.className = "hp-stats-header";
    this.titleEl = document.createElement("span");
    this.closeBtn = document.createElement("button");
    this.closeBtn.type = "button";
    this.closeBtn.className = "hp-stats-close";
    this.closeBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    this.closeBtn.addEventListener("click", () => this.hide());
    header.append(this.titleEl, this.closeBtn);
    this.body = document.createElement("dl");
    this.body.className = "hp-stats-body";
    this.el.append(header, this.body);
    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.el.addEventListener("click", (e) => e.stopPropagation());
    this.refreshLabels();
  }
  get isVisible() {
    return this.el.isConnected;
  }
  show() {
    adoptStyle(this.ctx.containerEl, "stats", css);
    if (!this.isVisible) this.ctx.containerEl.appendChild(this.el);
    this.render();
    if (!this.timer) this.timer = setInterval(() => this.render(), REFRESH_MS);
  }
  hide() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.el.remove();
  }
  toggle(force) {
    if (force ?? !this.isVisible) this.show();
    else this.hide();
  }
  refreshLabels() {
    this.titleEl.textContent = this.ctx.i18n.statsTitle;
    this.closeBtn.setAttribute("aria-label", this.ctx.i18n.statsClose);
    if (this.isVisible) this.render();
  }
  destroy() {
    this.hide();
  }
  render() {
    var _a, _b;
    const { videoEl: v, i18n: t } = this.ctx;
    const hls = this.ctx.getHls();
    const engine = this.ctx.getEngine();
    const level = hls && hls.currentLevel >= 0 ? hls.levels[hls.currentLevel] : void 0;
    const quality = (_a = v.getVideoPlaybackQuality) == null ? void 0 : _a.call(v);
    const rect = v.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    let ahead = 0;
    for (let i = 0; i < v.buffered.length; i++) {
      if (v.buffered.start(i) <= v.currentTime + 0.5 && v.buffered.end(i) > v.currentTime) ahead = v.buffered.end(i) - v.currentTime;
    }
    const rows = [
      [t.statsEngine, engine.engine + (engine.drm ? ` · ${engine.drm}` : "") + (engine.reason ? ` (${engine.reason})` : "")],
      [t.statsResolution, `${v.videoWidth}×${v.videoHeight} / ${Math.round(rect.width * dpr)}×${Math.round(rect.height * dpr)}`],
      [t.statsQuality, level ? `${level.height}p · ${Math.round(level.bitrate / 1e3)} kbps${hls.autoLevelEnabled ? " · auto" : ""}` : "—"],
      [t.statsCodecs, level ? [level.videoCodec, level.audioCodec].filter(Boolean).join(", ") || "—" : "—"],
      [t.statsBandwidth, hls ? `${(hls.bandwidthEstimate / 1e6).toFixed(2)} Mbps` : "—"],
      [t.statsBuffer, `${ahead.toFixed(1)} s`],
      [t.statsDropped, quality ? `${quality.droppedVideoFrames} / ${quality.totalVideoFrames}` : "—"],
      // hls.js `latency`'yi VOD'da da hesaplıyor (süre - konum) — yalnızca canlı yayında anlamlı.
      [t.statsLatency, ((_b = level == null ? void 0 : level.details) == null ? void 0 : _b.live) && Number.isFinite(hls.latency) ? `${hls.latency.toFixed(1)} s` : "—"],
      [t.statsSpeedVolume, `${v.playbackRate}× · ${v.muted ? 0 : Math.round(v.volume * 100)}%`],
      [t.statsSource, v.currentSrc && !v.currentSrc.startsWith("blob:") ? v.currentSrc : v.currentSrc ? "MediaSource (hls.js)" : "—"],
      [t.statsVersion, `HopeCorePlayer ${this.ctx.version}`]
    ];
    this.body.replaceChildren(
      ...rows.flatMap(([k, val]) => {
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = val;
        dd.title = val;
        return [dt, dd];
      })
    );
  }
}
function installStats(ctx) {
  return new StatsPanel(ctx);
}
export {
  StatsPanel,
  installStats
};
