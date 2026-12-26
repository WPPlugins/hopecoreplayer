/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const TAP_COUNTS = {
  doubletap: 2
};
const TAP_WINDOW_MS = 300;
const CHAIN_WINDOW_MS = 700;
const SIDE_FRACTION = 1 / 3;
const DEFAULT_TAP_GESTURES = [
  { type: "doubletap", region: "left", pointer: "touch", action: "seekStep", value: -10 },
  { type: "doubletap", region: "right", pointer: "touch", action: "seekStep", value: 10 }
];
class TapGestures {
  constructor(ctx, gestures) {
    __publicField(this, "gestures");
    __publicField(this, "count", 0);
    __publicField(this, "lastRegion", null);
    __publicField(this, "lastPointer", null);
    __publicField(this, "pendingTimer", null);
    __publicField(this, "chain", null);
    /**
     * Tek dokunuş beklemeden uygulanır (yalnızca kontrolleri açıp kapatıyorsa — mobil düzen); çift dokunuş gelirse
     * sarılır ve tek dokunuşun etkisi geri alınır (aynı işlev bir kez daha).
     */
    __publicField(this, "immediateSingle", false);
    __publicField(this, "undoSingle", null);
    this.ctx = ctx;
    this.gestures = gestures;
  }
  setGestures(gestures) {
    this.gestures = gestures;
    this.reset();
  }
  /**
   * Video alanına bir dokunuş. `true` = dokunuşu bu modül üstlendi (tek dokunuş davranışı gerekirse
   * `singleTap` ile sonradan çağrılır); `false` = bu bölge/işaretçi için hareket yok, normal davranış hemen uygulansın.
   */
  handleTap(clientX, pointer, singleTap) {
    var _a;
    const region = this.regionAt(clientX);
    const now = Date.now();
    const chain = this.chain;
    if (chain && now < chain.until && chain.pointer === pointer && (chain.gesture.region === "full" || chain.region === region)) {
      this.clearPending();
      this.run(chain.gesture, region);
      chain.until = now + CHAIN_WINDOW_MS;
      return true;
    }
    this.chain = null;
    const candidates = this.gestures.filter((g) => matchesPointer(g, pointer) && (g.region === region || g.region === "full"));
    if (!candidates.length) {
      this.reset();
      return false;
    }
    const continues = this.pendingTimer !== null && this.lastRegion === region && this.lastPointer === pointer;
    this.count = continues ? this.count + 1 : 1;
    this.lastRegion = region;
    this.lastPointer = pointer;
    this.clearPending();
    const maxCount = Math.max(...candidates.map((g) => TAP_COUNTS[g.type]));
    const match = candidates.find((g) => TAP_COUNTS[g.type] === this.count);
    if (match && this.count >= maxCount) {
      (_a = this.undoSingle) == null ? void 0 : _a.call(this);
      this.undoSingle = null;
      this.fire(match, region, pointer);
      return true;
    }
    if (this.immediateSingle && this.count === 1) {
      singleTap();
      this.undoSingle = singleTap;
    }
    const count = this.count;
    this.pendingTimer = setTimeout(() => {
      this.pendingTimer = null;
      const late = candidates.find((g) => TAP_COUNTS[g.type] === count);
      this.count = 0;
      const undo = this.undoSingle;
      this.undoSingle = null;
      if (late) {
        undo == null ? void 0 : undo();
        this.fire(late, region, pointer);
      } else if (count === 1 && !undo) singleTap();
    }, TAP_WINDOW_MS);
    return true;
  }
  destroy() {
    this.reset();
  }
  fire(gesture, region, pointer) {
    this.count = 0;
    this.run(gesture, region);
    if (gesture.action === "seekStep") this.chain = { gesture, region, pointer, until: Date.now() + CHAIN_WINDOW_MS };
  }
  run(gesture, region) {
    switch (gesture.action) {
      case "seekStep":
        this.ctx.seekBy(gesture.value ?? (region === "left" ? -10 : 10));
        break;
      case "togglePlay":
        this.ctx.togglePlay();
        break;
      case "toggleFullscreen":
        this.ctx.toggleFullscreen();
        break;
      case "toggleMute":
        this.ctx.toggleMute();
        break;
    }
  }
  regionAt(clientX) {
    const r = this.ctx.areaEl.getBoundingClientRect();
    const x = (clientX - r.left) / (r.width || 1);
    if (x < SIDE_FRACTION) return "left";
    if (x > 1 - SIDE_FRACTION) return "right";
    return "center";
  }
  clearPending() {
    if (this.pendingTimer) clearTimeout(this.pendingTimer);
    this.pendingTimer = null;
  }
  reset() {
    this.clearPending();
    this.undoSingle = null;
    this.count = 0;
    this.chain = null;
    this.lastRegion = null;
    this.lastPointer = null;
  }
}
function matchesPointer(gesture, pointer) {
  const want = gesture.pointer ?? "touch";
  return want === "any" || want === pointer;
}
function installTapGestures(ctx, gestures) {
  return new TapGestures(ctx, gestures);
}
export {
  DEFAULT_TAP_GESTURES,
  TapGestures,
  installTapGestures
};
