/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { g as getPrivacy } from "./player-Fg5MUbEH.js";
const IMA_SDK_URL = "https://imasdk.googleapis.com/js/sdkloader/ima3.js";
let loadPromise = null;
function loadImaSdk() {
  var _a;
  if ((_a = window.google) == null ? void 0 : _a.ima) return Promise.resolve(window.google.ima);
  if (loadPromise) return loadPromise;
  loadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = IMA_SDK_URL;
    script.async = true;
    script.onload = () => {
      var _a2;
      if ((_a2 = window.google) == null ? void 0 : _a2.ima) resolve(window.google.ima);
      else reject(new Error("IMA SDK yüklendi ama window.google.ima yok"));
    };
    script.onerror = () => reject(new Error("IMA SDK yüklenemedi (reklam engelleyici olabilir)"));
    document.head.appendChild(script);
  });
  return loadPromise;
}
function buildAdTaxonomyKeyValues() {
  var _a;
  const w = window;
  const kv = (_a = w.adTaxonomy) == null ? void 0 : _a.keyValues;
  if (!kv || typeof kv !== "object") return "";
  const pairs = [];
  for (const [key, value] of Object.entries(kv)) {
    if (value === void 0 || value === null || value === "") continue;
    pairs.push(`${key}=${value}`);
  }
  return pairs.join("&");
}
function generateVastUrl(baseUrl, options = {}) {
  const referrerUrl = encodeURIComponent(document.referrer || window.location.href);
  const descriptionUrl = encodeURIComponent(window.location.href);
  const timestamp = Date.now();
  let url = baseUrl;
  const params = {
    referrer_url: referrerUrl,
    description_url: descriptionUrl,
    timestamp
  };
  for (const [key, value] of Object.entries(params)) {
    const placeholder = `[${key}]`;
    if (url.includes(placeholder)) {
      url = url.replace(placeholder, String(value));
    } else if (!new URLSearchParams(url.split("?")[1]).has(key)) {
      const delimiter = url.includes("?") ? "&" : "?";
      url += `${delimiter}${key}=${value}`;
    }
  }
  try {
    const parsedUrl = new URL(url);
    const isVmap = parsedUrl.pathname.includes("/vmap/");
    if (isVmap) return baseUrl;
    const extras = [];
    if (options.includeRefreshCount) extras.push(`adrefreshCount=${options.adRefreshCount ?? 0}`);
    const taxonomyKeyValues = buildAdTaxonomyKeyValues();
    if (taxonomyKeyValues) extras.push(taxonomyKeyValues);
    if (extras.length) {
      const custParams = parsedUrl.searchParams.get("cust_params");
      parsedUrl.searchParams.set("cust_params", custParams ? `${custParams}&${extras.join("&")}` : extras.join("&"));
    }
    return parsedUrl.toString();
  } catch {
    return url;
  }
}
function toCustRecord(raw) {
  const out = {};
  if (!raw) return out;
  const entries = typeof raw === "string" ? [...new URLSearchParams(raw.trim().replace(/^\?/, "")).entries()].map(([k, v]) => [k, v.split(",")]) : Object.entries(raw);
  for (const [k, v] of entries) {
    const list = (Array.isArray(v) ? v : [v]).filter((x) => x !== void 0 && x !== null && x !== "").map(String);
    if (k && list.length) out[k] = list;
  }
  return out;
}
function mergeCustParams(url, extra) {
  const pairs = Object.entries(toCustRecord(extra)).filter(([k]) => !k.startsWith("hb_")).map(([k, list]) => `${encodeURIComponent(k)}=${list.map(encodeURIComponent).join(",")}`);
  if (!pairs.length) return url;
  try {
    const parsed = new URL(url);
    const keys = new Set(pairs.map((p) => p.slice(0, p.indexOf("="))));
    const existing = (parsed.searchParams.get("cust_params") ?? "").split("&").filter((p) => p && !keys.has(p.split("=")[0]));
    parsed.searchParams.set("cust_params", [...existing, ...pairs].join("&"));
    return parsed.toString();
  } catch {
    return url;
  }
}
function privacyAdTag(url) {
  const state = getPrivacy();
  if (state.personalizedAds) return url;
  try {
    const u = new URL(url);
    if (!/(^|\.)(doubleclick\.net|googlesyndication\.com|googleadservices\.com)$/.test(u.hostname)) return url;
    u.searchParams.set("npa", "1");
    if (!state.functional) u.searchParams.set("ltd", "1");
    return u.toString();
  } catch {
    return url;
  }
}
export {
  generateVastUrl as g,
  loadImaSdk as l,
  mergeCustParams as m,
  privacyAdTag as p,
  toCustRecord as t
};
