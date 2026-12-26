/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { h as formatTime } from "./player-Fg5MUbEH.js";
class Segments {
  constructor(ctx, segments) {
    __publicField(this, "chapters", []);
    __publicField(this, "chapterEls", []);
    __publicField(this, "hoverIndex", -1);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "tooltipEl");
    __publicField(this, "titleEl");
    __publicField(this, "timeEl");
    __publicField(this, "onLoadedMetadata", () => {
      const duration = this.ctx.videoEl.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      this.chapters = buildChapters(this.segments, duration);
      this.chapterEls = this.ctx.seekBar.setChapters(
        this.chapters.map((c) => ({ start: c.start / duration, end: c.end / duration, color: c.color }))
      );
    });
    __publicField(this, "onPointerMove", (e) => {
      var _a, _b;
      const duration = this.ctx.videoEl.duration;
      if (!this.chapters.length || !Number.isFinite(duration) || duration <= 0) return;
      const time = this.ctx.seekBar.ratioAtClientX(e.clientX) * duration;
      let index = this.chapters.findIndex((c) => time < c.end);
      if (index === -1) index = this.chapters.length - 1;
      this.setHover(index);
      const chapter = this.chapters[index];
      this.titleEl.textContent = chapter.text ?? "";
      this.titleEl.style.display = chapter.text ? "" : "none";
      const label = (_b = (_a = this.ctx.seekBar).markerLabelAt) == null ? void 0 : _b.call(_a, e.clientX);
      this.timeEl.textContent = label ? `${label} · ${formatTime(time)}` : formatTime(time);
      const sprite = this.ctx.seekBar.el.querySelector('[part="sprite-tooltip"]');
      const spriteH = (sprite == null ? void 0 : sprite.hasAttribute("data-visible")) && sprite.offsetHeight > 0 ? sprite.offsetHeight + 8 : 0;
      this.tooltipEl.style.bottom = spriteH ? `calc(100% + 6px + ${spriteH}px)` : "";
      this.timeEl.style.display = spriteH ? "none" : "";
      const barRect = this.ctx.seekBar.el.getBoundingClientRect();
      this.tooltipEl.setAttribute("data-visible", "");
      const tipWidth = this.tooltipEl.offsetWidth;
      const x = Math.min(Math.max(e.clientX - barRect.left - tipWidth / 2, 0), Math.max(barRect.width - tipWidth, 0));
      this.tooltipEl.style.transform = `translateX(${x}px)`;
    });
    __publicField(this, "onPointerLeave", () => {
      this.setHover(-1);
      this.tooltipEl.removeAttribute("data-visible");
    });
    this.ctx = ctx;
    this.segments = segments;
    this.tooltipEl = document.createElement("div");
    this.tooltipEl.className = "hp-chapter-tooltip";
    this.tooltipEl.setAttribute("part", "segment-tooltip");
    this.titleEl = document.createElement("div");
    this.titleEl.className = "hp-chapter-tooltip-title";
    this.timeEl = document.createElement("div");
    this.timeEl.className = "hp-chapter-tooltip-time";
    this.tooltipEl.append(this.titleEl, this.timeEl);
    ctx.seekBar.el.appendChild(this.tooltipEl);
    ctx.seekBar.suppressHoverTime("segments", true);
    const signal = this.abort.signal;
    ctx.seekBar.el.addEventListener("pointermove", this.onPointerMove, { signal });
    ctx.seekBar.el.addEventListener("pointerleave", this.onPointerLeave, { signal });
    ctx.videoEl.addEventListener("loadedmetadata", this.onLoadedMetadata, { signal });
    if (ctx.videoEl.readyState >= 1) this.onLoadedMetadata();
  }
  destroy() {
    this.abort.abort();
    this.ctx.seekBar.clearChapters();
    this.ctx.seekBar.suppressHoverTime("segments", false);
    this.tooltipEl.remove();
    this.chapterEls = [];
    this.chapters = [];
  }
  setHover(index) {
    var _a, _b;
    if (index === this.hoverIndex) return;
    (_a = this.chapterEls[this.hoverIndex]) == null ? void 0 : _a.removeAttribute("data-hover");
    this.hoverIndex = index;
    (_b = this.chapterEls[index]) == null ? void 0 : _b.setAttribute("data-hover", "");
  }
}
function buildChapters(segments, duration) {
  const sorted = segments.filter((s) => Number.isFinite(s.start) && s.start < duration).slice().sort((a, b) => a.start - b.start);
  const chapters = [];
  let cursor = 0;
  for (const seg of sorted) {
    const start = Math.max(seg.start, cursor);
    const end = Math.min(Number.isFinite(seg.end) ? seg.end : duration, duration);
    if (end <= start) continue;
    if (start > cursor) chapters.push({ start: cursor, end: start });
    chapters.push({ start, end, text: seg.text, color: seg.color });
    cursor = end;
  }
  if (!chapters.length) return [];
  if (cursor < duration) chapters[chapters.length - 1].end = duration;
  return chapters;
}
function toSeconds(v) {
  if (typeof v === "number") return v;
  if (typeof v !== "string") return NaN;
  const parts = v.trim().split(":").map(Number);
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}
function parseVttChapters(text) {
  const out = [];
  const blocks = text.replace(/\r\n?/g, "\n").split(/\n{2,}/);
  for (const block of blocks) {
    const lines = block.split("\n");
    const i = lines.findIndex((l) => l.includes("-->"));
    if (i < 0) continue;
    const [a, b] = lines[i].split("-->");
    const start = toSeconds(a);
    const end = toSeconds(b.trim().split(/\s+/)[0]);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
    const title = lines.slice(i + 1).join(" ").replace(/<[^>]*>/g, "").trim();
    out.push({ start, end, text: title || void 0 });
  }
  return out;
}
function parseJsonChapters(data, lang) {
  const list = Array.isArray(data) ? data : Array.isArray(data == null ? void 0 : data.chapters) ? data.chapters : [];
  const items = list.map((c) => {
    var _a;
    const start = toSeconds(c.startTime ?? c["start-time"] ?? c.start);
    const duration = toSeconds(c.duration);
    const end = toSeconds(c.endTime ?? c.end ?? (Number.isFinite(duration) ? start + duration : NaN));
    const titles = Array.isArray(c.titles) ? c.titles : [];
    const title = ((_a = titles.find((t) => lang && String(t.language ?? "").startsWith(lang)) ?? titles[0]) == null ? void 0 : _a.title) ?? c.title ?? c.text;
    if (c.toc === false || !Number.isFinite(start)) return null;
    return { start, end, text: typeof title === "string" && title.trim() ? title.trim() : void 0 };
  }).filter((c) => c !== null).sort((a, b) => a.start - b.start);
  return items.map((c, i) => {
    var _a;
    return { start: c.start, end: Number.isFinite(c.end) && c.end > c.start ? c.end : ((_a = items[i + 1]) == null ? void 0 : _a.start) ?? Infinity, text: c.text };
  });
}
async function loadChapters(src, lang, signal) {
  const res = await fetch(src, { signal });
  if (!res.ok) throw new Error(`chapters ${res.status}`);
  const text = await res.text();
  if (/^﻿?WEBVTT/.test(text)) return parseVttChapters(text);
  return parseJsonChapters(JSON.parse(text), lang);
}
function installSegments(ctx, items) {
  return new Segments(ctx, items);
}
export {
  Segments,
  installSegments,
  loadChapters
};
