/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { c as createIcon, L as LOCK_SVG, a as adoptStyle, r as registerLocaleStrings } from "./player-Fg5MUbEH.js";
const css = `/* Ayarlar → Çalma hızı: değer, −/+ ve kaydırıcı, hazır hızlar. */
.hp-speed {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 4px 10px 10px;
    box-sizing: border-box;
    width: 100%;
    color: var(--hp-color-on-surface);
}
.hp-speed-value {
    text-align: center;
    font-size: 1.25em;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}
.hp-speed-row {
    display: flex;
    align-items: center;
    gap: 8px;
}
.hp-speed-step {
    flex: none;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 0;
    background: color-mix(in srgb, currentColor 14%, transparent);
    color: inherit;
    font: inherit;
    font-size: 1.1em;
    line-height: 1;
    cursor: pointer;
}
.hp-speed-step:disabled {
    opacity: 0.35;
    cursor: default;
}
.hp-speed-range {
    --hp-speed-fill: 0%;
    flex: 1;
    min-width: 0;
    height: 20px;
    margin: 0;
    background: transparent;
    appearance: none;
    -webkit-appearance: none;
    cursor: pointer;
}
.hp-speed-range::-webkit-slider-runnable-track {
    height: 4px;
    border-radius: 2px;
    background: linear-gradient(to right, currentColor var(--hp-speed-fill), color-mix(in srgb, currentColor 25%, transparent) var(--hp-speed-fill));
}
.hp-speed-range::-moz-range-track {
    height: 4px;
    border-radius: 2px;
    background: linear-gradient(to right, currentColor var(--hp-speed-fill), color-mix(in srgb, currentColor 25%, transparent) var(--hp-speed-fill));
}
.hp-speed-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    margin-top: -5px;
    border-radius: 50%;
    border: 0;
    background: currentColor;
}
.hp-speed-range::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 0;
    background: currentColor;
}
.hp-speed-chips {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
}
.hp-speed-chip {
    min-width: 0;
    padding: 6px 4px;
    border-radius: 999px;
    border: 0;
    background: color-mix(in srgb, currentColor 10%, transparent);
    color: inherit;
    font: inherit;
    font-size: 0.85em;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
}
.hp-speed-chip:hover {
    background: color-mix(in srgb, currentColor 18%, transparent);
}
.hp-speed-chip[data-active] {
    background: color-mix(in srgb, currentColor 28%, transparent);
    font-weight: 600;
}
.hp-speed :focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
}
/* Dokunmatik: parmağa uygun thumb ve basma alanı. */
@media (pointer: coarse) {
    .hp-speed-range {
        height: 32px;
        touch-action: pan-y;
    }
    .hp-speed-range::-webkit-slider-thumb {
        width: 22px;
        height: 22px;
        margin-top: -9px;
    }
    .hp-speed-range::-moz-range-thumb {
        width: 22px;
        height: 22px;
    }
    .hp-speed-step {
        width: 36px;
        height: 36px;
    }
}
`;
function iconEl(cls) {
  const i = document.createElement("i");
  i.className = `hp-icon ${cls}`;
  return i;
}
const checkIcon = () => iconEl("hp-icon-check");
function lockIcon() {
  const t = document.createElement("template");
  t.innerHTML = LOCK_SVG;
  return t.content.firstElementChild ?? document.createTextNode("");
}
function row(label, value, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "hp:flex hp:items-center hp:justify-between hp:gap-4 hp:w-full hp:px-3 hp:py-2 hp:text-left hp:bg-transparent hp:border-0 hp:cursor-pointer hp:text-on-surface hp:hover:bg-on-surface/10 hp:active:bg-on-surface/15";
  const labelEl = document.createElement("span");
  labelEl.textContent = label;
  const valueEl = document.createElement("span");
  valueEl.className = "hp:text-on-surface-muted hp:text-xs hp:flex hp:items-center hp:gap-1";
  valueEl.append(...Array.isArray(value) ? value : [value]);
  btn.append(labelEl, valueEl);
  btn.addEventListener("click", onClick);
  return btn;
}
function backRow(menu, title, onBack) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "hp:flex hp:items-center hp:gap-2 hp:w-full hp:px-3 hp:py-2 hp:text-left hp:bg-transparent hp:border-0 hp:cursor-pointer hp:text-on-surface hp:font-medium hp:hover:bg-on-surface/10 hp:active:bg-on-surface/15";
  btn.appendChild(createIcon("chevron-left", "hp:text-sm"));
  const span = document.createElement("span");
  span.textContent = title;
  btn.appendChild(span);
  btn.addEventListener("click", () => {
    menu.navBack = true;
    onBack();
  });
  return btn;
}
function renderMain(menu) {
  const { panel, labels, video } = menu;
  menu.beginRender("main");
  menu.currentPanel = "main";
  panel.innerHTML = "";
  if (menu.playbackRates.length) {
    panel.appendChild(row(labels.playbackSpeed, video.playbackRate === 1 ? labels.normal : `${video.playbackRate}x`, () => menu.showPanel("speed")));
  }
  if (menu.qualities.length > 0) {
    panel.appendChild(
      row(labels.quality, menu.activeQualityLabel, () => {
        menu.currentPanel = "quality";
        renderQuality(menu);
      })
    );
  }
  if (menu.captions.length > 0) {
    panel.appendChild(
      row(labels.captions, menu.activeCaptionLabel, () => {
        menu.currentPanel = "captions";
        renderCaptions(menu);
      })
    );
  }
  for (const def of menu.submenus) {
    panel.appendChild(
      row(def.title, def.getValueLabel(), () => {
        menu.currentPanel = `custom:${def.key}`;
        renderSubmenu(menu, def);
      })
    );
  }
  for (const toggle of [...menu.toggles.values(), ...menu.qrResumeToggle ? [menu.qrResumeToggle] : []]) {
    panel.appendChild(
      row(toggle.label, toggle.getValueLabel(), () => {
        toggle.onToggle();
        renderMain(menu);
      })
    );
  }
}
function renderSubmenu(menu, def, parents = []) {
  const { panel } = menu;
  menu.beginRender(`custom:${def.key}:${parents.length}`);
  panel.innerHTML = "";
  panel.appendChild(
    backRow(menu, def.title, () => {
      const parent = parents[parents.length - 1];
      if (parent) renderSubmenu(menu, parent, parents.slice(0, -1));
      else renderMain(menu);
    })
  );
  for (const item of def.getItems()) {
    const value = item.children ? iconEl("hp-icon-chevron-left hp-chevron-forward") : item.active ? checkIcon() : "";
    const r = row(item.label, item.value !== void 0 ? item.children ? [item.value, value] : item.value : value, () => {
      if (item.children) {
        renderSubmenu(menu, item.children(), [...parents, def]);
        return;
      }
      item.onSelect();
      if (item.keepOpen) renderSubmenu(menu, def, parents);
      else menu.close();
    });
    panel.appendChild(r);
  }
}
function renderQuality(menu) {
  const { panel } = menu;
  menu.beginRender("quality");
  panel.innerHTML = "";
  panel.appendChild(backRow(menu, menu.labels.quality, () => renderMain(menu)));
  for (const q of menu.qualities) {
    const active = q.label === menu.activeQualityLabel;
    const r = row(q.label, q.locked ? lockIcon() : active ? checkIcon() : "", () => {
      q.onSelect();
      menu.close();
    });
    if (q.locked) r.setAttribute("data-locked", "");
    panel.appendChild(r);
  }
}
function renderCaptions(menu) {
  const { panel, labels } = menu;
  menu.beginRender("captions");
  panel.innerHTML = "";
  panel.appendChild(backRow(menu, labels.captions, () => renderMain(menu)));
  for (const c of menu.captions) {
    const active = c.label === menu.activeCaptionLabel;
    panel.appendChild(
      row(c.label, active ? checkIcon() : "", () => {
        c.onSelect();
        menu.close();
      })
    );
  }
  if (menu.captionAppearance && menu.activeCaptionLabel !== labels.captionsOff) {
    const divider = document.createElement("div");
    divider.className = "hp:my-1 hp:border-t hp:border-on-surface/10";
    divider.setAttribute("role", "separator");
    panel.appendChild(divider);
    panel.appendChild(row(labels.captionSettings, "", () => menu.showPanel("captions-settings")));
  }
}
const MENU_GAP_PX = 8;
const MENU_EDGE_PX = 8;
const MENU_MIN_HEIGHT_PX = 100;
const MENU_MAX_HEIGHT_PX = 256;
function fit(menu) {
  var _a;
  const { el, panel, button } = menu;
  const area = el.closest(".video-area");
  if (!area) return;
  if ((_a = el.getRootNode().host) == null ? void 0 : _a.hasAttribute("data-audio-compact")) {
    fitToViewport(menu);
    return;
  }
  const a = area.getBoundingClientRect();
  const b = button.getBoundingClientRect();
  const anchor = el.getBoundingClientRect();
  const drop = !!el.closest(".hp-top-bar");
  panel.toggleAttribute("data-drop", drop);
  panel.toggleAttribute("data-start", b.left + b.width / 2 < a.left + a.width / 2);
  Object.assign(panel.style, { top: "", bottom: "", marginTop: "", marginBottom: "" });
  fitX(menu, a.left, a.right);
  const content = panel.scrollHeight;
  const room = (drop ? a.bottom - b.bottom : b.top - a.top) - MENU_GAP_PX - MENU_EDGE_PX;
  if (content <= room || room >= MENU_MIN_HEIGHT_PX) {
    panel.style.maxHeight = `${Math.min(MENU_MAX_HEIGHT_PX, room)}px`;
    return;
  }
  panel.style.maxHeight = `${Math.min(MENU_MAX_HEIGHT_PX, a.height - 2 * MENU_EDGE_PX)}px`;
  if (drop) Object.assign(panel.style, { top: offset(panel, "top", a.top + MENU_EDGE_PX - anchor.top), marginTop: "0" });
  else Object.assign(panel.style, { bottom: offset(panel, "bottom", anchor.bottom - (a.bottom - MENU_EDGE_PX)), marginBottom: "0" });
}
const offset = (panel, side, px) => panel.popover ? `calc(anchor(${side}) + ${px}px)` : `${px}px`;
function fitX(menu, min, max) {
  const { panel } = menu;
  const anchor = menu.el.getBoundingClientRect();
  Object.assign(panel.style, { left: "", right: "", maxWidth: `min(18rem, ${max - min - 2 * MENU_EDGE_PX}px)` });
  const w = panel.offsetWidth;
  if (panel.hasAttribute("data-start")) {
    const over = anchor.left + w - (max - MENU_EDGE_PX);
    if (over > 0) panel.style.left = offset(panel, "left", -over);
  } else {
    const over = min + MENU_EDGE_PX - (anchor.right - w);
    if (over > 0) panel.style.right = offset(panel, "right", -over);
  }
}
function fitToViewport(menu) {
  const { panel } = menu;
  const b = menu.button.getBoundingClientRect();
  Object.assign(panel.style, { top: "", bottom: "", marginTop: "", marginBottom: "" });
  fitX(menu, 0, document.documentElement.clientWidth);
  const content = panel.scrollHeight;
  const up = b.top - MENU_GAP_PX - MENU_EDGE_PX;
  const down = window.innerHeight - b.bottom - MENU_GAP_PX - MENU_EDGE_PX;
  const drop = up < Math.min(content, MENU_MAX_HEIGHT_PX) && down > up;
  panel.toggleAttribute("data-drop", drop);
  panel.style.maxHeight = `${Math.max(MENU_MIN_HEIGHT_PX, Math.min(MENU_MAX_HEIGHT_PX, drop ? down : up))}px`;
}
registerLocaleStrings({
  tr: { speedDown: "Yavaşlat", speedUp: "Hızlandır" },
  en: { speedDown: "Slower", speedUp: "Faster" }
});
const STEP = 0.05;
function render(menu) {
  const p = menu.currentPanel;
  if (p === "main") renderMain(menu);
  else if (p === "quality") renderQuality(menu);
  else if (p === "captions") renderCaptions(menu);
  else if (p.startsWith("custom:")) {
    const def = menu.submenus.find((s) => s.key === p.slice(7));
    if (def) renderSubmenu(menu, def);
    else renderMain(menu);
  } else renderPanel(menu, p);
}
function renderPanel(menu, id) {
  menu.beginRender(id);
  if (id === "speed") speed(menu);
  else if (id === "captions-settings") captionSettings(menu);
  else if (id === "captions-size") captionsSize(menu);
  else if (id === "captions-bg" || id === "captions-text") captionColors(menu, id === "captions-bg" ? "bg" : "text");
}
function speed(menu) {
  const { panel, video, labels } = menu;
  const rates = menu.playbackRates;
  adoptStyle(panel, "settings-panels", css);
  const min = Math.min(...rates);
  const max = Math.max(...rates);
  const set = (r) => {
    video.playbackRate = Number(Math.min(max, Math.max(min, Math.round(r / STEP) * STEP)).toFixed(2));
    sync();
  };
  const wrap = document.createElement("div");
  wrap.className = "hp-speed";
  const value = document.createElement("div");
  value.className = "hp-speed-value";
  value.setAttribute("aria-live", "polite");
  const step = (dir) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hp-speed-step";
    b.textContent = dir < 0 ? "−" : "+";
    b.setAttribute("aria-label", dir < 0 ? labels.speedDown : labels.speedUp);
    b.addEventListener("click", () => set(video.playbackRate + dir * STEP));
    return b;
  };
  const range = document.createElement("input");
  range.type = "range";
  range.className = "hp-speed-range";
  range.min = String(min);
  range.max = String(max);
  range.step = String(STEP);
  range.setAttribute("aria-label", labels.playbackSpeed);
  range.addEventListener("input", () => set(Number(range.value)));
  const down = step(-1);
  const up = step(1);
  const row2 = document.createElement("div");
  row2.className = "hp-speed-row";
  row2.append(down, range, up);
  const chips = document.createElement("div");
  chips.className = "hp-speed-chips";
  const chipEls = rates.map((r) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "hp-speed-chip";
    c.textContent = r === 1 ? labels.normal : String(r);
    c.addEventListener("click", () => set(r));
    chips.appendChild(c);
    return c;
  });
  const sync = () => {
    if (!wrap.isConnected) return video.removeEventListener("ratechange", sync);
    const r = video.playbackRate;
    value.textContent = `${r.toFixed(2)}x`;
    range.value = String(r);
    range.style.setProperty("--hp-speed-fill", `${(r - min) / (max - min || 1) * 100}%`);
    down.disabled = r <= min + 1e-6;
    up.disabled = r >= max - 1e-6;
    chipEls.forEach((c, i) => c.toggleAttribute("data-active", Math.abs(rates[i] - r) < 1e-6));
  };
  wrap.append(value, row2, chips);
  panel.innerHTML = "";
  panel.append(backRow(menu, labels.playbackSpeed, () => renderMain(menu)), wrap);
  video.addEventListener("ratechange", sync);
  sync();
}
const go = (menu, id) => {
  menu.currentPanel = id;
  renderPanel(menu, id);
};
function captionSettings(menu) {
  var _a, _b, _c;
  const { panel, labels } = menu;
  panel.innerHTML = "";
  panel.appendChild(
    backRow(menu, labels.captionSettings, () => {
      menu.currentPanel = "captions";
      renderCaptions(menu);
    })
  );
  const appearance = menu.captionAppearance;
  if (!appearance) return;
  const dot = (color) => {
    if (!color) return "";
    const el = document.createElement("span");
    el.className = "hp:inline-block hp:w-3 hp:h-3 hp:rounded-full hp:border hp:border-on-surface/30";
    el.style.background = color;
    return el;
  };
  panel.appendChild(row(appearance.sizeLabel, ((_a = appearance.getSizeOptions().find((o) => o.active)) == null ? void 0 : _a.label) ?? "", () => go(menu, "captions-size")));
  panel.appendChild(row(appearance.bgColorLabel, dot((_b = appearance.getBgColorOptions().find((o) => o.active)) == null ? void 0 : _b.value), () => go(menu, "captions-bg")));
  panel.appendChild(row(appearance.textColorLabel, dot((_c = appearance.getTextColorOptions().find((o) => o.active)) == null ? void 0 : _c.value), () => go(menu, "captions-text")));
  panel.appendChild(
    row(appearance.resetPositionLabel, "", () => {
      appearance.onResetPosition();
      menu.close();
    })
  );
}
function captionsSize(menu) {
  const { panel } = menu;
  const appearance = menu.captionAppearance;
  panel.innerHTML = "";
  panel.appendChild(backRow(menu, (appearance == null ? void 0 : appearance.sizeLabel) ?? menu.labels.captionSize, () => go(menu, "captions-settings")));
  if (!appearance) return;
  for (const item of appearance.getSizeOptions()) {
    panel.appendChild(
      row(item.label, item.active ? checkIcon() : "", () => {
        item.onSelect();
        menu.close();
      })
    );
  }
}
function captionColors(menu, kind) {
  const { panel, labels } = menu;
  const appearance = menu.captionAppearance;
  panel.innerHTML = "";
  const title = kind === "bg" ? (appearance == null ? void 0 : appearance.bgColorLabel) ?? labels.captionBgColor : (appearance == null ? void 0 : appearance.textColorLabel) ?? labels.captionTextColor;
  panel.appendChild(backRow(menu, title, () => go(menu, "captions-settings")));
  if (!appearance) return;
  const grid = document.createElement("div");
  grid.className = "hp:flex hp:flex-wrap hp:gap-2 hp:px-3 hp:py-2";
  for (const opt of kind === "bg" ? appearance.getBgColorOptions() : appearance.getTextColorOptions()) {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.setAttribute("aria-label", opt.ariaLabel);
    swatch.className = "hp:w-7 hp:h-7 hp:rounded-full hp:cursor-pointer hp:flex-shrink-0 hp:border hp:border-on-surface/20";
    swatch.style.background = opt.value;
    swatch.style.outline = opt.active ? "2px solid currentColor" : "2px solid transparent";
    swatch.style.outlineOffset = "2px";
    swatch.addEventListener("click", () => {
      opt.onSelect();
      captionColors(menu, kind);
    });
    grid.appendChild(swatch);
  }
  panel.appendChild(grid);
}
export {
  fit,
  render,
  renderMain,
  renderPanel,
  renderSubmenu
};
