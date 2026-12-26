/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, e as storageGet, b as storageSet, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const strings = {
  tr: {
    reactions: "Tepki ver",
    reactionsComment: "Yorum yaz…",
    reactionsSend: "Gönder",
    reactionsShowComments: "Yorumlar",
    reactionsOn: "Açık",
    reactionsOff: "Kapalı"
  },
  en: {
    reactions: "React",
    reactionsComment: "Write a comment…",
    reactionsSend: "Send",
    reactionsShowComments: "Comments",
    reactionsOn: "On",
    reactionsOff: "Off"
  }
};
const css = `/* ── Tepkiler ve zamanlı yorumlar (options.reactions) ── */
.hp-react-layer {
    position: absolute;
    inset: 0;
    /* Tepsinin (26) üstünde: açıkken basılan emoji görünür; tıklamaları engellemez. */
    z-index: 27;
    overflow: hidden;
    pointer-events: none;
}
.hp-react-float {
    position: absolute;
    right: 28px;
    bottom: 70px;
    font-size: 28px;
    line-height: 1;
    animation: hp-react-rise 2.6s ease-out forwards;
    will-change: transform, opacity;
}
@keyframes hp-react-rise {
    0% {
        transform: translate(0, 0) scale(0.6);
        opacity: 0;
    }
    12% {
        transform: translate(0, -14px) scale(1.15);
        opacity: 1;
    }
    100% {
        transform: translate(var(--hp-react-x, 0), -220px) rotate(var(--hp-react-r, 0)) scale(0.9);
        opacity: 0;
    }
}
.hp-comment {
    position: absolute;
    left: 100%;
    top: calc(10px + var(--hp-comment-lane, 0) * 30px);
    max-width: 70%;
    padding: 3px 10px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.45);
    color: #fff;
    font: 500 14px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    animation: hp-comment-scroll 8s linear forwards;
    will-change: transform;
}
.hp-comment b {
    font-weight: 700;
    opacity: 0.85;
}
@keyframes hp-comment-scroll {
    from {
        left: 100%;
        transform: translateX(0);
    }
    to {
        left: 0;
        transform: translateX(-100%);
    }
}
.hp-react-tray {
    position: absolute;
    right: 12px;
    bottom: calc(var(--hp-chrome-h, 64px) + 8px);
    z-index: 26;
    display: grid;
    gap: 8px;
    padding: 8px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 14px;
    background: var(--hp-panel-bg);
    backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    -webkit-backdrop-filter: blur(var(--hp-panel-blur)) saturate(160%);
    color: var(--hp-panel-text);
    box-shadow: var(--hp-card-shadow, 0 12px 32px -12px rgba(0, 0, 0, 0.6));
    font: 13px/1.4 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    animation: hp-redirect-fade 0.18s ease-out;
}
.hp-react-emojis {
    display: flex;
    gap: 2px;
}
.hp-react-emoji {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    padding: 0;
    border: 0;
    border-radius: 10px;
    background: transparent;
    font-size: 22px;
    cursor: pointer;
    transition: transform 0.12s ease;
}
.hp-react-emoji:hover {
    background: color-mix(in srgb, var(--hp-panel-text) 12%, transparent);
    transform: scale(1.15);
}
.hp-react-form {
    display: flex;
    gap: 6px;
}
.hp-react-form input {
    flex: 1;
    min-width: 0;
    padding: 6px 10px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 8px;
    background: color-mix(in srgb, var(--hp-panel-text) 8%, transparent);
    color: inherit;
    font: inherit;
}
.hp-react-form button {
    padding: 6px 12px;
    border: 0;
    border-radius: 8px;
    background: var(--hp-color-accent);
    color: var(--hp-color-on-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
}
.video-area[data-compact] .hp-react-emoji {
    width: 32px;
    height: 32px;
    font-size: 18px;
}
.video-area[data-compact] .hp-comment {
    font-size: 12px;
    top: calc(6px + var(--hp-comment-lane, 0) * 24px);
}
@media (prefers-reduced-motion: reduce) {
    .hp-react-float {
        animation: hp-redirect-fade 1.5s ease-out reverse forwards;
    }
    .hp-comment {
        left: 12px;
        animation: hp-redirect-fade 6s ease-out reverse forwards;
    }
}
`;
const HEART_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.2L10.6 19.9C5.4 15.2 2 12.1 2 8.4C2 5.4 4.4 3 7.4 3C9.1 3 10.8 3.8 12 5.1C13.2 3.8 14.9 3 16.6 3C19.6 3 22 5.4 22 8.4C22 12.1 18.6 15.2 13.4 19.9Z"/></svg>';
const DEFAULT_EMOJIS = ["👍", "❤️", "😂", "😮", "👏", "🔥"];
const STORE = "hp-reactions-comments";
const LANES = 4;
const MAX_STEP = 1.5;
class Reactions {
  constructor(ctx, options) {
    __publicField(this, "button", null);
    __publicField(this, "tray", null);
    __publicField(this, "layer");
    __publicField(this, "comments");
    __publicField(this, "showComments");
    __publicField(this, "lastTime", 0);
    __publicField(this, "laneFreeAt", new Array(LANES).fill(0));
    __publicField(this, "onScreen", 0);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onTime", () => {
      const t = this.ctx.videoEl.currentTime;
      const from = this.lastTime;
      this.lastTime = t;
      if (t <= from || t - from > MAX_STEP || !this.comments.length) return;
      for (const c of this.comments) {
        if (c.time > t) break;
        if (c.time > from) this.spawnComment(c);
      }
    });
    __publicField(this, "onSeek", () => {
      this.lastTime = this.ctx.videoEl.currentTime;
    });
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "reactions", css);
    this.layer = document.createElement("div");
    this.layer.className = "hp-react-layer";
    this.layer.setAttribute("part", "reactions");
    this.layer.setAttribute("aria-hidden", "true");
    ctx.overlayEl.appendChild(this.layer);
    this.comments = [...options.comments ?? []].filter((c) => c && typeof c.time === "number" && c.text).sort((a, b) => a.time - b.time);
    this.showComments = this.restore();
    if (options.button !== false) {
      const { btn } = ctx.addButton(ctx.i18n.reactions, HEART_ICON, () => this.tray ? this.closeTray() : this.openTray());
      btn.setAttribute("aria-expanded", "false");
      this.button = btn;
    }
    this.registerToggle();
    ctx.videoEl.addEventListener("timeupdate", this.onTime, { signal: this.abort.signal });
    ctx.videoEl.addEventListener("seeking", this.onSeek, { signal: this.abort.signal });
    this.lastTime = ctx.videoEl.currentTime;
  }
  refreshLabels() {
    var _a;
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-label", this.ctx.i18n.reactions);
    this.registerToggle();
    if (this.tray) {
      this.closeTray();
      this.openTray();
    }
  }
  destroy() {
    var _a;
    this.closeTray();
    (_a = this.button) == null ? void 0 : _a.remove();
    this.layer.remove();
    this.ctx.unregisterToggle("reactions-comments");
    this.abort.abort();
  }
  restore() {
    try {
      const v = storageGet(STORE);
      if (v === "0" || v === "1") return v === "1";
    } catch {
    }
    return this.options.showComments !== false;
  }
  registerToggle() {
    const t = this.ctx.i18n;
    this.ctx.registerToggle({
      key: "reactions-comments",
      label: t.reactionsShowComments,
      getValueLabel: () => this.showComments ? t.reactionsOn : t.reactionsOff,
      onToggle: () => {
        this.showComments = !this.showComments;
        if (!this.showComments) this.layer.querySelectorAll(".hp-comment").forEach((c) => c.remove());
        try {
          storageSet(STORE, this.showComments ? "1" : "0");
        } catch {
        }
      }
    });
  }
  // ── Tepsi ──
  openTray() {
    var _a, _b;
    if (this.tray) return;
    const t = this.ctx.i18n;
    const tray = document.createElement("div");
    tray.className = "hp-react-tray";
    tray.setAttribute("part", "reactions-tray");
    tray.setAttribute("role", "dialog");
    tray.setAttribute("aria-label", t.reactions);
    const row = document.createElement("div");
    row.className = "hp-react-emojis";
    for (const emoji of ((_a = this.options.emojis) == null ? void 0 : _a.length) ? this.options.emojis : DEFAULT_EMOJIS) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hp-react-emoji";
      b.textContent = emoji;
      b.setAttribute("aria-label", emoji);
      b.addEventListener("click", () => this.react(emoji));
      row.appendChild(b);
    }
    tray.appendChild(row);
    if (this.options.input) {
      const form = document.createElement("form");
      form.className = "hp-react-form";
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 140;
      input.placeholder = t.reactionsComment;
      input.setAttribute("aria-label", t.reactionsComment);
      const send = document.createElement("button");
      send.type = "submit";
      send.textContent = t.reactionsSend;
      form.append(input, send);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        const time = this.ctx.videoEl.currentTime;
        const ok = this.ctx.hostEl.dispatchEvent(
          new CustomEvent("hp:reaction", { detail: { type: "comment", text, time, local: true }, cancelable: true })
        );
        if (ok) this.spawnComment({ time, text });
      });
      tray.appendChild(form);
    }
    for (const ev of ["pointerdown", "click", "dblclick"]) tray.addEventListener(ev, (e) => e.stopPropagation());
    tray.addEventListener("keydown", (e) => {
      var _a2;
      if (e.key === "Escape") {
        this.closeTray();
        (_a2 = this.button) == null ? void 0 : _a2.focus();
      }
      e.stopPropagation();
    });
    this.ctx.overlayEl.appendChild(tray);
    this.tray = tray;
    this.ctx.holdChrome(true);
    (_b = this.button) == null ? void 0 : _b.setAttribute("aria-expanded", "true");
  }
  closeTray() {
    var _a;
    if (!this.tray) return;
    this.tray.remove();
    this.tray = null;
    this.ctx.holdChrome(false);
    (_a = this.button) == null ? void 0 : _a.setAttribute("aria-expanded", "false");
  }
  /** Bu izleyicinin tepkisi: ekranda göster + `hp:reaction` (`local: true`). */
  react(emoji) {
    this.spawnReaction(emoji);
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:reaction", { detail: { type: "reaction", emoji, time: this.ctx.videoEl.currentTime, local: true } }));
  }
  /** Uzaktan gelen tepki (ör. canlı yayında diğer izleyiciler). */
  addReaction(emoji) {
    if (typeof emoji !== "string" || !emoji) return;
    this.spawnReaction(emoji.slice(0, 8));
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:reaction", { detail: { type: "reaction", emoji, time: this.ctx.videoEl.currentTime, local: false } }));
  }
  /** Uzaktan gelen yorum — hemen akar. */
  addComment(comment) {
    if (!comment || typeof comment.text !== "string" || !comment.text.trim()) return;
    const time = this.ctx.videoEl.currentTime;
    this.spawnComment({ time, text: comment.text, author: comment.author });
    this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:reaction", { detail: { type: "comment", text: comment.text, author: comment.author, time, local: false } }));
  }
  // ── Ekrana çizim ──
  spawnReaction(emoji) {
    if (this.ctx.isAdActive()) return;
    const el = document.createElement("span");
    el.className = "hp-react-float";
    el.textContent = emoji;
    el.style.setProperty("--hp-react-x", `${Math.round((Math.random() - 0.5) * 60)}px`);
    el.style.setProperty("--hp-react-r", `${Math.round((Math.random() - 0.5) * 30)}deg`);
    this.layer.appendChild(el);
    const done = () => el.remove();
    el.addEventListener("animationend", done);
    setTimeout(done, 3200);
  }
  spawnComment(c) {
    if (!this.showComments || this.ctx.isAdActive()) return;
    const max = this.options.maxComments ?? 6;
    if (this.onScreen >= max) return;
    const now = performance.now();
    let lane = this.laneFreeAt.findIndex((free) => free <= now);
    if (lane < 0) lane = this.laneFreeAt.indexOf(Math.min(...this.laneFreeAt));
    const el = document.createElement("div");
    el.className = "hp-comment";
    el.style.setProperty("--hp-comment-lane", String(lane));
    if (c.author) {
      const a = document.createElement("b");
      a.textContent = `${c.author}: `;
      el.appendChild(a);
    }
    el.appendChild(document.createTextNode(c.text.slice(0, 200)));
    this.layer.appendChild(el);
    this.onScreen++;
    const width = el.offsetWidth || 200;
    const area = this.ctx.overlayEl.clientWidth || 640;
    const seconds = Math.min(14, Math.max(6, (area + width) / 110));
    el.style.animationDuration = `${seconds}s`;
    this.laneFreeAt[lane] = now + width / (area + width) * seconds * 1e3 + 400;
    const done = () => {
      if (!el.isConnected) return;
      el.remove();
      this.onScreen--;
    };
    el.addEventListener("animationend", done);
    setTimeout(done, seconds * 1e3 + 500);
  }
}
registerLocaleStrings(strings);
function installReactions(ctx, options) {
  return new Reactions(ctx, options);
}
export {
  Reactions,
  installReactions
};
