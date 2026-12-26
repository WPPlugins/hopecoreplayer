/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { a as adoptStyle, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
import { s as showToast } from "./toast-DF7JAJ3i.js";
const css = `/* Anlık görüntü: dosya adı penceresi. */
.hp-snapshot {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 60;
    transform: translate(-50%, -50%);
    width: min(340px, calc(100% - 24px));
    max-height: calc(100% - 24px);
    overflow: auto;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 14px;
    border-radius: 12px;
    background: var(--hp-panel-bg, rgba(10, 10, 14, 0.85));
    border: 1px solid var(--hp-panel-border, rgba(255, 255, 255, 0.1));
    backdrop-filter: blur(var(--hp-panel-blur, 20px));
    -webkit-backdrop-filter: blur(var(--hp-panel-blur, 20px));
    color: var(--hp-panel-text, #fff);
    font-size: 13px;
    box-shadow: var(--hp-card-shadow, 0 12px 36px rgba(0, 0, 0, 0.4));
}
.hp-snapshot-preview {
    width: 100%;
    border-radius: 8px;
    display: block;
}
.hp-snapshot-label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-weight: 500;
}
.hp-snapshot-field {
    display: flex;
    align-items: center;
    border-radius: 8px;
    border: 1px solid color-mix(in srgb, currentColor 25%, transparent);
    background: color-mix(in srgb, currentColor 6%, transparent);
    padding: 0 10px;
}
.hp-snapshot-field:focus-within {
    border-color: currentColor;
}
.hp-snapshot-field input {
    flex: 1;
    min-width: 0;
    padding: 8px 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
}
.hp-snapshot-field span,
.hp-snapshot-size {
    color: var(--hp-panel-text-muted, #a3a3a3);
    font-variant-numeric: tabular-nums;
}
.hp-snapshot-size {
    font-size: 12px;
}
.hp-snapshot-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
}
.hp-snapshot-actions button {
    padding: 7px 14px;
    border-radius: 999px;
    border: 0;
    background: color-mix(in srgb, currentColor 12%, transparent);
    color: inherit;
    font: inherit;
    cursor: pointer;
}
/* Marka rengi: --hp-color-accent / --hp-color-on-accent. */
.hp-snapshot-actions .hp-snapshot-save {
    background: var(--hp-color-accent, #fff);
    color: var(--hp-color-on-accent, #111);
    font-weight: 600;
}
.hp-snapshot button:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
}
`;
registerLocaleStrings({
  tr: { snapshot: "Anlık görüntü", snapshotName: "Dosya adı", snapshotSave: "İndir", snapshotCancel: "Vazgeç", snapshotFailed: "Bu videodan görüntü alınamıyor" },
  en: { snapshot: "Snapshot", snapshotName: "File name", snapshotSave: "Download", snapshotCancel: "Cancel", snapshotFailed: "A snapshot cannot be taken from this video" }
});
const CAMERA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 8h3l1.6-2.4h6.8L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const BAD = /[\\/:*?"<>|\u0000-\u001f]+/g;
const clean = (name) => name.replace(BAD, "-").replace(/\s+/g, " ").trim().slice(0, 120);
function defaultName(src, t) {
  let base = "video";
  try {
    const last = new URL(src, location.href).pathname.split("/").pop() ?? "";
    base = decodeURIComponent(last).replace(/\.[a-z0-9]+$/i, "") || base;
  } catch {
  }
  const s = Math.floor(t);
  const hh = Math.floor(s / 3600);
  const mm = String(Math.floor(s % 3600 / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return clean(`${base}-${hh ? `${hh}h` : ""}${mm}m${ss}s`);
}
class Snapshot {
  constructor(ctx, options) {
    __publicField(this, "button");
    __publicField(this, "dialog", null);
    this.ctx = ctx;
    this.options = options;
    adoptStyle(ctx.overlayEl, "snapshot", css);
    this.button = ctx.addButton(ctx.i18n.snapshot, CAMERA_ICON, () => this.take()).btn;
    this.button.setAttribute("part", "snapshot-button");
  }
  setOptions(o) {
    this.options = o;
  }
  /** Kareyi yakalar; dosya adı sorulacaksa pencere açar, yoksa hemen indirir. */
  take() {
    const v = this.ctx.videoEl;
    const canvas = document.createElement("canvas");
    try {
      if (v.mediaKeys || !v.videoWidth) throw new Error("no frame");
      canvas.width = v.videoWidth;
      canvas.height = v.videoHeight;
      const g = canvas.getContext("2d");
      if (!g) throw new Error("no canvas");
      g.drawImage(v, 0, 0, canvas.width, canvas.height);
      g.getImageData(0, 0, 1, 1);
    } catch {
      showToast(this.ctx.overlayEl, this.ctx.i18n.snapshotFailed, 3e3);
      return;
    }
    const name = clean(this.options.fileName ?? "") || defaultName(v.currentSrc, v.currentTime);
    if (this.options.askName === false) this.save(canvas, name);
    else this.ask(canvas, name);
  }
  get ext() {
    return this.options.format === "jpeg" ? "jpg" : "png";
  }
  save(canvas, name) {
    const jpeg = this.options.format === "jpeg";
    const q = typeof this.options.quality === "number" ? Math.min(1, Math.max(0.1, this.options.quality)) : 0.95;
    canvas.toBlob(
      (blob) => {
        if (!blob) return showToast(this.ctx.overlayEl, this.ctx.i18n.snapshotFailed, 3e3);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${clean(name) || "snapshot"}.${this.ext}`;
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1e4);
        this.ctx.hostEl.dispatchEvent(new CustomEvent("hp:snapshot", { detail: { name: a.download, width: canvas.width, height: canvas.height, time: this.ctx.videoEl.currentTime } }));
      },
      jpeg ? "image/jpeg" : "image/png",
      jpeg ? q : void 0
    );
  }
  ask(canvas, name) {
    var _a;
    this.close();
    const t = this.ctx.i18n;
    const box = document.createElement("div");
    box.className = "hp-snapshot";
    box.setAttribute("part", "snapshot-dialog");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", t.snapshot);
    const preview = document.createElement("img");
    preview.className = "hp-snapshot-preview";
    preview.alt = "";
    const thumb = document.createElement("canvas");
    const tw = 320;
    thumb.width = tw;
    thumb.height = Math.round(tw * canvas.height / canvas.width);
    (_a = thumb.getContext("2d")) == null ? void 0 : _a.drawImage(canvas, 0, 0, thumb.width, thumb.height);
    preview.src = thumb.toDataURL("image/jpeg", 0.8);
    const label = document.createElement("label");
    label.className = "hp-snapshot-label";
    label.textContent = t.snapshotName;
    const field = document.createElement("div");
    field.className = "hp-snapshot-field";
    const input = document.createElement("input");
    input.type = "text";
    input.value = name;
    input.spellcheck = false;
    input.setAttribute("aria-label", t.snapshotName);
    const ext = document.createElement("span");
    ext.textContent = `.${this.ext}`;
    field.append(input, ext);
    label.appendChild(field);
    const size = document.createElement("div");
    size.className = "hp-snapshot-size";
    size.textContent = `${canvas.width} × ${canvas.height}`;
    const actions = document.createElement("div");
    actions.className = "hp-snapshot-actions";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = t.snapshotCancel;
    cancel.addEventListener("click", () => this.close());
    const save = document.createElement("button");
    save.type = "button";
    save.className = "hp-snapshot-save";
    save.textContent = t.snapshotSave;
    save.addEventListener("click", () => {
      this.save(canvas, input.value);
      this.close();
    });
    actions.append(cancel, save);
    box.append(preview, label, size, actions);
    box.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Escape") this.close();
      else if (e.key === "Enter" && e.target === input) save.click();
    });
    for (const type of ["click", "dblclick", "pointerdown", "pointerup"]) box.addEventListener(type, (e) => e.stopPropagation());
    this.ctx.overlayEl.appendChild(box);
    this.dialog = box;
    input.focus();
    input.select();
  }
  close() {
    var _a;
    (_a = this.dialog) == null ? void 0 : _a.remove();
    this.dialog = null;
  }
  refreshLabels() {
    this.button.setAttribute("aria-label", this.ctx.i18n.snapshot);
  }
  destroy() {
    this.close();
    this.button.remove();
  }
}
function installSnapshot(ctx, options) {
  return new Snapshot(ctx, options);
}
export {
  Snapshot,
  installSnapshot
};
