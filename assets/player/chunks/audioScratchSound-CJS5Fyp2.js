/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const SCRATCH_SOUND_MAX_SECONDS = 15 * 60;
const FADE_SECONDS = 0.015;
const WORKLET_SOURCE = `
class HopeScratchProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.channels = null;
        this.length = 0;
        this.ratio = 1;
        this.pos = 0;
        this.target = 0;
        this.rate = 0;
        this.active = false;
        this.blocks = 0;
        this.port.onmessage = (e) => {
            const d = e.data;
            if (d.type === 'buffer') {
                this.channels = d.channels;
                this.length = d.channels[0].length;
                this.ratio = d.sampleRate / sampleRate;
            } else if (d.type === 'start') {
                this.pos = this.target = d.position * (this.ratio * sampleRate);
                this.rate = 0;
                this.active = true;
            } else if (d.type === 'target') {
                this.target = Math.max(0, Math.min(this.length - 1, d.position * (this.ratio * sampleRate)));
            } else if (d.type === 'stop') {
                this.active = false;
            }
        };
    }
    process(inputs, outputs) {
        const out = outputs[0];
        const frames = out[0].length;
        if (!this.active || !this.channels) {
            for (const ch of out) ch.fill(0);
            return true;
        }
        const src = this.channels;
        const last = this.length - 1;
        // Okuma kafası hedefe ~25 ms'lik bir gecikmeyle yaklaşır; hız değişimi ~5 ms'de yumuşatılır.
        const lag = 0.025 * sampleRate;
        const smooth = 1 / (0.005 * sampleRate);
        const maxRate = 8 * this.ratio;
        for (let i = 0; i < frames; i++) {
            let want = (this.target - this.pos) / lag;
            if (want > maxRate) want = maxRate;
            else if (want < -maxRate) want = -maxRate;
            this.rate += (want - this.rate) * smooth;
            const p = this.pos;
            const i0 = p | 0;
            const f = p - i0;
            const i1 = i0 < last ? i0 + 1 : last;
            for (let c = 0; c < out.length; c++) {
                const ch = src[c < src.length ? c : src.length - 1];
                out[c][i] = ch[i0] + (ch[i1] - ch[i0]) * f;
            }
            let next = p + this.rate;
            if (next < 0) next = 0;
            else if (next > last) next = last;
            this.pos = next;
        }
        if (++this.blocks % 8 === 0) this.port.postMessage({ type: 'position', position: this.pos / (this.ratio * sampleRate) });
        return true;
    }
}
registerProcessor('hope-scratch', HopeScratchProcessor);
`;
class ScratchSound {
  constructor(video) {
    __publicField(this, "ctx", null);
    __publicField(this, "node", null);
    __publicField(this, "gain", null);
    __publicField(this, "loadedSrc", "");
    __publicField(this, "loading", null);
    __publicField(this, "unsupportedSrc", "");
    __publicField(this, "playing", false);
    /** İşlemcinin bildirdiği son okuma konumu (sn) — teşhis / test için. */
    __publicField(this, "lastPosition", 0);
    __publicField(this, "onStateChange", null);
    this.video = video;
  }
  static isSupported() {
    return typeof AudioContext !== "undefined" && typeof AudioWorkletNode !== "undefined" && "audioWorklet" in AudioContext.prototype;
  }
  /** Şu anki kaynak hazır mı (çözüldü + işlemci kuruldu)? */
  get ready() {
    return !!this.node && this.loadedSrc === this.currentSrc();
  }
  currentSrc() {
    return this.video.currentSrc || "";
  }
  /**
   * Kaynağı çözer ve işlemciyi kurar (kaynak başına bir kez). Kullanıcı etkileşimi gerektirmez — çalma başlayınca
   * boşta çağrılır ki ilk scratch'te gecikme olmasın.
   */
  prepare() {
    var _a;
    const src = this.currentSrc();
    if (this.ready) return Promise.resolve(true);
    if (!src || src === this.unsupportedSrc) return Promise.resolve(false);
    if (this.loading) return this.loading;
    this.loading = this.load(src).then((ok) => {
      var _a2;
      if (!ok) this.unsupportedSrc = src;
      (_a2 = this.onStateChange) == null ? void 0 : _a2.call(this, ok ? "ready" : "unsupported");
      return ok;
    }).finally(() => {
      this.loading = null;
    });
    (_a = this.onStateChange) == null ? void 0 : _a.call(this, "loading");
    return this.loading;
  }
  async load(src) {
    if (!ScratchSound.isSupported() || src.startsWith("blob:") || /\.m3u8(\?|#|$)/i.test(src)) return false;
    const duration = this.video.duration;
    if (!Number.isFinite(duration) || duration <= 0 || duration > SCRATCH_SOUND_MAX_SECONDS) return false;
    try {
      this.ctx ?? (this.ctx = new AudioContext({ latencyHint: "interactive" }));
      const ctx = this.ctx;
      if (!this.node) {
        const url = URL.createObjectURL(new Blob([WORKLET_SOURCE], { type: "application/javascript" }));
        try {
          await ctx.audioWorklet.addModule(url);
        } finally {
          URL.revokeObjectURL(url);
        }
      }
      const res = await fetch(src, { credentials: "same-origin" });
      if (!res.ok) return false;
      const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
      if (src !== this.currentSrc()) return false;
      if (!this.node) {
        this.gain = ctx.createGain();
        this.gain.gain.value = 0;
        this.gain.connect(ctx.destination);
        this.node = new AudioWorkletNode(ctx, "hope-scratch", { numberOfInputs: 0, outputChannelCount: [Math.min(2, buffer.numberOfChannels)] });
        this.node.port.onmessage = (e) => {
          if (e.data.type === "position") this.lastPosition = e.data.position;
        };
        this.node.connect(this.gain);
      }
      const channels = [];
      for (let c = 0; c < Math.min(2, buffer.numberOfChannels); c++) channels.push(buffer.getChannelData(c).slice());
      this.node.port.postMessage({ type: "buffer", channels, sampleRate: buffer.sampleRate }, channels.map((ch) => ch.buffer));
      this.loadedSrc = src;
      return true;
    } catch {
      return false;
    }
  }
  /** Plak tutuldu. Kullanıcı etkileşimi (pointerdown) içinde çağrılmalı — AudioContext'i başlatır. */
  start(position) {
    if (!this.ready || !this.ctx || !this.node || !this.gain) return;
    void this.ctx.resume().catch(() => {
    });
    const volume = this.video.muted ? 0 : this.video.volume;
    const now = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setValueAtTime(0, now);
    this.gain.gain.linearRampToValueAtTime(volume, now + FADE_SECONDS);
    this.node.port.postMessage({ type: "start", position });
    this.lastPosition = position;
    this.playing = true;
  }
  /** Parmağın gösterdiği konum (sn). */
  setTarget(position) {
    if (!this.playing || !this.node) return;
    this.node.port.postMessage({ type: "target", position });
  }
  /** Plak bırakıldı: kısa bir sönümle sus (çıtırtı olmasın). */
  stop() {
    if (!this.playing || !this.ctx || !this.node || !this.gain) return;
    this.playing = false;
    const now = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setValueAtTime(this.gain.gain.value, now);
    this.gain.gain.linearRampToValueAtTime(0, now + FADE_SECONDS);
    const node = this.node;
    setTimeout(() => {
      if (!this.playing) node.port.postMessage({ type: "stop" });
    }, FADE_SECONDS * 1e3 + 10);
  }
  get active() {
    return this.playing;
  }
  destroy() {
    var _a, _b, _c;
    this.playing = false;
    (_a = this.node) == null ? void 0 : _a.disconnect();
    (_b = this.gain) == null ? void 0 : _b.disconnect();
    this.node = null;
    this.gain = null;
    void ((_c = this.ctx) == null ? void 0 : _c.close().catch(() => {
    }));
    this.ctx = null;
  }
}
export {
  SCRATCH_SOUND_MAX_SECONDS,
  ScratchSound
};
