/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { e as storageGet, b as storageSet, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const strings = {
  tr: {
    audioDescription: "Sesli betimleme",
    audioDescriptionOn: "Açık",
    audioDescriptionOff: "Kapalı"
  },
  en: {
    audioDescription: "Audio description",
    audioDescriptionOn: "On",
    audioDescriptionOff: "Off"
  }
};
const MENU = "audio-description";
const STORE = "hp-audio-description";
const DRIFT = 0.25;
class AudioDescription {
  constructor(ctx, options) {
    __publicField(this, "enabled");
    __publicField(this, "audio", null);
    __publicField(this, "syncTimer", null);
    /** Betimlemeden önceki ses izi — kapatınca dönülür. */
    __publicField(this, "previousTrack", -1);
    __publicField(this, "source", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "lastActive", -1);
    /** Eklentinin istediği iz — kendi geçişini izleyicininkinden ayırmak için. */
    __publicField(this, "pending", null);
    /** Anlatımı videoya bağla: oynat / duraklat, konum, hız, ses düzeyi. */
    __publicField(this, "sync", () => {
      const a = this.audio;
      if (!a) return;
      const v = this.ctx.videoEl;
      a.volume = Math.max(0, Math.min(1, v.volume * (this.options.volume ?? 1)));
      a.muted = v.muted;
      a.playbackRate = v.playbackRate || 1;
      if (a.readyState >= 1 && Math.abs(a.currentTime - v.currentTime) > DRIFT) {
        a.currentTime = Math.min(v.currentTime, Number.isFinite(a.duration) ? a.duration : v.currentTime);
      }
      const playing = !v.paused && !v.seeking && v.readyState >= 3;
      if (playing && a.paused && (!Number.isFinite(a.duration) || v.currentTime < a.duration)) void a.play().catch(() => {
      });
      else if (!playing && !a.paused) a.pause();
    });
    __publicField(this, "onEmptied", () => {
      this.previousTrack = -1;
      if (this.audio) this.audio.currentTime = 0;
    });
    this.ctx = ctx;
    this.options = options;
    let saved = null;
    try {
      saved = storageGet(STORE);
    } catch {
    }
    this.enabled = saved === null ? !!options.default : saved === "1";
    const v = ctx.videoEl;
    for (const ev of ["play", "pause", "seeking", "seeked", "ratechange", "volumechange", "waiting", "playing"]) v.addEventListener(ev, this.sync, { signal: this.abort.signal });
    v.addEventListener("emptied", this.onEmptied, { signal: this.abort.signal });
    this.apply();
  }
  refreshLabels() {
    this.registerMenu();
  }
  destroy() {
    this.abort.abort();
    this.stopFile();
    this.ctx.unregisterSubmenu(MENU);
  }
  get isEnabled() {
    return this.enabled;
  }
  setEnabled(on) {
    if (on === this.enabled) return;
    this.enabled = on;
    try {
      storageSet(STORE, on ? "1" : "0");
    } catch {
    }
    this.apply();
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:audiodescription", { detail: { enabled: on, source: on ? this.source : null } }));
  }
  /** Yayının ses izleri değişti (kaynak yüklendi / iz değişti). */
  onStreamTracks() {
    const { tracks, active } = this.ctx.streamAudio();
    const now = tracks.find((t) => t.index === active);
    const was = tracks.find((t) => t.index === this.lastActive);
    const byUs = this.pending === active;
    const wanted = this.pending !== null ? tracks.find((t) => t.index === this.pending) : void 0;
    this.pending = null;
    this.lastActive = active;
    if (this.enabled && !byUs && ((was == null ? void 0 : was.description) || (wanted == null ? void 0 : wanted.description)) && now && !now.description) {
      this.enabled = false;
      try {
        storageSet(STORE, "0");
      } catch {
      }
      this.registerMenu();
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:audiodescription", { detail: { enabled: false, source: null } }));
      return;
    }
    this.apply();
  }
  switchTrack(index) {
    this.pending = index;
    this.ctx.setAudioTrack(index);
  }
  descTrack() {
    var _a;
    const { tracks, active } = this.ctx.streamAudio();
    const list = tracks.filter((t) => t.description);
    if (!list.length) return null;
    const lang = (_a = tracks.find((t) => t.index === active)) == null ? void 0 : _a.lang;
    return list.find((t) => t.lang === lang) ?? list[0];
  }
  apply() {
    const desc = this.descTrack();
    this.source = desc ? "stream" : this.options.src ? "file" : null;
    this.registerMenu();
    const { tracks, active } = this.ctx.streamAudio();
    const current = tracks.find((t) => t.index === active);
    if (this.source === "stream") {
      this.stopFile();
      if (this.enabled && desc && !(current == null ? void 0 : current.description)) {
        this.previousTrack = active;
        this.switchTrack(desc.index);
      } else if (!this.enabled && (current == null ? void 0 : current.description)) {
        const back = tracks.find((t) => t.index === this.previousTrack && !t.description) ?? tracks.find((t) => !t.description && t.lang === current.lang) ?? tracks.find((t) => !t.description);
        if (back) this.switchTrack(back.index);
      }
      return;
    }
    if (this.source === "file" && this.enabled) this.startFile();
    else this.stopFile();
  }
  registerMenu() {
    if (!this.source) {
      this.ctx.unregisterSubmenu(MENU);
      return;
    }
    const i18n = this.ctx.i18n;
    this.ctx.registerSubmenu({
      key: MENU,
      title: i18n.audioDescription,
      getValueLabel: () => this.enabled ? i18n.audioDescriptionOn : i18n.audioDescriptionOff,
      getItems: () => [
        { label: i18n.audioDescriptionOff, active: !this.enabled, onSelect: () => this.setEnabled(false) },
        { label: i18n.audioDescriptionOn, active: this.enabled, onSelect: () => this.setEnabled(true) }
      ]
    });
  }
  // ── Ayrı anlatım dosyası ──
  startFile() {
    if (this.audio || !this.options.src) return;
    const a = document.createElement("audio");
    a.preload = "auto";
    a.src = this.options.src;
    a.setAttribute("data-hp-audio-description", "");
    a.hidden = true;
    (this.ctx.hostEl.shadowRoot ?? this.ctx.hostEl).appendChild(a);
    this.audio = a;
    a.addEventListener("loadedmetadata", this.sync);
    this.syncTimer = setInterval(this.sync, 1e3);
    this.sync();
  }
  stopFile() {
    if (this.syncTimer) clearInterval(this.syncTimer);
    this.syncTimer = null;
    if (!this.audio) return;
    this.audio.pause();
    this.audio.removeAttribute("src");
    this.audio.load();
    this.audio.remove();
    this.audio = null;
  }
}
registerLocaleStrings(strings);
function installAudioDescription(ctx, options) {
  return new AudioDescription(ctx, options);
}
export {
  AudioDescription,
  installAudioDescription
};
