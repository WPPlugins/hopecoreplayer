/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, c as createIcon, h as formatTime, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { N as NETWORK_NAMES, n as networkUrl } from "./shareNetworks-FWMBO88F.js";
const strings = {
  tr: {
    share: "Paylaş",
    shareCopy: "Kopyala",
    shareCopied: "Kopyalandı",
    shareStartAt: (time) => `${time} itibarıyla başlat`,
    shareMore: "Diğer…",
    shareClose: "Paylaşımı kapat",
    shareLink: "Video bağlantısı",
    shareEmail: "E-posta"
  },
  en: {
    share: "Share",
    shareCopy: "Copy",
    shareCopied: "Copied",
    shareStartAt: (time) => `Start at ${time}`,
    shareMore: "More…",
    shareClose: "Close sharing",
    shareLink: "Video link",
    shareEmail: "Email"
  }
};
const css = `/* ── Paylaşım paneli (options.share) ── */
.hp-share {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 26;
    display: grid;
    gap: 10px;
    width: min(380px, calc(100% - 24px));
    max-height: calc(100% - 24px);
    overflow-y: auto;
    box-sizing: border-box;
    padding: 14px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 12px;
    background: var(--hp-panel-bg);
    backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    color: var(--hp-panel-text);
    box-shadow: var(--hp-card-shadow, 0 16px 40px -12px rgba(0, 0, 0, 0.6));
    font: 13px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    transform: translate(-50%, -50%);
    animation: hp-redirect-fade 0.2s ease-out;
}
.hp-share-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.hp-share-title {
    font-weight: 600;
    font-size: 15px;
}
.hp-share-close {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font-size: 13px;
    cursor: pointer;
}
.hp-share-close:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 14%, transparent);
}
.hp-share-link {
    display: flex;
    gap: 6px;
}
.hp-share-link input {
    flex: 1;
    min-width: 0;
    padding: 7px 10px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 8px;
    background: color-mix(in srgb, var(--hp-panel-text) 8%, transparent);
    color: inherit;
    font: 12.5px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
}
.hp-share-copy,
.hp-share-net {
    padding: 7px 12px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 999px;
    background: color-mix(in srgb, var(--hp-panel-text) 10%, transparent);
    color: inherit;
    font: 600 12.5px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    white-space: nowrap;
    cursor: pointer;
}
.hp-share-copy:hover,
.hp-share-net:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 18%, transparent);
}
.hp-share-copy[data-done] {
    background: var(--hp-color-success, #2fbf71);
    border-color: var(--hp-color-success, #2fbf71);
    color: #fff;
}
.hp-share-start {
    display: flex;
    gap: 8px;
    align-items: center;
    cursor: pointer;
}
.hp-share-networks {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.hp-share :is(button, input):focus-visible {
    outline: 2px solid var(--hp-panel-text);
    outline-offset: 2px;
}
`;
const DEFAULT_NETWORKS = ["x", "whatsapp", "facebook", "linkedin", "telegram", "email"];
function parseTimeParam(raw) {
  if (!raw) return null;
  const v = raw.trim();
  if (/^\d+(\.\d+)?$/.test(v)) return Number(v);
  if (/^\d+(:\d{1,2}){1,2}$/.test(v)) return v.split(":").reduce((a, p) => a * 60 + Number(p), 0);
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i.exec(v);
  if (m && (m[1] || m[2] || m[3])) return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
  return null;
}
class Share {
  constructor(ctx, options) {
    __publicField(this, "panel", null);
    __publicField(this, "button", null);
    __publicField(this, "copyTimer", null);
    __publicField(this, "param");
    __publicField(this, "startAt", null);
    __publicField(this, "startTries", 0);
    __publicField(this, "seekToParam", () => {
      const v = this.ctx.videoEl;
      const t = this.startAt;
      if (t === null) return;
      if (this.ctx.isLive()) return this.stopStart();
      if (!Number.isFinite(v.duration) || v.seeking) return;
      const target = Math.min(t, Math.max(0, v.duration - 1));
      if (Math.abs(v.currentTime - target) <= 0.5) return this.stopStart();
      if (++this.startTries > 3) return this.stopStart();
      v.currentTime = target;
    });
    __publicField(this, "confirmStart", () => {
      const v = this.ctx.videoEl;
      if (this.startAt !== null && !this.ctx.isLive() && Math.abs(v.currentTime - Math.min(this.startAt, v.duration - 1)) > 0.5) return;
      this.stopStart();
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "share", css);
    this.param = options.param || "t";
    if (options.button !== false) {
      const { btn } = ctx.addButton(ctx.i18n.share, "share", () => this.panel ? this.close() : this.open());
      this.button = btn;
    }
    if (options.readParam !== false) this.applyStartParam();
  }
  refreshLabels() {
    var _a;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", this.ctx.i18n.share);
    if (this.panel) {
      this.close();
      this.open();
    }
  }
  destroy() {
    var _a;
    this.close();
    (_a = this.button) == null ? void 0 : _a.remove();
    this.stopStart();
  }
  /** Paylaşılacak temel adres: verilen, canonical ya da sayfa adresi (zaman parametresi temizlenir). */
  baseUrl() {
    var _a;
    const canonical = (_a = document.querySelector('link[rel="canonical"]')) == null ? void 0 : _a.href;
    const u = new URL(this.options.url || canonical || location.href, location.href);
    u.searchParams.delete(this.param);
    u.hash = "";
    return u.toString();
  }
  time() {
    const v = this.ctx.videoEl;
    if (this.ctx.isLive() || !Number.isFinite(v.duration)) return null;
    const t = Math.floor(v.currentTime);
    return t > 0 ? t : null;
  }
  shareUrl(withTime) {
    const t = this.time();
    const u = new URL(this.baseUrl());
    if (withTime && t !== null) u.searchParams.set(this.param, String(t));
    return u.toString();
  }
  emit(action, url, time) {
    return this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:share", { detail: { action, url, time }, cancelable: true }));
  }
  open() {
    var _a;
    if (this.panel) return;
    const i18n = this.ctx.i18n;
    const t = this.time();
    let withTime = this.options.startAt !== false && t !== null;
    const title = this.options.title ?? document.title;
    const panel = document.createElement("div");
    panel.className = "hp-share";
    panel.setAttribute("part", "share");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", i18n.share);
    const head = document.createElement("div");
    head.className = "hp-share-head";
    const h = document.createElement("span");
    h.className = "hp-share-title";
    h.textContent = i18n.share;
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hp-share-close";
    close.setAttribute("aria-label", i18n.shareClose);
    close.appendChild(createIcon("close"));
    close.addEventListener("click", () => this.close());
    head.append(h, close);
    const row = document.createElement("div");
    row.className = "hp-share-link";
    const input = document.createElement("input");
    input.type = "text";
    input.readOnly = true;
    input.setAttribute("aria-label", i18n.shareLink);
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "hp-share-copy";
    copy.textContent = i18n.shareCopy;
    const refresh = () => {
      input.value = this.shareUrl(withTime);
    };
    copy.addEventListener("click", () => {
      var _a2;
      const url = input.value;
      if (!this.emit("copy", url, withTime ? t : null)) return;
      const done = () => {
        copy.textContent = i18n.shareCopied;
        copy.setAttribute("data-done", "");
        if (this.copyTimer) clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() => {
          copy.textContent = i18n.shareCopy;
          copy.removeAttribute("data-done");
        }, 2e3);
      };
      void (((_a2 = navigator.clipboard) == null ? void 0 : _a2.writeText(url)) ?? Promise.reject()).catch(() => {
        input.select();
        document.execCommand("copy");
      }).then(done, done);
    });
    input.addEventListener("focus", () => input.select());
    row.append(input, copy);
    panel.append(head, row);
    if (this.options.startAt !== false && t !== null) {
      const label = document.createElement("label");
      label.className = "hp-share-start";
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = withTime;
      box.addEventListener("change", () => {
        withTime = box.checked;
        refresh();
      });
      label.append(box, document.createTextNode(i18n.shareStartAt(formatTime(t))));
      panel.appendChild(label);
    }
    const networks = this.options.networks ?? DEFAULT_NETWORKS;
    const nav = typeof navigator.share === "function";
    if (networks.length || nav) {
      const list = document.createElement("div");
      list.className = "hp-share-networks";
      for (const n of networks) {
        if (!NETWORK_NAMES[n]) continue;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "hp-share-net";
        b.setAttribute("data-network", n);
        b.textContent = n === "email" ? i18n.shareEmail : NETWORK_NAMES[n];
        b.addEventListener("click", () => {
          const url = input.value;
          if (!this.emit(n, url, withTime ? t : null)) return;
          const target = networkUrl(n, url, title);
          if (n === "email") location.href = target;
          else window.open(target, "_blank", "noopener,width=640,height=560");
        });
        list.appendChild(b);
      }
      if (nav) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "hp-share-net";
        b.setAttribute("data-network", "native");
        b.textContent = i18n.shareMore;
        b.addEventListener("click", () => {
          const url = input.value;
          if (!this.emit("native", url, withTime ? t : null)) return;
          void navigator.share({ url, title }).catch(() => {
          });
        });
        list.appendChild(b);
      }
      panel.appendChild(list);
    }
    for (const ev of ["pointerdown", "click", "dblclick"]) panel.addEventListener(ev, (e) => e.stopPropagation());
    panel.addEventListener("keydown", (e) => {
      var _a2;
      if (e.key === "Escape") {
        this.close();
        (_a2 = this.button) == null ? void 0 : _a2.focus();
      }
      e.stopPropagation();
    });
    refresh();
    this.ctx.overlayEl.appendChild(panel);
    this.panel = panel;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-expanded", "true");
    copy.focus({ preventScroll: true });
    this.emit("open", input.value, withTime ? t : null);
  }
  close() {
    var _a, _b;
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.copyTimer = null;
    (_a = this.panel) == null ? void 0 : _a.remove();
    this.panel = null;
    (_b = this.button) == null ? void 0 : _b.setAttribute("aria-expanded", "false");
  }
  /** Sayfa ?t=… ile açıldıysa video o saniyeden başlar (yalnızca ilk yüklemede). */
  applyStartParam() {
    const t = parseTimeParam(new URLSearchParams(location.search).get(this.param));
    if (t === null) return;
    this.startAt = t;
    const v = this.ctx.videoEl;
    v.addEventListener("loadedmetadata", this.seekToParam);
    v.addEventListener("canplay", this.seekToParam);
    v.addEventListener("seeked", this.confirmStart);
    if (v.readyState >= 1) this.seekToParam();
  }
  stopStart() {
    const v = this.ctx.videoEl;
    this.startAt = null;
    v.removeEventListener("loadedmetadata", this.seekToParam);
    v.removeEventListener("canplay", this.seekToParam);
    v.removeEventListener("seeked", this.confirmStart);
  }
}
registerLocaleStrings(strings);
function installShare(ctx, options) {
  return new Share(ctx, options);
}
export {
  Share,
  installShare
};
