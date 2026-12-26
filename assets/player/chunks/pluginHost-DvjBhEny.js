/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { P as PLUGIN_API_VERSION, m as matchesKey, s as storageRemove, b as storageSet, e as storageGet, p as parseKey, o as onPrivacyChange, g as getPrivacy, c as createIcon } from "./player-Fg5MUbEH.js";
import { i as isScrubbing } from "./scrub-COgEm0Sa.js";
const DEFAULT_BREAK_TIMEOUT_MS = 6e4;
const PREROLL_GATE_TIMEOUT_MS = 15e3;
const DEFAULT_PAUSE_DELAY_MS = 300;
const BLOCKED_KEYS = /* @__PURE__ */ new Set([" ", "k", "j", "l", "ArrowLeft", "ArrowRight", ",", "."]);
class PluginAds {
  constructor(ctx) {
    __publicField(this, "active", null);
    __publicField(this, "prerolls", []);
    __publicField(this, "mids", []);
    __publicField(this, "pauses", []);
    __publicField(this, "endeds", []);
    __publicField(this, "transforms", []);
    __publicField(this, "prerollDone", false);
    __publicField(this, "gateRunning", false);
    __publicField(this, "contentStarted", false);
    __publicField(this, "lastPos", 0);
    __publicField(this, "seekPending", false);
    __publicField(this, "pauseTimer", null);
    __publicField(this, "pauseCleanups", []);
    __publicField(this, "abort", new AbortController());
    // ── Olaylar ──
    __publicField(this, "onLoadStart", () => {
      this.prerollDone = false;
      this.contentStarted = false;
      this.lastPos = 0;
      for (const m of this.mids) m.fired.clear();
      this.clearPause();
    });
    __publicField(this, "onPlay", () => {
      const v = this.ctx.video;
      if (isScrubbing(v)) return;
      if (this.active || this.gateRunning) {
        v.pause();
        return;
      }
      this.clearPause();
      if (this.prerollDone || !this.prerolls.length || this.ctx.isAdPlaying()) return;
      this.prerollDone = true;
      v.pause();
      void this.runPrerolls();
    });
    __publicField(this, "onPlaying", () => {
      if (!this.active && !this.ctx.isAdPlaying()) this.contentStarted = true;
    });
    __publicField(this, "onSeeking", () => {
      this.seekPending = true;
    });
    __publicField(this, "onTimeUpdate", () => {
      const v = this.ctx.video;
      const pos = v.currentTime;
      const prev = this.lastPos;
      this.lastPos = pos;
      const seeked = this.seekPending;
      this.seekPending = false;
      if (this.active || this.ctx.isAdPlaying() || v.paused || v.seeking || pos <= prev) return;
      for (const m of this.mids) {
        const crossed = m.marks.filter((s) => prev < s && s <= pos && !m.fired.has(s));
        if (!crossed.length) continue;
        for (const s of crossed) m.fired.add(s);
        if (seeked && m.seekPast === "skip") continue;
        m.fire(crossed[crossed.length - 1]);
      }
    });
    __publicField(this, "onPause", () => {
      const v = this.ctx.video;
      if (isScrubbing(v)) return;
      if (!this.pauses.length || v.ended || v.seeking || this.active || this.gateRunning || this.ctx.isAdPlaying()) return;
      this.clearPause();
      const delay = Math.min(...this.pauses.map((p) => p.delayMs));
      this.pauseTimer = setTimeout(() => {
        this.pauseTimer = null;
        if (!v.paused || v.ended || this.active || this.ctx.isAdPlaying()) return;
        for (const p of this.pauses) {
          try {
            const cleanup = p.run();
            if (typeof cleanup === "function") this.pauseCleanups.push(cleanup);
          } catch (err) {
            this.ctx.log(`Plugin "${p.owner}" failed in ads.onPause: ${(err == null ? void 0 : err.message) ?? err}`, { plugin: p.owner });
          }
        }
      }, delay);
    });
    __publicField(this, "onEnded", () => {
      this.clearPause();
      for (const e of this.endeds) e.run();
    });
    __publicField(this, "onKeyDown", (e) => {
      if ((this.active || this.gateRunning) && BLOCKED_KEYS.has(e.key)) e.preventDefault();
    });
    this.ctx = ctx;
    const v = ctx.video;
    const signal = this.abort.signal;
    const o = { signal };
    const c = { capture: true, signal };
    v.addEventListener("loadstart", this.onLoadStart, o);
    v.addEventListener("play", this.onPlay, c);
    v.addEventListener("playing", this.onPlaying, o);
    v.addEventListener("timeupdate", this.onTimeUpdate, o);
    v.addEventListener("seeking", this.onSeeking, o);
    v.addEventListener("pause", this.onPause, o);
    v.addEventListener("ended", this.onEnded, c);
    ctx.element.addEventListener("keydown", this.onKeyDown, c);
  }
  destroy() {
    var _a;
    this.abort.abort();
    (_a = this.active) == null ? void 0 : _a.finish();
    this.clearPause();
  }
  /** Eklenti kaldırılınca onun kayıtları ve süren arası. */
  removeOwner(owner) {
    var _a;
    this.prerolls = this.prerolls.filter((x) => x.owner !== owner);
    this.mids = this.mids.filter((x) => x.owner !== owner);
    this.pauses = this.pauses.filter((x) => x.owner !== owner);
    this.endeds = this.endeds.filter((x) => x.owner !== owner);
    this.transforms = this.transforms.filter((x) => x.owner !== owner);
    if (((_a = this.active) == null ? void 0 : _a.owner) === owner) this.active.finish();
  }
  /** IMA isteği öncesi tüm eklentilerin dönüşümleri. */
  transformTag(url, type) {
    let out = url;
    for (const t of this.transforms) {
      try {
        const next = t.fn(out, type);
        if (typeof next === "string" && next) out = next;
      } catch (err) {
        this.ctx.log(`Plugin "${t.owner}" failed in ads.transformTag: ${(err == null ? void 0 : err.message) ?? err}`, { plugin: t.owner });
      }
    }
    return out;
  }
  /** Bir eklentiye verilen `ads` nesnesi. */
  api(owner, guard) {
    const add = (list, item) => {
      list.push(item);
      return () => {
        const i = list.indexOf(item);
        if (i >= 0) list.splice(i, 1);
      };
    };
    return {
      requestBreak: (run, options) => this.requestBreak(owner, run, options),
      beforeContent: (run) => add(this.prerolls, { owner, run }),
      atTime: (seconds, run, options) => {
        const marks = (Array.isArray(seconds) ? seconds : [seconds]).filter((s) => Number.isFinite(s) && s >= 0).sort((a, b) => a - b);
        const fire = guard((m) => run(m), "ads.atTime");
        return add(this.mids, { owner, marks, fired: /* @__PURE__ */ new Set(), seekPast: (options == null ? void 0 : options.seekPast) ?? "last", fire });
      },
      onPause: (run, options) => add(this.pauses, { owner, run: () => run(), delayMs: (options == null ? void 0 : options.delayMs) ?? DEFAULT_PAUSE_DELAY_MS }),
      onEnded: (run) => add(this.endeds, { owner, run: guard(() => run(), "ads.onEnded") }),
      transformTag: (fn) => add(this.transforms, { owner, fn })
    };
  }
  // ── Reklam arası ──
  requestBreak(owner, run, options) {
    if (this.active || this.ctx.isAdPlaying()) return Promise.resolve(false);
    const v = this.ctx.video;
    const type = (options == null ? void 0 : options.type) ?? (v.ended ? "postroll" : !this.contentStarted ? "preroll" : "midroll");
    const wasPlaying = !v.paused && !v.ended;
    if (!v.paused) v.pause();
    this.ctx.blockAds();
    const layer = document.createElement("div");
    layer.className = "hp-plugin-layer hp-plugin-ad";
    layer.setAttribute("part", `plugin-ad plugin-${owner}`);
    layer.dataset.plugin = owner;
    layer.dataset.position = "fill";
    layer.toggleAttribute("data-above", true);
    layer.toggleAttribute("data-interactive", true);
    for (const ev of ["pointerdown", "mousedown", "mouseup", "touchstart", "touchend", "click", "dblclick"]) layer.addEventListener(ev, (e) => e.stopPropagation());
    this.ctx.videoArea.appendChild(layer);
    const ctrl = new AbortController();
    this.emit("hp:adstart", type, owner);
    return new Promise((resolve2) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        ctrl.abort();
        layer.remove();
        this.active = null;
        this.ctx.unblockAds();
        this.emit("hp:adend", type, owner);
        if (wasPlaying && type !== "postroll") void v.play().catch(() => {
        });
        resolve2(true);
      };
      const timer = setTimeout(() => {
        this.ctx.log(`Plugin "${owner}" ad break timed out`, { plugin: owner, type });
        finish();
      }, (options == null ? void 0 : options.timeoutMs) ?? DEFAULT_BREAK_TIMEOUT_MS);
      this.active = { owner, finish };
      const fail = (err) => {
        this.ctx.log(`Plugin "${owner}" failed in ads.requestBreak: ${(err == null ? void 0 : err.message) ?? err}`, { plugin: owner, type });
        finish();
      };
      try {
        Promise.resolve(run({ type, layer, signal: ctrl.signal, end: finish })).then(finish, fail);
      } catch (err) {
        fail(err);
      }
    });
  }
  emit(name, type, plugin) {
    this.ctx.element.dispatchEvent(new CustomEvent(name, { detail: { type, linear: true, plugin } }));
  }
  async runPrerolls() {
    this.gateRunning = true;
    const all = Promise.all(
      this.prerolls.map(
        (p) => Promise.resolve().then(() => p.run()).catch((err) => this.ctx.log(`Plugin "${p.owner}" failed in ads.beforeContent: ${(err == null ? void 0 : err.message) ?? err}`, { plugin: p.owner }))
      )
    );
    await Promise.race([all, new Promise((r) => setTimeout(r, PREROLL_GATE_TIMEOUT_MS))]);
    while (this.active) await new Promise((r) => setTimeout(r, 100));
    this.gateRunning = false;
    void this.ctx.video.play().catch(() => {
    });
  }
  clearPause() {
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    this.pauseTimer = null;
    for (const c of this.pauseCleanups.splice(0)) {
      try {
        c();
      } catch {
      }
    }
  }
}
const resolve = (label) => typeof label === "function" ? label() : label;
class PluginHost {
  constructor(ctx) {
    __publicField(this, "instances", /* @__PURE__ */ new Map());
    __publicField(this, "shortcutList", []);
    __publicField(this, "syncSeq", 0);
    __publicField(this, "toastEl", null);
    __publicField(this, "toastTimer", null);
    /** Ayar satırı anahtarları. */
    __publicField(this, "keySeq", 0);
    __publicField(this, "ads");
    __publicField(this, "onKeyDown", (e) => {
      if (e.defaultPrevented) return;
      const target = e.composedPath()[0];
      if (target instanceof HTMLElement && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))) return;
      for (const s of this.shortcutList) {
        if (matchesKey(s.spec, e)) {
          e.preventDefault();
          s.handler(e);
          return;
        }
      }
    });
    this.ctx = ctx;
    ctx.element.addEventListener("keydown", this.onKeyDown);
    this.ads = new PluginAds(ctx);
  }
  /** IMA tag'i eklenti dönüşümlerinden geçirir. */
  transformAdTag(url, type) {
    return this.ads.transformTag(url, type);
  }
  /** Listeye eşitler: kurar, kaldırır, günceller (aynı adlıda sonraki kazanır). */
  async sync(builtin, user) {
    const seq = ++this.syncSeq;
    const resolved = await Promise.all([...builtin, ...user].map((e) => this.resolveEntry(e)));
    if (seq !== this.syncSeq) return;
    const wanted = /* @__PURE__ */ new Map();
    for (const r of resolved) if (r) wanted.set(r.plugin.name, r);
    for (const [name, inst] of this.instances) if (!wanted.has(name)) this.dispose(name, inst);
    for (const [name, { plugin, options }] of wanted) {
      const key = optionsKey(options);
      const inst = this.instances.get(name);
      if (inst && inst.plugin === plugin) {
        if (inst.optionsKey === key) continue;
        if (plugin.update) {
          inst.optionsKey = key;
          this.guard(name, () => plugin.update(options))();
          continue;
        }
      }
      if (inst) this.dispose(name, inst);
      await this.install(plugin, options, key);
    }
  }
  /** Dil değişince. */
  refreshLabels() {
    for (const [name, inst] of this.instances) {
      for (const fn of inst.relabel) this.guard(name, fn)();
      for (const fn of inst.localeHandlers) this.guard(name, () => fn(this.ctx.locale()))();
    }
  }
  /** `?` listesi için. */
  shortcuts() {
    return this.shortcutList.filter((s) => s.description !== void 0).map((s) => ({ keys: [s.label], description: resolve(s.description) }));
  }
  has(name) {
    return this.instances.has(name);
  }
  destroy() {
    var _a;
    ++this.syncSeq;
    for (const [name, inst] of this.instances) this.dispose(name, inst);
    this.ctx.element.removeEventListener("keydown", this.onKeyDown);
    this.ads.destroy();
    (_a = this.toastEl) == null ? void 0 : _a.remove();
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }
  // ── Kurulum ──
  async resolveEntry(entry) {
    const [target, options] = Array.isArray(entry) ? entry : [entry, void 0];
    try {
      if (typeof target === "function") {
        const mod = await target();
        const plugin = "setup" in mod ? mod : "default" in mod ? mod.default : mod.plugin;
        return plugin && typeof plugin.setup === "function" ? { plugin, options } : null;
      }
      return target && typeof target.setup === "function" && typeof target.name === "string" ? { plugin: target, options } : null;
    } catch (err) {
      this.ctx.log(`Plugin could not be loaded: ${(err == null ? void 0 : err.message) ?? err}`, { plugin: typeof target === "function" ? "loader" : String(target == null ? void 0 : target.name) });
      return null;
    }
  }
  async install(plugin, options, key) {
    const name = plugin.name;
    if (plugin.apiVersion && plugin.apiVersion > PLUGIN_API_VERSION) {
      this.ctx.log(`Plugin "${name}" was written for plugin API v${plugin.apiVersion}; this player has v${PLUGIN_API_VERSION}`, { plugin: name });
    }
    const inst = { plugin, optionsKey: key, api: null, disposers: [], relabel: [], localeHandlers: [], cleanup: null, removed: false };
    inst.api = this.createApi(inst);
    this.instances.set(name, inst);
    try {
      const result = await plugin.setup(inst.api, options);
      if (inst.removed) {
        if (typeof result === "function") this.guard(name, result)();
        return;
      }
      if (typeof result === "function") inst.cleanup = result;
    } catch (err) {
      this.report(name, err, "setup");
      this.dispose(name, inst);
    }
  }
  dispose(name, inst) {
    if (inst.removed) return;
    inst.removed = true;
    if (this.instances.get(name) === inst) this.instances.delete(name);
    if (inst.cleanup) this.guard(name, inst.cleanup)();
    for (const d of inst.disposers.reverse()) {
      try {
        d();
      } catch {
      }
    }
    inst.disposers = [];
    this.ads.removeOwner(name);
    for (let i = this.shortcutList.length - 1; i >= 0; i--) if (this.shortcutList[i].owner === name) this.shortcutList.splice(i, 1);
  }
  report(name, err, where) {
    const message = (err == null ? void 0 : err.message) ?? String(err);
    this.ctx.log(`Plugin "${name}" failed in ${where}: ${message}`, { plugin: name });
    console.error(`[hope-player] plugin "${name}" (${where}):`, err);
  }
  /** Eklenti kodu hep bundan çağrılır; hata player'a geçmez. */
  guard(name, fn, where = "handler") {
    return (...args) => {
      try {
        const r = fn(...args);
        if (r instanceof Promise) r.catch((err) => this.report(name, err, where));
      } catch (err) {
        this.report(name, err, where);
      }
    };
  }
  // ── PlayerApi ──
  createApi(inst) {
    const ctx = this.ctx;
    const name = inst.plugin.name;
    const track = (dispose) => {
      if (inst.removed) dispose();
      else inst.disposers.push(dispose);
    };
    const guard = (fn, where) => this.guard(name, fn, where);
    const strings = {};
    const on = (event, handler, once = false) => {
      const target = event.includes(":") ? ctx.element : ctx.video;
      const wrapped = guard((ev) => {
        if (once) off();
        handler(ev);
      }, `on(${event})`);
      target.addEventListener(event, wrapped);
      let done = false;
      const off = () => {
        if (done) return;
        done = true;
        target.removeEventListener(event, wrapped);
      };
      track(off);
      return off;
    };
    const api = {
      plugin: name,
      apiVersion: PLUGIN_API_VERSION,
      element: ctx.element,
      video: ctx.video,
      state: ctx.state,
      get locale() {
        return ctx.locale();
      },
      labels: ctx.labels,
      get currentTime() {
        return ctx.video.currentTime;
      },
      get duration() {
        return ctx.video.duration;
      },
      get paused() {
        return ctx.video.paused;
      },
      get isLive() {
        return ctx.video.duration === Infinity;
      },
      get isAdPlaying() {
        return ctx.isAdPlaying();
      },
      get isFullscreen() {
        return ctx.isFullscreen();
      },
      get src() {
        return ctx.currentSrc();
      },
      get privacy() {
        return { ...getPrivacy() };
      },
      play: () => ctx.video.play(),
      pause: () => ctx.video.pause(),
      seek: (time) => {
        if (Number.isFinite(time)) ctx.video.currentTime = Math.max(0, time);
      },
      on: (event, handler) => on(event, handler),
      once: (event, handler) => on(event, handler, true),
      emit: (event, detail) => {
        ctx.element.dispatchEvent(new CustomEvent(`${name}:${event}`, { detail, bubbles: true, composed: true }));
      },
      onSourceChange: (handler) => on("loadstart", () => handler(ctx.currentSrc())),
      onLocaleChange: (handler) => {
        inst.localeHandlers.push(handler);
        const off = () => {
          const i = inst.localeHandlers.indexOf(handler);
          if (i >= 0) inst.localeHandlers.splice(i, 1);
        };
        track(off);
        return off;
      },
      onDestroy: (handler) => track(guard(handler, "onDestroy")),
      onPrivacyChange: (handler) => {
        const off = onPrivacyChange((state) => guard(handler, "onPrivacyChange")({ ...state }));
        track(off);
        return off;
      },
      setTimeout: (handler, ms) => {
        const id = window.setTimeout(guard(handler, "setTimeout"), ms);
        track(() => clearTimeout(id));
        return id;
      },
      setInterval: (handler, ms) => {
        const id = window.setInterval(guard(handler, "setInterval"), ms);
        track(() => clearInterval(id));
        return id;
      },
      ui: {
        addButton: (o) => this.addButton(inst, o, track, guard),
        addLayer: (o) => this.addLayer(inst, o ?? {}, track),
        toast: (message, o) => this.toast(message, o == null ? void 0 : o.durationMs)
      },
      settings: {
        addToggle: (o) => {
          const key = `plugin:${name}:toggle:${++this.keySeq}`;
          const register = () => ctx.settings.registerToggle({
            key,
            label: resolve(o.label),
            getValueLabel: () => o.get() ? onOff(ctx.labels, true) : onOff(ctx.labels, false),
            onToggle: guard(() => o.set(!o.get()), "settings.toggle")
          });
          register();
          inst.relabel.push(register);
          track(() => ctx.settings.unregisterToggle(key));
          return settingsHandle(register, () => ctx.settings.unregisterToggle(key));
        },
        addSelect: (o) => {
          const key = `plugin:${name}:select:${++this.keySeq}`;
          const list = () => typeof o.options === "function" ? o.options() : o.options;
          const register = () => ctx.settings.registerSubmenu({
            key,
            title: resolve(o.label),
            getValueLabel: () => {
              const current = list().find((x) => x.value === o.get());
              return current ? resolve(current.label) : "";
            },
            getItems: () => list().map((x) => ({ label: resolve(x.label), active: x.value === o.get(), onSelect: guard(() => o.set(x.value), "settings.select") }))
          });
          register();
          inst.relabel.push(register);
          track(() => ctx.settings.unregisterSubmenu(key));
          return settingsHandle(register, () => ctx.settings.unregisterSubmenu(key));
        },
        addSubmenu: (o) => {
          const key = `plugin:${name}:submenu:${++this.keySeq}`;
          const register = () => ctx.settings.registerSubmenu({
            key,
            title: resolve(o.label),
            getValueLabel: () => o.value ? o.value() : "",
            getItems: () => o.items().map((x) => ({ label: resolve(x.label), active: !!x.active, onSelect: guard(() => x.onSelect(), "settings.submenu") }))
          });
          register();
          inst.relabel.push(register);
          track(() => ctx.settings.unregisterSubmenu(key));
          return settingsHandle(register, () => ctx.settings.unregisterSubmenu(key));
        }
      },
      keys: {
        add: (key, handler, description) => {
          const entry = { owner: name, spec: parseKey(key), label: key, description, handler: guard(handler, `keys(${key})`) };
          this.shortcutList.push(entry);
          const off = () => {
            const i = this.shortcutList.indexOf(entry);
            if (i >= 0) this.shortcutList.splice(i, 1);
          };
          track(off);
          return off;
        }
      },
      i18n: {
        add: (more) => {
          for (const [locale, values] of Object.entries(more)) strings[locale] = { ...strings[locale], ...values };
        },
        t: (key, fallback) => {
          var _a, _b;
          return ((_a = strings[ctx.locale()]) == null ? void 0 : _a[key]) ?? ((_b = strings.en) == null ? void 0 : _b[key]) ?? fallback ?? key;
        }
      },
      storage: {
        get: (key, fallback) => {
          try {
            const raw = storageGet(storageKey(name, key));
            return raw === null ? fallback : JSON.parse(raw);
          } catch {
            return fallback;
          }
        },
        set: (key, value) => {
          try {
            storageSet(storageKey(name, key), JSON.stringify(value));
          } catch {
          }
        },
        remove: (key) => {
          try {
            storageRemove(storageKey(name, key));
          } catch {
          }
        }
      },
      ads: (() => {
        const raw = this.ads.api(name, guard);
        const tracked = (fn) => ((...a) => {
          const off = fn(...a);
          track(off);
          return off;
        });
        return {
          requestBreak: raw.requestBreak,
          beforeContent: tracked(raw.beforeContent),
          atTime: tracked(raw.atTime),
          onPause: tracked(raw.onPause),
          onEnded: tracked(raw.onEnded),
          transformTag: tracked(raw.transformTag)
        };
      })(),
      log: (message, details) => ctx.log(message, { plugin: name, ...details })
    };
    return api;
  }
  addButton(inst, o, track, guard) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hp-chip hp-plugin-btn hp:flex hp:items-center hp:justify-center hp:w-[var(--hp-ctrl-btn-size)] hp:h-[var(--hp-ctrl-btn-size)] hp:cursor-pointer hp:shrink-0";
    btn.setAttribute("part", `plugin-button plugin-${inst.plugin.name}`);
    btn.dataset.plugin = inst.plugin.name;
    let label = o.label;
    let active = !!o.active;
    const setIcon = (icon) => {
      var _a;
      btn.textContent = "";
      if (icon.trim().startsWith("<")) {
        btn.insertAdjacentHTML("beforeend", icon);
        (_a = btn.querySelector("svg")) == null ? void 0 : _a.setAttribute("aria-hidden", "true");
      } else btn.appendChild(createIcon(icon, "hp:text-[length:var(--hp-ctrl-icon-size)]"));
    };
    const applyLabel = () => btn.setAttribute("aria-label", resolve(label));
    const applyActive = () => {
      if (o.active !== void 0) btn.setAttribute("aria-pressed", String(active));
    };
    setIcon(o.icon);
    applyLabel();
    applyActive();
    inst.relabel.push(applyLabel);
    const handle = {
      el: btn,
      get active() {
        return active;
      },
      setLabel: (l) => {
        label = l;
        applyLabel();
      },
      setIcon,
      setActive: (a) => {
        active = a;
        btn.setAttribute("aria-pressed", String(a));
      },
      show: () => {
        btn.style.display = "";
      },
      hide: () => {
        btn.style.display = "none";
      },
      remove: () => btn.remove()
    };
    if (o.onClick) {
      const click = guard((e) => o.onClick(e, handle), "button.onClick");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        click(e);
      });
    }
    this.ctx.addControlButton(btn, o.position ?? "right", { key: o.id ?? inst.plugin.name, before: o.before, after: o.after });
    track(() => btn.remove());
    return handle;
  }
  addLayer(inst, o, track) {
    const el = document.createElement("div");
    el.className = "hp-plugin-layer";
    el.setAttribute("part", `plugin-layer plugin-${inst.plugin.name}`);
    el.dataset.plugin = inst.plugin.name;
    el.dataset.position = o.position ?? "fill";
    el.toggleAttribute("data-autohide", !!o.autoHide);
    el.toggleAttribute("data-interactive", !!o.interactive);
    el.toggleAttribute("data-above", !!o.above);
    let visible = o.visible !== false;
    el.hidden = !visible;
    if (o.above) this.ctx.videoArea.appendChild(el);
    else this.ctx.videoArea.insertBefore(el, this.ctx.chromeEl);
    let style = null;
    if (o.css) {
      style = document.createElement("style");
      style.textContent = o.css;
      el.before(style);
    }
    const removeAll = () => {
      el.remove();
      style == null ? void 0 : style.remove();
    };
    if (o.interactive) {
      for (const ev of ["pointerdown", "mousedown", "mouseup", "touchstart", "touchend", "click", "dblclick"]) el.addEventListener(ev, (e) => e.stopPropagation());
    }
    track(removeAll);
    const set = (v) => {
      visible = v;
      el.hidden = !v;
    };
    return {
      el,
      get visible() {
        return visible;
      },
      show: () => set(true),
      hide: () => set(false),
      toggle: (force) => set(force ?? !visible),
      remove: removeAll
    };
  }
  toast(message, durationMs = 2500) {
    if (!this.toastEl) {
      this.toastEl = document.createElement("div");
      this.toastEl.className = "hp-plugin-toast";
      this.toastEl.setAttribute("part", "plugin-toast");
      this.toastEl.setAttribute("role", "status");
      this.toastEl.setAttribute("aria-live", "polite");
      this.ctx.videoArea.appendChild(this.toastEl);
    }
    this.toastEl.textContent = message;
    this.toastEl.setAttribute("data-visible", "");
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      var _a;
      return (_a = this.toastEl) == null ? void 0 : _a.removeAttribute("data-visible");
    }, Math.max(500, durationMs));
  }
}
function settingsHandle(register, remove) {
  return { refresh: register, remove };
}
function onOff(labels, on) {
  const value = on ? labels.a11yOn : labels.a11yOff;
  return typeof value === "string" ? value : on ? "On" : "Off";
}
function storageKey(plugin, key) {
  return `hp-plugin:${plugin}:${key}`;
}
function optionsKey(options) {
  try {
    return JSON.stringify(options ?? null, (_k, v) => typeof v === "function" ? `fn:${v.name ?? ""}` : v);
  } catch {
    return String(Math.random());
  }
}
export {
  PLUGIN_API_VERSION,
  PluginHost
};
