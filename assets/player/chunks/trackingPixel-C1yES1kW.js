/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
import { g as getPrivacy } from "./player-Fg5MUbEH.js";
const CACHE_MACROS = /\[(?:CACHEBUSTING|CACHEBUSTER|cachebuster|timestamp|TIMESTAMP)\]|%%CACHEBUSTER%%/g;
function firePixels(urls) {
  if (!getPrivacy().analytics) return;
  for (const u of urls ?? []) {
    const cb = `${Date.now()}${Math.floor(Math.random() * 1e6)}`;
    let url = u;
    if (u.match(CACHE_MACROS)) url = u.replace(CACHE_MACROS, cb);
    else {
      try {
        const parsed = new URL(u, document.baseURI);
        parsed.searchParams.set("hp_cb", cb);
        url = parsed.href;
      } catch {
      }
    }
    const img = new Image();
    img.referrerPolicy = "no-referrer-when-downgrade";
    img.src = url;
  }
}
export {
  firePixels as f
};
