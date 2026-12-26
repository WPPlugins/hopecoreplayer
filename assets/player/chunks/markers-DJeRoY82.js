/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { m as makeModal } from "./modal-BfUWWpso.js";
import { g as getPrivacy, c as createIcon } from "./player-Fg5MUbEH.js";
import { i as isSafeUrl } from "./safe-url-Cesbfod-.js";
const POPUP_DEFAULTS = {
  enabled: false,
  mode: "rich",
  text: "",
  imageUrl: "",
  imageAlt: "",
  linkUrl: "",
  // Boş bırakılıyor (sentinel) — gerçek varsayılan metin showPopup()'ta
  // `ctx.i18n.markerLearnMore`/`markerContinue`'dan okunuyor, dil
  // değişimini takip edebilsin diye burada SABİT bir dilde gömülü değil.
  linkText: "",
  continueText: "",
  showContinue: true,
  showClose: true,
  autoplayOnClose: true,
  autoplayOnContinue: true
};
const PING_DEFAULTS = { enabled: false, url: "", method: "GET", includeMarker: false };
class MarkProgress {
  constructor(ctx, options) {
    __publicField(this, "markers");
    __publicField(this, "popupGlobal");
    __publicField(this, "pingGlobal");
    __publicField(this, "triggerOnSeek");
    __publicField(this, "seekJumpThresholdSec");
    __publicField(this, "seekIgnoreWindowMs");
    /** `options.color` — öğede renk yoksa. */
    __publicField(this, "defaultColor");
    __publicField(this, "hitSet", /* @__PURE__ */ new Set());
    __publicField(this, "lastHitAt", /* @__PURE__ */ new Map());
    __publicField(this, "lastTime", 0);
    __publicField(this, "isSeeking", false);
    __publicField(this, "ignoreUntilTs", 0);
    __publicField(this, "popupEl", null);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onLoadedMetadata", () => {
      const duration = this.ctx.videoEl.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      this.markers.forEach((m) => {
        if (m.el) return;
        const el = this.ctx.addSeekBarMarker(m.time / duration, "", m.label);
        if (m.color) el.style.backgroundColor = m.color;
        m.el = el;
      });
      this.lastTime = this.ctx.videoEl.currentTime || 0;
    });
    __publicField(this, "onSeeking", () => {
      this.isSeeking = true;
      this.ignoreUntilTs = Date.now() + this.seekIgnoreWindowMs;
      this.lastTime = this.ctx.videoEl.currentTime || 0;
    });
    __publicField(this, "onSeeked", () => {
      this.lastTime = this.ctx.videoEl.currentTime || 0;
      this.isSeeking = false;
      this.ignoreUntilTs = Date.now() + this.seekIgnoreWindowMs;
    });
    __publicField(this, "onTimeUpdate", () => {
      const now = Date.now();
      if (now < this.ignoreUntilTs) return;
      if (this.isSeeking) return;
      const t = this.ctx.videoEl.currentTime;
      if (!Number.isFinite(t)) return;
      const jumped = Math.abs(t - this.lastTime) >= this.seekJumpThresholdSec;
      if (jumped && !this.triggerOnSeek) {
        this.lastTime = t;
        return;
      }
      for (const m of this.markers) {
        const key = `${m.time}-${m.idx}`;
        if (m.once && this.hitSet.has(key)) continue;
        if (!m.once) {
          const last = this.lastHitAt.get(key) || 0;
          if (now - last < m.cooldownMs) continue;
        }
        const crossed = this.lastTime < m.time && t >= m.time - m.tolerance;
        if (!crossed) continue;
        if (m.once) this.hitSet.add(key);
        else this.lastHitAt.set(key, now);
        if (m.pauseOnHit) this.ctx.videoEl.pause();
        this.firePing(m);
        this.fireAction(m);
        const popupCfg = m.popup ? { ...this.popupGlobal, ...m.popup } : this.popupGlobal;
        if (popupCfg.enabled) {
          this.ctx.videoEl.pause();
          this.showPopup(popupCfg);
        }
        break;
      }
      this.lastTime = t;
    });
    __publicField(this, "releaseModal", null);
    this.ctx = ctx;
    this.triggerOnSeek = options.triggerOnSeek === true;
    this.seekJumpThresholdSec = options.seekJumpThresholdSec ?? 1;
    this.seekIgnoreWindowMs = options.seekIgnoreWindowMs ?? 250;
    this.popupGlobal = { ...POPUP_DEFAULTS, ...options.popup };
    this.pingGlobal = { ...PING_DEFAULTS, ...options.ping };
    this.defaultColor = options.color;
    this.markers = (options.items || []).map((m, idx) => this.normalize(m, idx)).filter((m) => Number.isFinite(m.time) && m.time >= 0).sort((a, b) => a.time - b.time);
    const signal = this.abort.signal;
    ctx.videoEl.addEventListener("loadedmetadata", this.onLoadedMetadata, { signal });
    ctx.videoEl.addEventListener("timeupdate", this.onTimeUpdate, { signal });
    ctx.videoEl.addEventListener("seeking", this.onSeeking, { signal });
    ctx.videoEl.addEventListener("seeked", this.onSeeked, { signal });
    if (ctx.videoEl.readyState >= 1) this.onLoadedMetadata();
  }
  /** Popup lazy oluşturulup yeniden kullanılıyor (`ensurePopup`) — zaten açıksa close butonunun statik etiketini tazeler. */
  refreshLabels() {
    var _a;
    const closeBtn = (_a = this.popupEl) == null ? void 0 : _a.querySelector("button");
    if (closeBtn) {
      closeBtn.setAttribute("aria-label", this.ctx.i18n.close);
    }
  }
  destroy() {
    var _a;
    this.abort.abort();
    this.markers.forEach((m) => {
      var _a2;
      return (_a2 = m.el) == null ? void 0 : _a2.remove();
    });
    (_a = this.popupEl) == null ? void 0 : _a.remove();
    this.popupEl = null;
    this.hitSet.clear();
    this.lastHitAt.clear();
  }
  normalize(m, idx) {
    return {
      idx,
      time: Number(m.time),
      color: m.color ?? this.defaultColor,
      label: m.label ?? "",
      pauseOnHit: m.pauseOnHit ?? true,
      once: m.once ?? true,
      tolerance: m.tolerance ?? 0.25,
      cooldownMs: m.cooldownMs ?? 600,
      action: m.action,
      popup: m.popup ?? null,
      pingUrl: m.pingUrl ?? ""
    };
  }
  resolveUrlTemplate(url, m) {
    if (!url) return "";
    return url.replaceAll("{time}", encodeURIComponent(String(m.time))).replaceAll("{label}", encodeURIComponent(m.label));
  }
  firePing(m) {
    const baseUrl = m.pingUrl || this.pingGlobal.url;
    const url = this.resolveUrlTemplate(baseUrl, m);
    if (!this.pingGlobal.enabled || !url || !getPrivacy().analytics) return;
    try {
      if (this.pingGlobal.method === "POST") {
        fetch(url, {
          method: "POST",
          keepalive: true,
          headers: this.pingGlobal.includeMarker ? { "Content-Type": "application/json" } : void 0,
          body: this.pingGlobal.includeMarker ? JSON.stringify({ time: m.time, label: m.label, ts: Date.now() }) : void 0
        }).catch(() => {
        });
      } else {
        fetch(url, { method: "GET", keepalive: true }).catch(() => {
        });
      }
    } catch {
    }
  }
  fireAction(m) {
    const a = m.action;
    if (!a) return;
    if (a.type === "log") {
      console.log("[HopePlayer markers]", a.name || "marker_hit", { time: m.time, label: m.label }, a.payload);
      return;
    }
    if (a.type === "datalayer") {
      try {
        const w = window;
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
          event: "HopePlayerVideoEvents",
          trigger: a.name || "marker_hit",
          marker: { time: m.time, label: m.label, color: m.color },
          payload: a.payload ?? {},
          ts: Date.now()
        });
      } catch {
      }
      return;
    }
    if (a.type === "custom") {
      const fn = a.name ? window[a.name] : null;
      if (typeof fn === "function") {
        try {
          fn({ marker: m, payload: a.payload });
        } catch (err) {
          console.warn("[HopePlayer markers] custom action fonksiyonu hata verdi:", err);
        }
      } else {
        console.warn(`[HopePlayer markers] custom action fonksiyonu bulunamadı: window.${a.name}`);
      }
    }
  }
  ensurePopup() {
    if (this.popupEl) return this.popupEl;
    const overlay = document.createElement("div");
    overlay.setAttribute("part", "marker-popup");
    overlay.className = "hp:hidden hp:absolute hp:inset-0 hp:z-30 hp:items-center hp:justify-center hp:bg-black/70";
    const panel = document.createElement("div");
    panel.className = "hp:relative hp:max-w-[85%] hp:bg-surface-elev hp:text-on-surface hp:rounded-lg hp:p-4 hp:text-center hp:shadow-xl";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", this.ctx.i18n.close);
    closeBtn.className = "hp:absolute hp:top-1 hp:right-1 hp:w-6 hp:h-6 hp:flex hp:items-center hp:justify-center hp:bg-transparent hp:border-0 hp:cursor-pointer hp:text-on-surface";
    closeBtn.appendChild(createIcon("close", "hp:text-sm"));
    const mediaWrap = document.createElement("div");
    mediaWrap.className = "hp:hidden hp:mb-2";
    const img = document.createElement("img");
    img.className = "hp:max-w-full hp:rounded";
    mediaWrap.appendChild(img);
    const textEl = document.createElement("div");
    textEl.className = "hp:text-sm hp:mb-2";
    const linkEl = document.createElement("a");
    linkEl.target = "_blank";
    linkEl.rel = "noopener noreferrer";
    linkEl.className = "hp:hidden hp:text-accent hp:underline hp:text-sm hp:block hp:mb-2";
    const continueBtn = document.createElement("button");
    continueBtn.type = "button";
    continueBtn.className = "hp:hidden hp:px-4 hp:py-1.5 hp:rounded hp:bg-accent hp:text-on-accent hp:border-0 hp:cursor-pointer hp:text-sm";
    panel.append(closeBtn, mediaWrap, textEl, linkEl, continueBtn);
    overlay.appendChild(panel);
    this.ctx.overlayContainerEl.appendChild(overlay);
    this.popupEl = overlay;
    return overlay;
  }
  hidePopup() {
    var _a, _b, _c;
    (_a = this.releaseModal) == null ? void 0 : _a.call(this);
    this.releaseModal = null;
    (_b = this.popupEl) == null ? void 0 : _b.classList.add("hp:hidden");
    (_c = this.popupEl) == null ? void 0 : _c.classList.remove("hp:flex");
  }
  safePlay() {
    void this.ctx.videoEl.play().catch(() => {
    });
  }
  showPopup(cfg) {
    var _a;
    const el = this.ensurePopup();
    const textEl = el.querySelector("div.hp\\:text-sm.hp\\:mb-2:not(.hp\\:hidden)");
    const mediaWrap = el.querySelector("div.hp\\:mb-2");
    const img = el.querySelector("img");
    const linkEl = el.querySelector("a");
    const continueBtn = el.querySelectorAll("button")[1];
    const closeBtn = el.querySelector("button");
    if (closeBtn) closeBtn.style.display = cfg.showClose === false ? "none" : "";
    if (textEl) textEl.textContent = cfg.text || "";
    const isRich = cfg.mode === "rich";
    if (mediaWrap && img) {
      if (isRich && cfg.imageUrl) {
        mediaWrap.classList.remove("hp:hidden");
        img.src = cfg.imageUrl;
        img.alt = cfg.imageAlt || "";
      } else {
        mediaWrap.classList.add("hp:hidden");
        img.removeAttribute("src");
      }
    }
    if (linkEl) {
      if (isRich && isSafeUrl(cfg.linkUrl)) {
        linkEl.classList.remove("hp:hidden");
        linkEl.href = cfg.linkUrl;
        linkEl.textContent = cfg.linkText || this.ctx.i18n.markerLearnMore;
      } else {
        linkEl.classList.add("hp:hidden");
        linkEl.removeAttribute("href");
      }
    }
    if (continueBtn) {
      if (cfg.showContinue) {
        continueBtn.classList.remove("hp:hidden");
        continueBtn.textContent = cfg.continueText || this.ctx.i18n.markerContinue;
      } else {
        continueBtn.classList.add("hp:hidden");
      }
    }
    const newClose = closeBtn == null ? void 0 : closeBtn.cloneNode(true);
    if (closeBtn && newClose) closeBtn.replaceWith(newClose);
    const newCont = continueBtn == null ? void 0 : continueBtn.cloneNode(true);
    if (continueBtn && newCont) continueBtn.replaceWith(newCont);
    newClose == null ? void 0 : newClose.addEventListener("click", () => {
      this.hidePopup();
      if (cfg.autoplayOnClose) this.safePlay();
    });
    newCont == null ? void 0 : newCont.addEventListener("click", () => {
      this.hidePopup();
      if (cfg.autoplayOnContinue) this.safePlay();
    });
    el.classList.remove("hp:hidden");
    el.classList.add("hp:flex");
    (_a = this.releaseModal) == null ? void 0 : _a.call(this);
    this.releaseModal = makeModal(el);
  }
}
function installMarkers(ctx, options) {
  return new MarkProgress(ctx, options);
}
export {
  MarkProgress,
  installMarkers
};
