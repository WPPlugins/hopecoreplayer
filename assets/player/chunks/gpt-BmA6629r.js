/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { o as onPrivacyChange, g as getPrivacy } from "./player-Fg5MUbEH.js";
const GPT_SRC = "https://securepubads.g.doubleclick.net/tag/js/gpt.js";
let loading = null;
let watching = false;
function applyGptPrivacy(gt) {
  var _a, _b;
  const p = getPrivacy();
  try {
    (_b = (_a = gt.pubads()).setPrivacySettings) == null ? void 0 : _b.call(_a, { nonPersonalizedAds: !p.personalizedAds, limitedAds: !p.personalizedAds && !p.functional });
  } catch {
  }
}
function loadGpt() {
  if (loading) return loading;
  window.googletag = window.googletag || { cmd: [] };
  loading = new Promise((resolve, reject) => {
    const ready = () => {
      window.googletag.cmd.push(() => {
        applyGptPrivacy(window.googletag);
        if (!watching) {
          watching = true;
          onPrivacyChange(() => applyGptPrivacy(window.googletag));
        }
        resolve(window.googletag);
      });
    };
    if (document.querySelector(`script[src="${GPT_SRC}"]`)) return ready();
    const script = document.createElement("script");
    script.async = true;
    script.src = GPT_SRC;
    script.onload = ready;
    script.onerror = () => {
      loading = null;
      reject(new Error("GPT yüklenemedi"));
    };
    document.head.appendChild(script);
  });
  return loading;
}
export {
  loadGpt as l
};
