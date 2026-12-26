/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
class LoopSection {
  constructor(video, markers, options = {}) {
    __publicField(this, "seconds");
    __publicField(this, "loopStart", null);
    __publicField(this, "loopEnd", null);
    __publicField(this, "active", false);
    __publicField(this, "ac", null);
    __publicField(this, "onTimeUpdate", () => {
      if (this.loopEnd !== null && this.video.currentTime >= this.loopEnd) {
        this.video.currentTime = this.loopStart ?? 0;
      }
    });
    /** Yalnızca kendi A / B işaretleri (diğer eklentilerin işaretlerine dokunmaz). */
    __publicField(this, "own", []);
    this.video = video;
    this.markers = markers;
    this.seconds = options.seconds || 10;
  }
  /** currentTime'dan geriye doğru tam N saniyelik bir aralığı döngüye alır (video başına yakınsa ileri doğru taşar). */
  enableLastN(secs) {
    const now = this.video.currentTime;
    const duration = this.video.duration;
    const s = secs || this.seconds;
    this.loopStart = Math.max(0, now - s);
    this.loopEnd = Math.min(Number.isFinite(duration) ? duration : Infinity, this.loopStart + s);
    this.activate();
    this.updateMarkers();
  }
  setStart(time) {
    this.loopStart = time ?? this.video.currentTime;
    this.updateMarkers();
  }
  setEnd(time) {
    this.loopEnd = time ?? this.video.currentTime;
    if (this.loopStart !== null && this.loopEnd > this.loopStart) {
      this.activate();
      this.updateMarkers();
    }
  }
  toggle() {
    if (this.active) this.disable();
    else this.enableLastN();
  }
  disable() {
    var _a;
    this.active = false;
    this.loopStart = null;
    this.loopEnd = null;
    (_a = this.ac) == null ? void 0 : _a.abort();
    this.ac = null;
    this.clearOwnMarkers();
  }
  getState() {
    return { active: this.active, loopStart: this.loopStart, loopEnd: this.loopEnd };
  }
  /** `installLoopSection` bunu gerçek buton etiketini tazeleyen bir implementasyonla override eder (bkz. index.ts) — `destroy`'un üzerine yazılma deseniyle aynı. */
  refreshLabels() {
  }
  destroy() {
    this.disable();
  }
  activate() {
    var _a;
    this.active = true;
    (_a = this.ac) == null ? void 0 : _a.abort();
    this.ac = new AbortController();
    this.video.addEventListener("timeupdate", this.onTimeUpdate, { signal: this.ac.signal });
  }
  clearOwnMarkers() {
    for (const m of this.own) m.remove();
    this.own = [];
  }
  updateMarkers() {
    this.clearOwnMarkers();
    const duration = this.video.duration;
    if (!duration || !Number.isFinite(duration)) return;
    if (this.loopStart !== null) {
      this.own.push(this.markers.addMarker(this.loopStart / duration, "hp-seek-marker-loop"));
    }
    if (this.loopEnd !== null) {
      this.own.push(this.markers.addMarker(this.loopEnd / duration, "hp-seek-marker-loop"));
    }
  }
}
function installLoopSection(ctx, options) {
  const engine = new LoopSection(ctx.videoEl, ctx.markers, options);
  const { btn } = ctx.addControlButton(ctx.i18n.loop, "loop", () => {
    engine.toggle();
    refresh();
  });
  const refresh = () => {
    btn.classList.toggle("hp:text-accent", engine.active);
  };
  engine.refreshLabels = () => {
    btn.setAttribute("aria-label", ctx.i18n.loop);
  };
  const onSeekBarMiddleClick = (e) => {
    if (e.button !== 1) return;
    e.preventDefault();
    const rect = ctx.seekBarEl.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const duration = ctx.videoEl.duration;
    const clickTime = Number.isFinite(duration) ? ratio * duration : void 0;
    const state = engine.getState();
    if (state.active) engine.disable();
    else if (state.loopStart === null) engine.setStart(clickTime);
    else engine.setEnd(clickTime);
    refresh();
  };
  const ac = new AbortController();
  ctx.seekBarEl.addEventListener("mousedown", onSeekBarMiddleClick, { signal: ac.signal });
  const originalDestroy = engine.destroy.bind(engine);
  engine.destroy = () => {
    ac.abort();
    btn.remove();
    originalDestroy();
  };
  return engine;
}
export {
  LoopSection,
  installLoopSection
};
