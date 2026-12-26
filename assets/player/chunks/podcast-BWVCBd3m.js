/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, h as formatTime, e as storageGet, b as storageSet, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { m as mediaAudio } from "./media-audio-DLdtx4Us.js";
import { s as showToast } from "./toast-DF7JAJ3i.js";
const strings = {
  tr: {
    sleepTimer: "Uyku zamanlayıcısı",
    sleepOff: "Kapalı",
    sleepMinutes: (m) => `${m} dakika`,
    sleepEndOfEpisode: "Bölüm sonunda",
    sleepStopped: "Uyku zamanlayıcısı: oynatma durduruldu",
    skipSilence: "Sessiz kısımları hızlı geç",
    skipSilenceOn: "Açık",
    skipSilenceOff: "Kapalı",
    skipSilenceUnavailable: "Sessizlik algılanamıyor: tarayıcı desteklemiyor (Safari / iOS) ya da kaynağın CORS izni yok"
  },
  en: {
    sleepTimer: "Sleep timer",
    sleepOff: "Off",
    sleepMinutes: (m) => `${m} minutes`,
    sleepEndOfEpisode: "End of episode",
    sleepStopped: "Sleep timer: playback stopped",
    skipSilence: "Skip silences",
    skipSilenceOn: "On",
    skipSilenceOff: "Off",
    skipSilenceUnavailable: "Silences can't be detected: unsupported browser (Safari / iOS) or no CORS on the source"
  }
};
const css = `/* ── Podcast araçları: dalga formu (options.podcast.waveform) ── */
.hp-waveform {
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(50% + 4px);
    height: var(--hp-waveform-h, 26px);
    pointer-events: none;
}
.hp-waveform svg {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
}
.hp-waveform-base rect {
    fill: color-mix(in srgb, var(--hp-color-on-surface) 32%, transparent);
}
.hp-waveform-played {
    clip-path: inset(0 calc(100% - var(--hp-wave-p, 0%)) 0 0);
}
.hp-waveform-played rect {
    fill: var(--hp-color-accent);
}
/* Dalga formuna yer aç (ince ses çubuğunda üstü kesilmesin). */
.hp-seekbar[data-waveform] {
    margin-top: calc(var(--hp-waveform-h, 26px) + 4px);
}
`;
const SLEEP_KEY = "podcast-sleep";
const SILENCE_KEY = "podcast-silence";
const SILENCE_STORE = "hp-skip-silence";
const FADE_MS = 8e3;
const MAX_WAVE_BYTES = 40 * 1024 * 1024;
const MAX_FAST_MEDIA_S = 15;
function isWebKit() {
  const ua = navigator.userAgent;
  return /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua);
}
function normalizePeaks(data, bars) {
  const clean = data.map((x) => Number.isFinite(x) ? Math.abs(x) : 0);
  if (!clean.length) return [];
  const out = [];
  const n = Math.max(8, Math.min(bars, clean.length));
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i / n * clean.length);
    const b = Math.max(a + 1, Math.floor((i + 1) / n * clean.length));
    let m = 0;
    for (let j = a; j < b; j++) m = Math.max(m, clean[j]);
    out.push(m);
  }
  const max = Math.max(...out) || 1;
  return out.map((x) => x / max);
}
class Podcast {
  constructor(ctx, options) {
    __publicField(this, "sleepAt", null);
    __publicField(this, "sleepTimer", null);
    __publicField(this, "fadeTimer", null);
    __publicField(this, "stopNextPlayUntil", 0);
    __publicField(this, "silenceOn", false);
    __publicField(this, "analyser", null);
    __publicField(this, "silencePoll", null);
    __publicField(this, "quietSince", 0);
    /** Gerçek ses duyuldu mu — hiç sinyal yoksa (ses çıkışı yok / analiz çalışmıyor) her şey sessiz sanılmasın. */
    __publicField(this, "heard", false);
    __publicField(this, "fast", false);
    __publicField(this, "baseRate", 1);
    __publicField(this, "ownRate", false);
    __publicField(this, "saved", 0);
    __publicField(this, "lastPoll", 0);
    __publicField(this, "wave", null);
    __publicField(this, "destroyed", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onEnded", () => {
      if (this.sleepAt !== "end") return;
      this.stopNextPlayUntil = Date.now() + 4e3;
      this.stopForSleep();
    });
    __publicField(this, "onPlay", () => {
      if (Date.now() < this.stopNextPlayUntil) {
        this.stopNextPlayUntil = 0;
        this.ctx.videoEl.pause();
      }
    });
    __publicField(this, "buf", null);
    __publicField(this, "poll", () => {
      const a = this.analyser;
      const v = this.ctx.videoEl;
      const now = performance.now();
      const dt = (now - this.lastPoll) / 1e3;
      this.lastPoll = now;
      if (!a || v.paused || v.seeking) {
        this.quietSince = 0;
        return this.exitFast();
      }
      if (this.fast) this.saved += dt * (v.playbackRate - this.baseRate) / (this.baseRate || 1);
      this.buf ?? (this.buf = new Float32Array(a.fftSize));
      a.getFloatTimeDomainData(this.buf);
      let sum = 0;
      for (const x of this.buf) sum += x * x;
      const db = 20 * Math.log10(Math.sqrt(sum / this.buf.length) || 1e-8);
      const o = this.silenceOptions;
      if (db < o.threshold) {
        this.quietSince || (this.quietSince = now);
        if (!this.fast && this.heard && now - this.quietSince >= o.minDuration * 1e3) this.enterFast(o.rate);
        else if (this.fast && v.currentTime - this.fastFrom > MAX_FAST_MEDIA_S) {
          this.heard = false;
          this.exitFast();
        }
      } else {
        this.heard = true;
        this.quietSince = 0;
        this.exitFast();
      }
    });
    __publicField(this, "fastFrom", 0);
    /** Kullanıcı hızı değiştirirse yeni temel hız odur. */
    __publicField(this, "onRate", () => {
      if (this.ownRate) return;
      this.fast = false;
      this.baseRate = this.ctx.videoEl.playbackRate;
    });
    __publicField(this, "renderWaveProgress", () => {
      const v = this.ctx.videoEl;
      if (!this.wave || !Number.isFinite(v.duration) || !v.duration) return;
      this.wave.style.setProperty("--hp-wave-p", `${v.currentTime / v.duration * 100}%`);
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.seekBarEl, "podcast", css);
    const v = ctx.videoEl;
    const signal = this.abort.signal;
    v.addEventListener("ended", this.onEnded, { signal });
    v.addEventListener("play", this.onPlay, { signal });
    v.addEventListener("ratechange", this.onRate, { signal });
    v.addEventListener("timeupdate", this.renderWaveProgress, { signal });
    this.register();
    if (this.silenceOptions && this.restoreSilence()) {
      if (v.currentSrc) this.setSilence(true, false);
      else v.addEventListener("loadedmetadata", () => this.setSilence(true, false), { once: true, signal });
    }
    void this.loadWaveform();
  }
  get sleepMinutes() {
    var _a;
    const s = this.options.sleepTimer;
    if (s === false) return null;
    const list = typeof s === "object" && ((_a = s.minutes) == null ? void 0 : _a.length) ? s.minutes : [5, 15, 30, 45, 60];
    return list.filter((m) => m > 0);
  }
  get silenceOptions() {
    const s = this.options.skipSilence;
    if (!s) return null;
    const o = typeof s === "object" ? s : {};
    return { threshold: o.threshold ?? -45, minDuration: Math.max(0.2, o.minDuration ?? 0.5), rate: Math.min(4, Math.max(1.25, o.rate ?? 3)), default: !!o.default };
  }
  refreshLabels() {
    this.register();
  }
  destroy() {
    var _a;
    this.destroyed = true;
    this.clearSleep();
    this.setSilence(false, false);
    this.abort.abort();
    this.ctx.unregisterSubmenu(SLEEP_KEY);
    this.ctx.unregisterToggle(SILENCE_KEY);
    (_a = this.wave) == null ? void 0 : _a.remove();
    this.ctx.seekBarEl.removeAttribute("data-waveform");
  }
  register() {
    const t = this.ctx.i18n;
    const minutes = this.sleepMinutes;
    if (minutes) {
      this.ctx.registerSubmenu({
        key: SLEEP_KEY,
        title: t.sleepTimer,
        getValueLabel: () => this.sleepLabel(),
        getItems: () => [
          { label: t.sleepOff, active: this.sleepAt === null, onSelect: () => this.setSleep(null) },
          ...minutes.map((m) => ({ label: t.sleepMinutes(m), active: false, onSelect: () => this.setSleep(m) })),
          { label: t.sleepEndOfEpisode, active: this.sleepAt === "end", onSelect: () => this.setSleep("end") }
        ]
      });
    }
    if (this.silenceOptions) {
      this.ctx.registerToggle({
        key: SILENCE_KEY,
        label: t.skipSilence,
        getValueLabel: () => this.silenceOn ? this.saved >= 1 ? `${t.skipSilenceOn} · −${formatTime(this.saved)}` : t.skipSilenceOn : t.skipSilenceOff,
        onToggle: () => this.setSilence(!this.silenceOn, true)
      });
    }
  }
  // ── Uyku zamanlayıcısı ──
  sleepLabel() {
    const t = this.ctx.i18n;
    if (this.sleepAt === null) return t.sleepOff;
    if (this.sleepAt === "end") return t.sleepEndOfEpisode;
    return formatTime(Math.max(0, (this.sleepAt - Date.now()) / 1e3));
  }
  /** Dakika, 'end' (bölüm sonunda) ya da null (kapat). */
  setSleep(value) {
    this.clearSleep();
    if (value === null) {
      this.sleepAt = null;
    } else if (value === "end") {
      this.sleepAt = "end";
    } else {
      this.sleepAt = Date.now() + value * 6e4;
      this.sleepTimer = setTimeout(() => this.fadeOut(), Math.max(0, value * 6e4 - FADE_MS));
    }
    if (value !== null) this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:podcast", { detail: { state: "sleep", minutes: value } }));
  }
  clearSleep() {
    if (this.sleepTimer) clearTimeout(this.sleepTimer);
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    this.sleepTimer = null;
    this.fadeTimer = null;
  }
  /** Ses yavaşça kısılır, durur, ses düzeyi eski haline döner. */
  fadeOut() {
    const v = this.ctx.videoEl;
    const start = v.volume;
    const t0 = performance.now();
    this.fadeTimer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / FADE_MS);
      v.volume = Math.max(0, start * (1 - k));
      if (k >= 1) this.stopForSleep(start);
    }, 200);
  }
  stopForSleep(volume) {
    this.clearSleep();
    const v = this.ctx.videoEl;
    v.pause();
    if (volume !== void 0) v.volume = volume;
    this.sleepAt = null;
    showToast(this.ctx.overlayEl, this.ctx.i18n.sleepStopped, 3e3);
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:podcast", { detail: { state: "sleepend" } }));
  }
  // ── Sessiz kısımları hızlı geç ──
  restoreSilence() {
    var _a;
    try {
      const v = storageGet(SILENCE_STORE);
      if (v === "0" || v === "1") return v === "1";
    } catch {
    }
    return ((_a = this.silenceOptions) == null ? void 0 : _a.default) ?? false;
  }
  setSilence(on, user) {
    if (this.destroyed && on) return;
    if (on && !this.analyser) {
      const graph = isWebKit() ? null : mediaAudio(this.ctx.videoEl);
      if (!graph) {
        if (user) showToast(this.ctx.overlayEl, this.ctx.i18n.skipSilenceUnavailable, 3500);
        this.ctx.log("skipSilence: Web Audio is unavailable for this source (cross-origin without CORS).");
        return;
      }
      this.analyser = graph.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      graph.source.connect(this.analyser);
    }
    this.silenceOn = on;
    if (on) {
      this.lastPoll = performance.now();
      this.silencePoll ?? (this.silencePoll = setInterval(this.poll, 100));
    } else {
      if (this.silencePoll) clearInterval(this.silencePoll);
      this.silencePoll = null;
      this.exitFast();
    }
    if (user) {
      try {
        storageSet(SILENCE_STORE, on ? "1" : "0");
      } catch {
      }
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:podcast", { detail: { state: "silence", enabled: on, saved: Math.round(this.saved) } }));
    }
  }
  enterFast(rate) {
    const v = this.ctx.videoEl;
    this.fastFrom = v.currentTime;
    this.baseRate = v.playbackRate;
    if (rate <= this.baseRate) return;
    this.fast = true;
    this.setRate(rate);
  }
  exitFast() {
    if (!this.fast) return;
    this.fast = false;
    this.setRate(this.baseRate);
  }
  setRate(rate) {
    this.ownRate = true;
    this.ctx.videoEl.playbackRate = rate;
    setTimeout(() => this.ownRate = false, 0);
  }
  // ── Dalga formu ──
  async loadWaveform() {
    var _a;
    const w = this.options.waveform;
    if (!w) return;
    const o = typeof w === "object" ? w : {};
    const bars = Math.max(20, Math.min(400, o.bars ?? 120));
    let data = ((_a = o.data) == null ? void 0 : _a.length) ? o.data : null;
    try {
      if (!data && o.src) {
        const json = await (await fetch(o.src)).json();
        const arr = Array.isArray(json) ? json : json == null ? void 0 : json.data;
        if (Array.isArray(arr)) data = arr.map(Number);
      }
      if (!data && w === true) data = await this.decodePeaks(bars * 4);
    } catch (err) {
      this.ctx.log(`waveform could not be loaded: ${String(err)}`);
    }
    if (this.destroyed || !(data == null ? void 0 : data.length)) return;
    this.drawWave(normalizePeaks(data, bars));
  }
  /** Ses dosyasını indirip çözer (CORS gerekir) — her dilimin en yüksek genliği. */
  async decodePeaks(count) {
    const v = this.ctx.videoEl;
    if (!v.currentSrc) await new Promise((r) => v.addEventListener("loadedmetadata", r, { once: true }));
    const src = v.currentSrc;
    if (!src || src.startsWith("blob:") || typeof AudioContext === "undefined") return null;
    const res = await fetch(src);
    const size = Number(res.headers.get("content-length") ?? 0);
    if (size > MAX_WAVE_BYTES) return null;
    const buf = await res.arrayBuffer();
    if (buf.byteLength > MAX_WAVE_BYTES) return null;
    const ac = new AudioContext();
    try {
      const audio = await ac.decodeAudioData(buf);
      const ch = audio.getChannelData(0);
      const step = Math.max(1, Math.floor(ch.length / count));
      const out = [];
      for (let i = 0; i < ch.length; i += step) {
        let m = 0;
        for (let j = i; j < Math.min(ch.length, i + step); j += 16) m = Math.max(m, Math.abs(ch[j]));
        out.push(m);
      }
      return out;
    } finally {
      void ac.close();
    }
  }
  drawWave(peaks) {
    const n = peaks.length;
    const svg = (cls) => `<svg class="${cls}" viewBox="0 0 ${n} 100" preserveAspectRatio="none" aria-hidden="true">${peaks.map((p, i) => {
      const h = Math.max(6, p * 100);
      return `<rect x="${i + 0.15}" y="${(100 - h) / 2}" width="0.7" height="${h}" rx="0.3"/>`;
    }).join("")}</svg>`;
    const el = document.createElement("div");
    el.className = "hp-waveform";
    el.setAttribute("part", "waveform");
    el.innerHTML = svg("hp-waveform-base") + svg("hp-waveform-played");
    this.ctx.seekBarEl.prepend(el);
    this.ctx.seekBarEl.setAttribute("data-waveform", "");
    this.wave = el;
    this.renderWaveProgress();
  }
}
registerLocaleStrings(strings);
function installPodcast(ctx, options) {
  return new Podcast(ctx, options);
}
export {
  Podcast,
  installPodcast
};
