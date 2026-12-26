/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { g as getPrivacy } from "./player-Fg5MUbEH.js";
const DAI_SDK_URL = "https://imasdk.googleapis.com/js/sdkloader/ima3_dai.js";
function getLoadedDai() {
  var _a, _b;
  return (_b = (_a = window.google) == null ? void 0 : _a.ima) == null ? void 0 : _b.dai;
}
let loadPromise = null;
function loadDaiSdk() {
  const existing = getLoadedDai();
  if (existing) return Promise.resolve(existing);
  if (loadPromise) return loadPromise;
  loadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = DAI_SDK_URL;
    script.async = true;
    script.onload = () => {
      const dai = getLoadedDai();
      if (dai) resolve(dai);
      else reject(new Error("DAI SDK yüklendi ama window.google.ima.dai yok"));
    };
    script.onerror = () => reject(new Error("DAI SDK yüklenemedi (reklam engelleyici olabilir)"));
    document.head.appendChild(script);
  });
  return loadPromise;
}
const DAI_DASH_SCHEMES = ["urn:google:dai:2018", "https://aomedia.org/emsg/ID3", "https://developer.apple.com/streaming/emsg-id3"];
class DaiController {
  constructor(ctx, options) {
    __publicField(this, "dai", null);
    __publicField(this, "streamManager", null);
    __publicField(this, "metadataTrackListeners", /* @__PURE__ */ new Map());
    __publicField(this, "engineCleanup", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onStreamEvent", (event) => {
      if (!this.dai) return;
      const Type = this.dai.api.StreamEvent.Type;
      switch (event.type) {
        case Type.LOADED: {
          const { url } = event.getStreamData();
          const dash = this.options.format === "dash";
          void this.ctx.loadStreamUrl(url, dash ? "application/dash+xml" : void 0).then(() => {
            this.attachMetadataForwarding();
            const v = this.ctx.videoEl;
            const play = () => void v.play().catch(() => {
            });
            if (!dash && v.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) play();
            else v.addEventListener("canplay", play, { once: true, signal: this.abort.signal });
          });
          break;
        }
        case Type.ERROR: {
          this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:aderror", { detail: { message: "DAI stream error" } }));
          if (this.options.fallbackStreamUrl) void this.ctx.loadStreamUrl(this.options.fallbackStreamUrl);
          break;
        }
        case Type.AD_BREAK_STARTED:
          this.ctx.disableSeeking();
          this.markAd(true);
          this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adstart", { detail: { type: "midroll" } }));
          break;
        case Type.AD_BREAK_ENDED:
          this.ctx.enableSeeking();
          this.markAd(false);
          this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:adend", { detail: { type: "midroll" } }));
          break;
      }
    });
    __publicField(this, "onAddTrack", (e) => {
      if (e.track instanceof TextTrack) this.listenMetadataTrack(e.track);
    });
    this.ctx = ctx;
    this.options = options;
  }
  async install() {
    let dai;
    try {
      dai = await loadDaiSdk();
    } catch (err) {
      this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:aderror", { detail: { message: String(err) } }));
      if (this.options.fallbackStreamUrl) void this.ctx.loadStreamUrl(this.options.fallbackStreamUrl);
      return;
    }
    this.dai = dai;
    this.streamManager = new dai.api.StreamManager(this.ctx.videoEl, this.ctx.adUiEl);
    this.streamManager.addEventListener(
      [
        dai.api.StreamEvent.Type.LOADED,
        dai.api.StreamEvent.Type.ERROR,
        dai.api.StreamEvent.Type.AD_BREAK_STARTED,
        dai.api.StreamEvent.Type.AD_BREAK_ENDED
      ],
      this.onStreamEvent
    );
    const request = new dai.api.LiveStreamRequest();
    request.assetKey = this.options.assetKey;
    if (this.options.format === "dash") request.format = "dash";
    if (this.options.apiKey) request.apiKey = this.options.apiKey;
    const privacy = getPrivacy();
    const params = { ...this.options.adTagParameters, ...privacy.personalizedAds ? {} : { npa: "1", ...privacy.functional ? {} : { ltd: "1" } } };
    if (Object.keys(params).length) request.adTagParameters = params;
    this.streamManager.requestStream(request);
  }
  destroy() {
    var _a, _b;
    (_a = this.engineCleanup) == null ? void 0 : _a.call(this);
    this.engineCleanup = null;
    this.abort.abort();
    this.metadataTrackListeners.clear();
    (_b = this.streamManager) == null ? void 0 : _b.reset();
  }
  /** Doğrusal reklam arası: player'a data-ad (bkz. shared/adOverlays) — yardımcı reklam parçasından gelir. */
  markAd(active) {
    void import("./ads-Cp-_R1m1.js").then((m) => m.markLinearAd(this.ctx.hostEl, this.ctx.videoEl, active));
  }
  /**
   * Reklam zamanlaması yayındaki metadata ile gelir: hls.js'te ID3 örnekleri (FRAG_PARSING_METADATA), dash.js'te
   * emsg / EventStream olayları processMetadata()'ya; Safari'nin yerel oynatıcısında metadata cue'ları onTimedMetadata()'ya.
   */
  attachMetadataForwarding() {
    var _a, _b, _c;
    (_a = this.engineCleanup) == null ? void 0 : _a.call(this);
    this.engineCleanup = null;
    const { hls, dash } = ((_c = (_b = this.ctx).engines) == null ? void 0 : _c.call(_b)) ?? { hls: null, dash: null };
    if (hls) {
      const h = hls;
      const onMeta = (_e, data) => {
        var _a2;
        for (const sample of data.samples ?? []) (_a2 = this.streamManager) == null ? void 0 : _a2.processMetadata("ID3", sample.data, sample.pts);
      };
      h.on("hlsFragParsingMetadata", onMeta);
      this.engineCleanup = () => h.off("hlsFragParsingMetadata", onMeta);
      return;
    }
    if (dash) {
      const d = dash;
      const onEvent = (e) => {
        var _a2, _b2;
        const ev = e.event;
        const scheme = ((_a2 = ev == null ? void 0 : ev.eventStream) == null ? void 0 : _a2.schemeIdUri) ?? "";
        const data = ev == null ? void 0 : ev.messageData;
        if (!ev || !(data instanceof Uint8Array) && typeof data !== "string") return;
        (_b2 = this.streamManager) == null ? void 0 : _b2.processMetadata(scheme === DAI_DASH_SCHEMES[0] ? scheme : "ID3", data, ev.calculatedPresentationTime);
      };
      for (const scheme of DAI_DASH_SCHEMES) d.on(scheme, onEvent, null, { mode: "eventModeOnReceive" });
      this.engineCleanup = () => {
        for (const scheme of DAI_DASH_SCHEMES) d.off(scheme, onEvent, null);
      };
      return;
    }
    for (let i = 0; i < this.ctx.videoEl.textTracks.length; i++) {
      this.listenMetadataTrack(this.ctx.videoEl.textTracks[i]);
    }
    this.ctx.videoEl.textTracks.addEventListener("addtrack", this.onAddTrack, { signal: this.abort.signal });
  }
  listenMetadataTrack(track) {
    if (track.kind !== "metadata" || this.metadataTrackListeners.has(track)) return;
    track.mode = "hidden";
    const listener = () => {
      const cues = track.activeCues;
      if (!cues || !this.streamManager) return;
      for (let i = 0; i < cues.length; i++) {
        const cue = cues[i];
        if (cue.value === void 0) continue;
        try {
          const v = cue.value;
          if (v && typeof v === "object" && typeof v.key === "string" && this.streamManager.onTimedMetadata) {
            this.streamManager.onTimedMetadata({ [v.key]: v.data });
          } else {
            this.streamManager.processMetadata("ID3", cue.value, cue.startTime);
          }
        } catch {
        }
      }
    };
    track.addEventListener("cuechange", listener, { signal: this.abort.signal });
    this.metadataTrackListeners.set(track, listener);
  }
}
async function installDai(ctx, options) {
  const controller = new DaiController(ctx, options);
  await controller.install();
  return controller;
}
export {
  DaiController,
  installDai
};
