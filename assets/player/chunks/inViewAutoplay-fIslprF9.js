/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
class InViewAutoplay {
  constructor(ctx, options = {}) {
    __publicField(this, "threshold");
    __publicField(this, "onlyIfMuted");
    __publicField(this, "observer");
    __publicField(this, "pausedByThis", false);
    __publicField(this, "onIntersect", (entries) => {
      if (this.ctx.isAdActive()) return;
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= this.threshold) {
          this.resumeIfPausedByThis();
        } else {
          this.pauseIfPlaying();
        }
      }
    });
    this.ctx = ctx;
    this.threshold = options.threshold ?? 0.3;
    this.onlyIfMuted = options.onlyIfMuted ?? true;
    this.observer = new IntersectionObserver(this.onIntersect, { threshold: [this.threshold] });
    this.observer.observe(ctx.observeEl);
  }
  destroy() {
    this.observer.disconnect();
  }
  pauseIfPlaying() {
    const video = this.ctx.videoEl;
    if (video.paused || video.ended) return;
    this.pausedByThis = true;
    video.pause();
  }
  resumeIfPausedByThis() {
    if (!this.pausedByThis) return;
    this.pausedByThis = false;
    const video = this.ctx.videoEl;
    if (this.onlyIfMuted && !video.muted) return;
    void video.play().catch(() => {
    });
  }
}
function installInViewAutoplay(ctx, options) {
  return new InViewAutoplay(ctx, options);
}
export {
  InViewAutoplay,
  installInViewAutoplay
};
