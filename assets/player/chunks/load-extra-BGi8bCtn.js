/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
const loaders = /* @__PURE__ */ Object.assign({ "./locales/extra/ar.ts": () => import("./ar-Dd2Q1d5b.js"),
  "./locales/extra/az.ts": () => import("./az-B0wLfxDv.js"),
  "./locales/extra/bg.ts": () => import("./bg-C-z5dci_.js"),
  "./locales/extra/bn.ts": () => import("./bn-BT8BP0ky.js"),
  "./locales/extra/ca.ts": () => import("./ca-DoXstuwT.js"),
  "./locales/extra/cs.ts": () => import("./cs-DNknQAeO.js"),
  "./locales/extra/cy.ts": () => import("./cy-BB770Xx-.js"),
  "./locales/extra/da.ts": () => import("./da-DZ7-PndF.js"),
  "./locales/extra/de.ts": () => import("./de-BhMuvddU.js"),
  "./locales/extra/el.ts": () => import("./el-BuoPpUWO.js"),
  "./locales/extra/es.ts": () => import("./es-DCT5RCQ5.js"),
  "./locales/extra/et.ts": () => import("./et-BZ4F-KOE.js"),
  "./locales/extra/eu.ts": () => import("./eu-Coca8C8R.js"),
  "./locales/extra/fa.ts": () => import("./fa-DLIbxhlg.js"),
  "./locales/extra/fi.ts": () => import("./fi-DLDlOwI_.js"),
  "./locales/extra/fr.ts": () => import("./fr-Ckip_4wH.js"),
  "./locales/extra/gd.ts": () => import("./gd-AKUmh2SI.js"),
  "./locales/extra/gl.ts": () => import("./gl-Tn1Y7oi2.js"),
  "./locales/extra/he.ts": () => import("./he-DuC0omI6.js"),
  "./locales/extra/hi.ts": () => import("./hi-DzeYNwFB.js"),
  "./locales/extra/hr.ts": () => import("./hr-Ctb9xeUM.js"),
  "./locales/extra/hu.ts": () => import("./hu-Qa7c1W13.js"),
  "./locales/extra/hy.ts": () => import("./hy-DGnYA87z.js"),
  "./locales/extra/id.ts": () => import("./id-o07IBJYh.js"),
  "./locales/extra/it.ts": () => import("./it-DBgEUNkS.js"),
  "./locales/extra/ja.ts": () => import("./ja-DK6_lkr0.js"),
  "./locales/extra/ka.ts": () => import("./ka-Cg6LmCod.js"),
  "./locales/extra/ko.ts": () => import("./ko-CBo8t_Bi.js"),
  "./locales/extra/lt.ts": () => import("./lt-BwPO-NX1.js"),
  "./locales/extra/lv.ts": () => import("./lv-D-cz6Olx.js"),
  "./locales/extra/mr.ts": () => import("./mr-C52uCnHJ.js"),
  "./locales/extra/ms.ts": () => import("./ms-CnJAE2cm.js"),
  "./locales/extra/nb.ts": () => import("./nb-CM7P_-Aw.js"),
  "./locales/extra/ne.ts": () => import("./ne-DgipfZM9.js"),
  "./locales/extra/nl.ts": () => import("./nl-B6oq3YZY.js"),
  "./locales/extra/nn.ts": () => import("./nn-DopYO2qn.js"),
  "./locales/extra/pl.ts": () => import("./pl-BrEnsaj_.js"),
  "./locales/extra/pt-BR.ts": () => import("./pt-BR-CF48uEkK.js"),
  "./locales/extra/pt.ts": () => import("./pt-CqY7_QSQ.js"),
  "./locales/extra/ro.ts": () => import("./ro-BEl1U_b3.js"),
  "./locales/extra/ru.ts": () => import("./ru-Cpx0M9kZ.js"),
  "./locales/extra/sk.ts": () => import("./sk-BBxhsiNn.js"),
  "./locales/extra/sl.ts": () => import("./sl-BQJ54orU.js"),
  "./locales/extra/sq.ts": () => import("./sq-CvNHym0X.js"),
  "./locales/extra/sr.ts": () => import("./sr-CEQUWUfO.js"),
  "./locales/extra/sv.ts": () => import("./sv-z1UnDaRg.js"),
  "./locales/extra/sw.ts": () => import("./sw-VZZdsVQ4.js"),
  "./locales/extra/ta.ts": () => import("./ta-BbKxwq_x.js"),
  "./locales/extra/te.ts": () => import("./te-DKoducRD.js"),
  "./locales/extra/th.ts": () => import("./th-EnXcU9EK.js"),
  "./locales/extra/uk.ts": () => import("./uk-TyKNG-_O.js"),
  "./locales/extra/ur.ts": () => import("./ur-FDXweOS1.js"),
  "./locales/extra/vi.ts": () => import("./vi-CM8n0p1v.js"),
  "./locales/extra/zh-CN.ts": () => import("./zh-CN-BMcii3Qk.js"),
  "./locales/extra/zh-TW.ts": () => import("./zh-TW-BE2sSiYY.js") });
async function loadExtraLocale(code) {
  const load = loaders[`./locales/extra/${code}.ts`];
  return load ? (await load()).default : null;
}
async function machineTranslate(locale, en) {
  const T = globalThis.Translator;
  if (!T) return null;
  const langs = { sourceLanguage: "en", targetLanguage: locale };
  if (await T.availability(langs) !== "available") return null;
  const translator = await T.create(langs);
  const out = { ...en, lang: locale };
  await Promise.all(
    Object.entries(en).map(async ([k, v]) => {
      if (typeof v === "string" && k !== "lang" && v.trim() && !v.includes("{")) out[k] = await translator.translate(v);
    })
  );
  return out;
}
export {
  loadExtraLocale,
  machineTranslate
};
