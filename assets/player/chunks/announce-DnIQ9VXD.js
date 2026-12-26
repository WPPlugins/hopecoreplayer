/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
function installAnnouncements(ctx) {
  const { host, video: v, i18n: t } = ctx;
  const el = document.createElement("span");
  el.className = "hp-sr-only";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");
  el.setAttribute("aria-atomic", "true");
  ctx.mount.appendChild(el);
  let timer = null;
  const say = (text, delay = 0) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      el.textContent = "";
      timer = setTimeout(() => {
        timer = null;
        el.textContent = text;
      }, 50);
    }, delay);
  };
  const ac = new AbortController();
  const opts = { signal: ac.signal };
  let lastInput = -Infinity;
  let wasMuted = v.muted || v.volume === 0;
  const input = () => {
    lastInput = performance.now();
    wasMuted = v.muted || v.volume === 0;
  };
  host.addEventListener("pointerdown", input, { capture: true, signal: ac.signal });
  host.addEventListener("keydown", input, { capture: true, signal: ac.signal });
  const byUser = () => performance.now() - lastInput < 1500 && !ctx.isAdPlaying();
  const userSay = (text, delay = 0) => {
    if (byUser()) say(text, delay);
  };
  const sliderFocused = () => {
    var _a;
    return ((_a = ctx.root.activeElement) == null ? void 0 : _a.getAttribute("role")) === "slider";
  };
  const state = (e) => e.detail.state === "enter";
  v.addEventListener("play", () => userSay(t.srPlaying), opts);
  v.addEventListener("pause", () => !v.ended && userSay(t.srPaused), opts);
  let muteAt = 0;
  v.addEventListener(
    "volumechange",
    () => {
      const muted = v.muted || v.volume === 0;
      if (muted !== wasMuted) {
        muteAt = performance.now();
        userSay(muted ? t.srMuted : t.srUnmuted, 200);
      } else if (performance.now() - muteAt > 300 && !sliderFocused()) userSay(t.srVolume(Math.round(v.volume * 100)), 200);
      wasMuted = muted;
    },
    opts
  );
  v.addEventListener("ratechange", () => userSay(t.srSpeed(v.playbackRate.toLocaleString(t.lang)), 200), opts);
  host.addEventListener("hp:fullscreen", (e) => userSay(state(e) ? t.srFullscreenOn : t.srFullscreenOff), opts);
  host.addEventListener("hp:pip", (e) => userSay(state(e) ? t.srPipOn : t.srPipOff), opts);
  host.addEventListener(
    "hp:subtitlechange",
    (e) => {
      const label = e.detail.label;
      userSay(label ? t.srCaptionsOn(label) : t.srCaptionsOff);
    },
    opts
  );
  host.addEventListener(
    "hp:qualitychange",
    (e) => {
      const d = e.detail;
      if (!d.auto) userSay(t.srQuality(d.label));
    },
    opts
  );
  return {
    say,
    destroy() {
      ac.abort();
      if (timer) clearTimeout(timer);
      el.remove();
    }
  };
}
export {
  installAnnouncements
};
