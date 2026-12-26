/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { a as adoptStyle } from "./player-Fg5MUbEH.js";
const css = `/* Doğrusal reklam süresince (host[data-ad]) video alanında yalnızca medya, kontrol çubuğu ve izinli öğeler kalır. */
:host([data-ad]) .video-area > :not(.media-layer, .hp-chrome, [part='center-play-button'], [part='unmute-badge'], [part='caption-layer'], [part='tooltip'], [part='context-menu'], [part='error-screen'], [part='seek-feedback'], [part='cast-overlay'], [part='sticky-close-button'], [part^='rewarded'], [part='multiview'], [part='ssai']) {
    visibility: hidden !important;
}
`;
function markLinearAd(hostEl, shadowEl, active) {
  if (active && "host" in shadowEl.getRootNode()) adoptStyle(shadowEl, "ad-overlays", css);
  hostEl.toggleAttribute("data-ad", active);
}
export {
  markLinearAd as m
};
