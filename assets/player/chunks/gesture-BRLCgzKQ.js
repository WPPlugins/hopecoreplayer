/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
function isMobileDevice() {
  if (typeof navigator === "undefined") return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}
class GestureControls {
  constructor(ctx, options = {}) {
    __publicField(this, "options");
    __publicField(this, "overlayEl");
    __publicField(this, "isHolding", false);
    __publicField(this, "holdTimeout", null);
    __publicField(this, "holdInterval", null);
    __publicField(this, "wasPaused", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onPressStart", (e) => {
      if (this.ctx.isAdActive()) return;
      if (this.ctx.videoEl.ended) return;
      this.wasPaused = this.ctx.videoEl.paused;
      this.holdTimeout = setTimeout(() => this.startHold(), this.options.holdDelayMs);
      e.preventDefault();
    });
    __publicField(this, "onPressEnd", () => {
      this.endHold();
    });
    __publicField(this, "onPressLeave", () => {
      this.endHold();
    });
    this.ctx = ctx;
    this.options = {
      holdRate: options.holdRate ?? 2,
      holdIntervalMs: options.holdIntervalMs ?? 200,
      holdDelayMs: options.holdDelayMs ?? 300
    };
    this.overlayEl = document.createElement("div");
    this.overlayEl.setAttribute("part", "gesture-overlay");
    this.overlayEl.className = "hp:hidden hp:absolute hp:inset-0 hp:z-20 hp:items-center hp:justify-center hp:gap-2 hp:bg-black/30 hp:text-white hp:text-xl hp:font-semibold hp:pointer-events-none";
    ctx.overlayContainerEl.appendChild(this.overlayEl);
    const signal = this.abort.signal;
    ctx.videoEl.addEventListener("touchstart", this.onPressStart, { passive: false, signal });
    ctx.videoEl.addEventListener("touchend", this.onPressEnd, { signal });
    ctx.videoEl.addEventListener("touchcancel", this.onPressLeave, { signal });
    ctx.videoEl.addEventListener("mousedown", this.onPressStart, { signal });
    ctx.videoEl.addEventListener("mouseup", this.onPressEnd, { signal });
    ctx.videoEl.addEventListener("mouseleave", this.onPressLeave, { signal });
  }
  /** HopePlayerElement'in kendi "ekrana tıkla → oynat/duraklat" tetikleyicisinin bir hold sırasında devre dışı kalması için — tek doğruluk kaynağı burası, ayrı bir zamanlayıcı tekrarlanmıyor. */
  isCurrentlyHolding() {
    return this.isHolding;
  }
  destroy() {
    this.abort.abort();
    if (this.holdTimeout) clearTimeout(this.holdTimeout);
    if (this.holdInterval) clearInterval(this.holdInterval);
    this.overlayEl.remove();
  }
  startHold() {
    if (this.isHolding) return;
    this.isHolding = true;
    if (isMobileDevice()) {
      const step = this.options.holdRate * this.options.holdIntervalMs / 1e3;
      this.holdInterval = setInterval(() => {
        const video = this.ctx.videoEl;
        video.currentTime = Math.min(video.duration || video.currentTime + step, video.currentTime + step);
      }, this.options.holdIntervalMs);
    } else {
      this.ctx.videoEl.playbackRate = this.options.holdRate;
    }
    this.showOverlay(`${this.options.holdRate}x »`);
    if (this.ctx.videoEl.paused) void this.ctx.videoEl.play().catch(() => {
    });
  }
  endHold() {
    if (this.holdTimeout) {
      clearTimeout(this.holdTimeout);
      this.holdTimeout = null;
    }
    if (!this.isHolding) return;
    this.isHolding = false;
    this.ctx.videoEl.playbackRate = 1;
    if (this.holdInterval) {
      clearInterval(this.holdInterval);
      this.holdInterval = null;
    }
    this.hideOverlay();
    if (this.wasPaused) this.ctx.videoEl.pause();
  }
  showOverlay(text) {
    this.overlayEl.textContent = text;
    this.overlayEl.classList.remove("hp:hidden");
    this.overlayEl.classList.add("hp:flex");
  }
  hideOverlay() {
    this.overlayEl.classList.add("hp:hidden");
    this.overlayEl.classList.remove("hp:flex");
  }
}
function installGesture(ctx, options) {
  return new GestureControls(ctx, options);
}
export {
  GestureControls,
  installGesture
};
