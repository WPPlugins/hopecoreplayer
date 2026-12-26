/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
async function castAdTags(cast, adsOpts) {
  var _a;
  if (cast === false) return null;
  const { generateVastUrl, mergeCustParams, toCustRecord } = await import("./ads-Cp-_R1m1.js");
  const prebid = adsOpts == null ? void 0 : adsOpts.prebid;
  const preCust = prebid == null ? void 0 : prebid.custParams;
  const midCust = prebid ? { ...toCustRecord(prebid.custParams), ...toCustRecord((_a = prebid.midroll) == null ? void 0 : _a.custParams) } : void 0;
  const tag = (t, cust) => {
    const first = Array.isArray(t) ? t[0] : t;
    return first ? mergeCustParams(generateVastUrl(first), cust) : void 0;
  };
  const ads = typeof cast === "object" ? {
    vmap: cast.vmap ? generateVastUrl(cast.vmap) : void 0,
    preroll: tag(cast.preroll),
    midroll: tag(cast.midroll),
    midrollIntervalSeconds: cast.midrollIntervalSeconds,
    postroll: tag(cast.postroll)
  } : adsOpts ? {
    vmap: adsOpts.adTagVmap ? generateVastUrl(adsOpts.adTagVmap) : void 0,
    preroll: tag(adsOpts.adTagPreroll, preCust),
    midroll: tag(adsOpts.adTagMidroll, midCust),
    midrollIntervalSeconds: adsOpts.midrollIntervalSeconds,
    postroll: tag(adsOpts.adTagPostroll)
  } : null;
  return ads && (ads.vmap || ads.preroll || ads.midroll || ads.postroll) ? ads : null;
}
export {
  castAdTags
};
