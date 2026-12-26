/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { c as createIcon, v as vodSeekTarget, d as definePlugin, a as adoptStyle } from "./player-Fg5MUbEH.js";
const css = `/* ── skipSegments: "İntroyu atla" butonu ── */
.hp-skip-segment {
    position: absolute;
    z-index: 23;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    overflow: hidden;
    padding: 10px 16px;
    border: 1px solid rgba(255, 255, 255, 0.55);
    border-radius: 8px;
    background: var(--hp-card-bg, rgba(14, 14, 18, 0.72));
    color: var(--hp-card-text, #fff);
    font: 600 14px/1.2 var(--hp-font-family, system-ui, -apple-system, sans-serif);
    letter-spacing: 0.01em;
    cursor: pointer;
    backdrop-filter: blur(6px);
    box-shadow: var(--hp-card-shadow, 0 10px 28px -12px rgba(0, 0, 0, 0.8));
    animation: hp-redirect-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    transition:
        opacity 0.25s,
        bottom 0.25s,
        background-color 0.15s;
}
.hp-skip-segment:hover {
    background: rgba(255, 255, 255, 0.92);
    color: #111;
}
.hp-skip-segment:focus-visible {
    outline: 2px solid var(--hp-color-accent, #fff);
    outline-offset: 2px;
}
.hp-skip-segment > * {
    position: relative;
}
.hp-skip-segment-icon {
    font-size: 16px;
}
/* autoSkip geri sayımı: buton soldan dolar. */
.hp-skip-segment[data-auto]::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.22);
    transform-origin: left;
    transform: scaleX(var(--hp-skip-progress, 0));
    transition: transform 0.25s linear;
}
.hp-skip-segment[data-position='bottom-right'] {
    right: 16px;
    bottom: 76px;
}
.hp-skip-segment[data-position='bottom-left'] {
    left: 16px;
    bottom: 76px;
}
.hp-skip-segment[data-position='top-right'] {
    right: 16px;
    top: 16px;
}
.hp-skip-segment[data-position='top-left'] {
    left: 16px;
    top: 16px;
}
.video-area[data-chrome-hidden] .hp-skip-segment[data-position^='bottom'] {
    bottom: 16px;
}
/* hideAfter: süre dolunca çekilir, kontroller açılınca geri gelir. */
.video-area[data-chrome-hidden] .hp-skip-segment[data-faded] {
    opacity: 0;
    pointer-events: none;
}
.video-area[data-compact] .hp-skip-segment {
    padding: 7px 12px;
    font-size: 12px;
}
.video-area[data-compact] .hp-skip-segment[data-position^='bottom'] {
    bottom: 56px;
}
.video-area[data-compact][data-chrome-hidden] .hp-skip-segment[data-position^='bottom'] {
    bottom: 10px;
}
@media (prefers-reduced-motion: reduce) {
    .hp-skip-segment {
        animation: none;
    }
}
`;
const END_MARGIN_SEC = 0.25;
class SkipSegments {
  constructor(ctx, segments) {
    __publicField(this, "active", null);
    __publicField(this, "button", null);
    __publicField(this, "labelEl", null);
    /** Kullanıcının (bizim değil) yaptığı sarma — bir sonraki timeupdate'te işlenir. */
    __publicField(this, "userSeeked", false);
    __publicField(this, "ownSeek", false);
    __publicField(this, "abort", new AbortController());
    __publicField(this, "onSeeking", () => {
      if (this.ownSeek) this.ownSeek = false;
      else this.userSeeked = true;
    });
    __publicField(this, "onSourceChange", () => {
      this.hide();
      this.userSeeked = false;
    });
    __publicField(this, "update", () => {
      var _a;
      const v = this.ctx.videoEl;
      const t = v.currentTime;
      const seeked = this.userSeeked;
      this.userSeeked = false;
      let found = null;
      if (!this.ctx.isAdActive()) {
        for (let i = 0; i < this.segments.length; i++) {
          const s = this.segments[i];
          const end = this.endOf(s);
          if (end === null || !Number.isFinite(s.start)) continue;
          const from = Math.max(s.start, Number.isFinite(s.showFrom) ? s.showFrom : s.start);
          const until = Number.isFinite(s.showUntil) ? Math.min(s.showUntil, end) : end;
          if (t >= from && t < until - END_MARGIN_SEC) {
            found = { index: i, segment: s, end };
            break;
          }
        }
      }
      if (!found) {
        this.hide();
        return;
      }
      if (((_a = this.active) == null ? void 0 : _a.index) !== found.index) {
        this.hide();
        this.active = { ...found, shownAt: t, autoCancelled: seeked };
        this.show();
        this.emit("shown");
      } else if (seeked) {
        this.active.autoCancelled = true;
        this.active.shownAt = Math.min(this.active.shownAt, t);
      }
      this.tick(t);
    });
    this.ctx = ctx;
    this.segments = segments;
    const v = ctx.videoEl;
    const signal = this.abort.signal;
    v.addEventListener("timeupdate", this.update, { signal });
    v.addEventListener("seeking", this.onSeeking, { signal });
    v.addEventListener("seeked", this.update, { signal });
    v.addEventListener("loadstart", this.onSourceChange, { signal });
    ctx.hostEl.addEventListener("hp:adstart", this.update, { signal });
    ctx.hostEl.addEventListener("hp:adend", this.update, { signal });
    this.update();
  }
  destroy() {
    this.abort.abort();
    this.hide();
  }
  refreshLabels() {
    if (this.active && this.labelEl) this.labelEl.textContent = this.label(this.active.segment);
  }
  label(s) {
    if (s.label) return s.label;
    const t = this.ctx.i18n;
    const byType = { intro: t.skipIntro, recap: t.skipRecap, credits: t.skipCredits, custom: t.skipSegment };
    return byType[s.type ?? "intro"] ?? t.skipSegment;
  }
  /** Bölümün sonu: `end` yoksa videonun sonu (süre bilinmiyorsa bölüm yok sayılır). */
  endOf(s) {
    if (Number.isFinite(s.end)) return s.end;
    const d = this.ctx.videoEl.duration;
    return Number.isFinite(d) && d > 0 ? d : null;
  }
  /** `hideAfter` (çekilme) ve `autoSkip` geri sayımı. */
  tick(t) {
    const a = this.active;
    if (!a || !this.button) return;
    const elapsed = Math.max(0, t - a.shownAt);
    const hideAfter = a.segment.hideAfter ?? 0;
    this.button.toggleAttribute("data-faded", hideAfter > 0 && elapsed >= hideAfter);
    const auto = a.segment.autoSkip;
    if (!auto || a.autoCancelled) {
      this.button.removeAttribute("data-auto");
      return;
    }
    const delay = auto === true ? 0 : Math.max(0, auto);
    if (elapsed >= delay) {
      this.skip("auto");
      return;
    }
    this.button.setAttribute("data-auto", "");
    this.button.style.setProperty("--hp-skip-progress", String(delay ? elapsed / delay : 1));
  }
  show() {
    const a = this.active;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hp-skip-segment";
    btn.setAttribute("part", "skip-segment");
    btn.setAttribute("data-position", a.segment.position ?? "bottom-right");
    btn.setAttribute("data-type", a.segment.type ?? "intro");
    const label = document.createElement("span");
    label.className = "hp-skip-segment-label";
    label.textContent = this.label(a.segment);
    btn.append(label, createIcon("skip-forward", "hp-skip-segment-icon"));
    btn.addEventListener("click", () => this.skip("click"));
    for (const ev of ["pointerdown", "pointerup", "click", "dblclick"]) btn.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.overlayContainerEl.appendChild(btn);
    this.button = btn;
    this.labelEl = label;
  }
  hide() {
    var _a;
    (_a = this.button) == null ? void 0 : _a.remove();
    this.button = null;
    this.labelEl = null;
    this.active = null;
  }
  emit(state, reason) {
    const a = this.active;
    return this.ctx.hostEl.dispatchEvent(
      new CustomEvent("hp:skip", {
        detail: { state, type: a.segment.type ?? "intro", start: a.segment.start, end: a.end, reason },
        cancelable: state === "skip"
      })
    );
  }
  skip(reason) {
    var _a, _b;
    const a = this.active;
    if (!a) return;
    const focused = !!((_a = this.button) == null ? void 0 : _a.matches(":focus"));
    if (!this.emit("skip", reason)) {
      a.autoCancelled = true;
      (_b = this.button) == null ? void 0 : _b.removeAttribute("data-auto");
      return;
    }
    const v = this.ctx.videoEl;
    this.hide();
    this.ownSeek = true;
    v.currentTime = vodSeekTarget(v, a.end);
    if (focused) this.ctx.hostEl.focus({ preventScroll: true });
  }
}
const skipSegmentsPlugin = definePlugin({
  name: "hope:skip-segments",
  setup(player, segments) {
    adoptStyle(player.video, "skip-segments", css);
    const layer = player.ui.addLayer({ position: "fill" });
    const skip = new SkipSegments(
      {
        hostEl: player.element,
        videoEl: player.video,
        overlayContainerEl: layer.el,
        isAdActive: () => player.isAdPlaying,
        i18n: player.labels
      },
      segments
    );
    player.onLocaleChange(() => skip.refreshLabels());
    return () => skip.destroy();
  }
});
export {
  skipSegmentsPlugin
};
