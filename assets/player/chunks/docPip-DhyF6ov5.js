/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, j as copyAdoptedStyles, c as createIcon, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const strings = {
  tr: {
    pipPlaying: "Resim içinde resim penceresinde oynatılıyor",
    pipBack: "Buraya geri al"
  },
  en: {
    pipPlaying: "Playing in picture-in-picture",
    pipBack: "Bring it back"
  }
};
const css = `/* ── Document Picture-in-Picture (options.documentPip): pencerede tam alan; sayfada yer tutucu ── */
:host(.hp-docpip) {
    display: block;
    width: 100%;
    height: 100%;
}
:host(.hp-docpip) .hp-root {
    height: 100%;
}
:host(.hp-docpip) .video-area {
    width: 100%;
    height: 100%;
    aspect-ratio: auto;
    border-radius: 0;
    background: #000;
}
.hp-docpip-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 100%;
    box-sizing: border-box;
    padding: 16px;
    border-radius: var(--hp-radius);
    background: #0b0b0f;
    color: #fff;
    font: 500 14px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    text-align: center;
}
.hp-docpip-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 16px;
    border: 0;
    border-radius: 999px;
    background: var(--hp-card-control-bg, rgba(255, 255, 255, 0.14));
    color: var(--hp-card-text, #fff);
    font: 600 13px/1 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    cursor: pointer;
}
.hp-docpip-btn:hover {
    background: var(--hp-card-control-bg-hover, rgba(255, 255, 255, 0.24));
}
.hp-docpip-btn:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
`;
function documentPipApi() {
  return window.documentPictureInPicture ?? null;
}
class DocumentPip {
  constructor(ctx) {
    __publicField(this, "win", null);
    __publicField(this, "placeholder", null);
    __publicField(this, "pipRoot", null);
    __publicField(this, "restore", () => {
      const placeholder = this.placeholder;
      if (!placeholder) return;
      const { videoArea } = this.ctx;
      videoArea.removeAttribute("data-docpip");
      if (this.pipRoot) copyAdoptedStyles(this.pipRoot, this.ctx.hostEl.shadowRoot);
      this.pipRoot = null;
      placeholder.replaceWith(videoArea);
      this.placeholder = null;
      this.win = null;
      this.ctx.onChange(false, null);
    });
    this.ctx = ctx;
    adoptStyle(ctx.rootEl, "doc-pip", css);
  }
  get active() {
    return this.win !== null;
  }
  async open(options) {
    const api = documentPipApi();
    if (!api || this.win) return false;
    const rect = this.ctx.videoArea.getBoundingClientRect();
    const ratio = rect.width > 0 && rect.height > 0 ? rect.height / rect.width : 9 / 16;
    const width = Math.round(options.width ?? Math.min(Math.max(rect.width, 320), 640));
    const height = Math.round(options.height ?? width * ratio);
    const win = await api.requestWindow({ width, height });
    this.mount(win);
    return true;
  }
  close() {
    var _a;
    (_a = this.win) == null ? void 0 : _a.close();
  }
  destroy() {
    if (this.win) {
      const win = this.win;
      this.restore();
      win.close();
    }
  }
  mount(win) {
    const doc = win.document;
    const { hostEl, videoArea, rootEl } = this.ctx;
    doc.title = document.title;
    const base = doc.createElement("style");
    base.textContent = "html,body{margin:0;height:100%;background:#000;overflow:hidden}";
    doc.head.appendChild(base);
    const iconFont = document.getElementById("hope-player-icon-font");
    if (iconFont) doc.head.appendChild(iconFont.cloneNode(true));
    const host = doc.createElement("div");
    host.className = "hp-docpip";
    for (const { name, value } of Array.from(hostEl.attributes)) if (name.startsWith("data-")) host.setAttribute(name, value);
    const computed = getComputedStyle(hostEl);
    for (let i = 0; i < computed.length; i++) {
      const prop = computed[i];
      if (prop.startsWith("--hp-")) host.style.setProperty(prop, computed.getPropertyValue(prop));
    }
    host.style.fontFamily = computed.fontFamily;
    const shadow = host.attachShadow({ mode: "open" });
    const style = doc.createElement("style");
    style.textContent = this.ctx.css;
    const wrap = doc.createElement("div");
    wrap.className = "hp-root";
    shadow.append(style, wrap);
    copyAdoptedStyles(hostEl.shadowRoot, shadow);
    this.pipRoot = shadow;
    doc.body.appendChild(host);
    const placeholder = document.createElement("div");
    placeholder.className = "hp-docpip-placeholder";
    placeholder.setAttribute("part", "pip-placeholder");
    const text = document.createElement("span");
    text.textContent = this.ctx.i18n.pipPlaying;
    const back = document.createElement("button");
    back.type = "button";
    back.className = "hp-docpip-btn";
    back.append(createIcon("pip"), document.createTextNode(this.ctx.i18n.pipBack));
    back.addEventListener("click", () => this.close());
    placeholder.append(text, back);
    placeholder.style.aspectRatio = `${Math.max(1, videoArea.offsetWidth)} / ${Math.max(1, videoArea.offsetHeight)}`;
    rootEl.insertBefore(placeholder, videoArea);
    wrap.appendChild(videoArea);
    videoArea.setAttribute("data-docpip", "");
    this.placeholder = placeholder;
    this.win = win;
    doc.addEventListener("keydown", (e) => {
      if (e.defaultPrevented) return;
      const t = e.composedPath()[0];
      if (t instanceof Element && t.closest("input, textarea, select")) return;
      if ((e.key === " " || e.key === "Enter") && t instanceof Element && t.closest("button")) return;
      if (this.ctx.forwardKey(e)) e.preventDefault();
    });
    win.addEventListener("pagehide", this.restore, { once: true });
    this.ctx.onChange(true, win);
  }
}
registerLocaleStrings(strings);
function installDocumentPip(ctx) {
  return new DocumentPip(ctx);
}
export {
  DocumentPip,
  installDocumentPip
};
