/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
class VideoPrebid {
  constructor(opts = {}) {
    __publicField(this, "timeout");
    __publicField(this, "adUnitCode");
    __publicField(this, "sizes");
    __publicField(this, "bidders");
    __publicField(this, "gamAdUnit");
    __publicField(this, "gpid");
    __publicField(this, "playbackMethod");
    __publicField(this, "skip");
    __publicField(this, "skipafter");
    __publicField(this, "maxduration");
    __publicField(this, "minduration");
    __publicField(this, "api");
    __publicField(this, "protocols");
    __publicField(this, "mimes");
    __publicField(this, "applyLossFactor");
    __publicField(this, "lossFactors");
    __publicField(this, "consentManagement");
    __publicField(this, "outstream");
    __publicField(this, "cacheWarned", false);
    __publicField(this, "gamWarned", false);
    __publicField(this, "cacheKeyWarned", false);
    this.outstream = opts.placement === "outstream";
    this.timeout = opts.timeout ?? 1500;
    this.adUnitCode = opts.adUnitCode || "hope-video-preroll";
    this.sizes = opts.sizes || [[640, 360]];
    this.bidders = opts.bidders || [];
    this.gamAdUnit = opts.gamAdUnit ?? null;
    this.gpid = opts.gpid ?? this.gamAdUnit ?? null;
    this.playbackMethod = opts.playbackMethod ?? (this.outstream ? 6 : 2);
    this.skip = opts.skip ?? 0;
    this.skipafter = opts.skipafter ?? 5;
    this.maxduration = opts.maxduration ?? 30;
    this.minduration = opts.minduration ?? 1;
    this.api = opts.api || [2, 7];
    this.protocols = opts.protocols || [2, 3, 5, 6, 7, 8];
    this.mimes = opts.mimes || (this.api.includes(2) ? ["video/mp4", "video/webm", "application/javascript"] : ["video/mp4", "video/webm"]);
    this.applyLossFactor = opts.applyLossFactor ?? false;
    this.lossFactors = opts.lossFactors || {};
    this.consentManagement = opts.consentManagement ?? null;
  }
  applyConsentConfig() {
    const pbjs = window.pbjs;
    if (!this.consentManagement || !pbjs || pbjs.__hopeConsentApplied) return;
    try {
      pbjs.setConfig({ consentManagement: this.consentManagement });
      pbjs.__hopeConsentApplied = true;
    } catch (err) {
      console.warn("[VideoPrebid] consentManagement setConfig hatası:", err);
    }
  }
  isAvailable() {
    var _a, _b;
    const pbjs = window.pbjs;
    if (!pbjs || typeof pbjs.requestBids !== "function") return false;
    if (!this.cacheWarned) {
      const cacheUrl = (_b = (_a = pbjs.getConfig) == null ? void 0 : _a.call(pbjs, "cache")) == null ? void 0 : _b.url;
      if (!cacheUrl) {
        console.warn(`[VideoPrebid] pbjs.setConfig({cache:{url}}) tanımlı değil. ${this.gamAdUnit ? "GAM isteğinde hb_uuid boş kalacak, creative reklam döndüremeyecek." : "vastUrl boş dönecek, fallback tag kullanılacak."}`);
      }
      this.cacheWarned = true;
    }
    const installed = pbjs.installedModules || [];
    if (!installed.length) return true;
    const aliasRegistry = pbjs.aliasRegistry || {};
    return this.bidders.some((b) => {
      if (installed.includes(`${b.bidder}BidAdapter`)) return true;
      const canonical = aliasRegistry[b.bidder];
      return canonical ? installed.includes(`${canonical}BidAdapter`) : false;
    });
  }
  runAuction(fallbackVastUrl) {
    return new Promise((resolve) => {
      if (!this.isAvailable()) {
        resolve(fallbackVastUrl);
        return;
      }
      const pbjs = window.pbjs;
      const adUnit = this.buildAdUnit();
      const cleanup = () => {
        try {
          pbjs.removeAdUnit(adUnit.code);
        } catch {
        }
      };
      let settled = false;
      const done = (url) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(url);
      };
      pbjs.que = pbjs.que || [];
      pbjs.que.push(() => {
        this.applyConsentConfig();
        pbjs.removeAdUnit(adUnit.code);
        pbjs.addAdUnits([adUnit]);
        const failsafe = setTimeout(() => done(fallbackVastUrl), this.timeout + 500);
        pbjs.requestBids({
          adUnits: [adUnit],
          timeout: this.timeout,
          bidsBackHandler: () => {
            clearTimeout(failsafe);
            done(this.resolveVastUrl(adUnit, fallbackVastUrl));
          }
        });
      });
    });
  }
  buildAdUnit() {
    const bids = typeof structuredClone === "function" ? structuredClone(this.bidders) : JSON.parse(JSON.stringify(this.bidders));
    const stableId = this.gpid || this.adUnitCode;
    return {
      code: this.adUnitCode,
      ortb2Imp: {
        ext: {
          gpid: stableId,
          data: { pbadslot: stableId }
        }
      },
      mediaTypes: {
        video: {
          context: "instream",
          playerSize: this.sizes,
          mimes: this.mimes,
          protocols: this.protocols,
          api: this.api,
          minduration: this.minduration,
          maxduration: this.maxduration,
          startdelay: 0,
          playbackmethod: [this.playbackMethod],
          linearity: 1,
          // Outstream'de de 'instream' context: renderer'sız outstream bid'i Prebid reddeder; sinyal plcmt / placement'ta.
          plcmt: this.outstream ? 4 : 1,
          placement: this.outstream ? 3 : 1,
          skip: this.skip,
          ...this.skip ? { skipafter: this.skipafter } : {},
          pos: 1
        }
      },
      bids
    };
  }
  getGamAdServer() {
    var _a;
    const adServers = (_a = window.pbjs) == null ? void 0 : _a.adServers;
    const gam = (adServers == null ? void 0 : adServers.gam) || (adServers == null ? void 0 : adServers.dfp);
    return typeof (gam == null ? void 0 : gam.buildVideoUrl) === "function" ? gam : null;
  }
  /** Fallback tag'in cust_params'ını objeye çevirir — buildVideoUrl URL'i sıfırdan kurduğu için ayrıca geçilmeli. */
  extractCustParams(url) {
    const result = {};
    try {
      const raw = new URL(url).searchParams.get("cust_params");
      if (!raw) return result;
      for (const pair of raw.split("&")) {
        const idx = pair.indexOf("=");
        if (idx <= 0) continue;
        const key = pair.slice(0, idx);
        if (key.startsWith("hb_")) continue;
        result[key] = pair.slice(idx + 1);
      }
    } catch (err) {
      console.warn("[VideoPrebid] fallback cust_params okunamadı:", err);
    }
    return result;
  }
  pickWinningBid(adUnitCode) {
    var _a, _b, _c;
    const pbjs = window.pbjs;
    if (!this.applyLossFactor) {
      return (((_a = pbjs.getHighestCpmBids) == null ? void 0 : _a.call(pbjs, adUnitCode)) || [])[0];
    }
    const responses = ((_c = (_b = pbjs.getBidResponsesForAdUnitCode) == null ? void 0 : _b.call(pbjs, adUnitCode)) == null ? void 0 : _c.bids) || [];
    if (!responses.length) return void 0;
    const now = Date.now();
    const valid = responses.filter((b) => !b.responseTimestamp || !b.ttl || b.responseTimestamp + b.ttl * 1e3 > now);
    if (!valid.length) return void 0;
    let best;
    let bestWeighted = -Infinity;
    for (const bid of valid) {
      const factor = this.lossFactors[bid.bidder] ?? 1;
      const weighted = (bid.cpm || 0) * factor;
      if (weighted > bestWeighted) {
        bestWeighted = weighted;
        best = bid;
      }
    }
    return best;
  }
  resolveVastUrl(adUnit, fallback) {
    const gam = this.gamAdUnit ? this.getGamAdServer() : null;
    if (this.gamAdUnit && !gam && !this.gamWarned) {
      console.warn(`[VideoPrebid] pbjs.adServers.gam.buildVideoUrl bulunamadı — Prebid build'inde "Google Ad Manager Video" (dfpAdServerVideo) modülü yok. GAM atlanıyor, kazanan bid'in vastUrl'i kullanılacak.`);
      this.gamWarned = true;
    }
    const winner = this.pickWinningBid(adUnit.code);
    if (gam && !winner) {
      console.warn(`[VideoPrebid] Auction'dan kazanan bid çıkmadı — GAM isteği hb_pb/hb_bidder olmadan gidiyor, cust_params'ta hb_uuid=undefined görünecek. pbjs.getBidResponsesForAdUnitCode('${adUnit.code}') ve pbjs.getEvents() ile no-bid/timeout sebebine bakın.`);
    }
    if (gam && winner && !winner.videoCacheKey && !this.cacheKeyWarned) {
      console.warn(`[VideoPrebid] Kazanan bid'de videoCacheKey yok — GAM isteğine hb_uuid=undefined gidecek. VAST cache'e yazılmamış: pbjs.setConfig({cache:{url}}) auction'dan önce çalışıyor mu ve cache POST'u başarılı mı kontrol edin. (bidder: ${winner.bidder})`);
      this.cacheKeyWarned = true;
    }
    if (gam) {
      try {
        const url = gam.buildVideoUrl({
          adUnit,
          params: {
            iu: this.gamAdUnit,
            output: "vast",
            description_url: window.location.href,
            url: window.location.href,
            cust_params: this.extractCustParams(fallback)
          }
        });
        if (url) return url;
      } catch (err) {
        console.warn("[VideoPrebid] buildVideoUrl failed:", err);
      }
    }
    if (winner) {
      if (winner.vastUrl) return winner.vastUrl;
      if (winner.vastXml) {
        console.warn("[VideoPrebid] Kazanan bid vastXml içeriyor ancak Prebid cache yapılandırılmamış. pbjs.setConfig({cache:{url}}) ekleyin. Fallback'e düşülüyor.");
      }
    }
    return fallback;
  }
}
export {
  VideoPrebid
};
