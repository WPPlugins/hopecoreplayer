/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
const css = `/* ── Hata ayıklama penceresi (plugins/debug, options.debug): tüm player alanını kaplar, liste kendi içinde kayar,
   uzun satırlar (URL'ler) kırılır — yatay taşma yok. Kontrollerin (20) ve istatistik panelinin (28) üstünde.
   Okunmak için var: temadan bağımsız koyu, neredeyse opak zemin (açık cam temada arkadaki video yazıya karışıyordu). */
.hp-debug {
    --hp-panel-text: #f1f1f4;
    --hp-panel-text-muted: rgba(241, 241, 244, 0.62);
    --hp-panel-border: rgba(255, 255, 255, 0.12);
    background: rgba(14, 14, 18, 0.95);
    text-shadow: none;
    inset: 8px;
    z-index: 30;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    font-size: 12px;
    line-height: 1.45;
}
.hp-debug:focus {
    outline: none;
}
.hp-debug-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 8px 8px 12px;
    border-bottom: 1px solid var(--hp-panel-border);
    flex-shrink: 0;
}
.hp-debug-title {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
}
.hp-debug-count {
    padding: 1px 7px;
    border-radius: 9999px;
    background: rgba(248, 113, 113, 0.22);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
}
.hp-debug-count:empty {
    display: none;
}
.hp-debug-actions {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
}
.hp-debug-btn {
    padding: 4px 10px;
    border: 1px solid var(--hp-panel-border);
    border-radius: 9999px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;
}
.hp-debug-btn:hover:not(:disabled) {
    background: color-mix(in srgb, var(--hp-panel-text) 12%, transparent);
}
.hp-debug-btn:disabled {
    opacity: 0.45;
    cursor: default;
}
.hp-debug-list {
    flex: 1;
    min-height: 0;
    margin: 0;
    padding: 6px 12px 10px;
    list-style: none;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
}
.hp-debug-row {
    padding: 8px 0 8px 10px;
    border-left: 2px solid color-mix(in srgb, var(--hp-panel-text) 25%, transparent);
    min-width: 0;
}
.hp-debug-row + .hp-debug-row {
    margin-top: 6px;
}
.hp-debug-row[data-fatal] {
    border-left-color: #f87171;
}
.hp-debug-row-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
}
.hp-debug-time {
    color: var(--hp-panel-text-muted);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-variant-numeric: tabular-nums;
}
.hp-debug-source,
.hp-debug-fatal {
    padding: 1px 7px;
    border-radius: 9999px;
    font-size: 10.5px;
    font-weight: 600;
    background: color-mix(in srgb, var(--hp-panel-text) 12%, transparent);
}
.hp-debug-source[data-source='ads'] {
    background: rgba(245, 196, 81, 0.24);
}
.hp-debug-source[data-source='stream'],
.hp-debug-source[data-source='media'] {
    background: rgba(96, 165, 250, 0.24);
}
.hp-debug-fatal {
    background: rgba(248, 113, 113, 0.28);
}
.hp-debug-message {
    font-weight: 600;
    overflow-wrap: anywhere;
}
.hp-debug-repeat {
    color: var(--hp-panel-text-muted);
    font-weight: 500;
}
.hp-debug-details {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    gap: 1px 10px;
    margin: 4px 0 0;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 11px;
}
.hp-debug-details dt {
    color: var(--hp-panel-text-muted);
}
.hp-debug-details dd {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
}
.hp-debug-empty {
    margin: auto;
    padding: 16px;
    color: var(--hp-panel-text-muted);
}
.hp-debug-empty[hidden] {
    display: none;
}
`;
const CLOSE_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
class DebugPanel {
  constructor(ctx) {
    __publicField(this, "el");
    __publicField(this, "titleEl");
    __publicField(this, "countEl");
    __publicField(this, "copyBtn");
    __publicField(this, "clearBtn");
    __publicField(this, "closeBtn");
    __publicField(this, "list");
    __publicField(this, "emptyEl");
    __publicField(this, "copiedTimer", null);
    this.ctx = ctx;
    this.el = document.createElement("div");
    this.el.className = "hp-debug";
    this.el.setAttribute("part", "debug-panel");
    this.el.setAttribute("role", "dialog");
    this.el.tabIndex = -1;
    const header = document.createElement("div");
    header.className = "hp-debug-header";
    const title = document.createElement("div");
    title.className = "hp-debug-title";
    this.titleEl = document.createElement("span");
    this.countEl = document.createElement("span");
    this.countEl.className = "hp-debug-count";
    title.append(this.titleEl, this.countEl);
    const actions = document.createElement("div");
    actions.className = "hp-debug-actions";
    this.copyBtn = this.button("hp-debug-btn", () => void this.copy());
    this.clearBtn = this.button("hp-debug-btn", () => this.ctx.log.clear());
    this.closeBtn = this.button("hp-stats-close", () => this.hide());
    this.closeBtn.innerHTML = CLOSE_ICON;
    actions.append(this.copyBtn, this.clearBtn, this.closeBtn);
    header.append(title, actions);
    this.list = document.createElement("ol");
    this.list.className = "hp-debug-list";
    this.emptyEl = document.createElement("p");
    this.emptyEl.className = "hp-debug-empty";
    this.el.append(header, this.list, this.emptyEl);
    this.el.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.el.addEventListener("click", (e) => e.stopPropagation());
    this.el.addEventListener("dblclick", (e) => e.stopPropagation());
    this.el.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.hide();
      e.stopPropagation();
    });
    this.refreshLabels();
  }
  get isVisible() {
    return this.el.isConnected;
  }
  show() {
    adoptStyle(this.ctx.containerEl, "debug", css);
    if (!this.isVisible) this.ctx.containerEl.appendChild(this.el);
    this.ctx.log.onChange = () => this.render();
    this.render();
    this.el.focus({ preventScroll: true });
  }
  hide() {
    if (this.ctx.log.onChange) this.ctx.log.onChange = null;
    this.el.remove();
  }
  refreshLabels() {
    const t = this.ctx.i18n;
    this.titleEl.textContent = t.debugTitle;
    this.copyBtn.textContent = t.debugCopy;
    this.clearBtn.textContent = t.debugClear;
    this.closeBtn.setAttribute("aria-label", t.debugClose);
    this.emptyEl.textContent = t.debugEmpty;
    if (this.isVisible) this.render();
  }
  destroy() {
    if (this.copiedTimer) clearTimeout(this.copiedTimer);
    this.hide();
  }
  button(className, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = className;
    btn.addEventListener("click", onClick);
    return btn;
  }
  sourceLabel(source) {
    const t = this.ctx.i18n;
    return { media: t.debugSourceMedia, stream: t.debugSourceStream, ads: t.debugSourceAds, subtitles: t.debugSourceSubtitles, player: t.debugSourcePlayer }[source];
  }
  render() {
    const entries = this.ctx.log.entries;
    this.countEl.textContent = entries.length ? String(entries.length) : "";
    this.emptyEl.hidden = entries.length > 0;
    this.clearBtn.disabled = entries.length === 0;
    this.copyBtn.disabled = entries.length === 0;
    this.list.replaceChildren(...[...entries].reverse().map((e) => this.row(e)));
  }
  row(entry) {
    const li = document.createElement("li");
    li.className = "hp-debug-row";
    if (entry.fatal) li.setAttribute("data-fatal", "");
    const head = document.createElement("div");
    head.className = "hp-debug-row-head";
    const time = document.createElement("time");
    time.className = "hp-debug-time";
    const d = new Date(entry.time);
    time.textContent = `${d.toLocaleTimeString([], { hour12: false })}.${String(d.getMilliseconds()).padStart(3, "0")}`;
    const source = document.createElement("span");
    source.className = "hp-debug-source";
    source.setAttribute("data-source", entry.source);
    source.textContent = this.sourceLabel(entry.source);
    head.append(time, source);
    if (entry.fatal) {
      const fatal = document.createElement("span");
      fatal.className = "hp-debug-fatal";
      fatal.textContent = this.ctx.i18n.debugFatal;
      head.appendChild(fatal);
    }
    const message = document.createElement("div");
    message.className = "hp-debug-message";
    message.textContent = entry.message;
    if (entry.count && entry.count > 1) {
      const repeat = document.createElement("span");
      repeat.className = "hp-debug-repeat";
      repeat.textContent = ` ×${entry.count}`;
      message.appendChild(repeat);
    }
    li.append(head, message);
    const details = Object.entries(entry.details ?? {}).filter(([, v]) => v !== void 0 && v !== "");
    if (details.length) {
      const dl = document.createElement("dl");
      dl.className = "hp-debug-details";
      for (const [k, v] of details) {
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = String(v);
        dl.append(dt, dd);
      }
      li.appendChild(dl);
    }
    return li;
  }
  async copy() {
    const text = `HopeCorePlayer ${this.ctx.version} · ${navigator.userAgent}
${this.ctx.log.toText()}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    this.copyBtn.textContent = this.ctx.i18n.debugCopied;
    if (this.copiedTimer) clearTimeout(this.copiedTimer);
    this.copiedTimer = setTimeout(() => {
      this.copiedTimer = null;
      this.copyBtn.textContent = this.ctx.i18n.debugCopy;
    }, 1500);
  }
}
function installDebugPanel(ctx) {
  return new DebugPanel(ctx);
}
export {
  DebugPanel,
  installDebugPanel
};
