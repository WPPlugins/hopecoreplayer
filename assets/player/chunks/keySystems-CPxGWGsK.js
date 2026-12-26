/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
const KEY_SYSTEMS = {
  widevine: "com.widevine.alpha",
  playready: "com.microsoft.playready",
  fairplay: "com.apple.fps",
  clearkey: "org.w3.clearkey"
};
function drmEntries(drm) {
  if (!drm) return [];
  const order = ["fairplay", "widevine", "playready", "clearkey"];
  return order.filter((n) => {
    var _a;
    return (_a = drm[n]) == null ? void 0 : _a.licenseUrl;
  }).map((n) => [n, drm[n]]);
}
function hasDrm(drm) {
  return drmEntries(drm).length > 0;
}
const nameOf = (keySystem) => Object.keys(KEY_SYSTEMS).find((n) => KEY_SYSTEMS[n] === keySystem);
function hlsDrmConfig(drm, user) {
  var _a, _b;
  const drmSystems = {};
  for (const [name, lic] of drmEntries(drm)) {
    const cert = name === "fairplay" ? drm.fairplay.certificateUrl : void 0;
    drmSystems[KEY_SYSTEMS[name]] = { licenseUrl: lic.licenseUrl, ...cert ? { serverCertificateUrl: cert } : {} };
  }
  const userSetup = user.licenseXhrSetup;
  const userResponse = user.licenseResponseCallback;
  const config = {
    emeEnabled: true,
    drmSystems,
    licenseXhrSetup(xhr, url, keyContext, challenge) {
      var _a2;
      const name = nameOf(keyContext.keySystem);
      const lic = name ? drm[name] : void 0;
      for (const [k, v] of Object.entries((lic == null ? void 0 : lic.headers) ?? {})) xhr.setRequestHeader(k, v);
      if (lic == null ? void 0 : lic.withCredentials) xhr.withCredentials = true;
      if (name === "fairplay" && ((_a2 = drm.fairplay) == null ? void 0 : _a2.prepareLicenseRequest)) {
        return Promise.resolve(drm.fairplay.prepareLicenseRequest(challenge, new Uint8Array(0))).then(toChallenge);
      }
      return userSetup == null ? void 0 : userSetup.call(this, xhr, url, keyContext, challenge);
    }
  };
  if (((_a = drm.fairplay) == null ? void 0 : _a.parseLicenseResponse) || userResponse) {
    config.licenseResponseCallback = function(xhr, url, keyContext) {
      var _a2;
      if (nameOf(keyContext.keySystem) === "fairplay" && ((_a2 = drm.fairplay) == null ? void 0 : _a2.parseLicenseResponse)) {
        const out = drm.fairplay.parseLicenseResponse(xhr.response);
        if (!(out instanceof Promise)) return toArrayBuffer(out);
      }
      return userResponse ? userResponse.call(this, xhr, url, keyContext) : xhr.response;
    };
  }
  if ((_b = drm.widevine) == null ? void 0 : _b.robustness) {
    config.drmSystemOptions = { videoRobustness: drm.widevine.robustness, audioRobustness: drm.widevine.robustness };
  }
  return config;
}
function toChallenge(body) {
  if (typeof body === "string") return body;
  if (body instanceof Uint8Array) return body;
  if (body instanceof ArrayBuffer) return new Uint8Array(body);
  if (ArrayBuffer.isView(body)) return new Uint8Array(body.buffer, body.byteOffset, body.byteLength);
  return String(body);
}
function toArrayBuffer(b) {
  if (b instanceof ArrayBuffer) return b;
  const view = b;
  return view.buffer.slice(view.byteOffset, view.byteOffset + view.byteLength);
}
function dashProtectionData(drm) {
  var _a;
  const out = {};
  for (const [name, lic] of drmEntries(drm)) {
    if (name === "fairplay") continue;
    out[KEY_SYSTEMS[name]] = {
      serverURL: lic.licenseUrl,
      ...lic.headers ? { httpRequestHeaders: lic.headers } : {},
      ...lic.withCredentials ? { withCredentials: true } : {},
      ...name === "widevine" && ((_a = drm.widevine) == null ? void 0 : _a.robustness) ? { videoRobustness: drm.widevine.robustness, audioRobustness: drm.widevine.robustness } : {}
    };
  }
  return out;
}
export {
  KEY_SYSTEMS,
  dashProtectionData,
  drmEntries,
  hasDrm,
  hlsDrmConfig
};
