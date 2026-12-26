/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { g as getPrivacy } from "./player-Fg5MUbEH.js";
const EU_COUNTRIES = [
  "EU",
  "AD",
  "AL",
  "AT",
  "BA",
  "BE",
  "BG",
  "BY",
  "CH",
  "CS",
  "CZ",
  "DE",
  "DK",
  "EE",
  "ES",
  "FI",
  "FO",
  "FR",
  "FX",
  "GB",
  "GI",
  "GR",
  "HR",
  "HU",
  "IE",
  "IS",
  "IT",
  "LI",
  "LT",
  "LU",
  "LV",
  "MC",
  "MD",
  "MK",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "SE",
  "SI",
  "SJ",
  "SK",
  "SM",
  "UA",
  "VA"
];
const MENA_COUNTRIES = [
  "DZ",
  "BH",
  "EG",
  "IR",
  "IQ",
  "JO",
  "KW",
  "LB",
  "LY",
  "MA",
  "OM",
  "QA",
  "SA",
  "PS",
  "SD",
  "SY",
  "TN",
  "AE",
  "YE",
  "IL",
  "DJ",
  "TD",
  "SO",
  "MR",
  "NL"
];
const DEFAULT_API_URL = "https://get.geojs.io/v1/ip/geo.json";
const DEFAULT_PARAMETER = "country_code";
class GeoChecker {
  constructor(ctx, options) {
    __publicField(this, "loadingEl");
    __publicField(this, "destroyed", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onPlayWhileBlocked", () => {
      this.ctx.videoEl.pause();
    });
    this.ctx = ctx;
    this.options = options;
    ctx.blockChrome();
    ctx.videoEl.addEventListener("play", this.onPlayWhileBlocked, { signal: this.abort.signal });
    this.loadingEl = document.createElement("div");
    this.loadingEl.setAttribute("part", "geo-loading");
    this.loadingEl.className = "hp:absolute hp:inset-0 hp:z-40 hp:flex hp:items-center hp:justify-center hp:bg-surface";
    this.loadingEl.innerHTML = '<div class="hp:w-8 hp:h-8 hp:rounded-full hp:border-2 hp:border-on-surface/30 hp:border-t-accent hp:animate-spin"></div>';
    ctx.overlayContainerEl.appendChild(this.loadingEl);
    void this.check();
  }
  /** Uyarı ekranı bir kez (kalıcı olarak) render ediliyor — burada tazelenecek reaktif bir etiket yok, diğer gate plugin'leriyle TUTARLI bir çağrı yüzeyi için var. */
  refreshLabels() {
  }
  destroy() {
    this.destroyed = true;
    this.abort.abort();
    this.loadingEl.remove();
  }
  /** Varsayılan geojs: ülke kodu country_code'da (country alanı ülke adı). */
  async resolveCountry() {
    if (this.options.getCountry) return String(await this.options.getCountry() ?? "");
    if (!this.options.apiUrl && !getPrivacy().functional) throw new Error("privacy: no consent for the third-party geolocation API");
    const response = await fetch(this.options.apiUrl || DEFAULT_API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const value = (this.options.parameter || DEFAULT_PARAMETER).split(".").reduce((obj, key) => obj && typeof obj === "object" ? obj[key] : void 0, data);
    return typeof value === "string" ? value : "";
  }
  async check() {
    let allowed = true;
    let userCountry = "";
    try {
      userCountry = (await this.resolveCountry()).trim().toUpperCase();
      let allowList = this.options.allowedCountries || [];
      if (this.options.region === "EU") allowList = EU_COUNTRIES;
      else if (this.options.region === "MENA") allowList = MENA_COUNTRIES;
      allowed = allowList.some((code) => code.trim().toUpperCase() === userCountry);
    } catch (err) {
      console.warn("[HopePlayer geo-checker] IP sorgusu başarısız, erişime izin veriliyor:", err);
      allowed = true;
    }
    if (this.destroyed) return;
    this.loadingEl.remove();
    if (allowed) {
      this.abort.abort();
      this.ctx.unblockChrome();
      return;
    }
    this.showWarning(userCountry);
  }
  showWarning(country) {
    var _a;
    const el = document.createElement("div");
    el.setAttribute("part", "geo-warning");
    el.className = "hp:absolute hp:inset-0 hp:z-40 hp:flex hp:flex-col hp:items-center hp:justify-center hp:gap-2 hp:bg-surface hp:text-on-surface hp:text-center hp:p-4";
    const messages = ((_a = this.options.warningMessages) == null ? void 0 : _a.length) ? this.options.warningMessages : [this.ctx.i18n.geoDefaultWarning];
    for (const msg of messages) {
      const p = document.createElement("p");
      p.className = "hp:text-sm hp:m-0";
      p.textContent = msg;
      el.appendChild(p);
    }
    const countryEl = document.createElement("span");
    countryEl.className = "hp:text-xs hp:opacity-60";
    countryEl.textContent = country || this.ctx.i18n.geoUnknownCountry;
    el.appendChild(countryEl);
    this.ctx.overlayContainerEl.appendChild(el);
  }
}
function installGeoChecker(ctx, options) {
  return new GeoChecker(ctx, options);
}
export {
  GeoChecker,
  installGeoChecker
};
