/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
const pct = (v) => {
  if (!v || !/^\d+(?:\.\d+)?%$/.test(v.trim())) return null;
  const n = parseFloat(v);
  return n >= 0 && n <= 100 ? n : null;
};
function parseRegion(block) {
  const r = { id: "", width: 100, lines: 3, regionAnchorX: 0, regionAnchorY: 100, viewportAnchorX: 0, viewportAnchorY: 100, scroll: "" };
  for (const token of block.split(/\s+/).slice(1)) {
    const i = token.indexOf(":");
    if (i <= 0) continue;
    const key = token.slice(0, i);
    const value = token.slice(i + 1);
    if (key === "id") r.id = value;
    else if (key === "width") r.width = pct(value) ?? r.width;
    else if (key === "lines" && /^\d+$/.test(value)) r.lines = Math.min(20, parseInt(value, 10));
    else if (key === "scroll" && value === "up") r.scroll = "up";
    else if (key === "regionanchor" || key === "viewportanchor") {
      const [x, y] = value.split(",");
      const px = pct(x);
      const py = pct(y);
      if (px === null || py === null) continue;
      if (key === "regionanchor") [r.regionAnchorX, r.regionAnchorY] = [px, py];
      else [r.viewportAnchorX, r.viewportAnchorY] = [px, py];
    }
  }
  return r.id && !r.id.includes("-->") ? r : null;
}
const TIMESTAMP = "(?:\\d+:)?\\d{1,2}:\\d{2}(?:[.,]\\d{1,3})?";
const TIMING_LINE = new RegExp(`^(${TIMESTAMP})\\s+-->\\s+(${TIMESTAMP})(.*)$`);
function toSeconds(value) {
  return value.replace(",", ".").split(":").reduce((acc, part) => acc * 60 + Number(part), 0);
}
function parseVtt(text) {
  const cues = [];
  const styles = [];
  const regions = /* @__PURE__ */ new Map();
  const blocks = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n").split(/\n{2,}/);
  let inStyle = false;
  for (const block of blocks) {
    const lines = block.split("\n");
    const timingIndex = lines.findIndex((l) => l.includes("-->"));
    if (timingIndex < 0) {
      const head = lines[0].trim();
      const isStyle = /^STYLE\s*$/.test(head);
      if (!cues.length && (isStyle || inStyle && /[{}]|^\/\*/.test(block) && !/^(REGION|NOTE)\b/.test(head))) {
        styles.push(isStyle ? lines.slice(1).join("\n") : block);
        inStyle = true;
        continue;
      }
      inStyle = false;
      if (!cues.length && /^REGION\s*$/.test(head)) {
        const r = parseRegion(lines.join(" "));
        if (r) regions.set(r.id, r);
      }
      continue;
    }
    const m = TIMING_LINE.exec(lines[timingIndex].trim());
    if (!m) continue;
    const body = lines.slice(timingIndex + 1).join("\n").replace(/\n+$/, "");
    if (!body.trim()) continue;
    const id = timingIndex > 0 ? lines[timingIndex - 1].trim() : "";
    cues.push({ ...id ? { id } : {}, start: toSeconds(m[1]), end: toSeconds(m[2]), settings: m[3].trim(), text: body });
  }
  return { cues, styles, regions };
}
function applyCueSettings(cue, settings, regions) {
  let region = null;
  for (const token of settings.split(/\s+/)) {
    const i = token.indexOf(":");
    if (i <= 0) continue;
    const key = token.slice(0, i);
    const [value, extra] = token.slice(i + 1).split(",");
    if (!value) continue;
    try {
      if (key === "align") cue.align = value;
      else if (key === "vertical") cue.vertical = value;
      else if (key === "size") cue.size = parseFloat(value);
      else if (key === "region") region = regions.get(value) ?? null;
      else if (key === "position") {
        cue.position = parseFloat(value);
        if (extra) cue.positionAlign = extra;
      } else if (key === "line") {
        cue.snapToLines = !value.endsWith("%");
        cue.line = parseFloat(value);
        if (extra) cue.lineAlign = extra;
      }
    } catch {
    }
  }
  if (region && (cue.line !== "auto" || cue.size !== 100 || cue.vertical)) region = null;
  return region;
}
export {
  applyCueSettings,
  parseVtt
};
