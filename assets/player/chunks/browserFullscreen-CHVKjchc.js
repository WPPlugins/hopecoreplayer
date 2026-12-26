/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
const css = `/* fullscreenMode: 'browser' — host pencereyi kaplar; çentik için güvenli alan boşluğu. */
:host([data-hp-fullscreen]) {
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483647 !important;
    width: auto !important;
    height: auto !important;
    /* Sayfanın verdiği aspect-ratio (ör. inline 16 / 9) yüksekliği genişliğe bağlamasın. */
    aspect-ratio: auto !important;
    min-width: 0 !important;
    min-height: 0 !important;
    max-width: none !important;
    max-height: none !important;
    margin: 0 !important;
    transform: none !important;
    translate: none !important;
    box-sizing: border-box !important;
    padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px) !important;
    border-radius: 0;
    background: #000;
}
/* Büyük kontroller (data-large-controls) kendi boyutunu korur. */
:host([data-hp-fullscreen]:not([data-large-controls])) {
    --hp-ctrl-btn-size: 44px;
    --hp-ctrl-icon-size: 20px;
    --hp-seek-hit-h: 26px;
    --hp-seek-track-h: 6px;
    --hp-seek-track-h-hover: 8px;
    --hp-seek-thumb-size: 18px;
    --hp-caption-font-size: 22px;
}
:host([data-hp-fullscreen]) [part='control-bar']:not([data-compact]) {
    padding: 28px 20px 18px;
}
:host([data-hp-fullscreen]) .hp-root {
    height: 100%;
}
:host([data-hp-fullscreen]) .video-area {
    width: 100%;
    height: 100%;
    aspect-ratio: auto;
    border-radius: 0;
    background: #000;
}
:host([data-hp-fullscreen]) .video-area[data-story] {
    height: 100%;
    width: auto;
    max-width: 100%;
    max-height: none;
    aspect-ratio: 9 / 16;
    margin: 0 auto;
}
`;
function enterBrowserFullscreen(host, styleEl, onExit) {
  adoptStyle(styleEl, "browser-fullscreen", css);
  const html = document.documentElement;
  const body = document.body;
  const saved = [html.style.overflow, body.style.overflow];
  html.style.overflow = body.style.overflow = "hidden";
  host.setAttribute("data-hp-fullscreen", "");
  let active = true;
  const ac = new AbortController();
  const onKey = (e) => {
    if (e.key === "Escape") exit();
  };
  const exit = () => {
    if (!active) return;
    active = false;
    ac.abort();
    html.style.overflow = saved[0];
    body.style.overflow = saved[1];
    host.removeAttribute("data-hp-fullscreen");
    onExit();
  };
  document.addEventListener("keydown", onKey, { capture: true, signal: ac.signal });
  return exit;
}
export {
  enterBrowserFullscreen
};
