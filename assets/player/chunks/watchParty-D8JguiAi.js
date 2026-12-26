/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { h as formatTime, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { i as isScrubbing } from "./scrub-COgEm0Sa.js";
import { s as showToast } from "./toast-DF7JAJ3i.js";
const strings = {
  tr: {
    partyPlayed: (name) => `${name} oynattı`,
    partyPaused: (name) => `${name} durdurdu`,
    partySeeked: (name, time) => `${name} ${time} noktasına geçti`,
    partySomeone: "Biri"
  },
  en: {
    partyPlayed: (name) => `${name} pressed play`,
    partyPaused: (name) => `${name} paused`,
    partySeeked: (name, time) => `${name} jumped to ${time}`,
    partySomeone: "Someone"
  }
};
const EXPECT_MS = 1500;
class WatchParty {
  constructor(ctx, options) {
    /** Uzaktan uygulanan değişikliklerin doğuracağı yerel olaylar — gelince yankı olarak yutulur, başkası gönderilir. */
    __publicField(this, "expected", /* @__PURE__ */ new Map());
    __publicField(this, "seekTimer", null);
    __publicField(this, "heartbeat", null);
    __publicField(this, "pending", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onPlay", () => {
      if (isScrubbing(this.ctx.videoEl)) return;
      if (!this.echo("play")) this.send("play");
    });
    __publicField(this, "onPause", () => {
      if (isScrubbing(this.ctx.videoEl)) return;
      if (!this.echo("pause")) this.send("pause");
    });
    __publicField(this, "onRate", () => {
      if (!this.echo("rate")) this.send("rate");
    });
    /** Sürüklerken art arda gelen seeked'ler tek mesaj olur. */
    __publicField(this, "onSeeked", () => {
      if (this.echo("seek")) return;
      if (this.seekTimer) clearTimeout(this.seekTimer);
      this.seekTimer = setTimeout(() => {
        this.seekTimer = null;
        if (!this.ctx.isAdActive()) this.send("seek");
      }, 200);
    });
    this.ctx = ctx;
    this.options = options;
    const v = ctx.videoEl;
    const signal = this.abort.signal;
    v.addEventListener("play", this.onPlay, { signal });
    v.addEventListener("pause", this.onPause, { signal });
    v.addEventListener("seeked", this.onSeeked, { signal });
    v.addEventListener("ratechange", this.onRate, { signal });
    this.startHeartbeat();
  }
  /** Aynı ayarların yeni `send` fonksiyonu (fonksiyonlar karşılaştırma anahtarına girmez). */
  setOptions(options) {
    this.options = options;
  }
  destroy() {
    this.abort.abort();
    if (this.heartbeat) clearInterval(this.heartbeat);
    if (this.seekTimer) clearTimeout(this.seekTimer);
  }
  /** Reklam bitince bekleyen uzak durum uygulanır. */
  flush() {
    const m = this.pending;
    this.pending = null;
    if (m) this.receive(m);
  }
  /** O anki durumu `sync` olarak gönder (ör. yeni katılan biri için). */
  sendSync() {
    this.send("sync");
  }
  startHeartbeat() {
    const every = this.options.heartbeat ?? 5;
    if (every <= 0) return;
    this.heartbeat = setInterval(() => {
      if (!this.ctx.videoEl.paused && !this.ctx.isAdActive()) this.send("sync");
    }, every * 1e3);
  }
  /** Bu olay uzaktan uygulanan değişikliğin yankısı mı (öyleyse bir kez yutulur). */
  echo(kind) {
    if (this.ctx.isAdActive()) return true;
    const until = this.expected.get(kind);
    if (until === void 0) return false;
    this.expected.delete(kind);
    return Date.now() <= until;
  }
  expect(kind) {
    this.expected.set(kind, Date.now() + EXPECT_MS);
  }
  message(type) {
    const v = this.ctx.videoEl;
    return { type, time: v.currentTime, paused: v.paused, rate: v.playbackRate, at: Date.now(), from: this.options.name };
  }
  send(type) {
    var _a, _b;
    const message = this.message(type);
    try {
      (_b = (_a = this.options).send) == null ? void 0 : _b.call(_a, message);
    } catch {
    }
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:watchparty", { detail: { state: "send", message } }));
  }
  /** Kanalınızdan gelen mesajı uygula. */
  receive(message) {
    if (!message || typeof message.time !== "number") return;
    if (this.ctx.isAdActive()) {
      this.pending = message;
      return;
    }
    const v = this.ctx.videoEl;
    const rate = message.rate > 0 ? message.rate : 1;
    const elapsed = message.paused ? 0 : Math.max(0, (Date.now() - (message.at || Date.now())) / 1e3) * rate;
    let expected = message.time + elapsed;
    if (Number.isFinite(v.duration)) expected = Math.min(expected, Math.max(0, v.duration - 0.1));
    const diff = Math.abs(v.currentTime - expected);
    const tolerance = this.options.tolerance ?? 1;
    if (v.playbackRate !== rate) {
      this.expect("rate");
      v.playbackRate = rate;
    }
    if (diff > tolerance || message.type === "seek" && diff > 0.05) {
      this.expect("seek");
      v.currentTime = expected;
    }
    if (message.paused && !v.paused) {
      this.expect("pause");
      v.pause();
    } else if (!message.paused && v.paused) {
      this.expect("play");
      void v.play().catch(() => this.expected.delete("play"));
    }
    if (message.type === "sync" && diff > tolerance) {
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:watchparty", { detail: { state: "drift", message, diff } }));
    }
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:watchparty", { detail: { state: "receive", message } }));
    this.notify(message, expected);
  }
  notify(m, time) {
    if (this.options.notify === false) return;
    const t = this.ctx.i18n;
    const who = m.from || t.partySomeone;
    const text = m.type === "play" ? t.partyPlayed(who) : m.type === "pause" ? t.partyPaused(who) : m.type === "seek" ? t.partySeeked(who, formatTime(time)) : "";
    if (text) showToast(this.ctx.overlayEl, text);
  }
}
registerLocaleStrings(strings);
function installWatchParty(ctx, options) {
  return new WatchParty(ctx, options);
}
export {
  WatchParty,
  installWatchParty
};
