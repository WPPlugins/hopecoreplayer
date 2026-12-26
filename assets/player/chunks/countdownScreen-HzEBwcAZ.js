/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
class CountdownScreen {
  constructor(ctx, options) {
    __publicField(this, "wrapper");
    __publicField(this, "timerLabel");
    __publicField(this, "timerEl");
    __publicField(this, "interval", null);
    __publicField(this, "bgInterval", null);
    __publicField(this, "imageIndex", 0);
    __publicField(this, "targetTime");
    __publicField(this, "resolved", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "completeCallbacks", []);
    __publicField(this, "onPlayWhileBlocked", () => {
      if (!this.resolved) this.ctx.videoEl.pause();
    });
    this.ctx = ctx;
    this.options = options;
    this.targetTime = new Date(options.time).getTime();
    this.wrapper = document.createElement("div");
    this.wrapper.setAttribute("part", "countdown-screen");
    this.wrapper.className = "hp:absolute hp:inset-0 hp:z-40 hp:flex hp:items-end hp:bg-cover hp:bg-center hp:bg-surface hp:text-on-surface";
    const info = document.createElement("div");
    info.className = "hp:p-4 hp:w-full hp:bg-gradient-to-t hp:from-black/80 hp:to-transparent";
    if (options.title) {
      const title = document.createElement("h3");
      title.className = "hp:text-lg hp:font-semibold hp:m-0";
      title.textContent = options.title;
      info.appendChild(title);
    }
    if (options.spot) {
      const spot = document.createElement("p");
      spot.className = "hp:text-sm hp:opacity-80 hp:m-0 hp:mt-1";
      spot.textContent = options.spot;
      info.appendChild(spot);
    }
    if (options.description) {
      const desc = document.createElement("p");
      desc.className = "hp:text-xs hp:opacity-70 hp:m-0 hp:mt-1";
      desc.textContent = options.description;
      info.appendChild(desc);
    }
    this.timerLabel = document.createElement("span");
    this.timerLabel.className = "hp:text-xs hp:opacity-70 hp:block hp:mt-2";
    this.timerLabel.textContent = ctx.i18n.countdownRemaining;
    info.appendChild(this.timerLabel);
    this.timerEl = document.createElement("div");
    this.timerEl.className = "hp:text-2xl hp:font-mono hp:tabular-nums";
    info.appendChild(this.timerEl);
    this.wrapper.appendChild(info);
    this.updateBackground();
    ctx.overlayContainerEl.appendChild(this.wrapper);
    ctx.blockChrome();
    ctx.videoEl.addEventListener("play", this.onPlayWhileBlocked, { signal: this.abort.signal });
    if (Array.isArray(options.coverImage) && options.coverImage.length > 0) {
      this.bgInterval = setInterval(() => {
        this.imageIndex = (this.imageIndex + 1) % options.coverImage.length;
        this.updateBackground();
      }, options.imageChangeInterval ?? 5e3);
    }
    this.start();
  }
  refreshLabels() {
    this.timerLabel.textContent = this.ctx.i18n.countdownRemaining;
  }
  isComplete() {
    return this.resolved;
  }
  /** Geri sayım bitince çağrılır (zaten bittiyse anında). */
  onComplete(cb) {
    if (this.resolved) cb();
    else this.completeCallbacks.push(cb);
  }
  destroy() {
    if (this.interval) clearInterval(this.interval);
    if (this.bgInterval) clearInterval(this.bgInterval);
    this.abort.abort();
    if (!this.resolved) this.ctx.unblockChrome();
    this.wrapper.remove();
    this.completeCallbacks.length = 0;
  }
  updateBackground() {
    const img = Array.isArray(this.options.coverImage) ? this.options.coverImage[this.imageIndex] : this.options.coverImage;
    this.wrapper.style.backgroundImage = img ? `url("${img}")` : "none";
  }
  start() {
    const tick = () => {
      const diff = Math.max(this.targetTime - Date.now(), 0);
      const h = Math.floor(diff / 36e5);
      const m = Math.floor(diff / 6e4 % 60);
      const s = Math.floor(diff / 1e3 % 60);
      this.timerEl.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      if (diff <= 0) this.complete();
    };
    tick();
    if (this.targetTime - Date.now() > 0) {
      this.interval = setInterval(tick, 1e3);
    } else {
      this.complete();
    }
  }
  complete() {
    if (this.resolved) return;
    this.resolved = true;
    if (this.interval) clearInterval(this.interval);
    if (this.bgInterval) clearInterval(this.bgInterval);
    this.abort.abort();
    this.wrapper.remove();
    this.ctx.unblockChrome();
    const callbacks = this.completeCallbacks.splice(0);
    for (const cb of callbacks) cb();
  }
}
function installCountdownScreen(ctx, options) {
  return new CountdownScreen(ctx, options);
}
export {
  CountdownScreen,
  installCountdownScreen
};
