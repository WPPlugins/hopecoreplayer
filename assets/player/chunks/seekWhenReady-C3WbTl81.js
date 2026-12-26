/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
function seekWhenReady(v, seconds, { done, attempts = 3, guardMs = 0 } = {}) {
  let finished = false;
  let ownSeek = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    if (guardMs > 0) guard();
    done == null ? void 0 : done();
  };
  const timer = done ? setTimeout(finish, 3e3) : void 0;
  const seekTo = () => {
    ownSeek = true;
    v.currentTime = seconds;
  };
  const attempt = () => {
    ownSeek = false;
    if (Math.abs(v.currentTime - seconds) <= 0.5 || attempts-- <= 0) return finish();
    v.addEventListener("seeked", attempt, { once: true });
    seekTo();
  };
  const guard = () => {
    let reapplied = 0;
    const ac = new AbortController();
    const stop = () => {
      clearTimeout(guardTimer);
      ac.abort();
    };
    const check = () => {
      if (ownSeek || v.seeking || v.currentTime >= seconds - 1) return;
      if (reapplied++ >= 2) return stop();
      seekTo();
    };
    const onSeeking = () => {
      if (!ownSeek) stop();
    };
    const onSeeked = () => {
      ownSeek = false;
    };
    const signal = ac.signal;
    v.addEventListener("timeupdate", check, { signal });
    v.addEventListener("playing", check, { signal });
    v.addEventListener("seeking", onSeeking, { signal });
    v.addEventListener("seeked", onSeeked, { signal });
    const guardTimer = setTimeout(stop, guardMs);
  };
  if (v.readyState >= 1) attempt();
  else v.addEventListener("loadedmetadata", attempt, { once: true });
}
export {
  seekWhenReady as s
};
