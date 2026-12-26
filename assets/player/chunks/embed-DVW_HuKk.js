/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
function startOf(u) {
  var _a;
  const raw = u.searchParams.get("t") ?? u.searchParams.get("start") ?? ((_a = /(?:^|&)t=([^&]+)/.exec(u.hash.slice(1))) == null ? void 0 : _a[1]);
  if (!raw) return void 0;
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(raw);
  if (!m) return void 0;
  const s = Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
  return s > 0 ? s : void 0;
}
function parseEmbed(src, type) {
  var _a;
  let u;
  try {
    u = new URL(src, typeof location === "undefined" ? "https://localhost" : location.href);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m|music)\./, "");
  const t = type == null ? void 0 : type.toLowerCase();
  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com" || t === "video/youtube") {
    const id = host === "youtu.be" ? u.pathname.slice(1) : u.searchParams.get("v") ?? ((_a = /^\/(?:embed|shorts|live|v)\/([^/?#]+)/.exec(u.pathname)) == null ? void 0 : _a[1]);
    return id && /^[\w-]{6,}$/.test(id) ? { provider: "youtube", id, start: startOf(u), url: src } : null;
  }
  return null;
}
const scripts = /* @__PURE__ */ new Map();
function loadScript(src) {
  let p = scripts.get(src);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`script ${src}`));
      document.head.appendChild(s);
    });
    scripts.set(src, p);
    p.catch(() => scripts.delete(src));
  }
  return p;
}
const ranges = (end) => ({ length: end > 0 ? 1 : 0, start: () => 0, end: () => end });
function attachEmbed(video, source) {
  const host = document.createElement("div");
  host.className = "hp-embed";
  host.setAttribute("part", "embed");
  const mount = document.createElement("div");
  host.appendChild(mount);
  video.before(host);
  video.setAttribute("data-embed", source.provider);
  const st = {
    paused: true,
    ended: false,
    seeking: false,
    time: source.start ?? 0,
    timeAt: performance.now(),
    duration: NaN,
    volume: video.volume,
    muted: video.muted,
    rate: 1,
    readyState: 0,
    loaded: 0,
    error: null
  };
  let driver = null;
  let destroyed = false;
  let wantPlay = false;
  let ticker = null;
  const emit = (type) => void video.dispatchEvent(new Event(type));
  const now = () => st.paused || st.seeking || st.readyState < 3 ? st.time : st.time + (performance.now() - st.timeAt) / 1e3 * st.rate;
  const setTime = (t) => {
    st.time = t;
    st.timeAt = performance.now();
  };
  const props = {
    currentTime: {
      get: now,
      set: (t) => {
        const target = Math.max(0, Number.isFinite(st.duration) ? Math.min(t, st.duration) : t);
        setTime(target);
        st.ended = false;
        st.seeking = true;
        emit("seeking");
        driver == null ? void 0 : driver.seek(target);
        emit("timeupdate");
      }
    },
    duration: { get: () => st.duration },
    paused: { get: () => st.paused },
    ended: { get: () => st.ended },
    seeking: { get: () => st.seeking },
    readyState: { get: () => st.readyState },
    networkState: { get: () => st.readyState ? 1 : 2 },
    error: { get: () => st.error },
    currentSrc: { get: () => source.url },
    // Gerçek çözünürlük bilinmiyor — 0: kalite rozeti çıkmaz.
    videoWidth: { value: 0 },
    videoHeight: { value: 0 },
    buffered: { get: () => ranges(st.loaded * (st.duration || 0)) },
    seekable: { get: () => ranges(st.duration || 0) },
    // Kare geri çağrısı yok — seek bar saatle ilerler.
    requestVideoFrameCallback: { value: void 0 },
    volume: {
      get: () => st.volume,
      set: (v) => {
        st.volume = Math.min(1, Math.max(0, v));
        driver == null ? void 0 : driver.setVolume(st.volume);
        emit("volumechange");
      }
    },
    muted: {
      get: () => st.muted,
      set: (m) => {
        if (st.muted === !!m) return;
        st.muted = !!m;
        driver == null ? void 0 : driver.setMuted(st.muted);
        emit("volumechange");
      }
    },
    playbackRate: {
      get: () => st.rate,
      set: (r) => {
        setTime(now());
        st.rate = r;
        driver == null ? void 0 : driver.setRate(r);
        emit("ratechange");
      }
    },
    play: {
      value: () => {
        if (st.error) return Promise.reject(new DOMException("embed error", "NotSupportedError"));
        if (st.ended) setTime(0);
        st.ended = false;
        if (st.paused) {
          st.paused = false;
          emit("play");
        }
        if (driver) driver.play();
        else wantPlay = true;
        return Promise.resolve();
      }
    },
    pause: {
      value: () => {
        wantPlay = false;
        if (st.paused) return;
        setTime(now());
        st.paused = true;
        driver == null ? void 0 : driver.pause();
        emit("pause");
      }
    },
    load: { value: () => {
    } },
    canPlayType: { value: () => "" }
  };
  Object.defineProperties(video, Object.fromEntries(Object.entries(props).map(([k, d]) => [k, { ...d, configurable: true }])));
  const on = {
    ready(duration) {
      if (!driver) return;
      if (Number.isFinite(duration) && duration > 0) st.duration = duration;
      st.readyState = 4;
      driver.setVolume(st.volume);
      driver.setMuted(st.muted);
      if (st.rate !== 1) driver.setRate(st.rate);
      if (st.time > 0) driver.seek(st.time);
      for (const e of ["loadstart", "durationchange", "loadedmetadata", "loadeddata", "canplay", "canplaythrough"]) emit(e);
      if (wantPlay || !st.paused) {
        wantPlay = false;
        driver.play();
      }
    },
    playing(t) {
      setTime(t);
      st.seeking && (st.seeking = false, emit("seeked"));
      if (st.paused) {
        st.paused = false;
        emit("play");
      }
      st.readyState = 4;
      video.setAttribute("data-embed-started", "");
      emit("playing");
      startTicker();
    },
    paused(t) {
      setTime(t);
      st.seeking && (st.seeking = false, emit("seeked"));
      stopTicker();
      if (!st.paused) {
        st.paused = true;
        emit("pause");
      }
      emit("timeupdate");
    },
    buffering(t) {
      setTime(t);
      st.readyState = 2;
      emit("waiting");
    },
    ended() {
      stopTicker();
      setTime(st.duration || st.time);
      st.paused = true;
      st.ended = true;
      emit("timeupdate");
      emit("pause");
      emit("ended");
    },
    time(t, duration) {
      if (duration && duration !== st.duration && Number.isFinite(duration)) {
        st.duration = duration;
        emit("durationchange");
      }
      if (st.seeking && Math.abs(t - st.time) < 1.5) {
        st.seeking = false;
        emit("seeked");
      }
      if (!st.seeking) setTime(t);
      emit("timeupdate");
    },
    progress(fraction) {
      st.loaded = Math.min(1, Math.max(0, fraction));
      emit("progress");
    },
    volume(v, m) {
      if (Math.abs(v - st.volume) < 0.01 && m === st.muted) return;
      st.volume = v;
      st.muted = m;
      emit("volumechange");
    },
    rate(r) {
      if (r === st.rate) return;
      setTime(now());
      st.rate = r;
      emit("ratechange");
    },
    error(message) {
      stopTicker();
      st.error = { code: 4, message };
      emit("error");
    }
  };
  let poll = null;
  const startTicker = () => {
    if (ticker || !poll) return;
    ticker = setInterval(poll, 250);
  };
  const stopTicker = () => {
    if (ticker) clearInterval(ticker);
    ticker = null;
  };
  youtube(mount, source, on, (d, p) => {
    if (destroyed) return d.destroy();
    driver = d;
    poll = p;
  }).catch((e) => !destroyed && on.error(e.message));
  return () => {
    destroyed = true;
    stopTicker();
    driver == null ? void 0 : driver.destroy();
    host.remove();
    video.removeAttribute("data-embed");
    video.removeAttribute("data-embed-started");
    for (const k of Object.keys(props)) delete video[k];
  };
  async function youtube(el, src, ev, ready) {
    var _a;
    const w = window;
    if (!((_a = w.YT) == null ? void 0 : _a.Player)) {
      await new Promise((resolve, reject) => {
        const prev = w.onYouTubeIframeAPIReady;
        w.onYouTubeIframeAPIReady = () => {
          prev == null ? void 0 : prev();
          resolve();
        };
        loadScript("https://www.youtube.com/iframe_api").catch(reject);
      });
    }
    let p = null;
    const poll2 = () => {
      if (!p) return;
      ev.time(p.getCurrentTime(), p.getDuration());
      ev.progress(p.getVideoLoadedFraction());
      ev.volume(p.getVolume() / 100, p.isMuted());
    };
    p = new w.YT.Player(el, {
      host: "https://www.youtube-nocookie.com",
      videoId: src.id,
      width: "100%",
      height: "100%",
      playerVars: { controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, modestbranding: 1, playsinline: 1, rel: 0, start: Math.floor(src.start ?? 0), origin: location.origin },
      events: {
        onReady: () => {
          ready(
            {
              play: () => p.playVideo(),
              pause: () => p.pauseVideo(),
              seek: (t) => p.seekTo(t, true),
              setVolume: (v) => p.setVolume(Math.round(v * 100)),
              setMuted: (m) => m ? p.mute() : p.unMute(),
              setRate: (r) => p.setPlaybackRate(r),
              destroy: () => p.destroy()
            },
            poll2
          );
          ev.ready(p.getDuration());
        },
        onStateChange: (e) => {
          const t = p.getCurrentTime();
          if (e.data === 1) ev.playing(t);
          else if (e.data === 2) ev.paused(t);
          else if (e.data === 3) ev.buffering(t);
          else if (e.data === 0) ev.ended();
          poll2();
        },
        onPlaybackRateChange: (e) => ev.rate(e.data),
        onError: (e) => ev.error(`YouTube error ${e.data}`)
      }
    });
  }
}
export {
  attachEmbed,
  parseEmbed
};
