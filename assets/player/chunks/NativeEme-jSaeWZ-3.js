/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { drmEntries, KEY_SYSTEMS } from "./keySystems-CPxGWGsK.js";
const VIDEO_TYPES = ['video/mp4; codecs="avc1.42E01E"', 'video/mp4; codecs="avc1.640028"', 'video/webm; codecs="vp9"'];
const AUDIO_TYPES = ['audio/mp4; codecs="mp4a.40.2"'];
class NativeEme {
  constructor(video, drm, cb) {
    __publicField(this, "setup", null);
    __publicField(this, "sessions", []);
    /** Aynı initData için ikinci oturum açılmaz. */
    __publicField(this, "seen", /* @__PURE__ */ new Set());
    __publicField(this, "disposed", false);
    __publicField(this, "onEncrypted", (e) => {
      if (!e.initData) return;
      const initData = new Uint8Array(e.initData);
      const key = `${e.initDataType}:${Array.from(initData.subarray(0, 64)).join(",")}:${initData.length}`;
      if (this.seen.has(key)) return;
      this.seen.add(key);
      void this.handle(e.initDataType, initData).catch((err) => this.fail(err));
    });
    this.video = video;
    this.drm = drm;
    this.cb = cb;
    video.addEventListener("encrypted", this.onEncrypted);
  }
  destroy() {
    this.disposed = true;
    this.video.removeEventListener("encrypted", this.onEncrypted);
    for (const s of this.sessions.splice(0)) void s.close().catch(() => {
    });
  }
  async handle(initDataType, initData) {
    this.setup ?? (this.setup = this.createKeys(initDataType));
    const chosen = await this.setup;
    if (!chosen || this.disposed) return;
    const keys = this.video.mediaKeys;
    if (!keys) return;
    const session = keys.createSession();
    this.sessions.push(session);
    session.addEventListener("message", (ev) => {
      void this.license(chosen.name, chosen.lic, session, new Uint8Array(ev.message), initData).catch((err) => this.fail(err, chosen.name));
    });
    await session.generateRequest(initDataType, initData);
  }
  async createKeys(initDataType) {
    var _a;
    if (!navigator.requestMediaKeySystemAccess) throw new Error("EME is not supported");
    const hlsNative = /\.m3u8|mpegurl/i.test(this.video.currentSrc || this.video.src);
    for (const [name, lic] of drmEntries(this.drm)) {
      const robustness = name === "widevine" ? ((_a = this.drm.widevine) == null ? void 0 : _a.robustness) ?? "" : "";
      const videoCapabilities = name === "fairplay" && hlsNative ? [{ contentType: "application/vnd.apple.mpegurl", robustness: "" }] : VIDEO_TYPES.map((contentType) => ({ contentType, robustness }));
      const config = {
        initDataTypes: [initDataType],
        videoCapabilities,
        ...name === "fairplay" && hlsNative ? {} : { audioCapabilities: AUDIO_TYPES.map((contentType) => ({ contentType, robustness })) }
      };
      let access;
      try {
        access = await navigator.requestMediaKeySystemAccess(KEY_SYSTEMS[name], [config]);
      } catch {
        continue;
      }
      const keys = await access.createMediaKeys();
      if (name === "fairplay") {
        const cert = await fetchBinary(this.drm.fairplay.certificateUrl, { headers: lic.headers, credentials: lic.withCredentials ? "include" : "same-origin" });
        await keys.setServerCertificate(cert);
      }
      if (this.disposed) return null;
      await this.video.setMediaKeys(keys);
      return { name, lic };
    }
    throw new Error("None of the configured DRM systems is supported by this browser");
  }
  async license(name, lic, session, message, initData) {
    var _a, _b;
    const fp = name === "fairplay" ? this.drm.fairplay : void 0;
    const body = (fp == null ? void 0 : fp.prepareLicenseRequest) ? await fp.prepareLicenseRequest(message, initData) : message;
    const headers = { ...typeof body === "string" || (fp == null ? void 0 : fp.prepareLicenseRequest) ? {} : { "Content-Type": "application/octet-stream" }, ...lic.headers };
    const res = await fetch(lic.licenseUrl, { method: "POST", body, headers, credentials: lic.withCredentials ? "include" : "same-origin" });
    if (!res.ok) throw new Error(`License request failed (HTTP ${res.status})`);
    const raw = await res.arrayBuffer();
    const out = (fp == null ? void 0 : fp.parseLicenseResponse) ? await fp.parseLicenseResponse(raw) : raw;
    if (this.disposed) return;
    await session.update(out);
    (_b = (_a = this.cb).onLicense) == null ? void 0 : _b.call(_a, KEY_SYSTEMS[name]);
  }
  fail(err, name) {
    if (this.disposed) return;
    this.cb.onError((err == null ? void 0 : err.message) ?? String(err), name ? KEY_SYSTEMS[name] : void 0);
  }
}
async function fetchBinary(url, init) {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`Certificate request failed (HTTP ${res.status})`);
  return res.arrayBuffer();
}
export {
  NativeEme
};
