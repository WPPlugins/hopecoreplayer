/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { n as cueRegion, a as adoptStyle } from "./player-Fg5MUbEH.js";
const css = `/* ── WebVTT çizimi (ayrı parça): konumlu cue'lar, bölgeler, dosyanın STYLE'ı, kullanıcı tercihinin önceliği ── */
.hp-cue-box,
.hp-cue-region {
    position: absolute;
    font-family: var(--hp-caption-font-family, inherit);
    font-size: calc(var(--hp-caption-font-size) * var(--hp-caption-size-multiplier, 1));
    line-height: 1.4;
    color: var(--hp-caption-text);
    white-space: pre-line;
    pointer-events: none;
}
.hp-cue-region {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    overflow: hidden;
}
.hp-cue-region[data-scroll='up'] > .hp-cue-line:last-child {
    animation: hp-cue-scroll 0.35s ease-out;
}
@keyframes hp-cue-scroll {
    from {
        transform: translateY(100%);
    }
}
.hp-cue {
    font-size: calc(1em * var(--hp-cue-scale, 1));
}
/* Zemin metnin kendisinde (satır satır), kutu saydam. */
:is(.hp-cue-box, .hp-cue-region) .hp-cue {
    background: var(--hp-caption-bg);
}
:is(.hp-cue-box, .hp-cue-region) .hp-cue,
.hp-caption-layer[data-cue-bg]:not([data-user-bg]) .hp-caption-bubble .hp-cue {
    padding: 0.1em 0.35em;
    border-radius: var(--hp-caption-radius);
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
}
/* Dosya kendi zeminini veriyorsa balonun zemini kalkar (kullanıcı menüden seçmediyse). */
.hp-caption-layer[data-cue-bg]:not([data-user-bg]) .hp-caption-bubble {
    background: transparent;
    padding: 0;
}
/* Ayarlar menüsündeki kullanıcı seçimi dosyanın stilinin önüne geçer (erişilebilirlik). */
.hp-caption-layer[data-user-text] :is(.hp-cue, .hp-cue *) {
    color: var(--hp-caption-text) !important;
}
.hp-caption-layer[data-user-bg] :is(.hp-cue-box, .hp-cue-region) .hp-cue {
    background-color: var(--hp-caption-bg) !important;
}
.hp-caption-layer[data-user-bg] .hp-caption-bubble .hp-cue {
    background-color: transparent !important;
}
@media (prefers-reduced-motion: reduce) {
    .hp-cue-region[data-scroll='up'] > .hp-cue-line:last-child {
        animation: none;
    }
}
`;
const ALLOWED = /^(color|opacity|visibility|text-decoration(-[a-z]+)?|text-shadow|background-color|outline(-[a-z]+)?|font(-[a-z]+)?|line-height|white-space|text-combine-upright|ruby-position|letter-spacing|text-transform)$/;
function mapInner(sel) {
  if (/[{}<>@\\]/.test(sel)) return null;
  return sel.replace(/:past\b/g, ".hp-past").replace(/:future\b/g, ".hp-future").replace(/\[voice(?=[\]=~|^$*])/g, "[data-voice").replace(/(^|[\s>+~(,])v(?=[.[:#\s>+~),]|$)/g, "$1[data-voice]").replace(/(^|[\s>+~(,])lang(?=[.[:#\s>+~),]|$)/g, "$1[lang]").replace(/(^|[\s>+~(,])c(?=[.[:#\s>+~),]|$)/g, "$1span");
}
function mapSelector(sel, scope) {
  const s = sel.trim();
  if (s === "::cue") return { selector: `${scope} .hp-cue`, root: true };
  const m = /^::cue\((.+)\)$/.exec(s);
  if (!m) return null;
  const inner = m[1].trim();
  const id = /^#([^\s.[:]+)$/.exec(inner);
  if (id) return { selector: `${scope} .hp-cue[data-cue-id="${id[1].replace(/["\\]/g, "")}"]`, root: true };
  const mapped = mapInner(inner);
  return mapped ? { selector: `${scope} .hp-cue :is(${mapped})`, root: false } : null;
}
function splitSelectors(text) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const ch of text) {
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
function splitRules(css2) {
  const out = [];
  const s = css2.replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0;
  while (i < s.length) {
    const open = s.indexOf("{", i);
    if (open < 0) break;
    let depth = 1;
    let j = open + 1;
    for (; j < s.length && depth; j++) {
      if (s[j] === "{") depth++;
      else if (s[j] === "}") depth--;
    }
    const selector = s.slice(i, open).replace(/[;}]/g, "").trim();
    const body = s.slice(open + 1, j - 1);
    if (selector && !selector.startsWith("@") && !body.includes("{")) out.push({ selector, body });
    i = j;
  }
  return out;
}
function validSelector(sel, probe) {
  try {
    probe.matches(sel);
    return true;
  } catch {
    return false;
  }
}
function compileCueStyles(blocks, scope) {
  const empty = { css: "", rootBackground: false };
  if (!blocks.length || typeof document === "undefined") return empty;
  const probe = document.createElement("span");
  let css2 = "";
  let rootBackground = false;
  for (const rule of splitRules(blocks.join("\n"))) {
    const targets = splitSelectors(rule.selector).map((s) => mapSelector(s, scope));
    if (!targets.length || targets.some((t) => !t || !validSelector(t.selector, probe))) continue;
    const isRoot = targets.every((t) => t.root);
    probe.removeAttribute("style");
    probe.style.cssText = rule.body;
    const decls = [];
    for (const prop of Array.from(probe.style)) {
      if (!ALLOWED.test(prop)) continue;
      const value = probe.style.getPropertyValue(prop).trim();
      if (!value || /url\(|image\(|expression|javascript:|attr\(/i.test(value)) continue;
      if (prop === "font-size") {
        const px = /^(\d+(?:\.\d+)?)px$/.exec(value);
        if (isRoot) {
          if (px) decls.push(`--hp-cue-scale: ${(parseFloat(px[1]) / 16).toFixed(3)}`);
          else if (/^[\d.]+(em|%)$/.test(value)) decls.push(`--hp-cue-scale: ${value.endsWith("%") ? parseFloat(value) / 100 : parseFloat(value)}`);
          continue;
        }
        decls.push(`font-size: ${px ? `${(parseFloat(px[1]) / 16).toFixed(3)}em` : value}`);
        continue;
      }
      if (isRoot && prop === "background-color") rootBackground = true;
      decls.push(`${prop}: ${value}`);
    }
    if (decls.length) css2 += `${targets.map((t) => t.selector).join(", ")} { ${decls.join("; ")}; }
`;
  }
  return { css: css2, rootBackground };
}
const ENTITIES = { amp: "&", lt: "<", gt: ">", nbsp: " ", lrm: "‎", rlm: "‏", quot: '"', apos: "'" };
const decode = (s) => s.replace(/&(amp|lt|gt|nbsp|lrm|rlm|quot|apos);/g, (_, n) => ENTITIES[n]);
const TS = /^(?:(\d+):)?(\d{2}):(\d{2})\.(\d{3})$/;
const toSec = (m) => Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1e3;
function cueToFragment(text) {
  const fragment = document.createDocumentFragment();
  const stack = [{ el: fragment, tag: "" }];
  const top = () => stack[stack.length - 1].el;
  let timed = false;
  const re = /<([^>]*)>|([^<]+)/g;
  let m;
  while (m = re.exec(text)) {
    if (m[2] !== void 0) {
      top().appendChild(document.createTextNode(decode(m[2])));
      continue;
    }
    const raw = m[1].trim();
    if (raw.startsWith("/")) {
      const tag2 = raw.slice(1).split(".")[0].trim();
      const i = stack.map((s) => s.tag).lastIndexOf(tag2);
      if (i > 0) stack.length = i;
      continue;
    }
    const ts = TS.exec(raw);
    if (ts) {
      const span = document.createElement("span");
      span.className = "hp-ts";
      span.dataset.t = String(toSec(ts));
      top().appendChild(span);
      stack.push({ el: span, tag: "ts" });
      timed = true;
      continue;
    }
    const sp = raw.search(/\s/);
    const head = sp < 0 ? raw : raw.slice(0, sp);
    const annotation = sp < 0 ? "" : decode(raw.slice(sp + 1).trim());
    const [tag, ...classes] = head.split(".");
    let el;
    switch (tag) {
      case "b":
      case "i":
      case "u":
      case "ruby":
      case "rt":
        el = document.createElement(tag);
        break;
      case "c":
        el = document.createElement("span");
        break;
      case "v":
        el = document.createElement("span");
        el.dataset.voice = annotation;
        if (annotation) el.title = annotation;
        break;
      case "lang":
        el = document.createElement("span");
        if (annotation) el.lang = annotation;
        break;
      default:
        continue;
    }
    for (const c of classes) if (/^[\w-]+$/.test(c)) el.classList.add(c);
    top().appendChild(el);
    stack.push({ el, tag });
  }
  return { fragment, timed };
}
function markTimed(root, now) {
  for (const el of Array.from(root.querySelectorAll(".hp-ts"))) {
    const past = Number(el.dataset.t) <= now;
    el.classList.toggle("hp-past", past);
    el.classList.toggle("hp-future", !past);
  }
}
const LINE_HEIGHT = 1.4;
function installCueStyles(layer) {
  adoptStyle(layer, "cue-layout", css);
}
function isPositioned(cue) {
  return cue.line !== "auto" || cue.position !== "auto" || cue.size !== 100 || !!cue.vertical || cue.align !== "center" && cue.align !== "middle";
}
function textAlign(align) {
  return align === "start" || align === "left" ? "left" : align === "end" || align === "right" ? "right" : "center";
}
function alignOffset(align, size) {
  return align === "center" ? size / 2 : align === "end" ? size : 0;
}
function inlineBox(cue) {
  const a = cue.align;
  let pa = cue.positionAlign ?? "auto";
  if (pa === "auto") pa = a === "left" || a === "start" ? "line-left" : a === "right" || a === "end" ? "line-right" : "center";
  const pos = cue.position === "auto" ? pa === "line-left" ? 0 : pa === "line-right" ? 100 : 50 : Number(cue.position);
  const max = pa === "line-left" ? 100 - pos : pa === "line-right" ? pos : Math.min(pos, 100 - pos) * 2;
  const size = Math.max(0, Math.min(Number(cue.size) || 100, max));
  const start = pa === "line-left" ? pos : pa === "line-right" ? pos - size : pos - size / 2;
  return { start, size };
}
function cueEl(cue) {
  const el = document.createElement("span");
  el.className = "hp-cue";
  if (cue.id) el.dataset.cueId = cue.id;
  const { fragment, timed } = cueToFragment(cue.text ?? "");
  el.appendChild(fragment);
  return { el, timed };
}
function buildCues(cues, layer, bubble) {
  const boxes = [];
  const regionEls = /* @__PURE__ */ new Map();
  let inBubble = 0;
  let timed = false;
  for (const cue of cues) {
    const region = cueRegion(cue);
    const { el, timed: t } = cueEl(cue);
    timed || (timed = t);
    if (region) {
      let box = regionEls.get(region);
      if (!box) {
        box = document.createElement("div");
        box.className = "hp-cue-region";
        if (region.scroll) box.dataset.scroll = region.scroll;
        regionEls.set(region, box);
        layer.appendChild(box);
        boxes.push({ el: box, cue, region });
      }
      const line = document.createElement("div");
      line.className = "hp-cue-line";
      line.style.textAlign = textAlign(cue.align);
      line.appendChild(el);
      box.appendChild(line);
    } else if (isPositioned(cue)) {
      const box = document.createElement("div");
      box.className = "hp-cue-box";
      box.appendChild(el);
      layer.appendChild(box);
      boxes.push({ el: box, cue, region: null });
    } else {
      if (inBubble++ > 0) bubble.appendChild(document.createElement("br"));
      bubble.appendChild(el);
    }
  }
  return { boxes, inBubble, timed };
}
function layoutBoxes(boxes, r, maxBottom) {
  if (!boxes.length || !r.width || !r.height) return;
  const fontPx = parseFloat(getComputedStyle(boxes[0].el).fontSize) || 16;
  const lineH = fontPx * LINE_HEIGHT;
  const minTop = 4;
  let autoStack = 0;
  for (const { el, cue, region } of boxes) {
    if (region) {
      const w = region.width / 100 * r.width;
      const h2 = region.lines * lineH;
      el.style.width = `${w}px`;
      el.style.height = `${h2}px`;
      const left = r.left + region.viewportAnchorX / 100 * r.width - region.regionAnchorX / 100 * w;
      const top2 = r.top + region.viewportAnchorY / 100 * r.height - region.regionAnchorY / 100 * h2;
      el.style.left = `${left}px`;
      el.style.top = `${Math.min(Math.max(minTop, top2), maxBottom - h2)}px`;
      continue;
    }
    const vertical = cue.vertical === "rl" || cue.vertical === "lr";
    el.style.writingMode = vertical ? cue.vertical === "rl" ? "vertical-rl" : "vertical-lr" : "";
    el.style.textAlign = textAlign(cue.align);
    const { start, size } = inlineBox(cue);
    if (vertical) {
      el.style.height = `${size / 100 * r.height}px`;
      el.style.width = "";
      el.style.top = `${r.top + start / 100 * r.height}px`;
      const w = el.offsetWidth;
      let x;
      if (cue.line === "auto") x = cue.vertical === "rl" ? r.left + r.width - w - 8 : r.left + 8;
      else if (!cue.snapToLines) x = r.left + Number(cue.line) / 100 * r.width - alignOffset(cue.lineAlign, w);
      else {
        const n = Number(cue.line);
        const rl = cue.vertical === "rl";
        x = n >= 0 ? rl ? r.left + r.width - (n + 1) * lineH : r.left + n * lineH : rl ? r.left - (n + 1) * lineH : r.left + r.width + n * lineH;
      }
      el.style.left = `${Math.min(Math.max(r.left, x), r.left + r.width - w)}px`;
      continue;
    }
    el.style.width = `${size / 100 * r.width}px`;
    el.style.height = "";
    el.style.left = `${r.left + start / 100 * r.width}px`;
    const h = el.offsetHeight;
    let top;
    if (cue.line === "auto") {
      top = maxBottom - h - autoStack;
      autoStack += h + 2;
    } else if (!cue.snapToLines) {
      top = r.top + Number(cue.line) / 100 * r.height - alignOffset(cue.lineAlign, h);
    } else {
      const n = Number(cue.line);
      top = n >= 0 ? r.top + n * lineH : r.top + r.height + (n + 1) * lineH - h;
    }
    el.style.top = `${Math.min(Math.max(minTop, top), maxBottom - h)}px`;
  }
}
export {
  buildCues,
  compileCueStyles,
  installCueStyles,
  layoutBoxes,
  markTimed
};
