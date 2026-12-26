/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { u as updatePrivacy } from "./player-Fg5MUbEH.js";
const ONETRUST_GROUPS = { analytics: "C0002", functional: "C0003", personalizedAds: "C0004" };
function fromOneTrust(active, groups = {}) {
  const set = new Set(active.split(",").map((g) => g.trim()).filter(Boolean));
  const map = { ...ONETRUST_GROUPS, ...groups };
  const has = (g) => g === void 0 ? void 0 : (Array.isArray(g) ? g : [g]).every((x) => set.has(x));
  const out = {};
  for (const k of ["ads", "personalizedAds", "analytics", "functional"]) {
    const v = has(map[k]);
    if (v !== void 0) out[k] = v;
  }
  return out;
}
function fromTcf(data) {
  var _a;
  if (data.gdprApplies === false) return { personalizedAds: true, analytics: true, functional: true };
  const c = ((_a = data.purpose) == null ? void 0 : _a.consents) ?? {};
  const p = (n) => c[n] === true || c[String(n)] === true;
  return { functional: p(1), personalizedAds: p(1) && p(3) && p(4), analytics: p(1) && (p(8) || p(9)) };
}
function fromCookiebot(c) {
  return { functional: !!c.preferences, analytics: !!c.statistics, personalizedAds: !!c.marketing };
}
function connectPrivacy(o, apply) {
  var _a, _b;
  const cleanups = [];
  const ac = new AbortController();
  cleanups.push(() => ac.abort());
  let resolve;
  const ready = new Promise((r) => resolve = r);
  const answer = (consent, source) => {
    apply(consent, source);
    resolve();
  };
  if (o.getConsent) {
    void Promise.resolve().then(() => o.getConsent()).then((c) => c && answer(c, "getConsent")).catch((err) => console.warn("[hope-player] privacy.getConsent:", err));
  }
  if (o.source === "onetrust") {
    let last;
    const read = () => {
      const active = window.OnetrustActiveGroups;
      if (typeof active !== "string" || active === last) return;
      last = active;
      answer(fromOneTrust(active, o.groups), "onetrust");
    };
    read();
    for (const ev of ["OneTrustGroupsUpdated", "consent.onetrust"]) {
      window.addEventListener(ev, read, { signal: ac.signal });
    }
    try {
      (_b = (_a = window.OneTrust) == null ? void 0 : _a.OnConsentChanged) == null ? void 0 : _b.call(_a, read);
    } catch {
    }
    const poll = setInterval(read, 1e3);
    cleanups.push(() => clearInterval(poll));
  }
  if (o.source === "cookiebot") {
    const read = () => {
      var _a2, _b2;
      const c = (_a2 = window.Cookiebot) == null ? void 0 : _a2.consent;
      if (c && ((_b2 = window.Cookiebot) == null ? void 0 : _b2.hasResponse) !== false) answer(fromCookiebot(c), "cookiebot");
    };
    read();
    for (const ev of ["CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"]) {
      window.addEventListener(ev, read, { signal: ac.signal });
    }
  }
  if (o.source === "tcf") {
    let listenerId;
    const attach = () => {
      const api = window.__tcfapi;
      if (typeof api !== "function") return false;
      api("addEventListener", 2, (data, ok) => {
        if (!ok || !data) return;
        listenerId = data.listenerId;
        if (data.eventStatus === "tcloaded" || data.eventStatus === "useractioncomplete" || data.gdprApplies === false) answer(fromTcf(data), "tcf");
      });
      cleanups.push(() => {
        if (listenerId !== void 0) api("removeEventListener", 2, () => {
        }, listenerId);
      });
      return true;
    };
    if (!attach()) {
      const t = setInterval(() => attach() && clearInterval(t), 250);
      const stop = setTimeout(() => clearInterval(t), 1e4);
      cleanups.push(() => {
        clearInterval(t);
        clearTimeout(stop);
      });
    }
  }
  return { ready, disconnect: () => cleanups.splice(0).forEach((fn) => fn()) };
}
function startPrivacy(o, own) {
  const grant = o.default === "grant";
  updatePrivacy({ ads: o.ads ?? true, personalizedAds: o.personalizedAds ?? grant, analytics: o.analytics ?? grant, functional: o.functional ?? grant }, "options");
  if (!o.source && !o.getConsent) return Promise.resolve();
  const c = connectPrivacy(o, (consent, source) => updatePrivacy(consent, source));
  own(c.disconnect);
  return Promise.race([c.ready, new Promise((r) => setTimeout(r, Math.max(0, o.waitMs ?? 2e3)))]);
}
export {
  connectPrivacy,
  fromCookiebot,
  fromOneTrust,
  fromTcf,
  startPrivacy
};
