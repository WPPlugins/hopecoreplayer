/*! HopeCorePlayer 1.23.1, unminified build of https://github.com/umutyaldiz/hopecoreplayer (packages/core/src); build steps: readme.txt, "Source code and building". */
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const PTS_WRAP = 2 ** 33;
const CUEI = 1129661769;
class Bits {
  constructor(b) {
    __publicField(this, "pos", 0);
    this.b = b;
  }
  get byte() {
    return this.pos >> 3;
  }
  read(n) {
    let v = 0;
    for (let i = 0; i < n; i++) {
      const byte = this.b[this.pos >> 3];
      if (byte === void 0) throw new RangeError("scte35: eof");
      v = v * 2 + (byte >> 7 - (this.pos & 7) & 1);
      this.pos++;
    }
    return v;
  }
  skip(n) {
    this.pos += n;
  }
  seek(byte) {
    this.pos = byte * 8;
  }
  bytes(n) {
    const start = this.pos >> 3;
    this.pos += n * 8;
    return this.b.subarray(start, start + n);
  }
}
const SEGMENTATION_TYPES = {
  0: "Not Indicated",
  1: "Content Identification",
  2: "Call Ad Server",
  16: "Program Start",
  17: "Program End",
  18: "Program Early Termination",
  19: "Program Breakaway",
  20: "Program Resumption",
  21: "Program Runover Planned",
  22: "Program Runover Unplanned",
  23: "Program Overlap Start",
  24: "Program Blackout Override",
  25: "Program Join",
  32: "Chapter Start",
  33: "Chapter End",
  34: "Break Start",
  35: "Break End",
  36: "Opening Credit Start",
  37: "Opening Credit End",
  38: "Closing Credit Start",
  39: "Closing Credit End",
  48: "Provider Advertisement Start",
  49: "Provider Advertisement End",
  50: "Distributor Advertisement Start",
  51: "Distributor Advertisement End",
  52: "Provider Placement Opportunity Start",
  53: "Provider Placement Opportunity End",
  54: "Distributor Placement Opportunity Start",
  55: "Distributor Placement Opportunity End",
  56: "Provider Overlay Placement Opportunity Start",
  57: "Provider Overlay Placement Opportunity End",
  58: "Distributor Overlay Placement Opportunity Start",
  59: "Distributor Overlay Placement Opportunity End",
  60: "Provider Promo Start",
  61: "Provider Promo End",
  62: "Distributor Promo Start",
  63: "Distributor Promo End",
  64: "Unscheduled Event Start",
  65: "Unscheduled Event End",
  66: "Alternate Content Opportunity Start",
  67: "Alternate Content Opportunity End",
  68: "Provider Ad Block Start",
  69: "Provider Ad Block End",
  70: "Distributor Ad Block Start",
  71: "Distributor Ad Block End",
  80: "Network Start",
  81: "Network End"
};
const BREAK_START_TYPES = [34, 48, 50, 52, 54, 68, 70];
const BREAK_END_TYPES = [35, 49, 51, 53, 55, 69, 71];
const SUB_SEGMENT_TYPES = [52, 54, 56, 58, 68, 70];
const COMMANDS = {
  0: "splice_null",
  4: "splice_schedule",
  5: "splice_insert",
  6: "time_signal",
  7: "bandwidth_reservation",
  255: "private_command"
};
const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
function decodeBytes(text2) {
  const t = text2.trim().replace(/^"|"$/g, "");
  if (!t) return null;
  if (/^0x[0-9a-f]+$/i.test(t) || /^[0-9a-f]+$/i.test(t) && t.length % 2 === 0 && /^fc/i.test(t)) {
    const h = t.replace(/^0x/i, "");
    const out = new Uint8Array(h.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16);
    return out;
  }
  try {
    const bin = atob(t.replace(/-/g, "+").replace(/_/g, "/"));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}
function crc32(b, end) {
  let crc = 4294967295;
  for (let i = 0; i < end; i++) {
    crc ^= b[i] << 24;
    for (let k = 0; k < 8; k++) crc = crc & 2147483648 ? crc << 1 ^ 79764919 : crc << 1;
  }
  return crc >>> 0;
}
function spliceTime(r, ptsAdjustment) {
  const specified = r.read(1);
  if (!specified) {
    r.skip(7);
    return null;
  }
  r.skip(6);
  return (r.read(33) + ptsAdjustment) % PTS_WRAP / 9e4;
}
function upidText(type, b) {
  if ([1, 2, 3, 9, 14, 15].includes(type) && b.every((x) => x >= 32 && x < 127)) return String.fromCharCode(...b);
  return hex(b);
}
function segmentation(r, end) {
  const eventId = r.read(32);
  const cancel = r.read(1) === 1;
  r.skip(7);
  if (cancel) return { eventId, cancel, typeId: null, type: null, duration: null, upidType: 0, upid: "", segmentNum: 0, segmentsExpected: 0 };
  const program = r.read(1);
  const hasDuration = r.read(1);
  const deliveryNotRestricted = r.read(1);
  let restrictions;
  if (!deliveryNotRestricted) {
    restrictions = { webDeliveryAllowed: r.read(1) === 1, noRegionalBlackout: r.read(1) === 1, archiveAllowed: r.read(1) === 1, deviceRestrictions: r.read(2) };
  } else r.skip(5);
  if (!program) {
    const count = r.read(8);
    r.skip(count * 48);
  }
  const duration = hasDuration ? r.read(40) / 9e4 : null;
  const upidType = r.read(8);
  const upidLength = r.read(8);
  const upid = upidText(upidType, r.bytes(upidLength));
  const typeId = r.read(8);
  const d = {
    eventId,
    cancel,
    typeId,
    type: SEGMENTATION_TYPES[typeId] ?? `0x${typeId.toString(16)}`,
    duration,
    upidType,
    upid,
    segmentNum: r.read(8),
    segmentsExpected: r.read(8),
    restrictions
  };
  if (SUB_SEGMENT_TYPES.includes(typeId) && r.byte + 2 <= end) {
    d.subSegmentNum = r.read(8);
    d.subSegmentsExpected = r.read(8);
  }
  return d;
}
function parseSpliceInfo(bytes) {
  try {
    const r = new Bits(bytes);
    if (r.read(8) !== 252) return null;
    r.skip(2);
    const sapType = r.read(2);
    const sectionLength = r.read(12);
    const protocolVersion = r.read(8);
    const encrypted = r.read(1) === 1;
    r.skip(6);
    const ptsAdjustment = r.read(33);
    r.skip(8);
    const tier = r.read(12);
    const commandLength = r.read(12);
    const commandType = r.read(8);
    const commandStart = r.byte;
    const total = 3 + sectionLength;
    const info = {
      protocolVersion,
      sapType,
      encrypted,
      ptsAdjustment: ptsAdjustment / 9e4,
      tier,
      commandType,
      command: COMMANDS[commandType] ?? "unknown",
      descriptors: [],
      crcValid: total <= bytes.length && total >= 4 ? crc32(bytes, total) === 0 : false
    };
    if (encrypted) return info;
    if (commandType === 5) {
      const eventId = r.read(32);
      const cancel = r.read(1) === 1;
      r.skip(7);
      const si = { eventId, cancel, outOfNetwork: false, programSplice: true, immediate: false, spliceTime: null, breakDuration: null, uniqueProgramId: 0, availNum: 0, availsExpected: 0 };
      if (!cancel) {
        si.outOfNetwork = r.read(1) === 1;
        si.programSplice = r.read(1) === 1;
        const hasDuration = r.read(1) === 1;
        si.immediate = r.read(1) === 1;
        r.skip(4);
        if (si.programSplice && !si.immediate) si.spliceTime = spliceTime(r, ptsAdjustment);
        if (!si.programSplice) {
          const count = r.read(8);
          for (let i = 0; i < count; i++) {
            r.skip(8);
            if (!si.immediate) spliceTime(r, ptsAdjustment);
          }
        }
        if (hasDuration) {
          const autoReturn = r.read(1) === 1;
          r.skip(6);
          si.breakDuration = { autoReturn, seconds: r.read(33) / 9e4 };
        }
        si.uniqueProgramId = r.read(16);
        si.availNum = r.read(8);
        si.availsExpected = r.read(8);
      }
      info.spliceInsert = si;
    } else if (commandType === 6) {
      info.timeSignal = { spliceTime: spliceTime(r, ptsAdjustment) };
    } else if (commandType === 255) {
      info.privateIdentifier = r.read(32);
    }
    if (commandLength !== 4095) r.seek(commandStart + commandLength);
    const loopLength = r.read(16);
    const loopEnd = r.byte + loopLength;
    while (r.byte + 2 <= loopEnd) {
      const tag = r.read(8);
      const length = r.read(8);
      const start = r.byte;
      const identifier = length >= 4 ? r.read(32) : 0;
      if (identifier === CUEI && tag === 2) info.descriptors.push(segmentation(r, start + length));
      else if (identifier === CUEI && tag === 0 && length >= 8) info.availId = r.read(32);
      r.seek(start + length);
    }
    return info;
  } catch {
    return null;
  }
}
function signalFromInfo(info, base, raw) {
  var _a;
  const s = { action: "info", id: base.id ?? null, duration: base.duration ?? null, elapsed: base.elapsed ?? 0, source: base.source, format: base.format, time: base.time, command: info.command, raw, spliceInfo: info };
  if (info.encrypted) return s;
  const si = info.spliceInsert;
  if (si) {
    s.id ?? (s.id = String(si.eventId));
    if (si.cancel) s.action = "cancel";
    else if (si.outOfNetwork) {
      s.action = "start";
      s.duration = ((_a = si.breakDuration) == null ? void 0 : _a.seconds) ?? s.duration;
    } else s.action = "end";
    return s;
  }
  const cancel = info.descriptors.find((d2) => d2.cancel);
  const start = info.descriptors.find((d2) => d2.typeId !== null && BREAK_START_TYPES.includes(d2.typeId));
  const end = info.descriptors.find((d2) => d2.typeId !== null && BREAK_END_TYPES.includes(d2.typeId));
  const d = start ?? end ?? cancel ?? info.descriptors[0];
  if (!d) return s;
  s.id ?? (s.id = String(d.eventId));
  s.segmentationTypeId = d.typeId ?? void 0;
  s.segmentationType = d.type ?? void 0;
  if (d.upid) s.upid = d.upid;
  if (d === start) {
    s.action = "start";
    s.duration = d.duration ?? s.duration;
  } else if (d === end) s.action = "end";
  else if (d === cancel) s.action = "cancel";
  return s;
}
function signalFromBytes(bytes, base) {
  const info = parseSpliceInfo(bytes);
  return info ? signalFromInfo(info, base, hex(bytes)) : null;
}
function parseAttrs(text2) {
  const out = {};
  const re = /([A-Z0-9-]+)=("[^"]*"|[^,]*)/gi;
  let m;
  while (m = re.exec(text2)) out[m[1].toUpperCase()] = m[2].replace(/^"|"$/g, "");
  return out;
}
const num = (v) => {
  const n = v === void 0 ? NaN : parseFloat(v);
  return Number.isFinite(n) ? n : null;
};
function signalFromHlsTag(tag, value, time) {
  const name = tag.replace(/^#/, "").toUpperCase();
  const base = { source: "hls", time };
  if (name === "EXT-X-CUE-OUT") {
    const a = parseAttrs(value);
    return { action: "start", id: a["ID"] ?? null, duration: num(a["DURATION"] ?? value), elapsed: 0, format: "cue-out", ...base };
  }
  if (name === "EXT-X-CUE-OUT-CONT") {
    const slash = /^\s*([\d.]+)\s*\/\s*([\d.]+)/.exec(value);
    const a = parseAttrs(value);
    const elapsed = slash ? num(slash[1]) : num(a["ELAPSEDTIME"] ?? a["ELAPSED"]);
    const duration = slash ? num(slash[2]) : num(a["DURATION"]);
    const bytes = a["SCTE35"] ? decodeBytes(a["SCTE35"]) : null;
    const parsed = bytes ? signalFromBytes(bytes, { format: "cue-out-cont", ...base }) : null;
    return { ...parsed ?? {}, action: "start", id: (parsed == null ? void 0 : parsed.id) ?? a["ID"] ?? null, duration: duration ?? (parsed == null ? void 0 : parsed.duration) ?? null, elapsed: elapsed ?? 0, format: "cue-out-cont", ...base };
  }
  if (name === "EXT-X-CUE-IN") return { action: "end", id: parseAttrs(value)["ID"] ?? null, duration: null, elapsed: 0, format: "cue-in", ...base };
  if (name === "EXT-OATCLS-SCTE35" || name === "EXT-X-SPLICEPOINT-SCTE35") {
    const bytes = decodeBytes(value);
    return bytes ? signalFromBytes(bytes, { format: name === "EXT-OATCLS-SCTE35" ? "oatcls" : "splicepoint", ...base }) : null;
  }
  if (name === "EXT-X-SCTE35") {
    const a = parseAttrs(value);
    const bytes = a["CUE"] ? decodeBytes(a["CUE"]) : null;
    const parsed = bytes ? signalFromBytes(bytes, { format: "ext-x-scte35", ...base, id: a["ID"] }) : null;
    const cueOut = (a["CUE-OUT"] ?? "").toUpperCase();
    const s = parsed ?? { action: "info", id: a["ID"] ?? null, duration: null, elapsed: 0, format: "ext-x-scte35", ...base };
    if (cueOut === "YES" || cueOut === "CONT") s.action = "start";
    else if ((a["CUE-IN"] ?? "").toUpperCase() === "YES") s.action = "end";
    s.duration = num(a["DURATION"]) ?? s.duration;
    s.elapsed = num(a["ELAPSED"]) ?? s.elapsed;
    return s;
  }
  return null;
}
function signalFromDateRange(attrs, time, elapsed) {
  const key = attrs["SCTE35-OUT"] ? "SCTE35-OUT" : attrs["SCTE35-IN"] ? "SCTE35-IN" : attrs["SCTE35-CMD"] ? "SCTE35-CMD" : null;
  if (!key) return null;
  const duration = num(attrs["DURATION"]) ?? num(attrs["PLANNED-DURATION"]);
  const base = { source: "hls", format: "daterange", time, id: attrs["ID"] ?? void 0, elapsed };
  const bytes = decodeBytes(attrs[key]);
  const parsed = bytes ? signalFromBytes(bytes, base) : null;
  const s = parsed ?? { action: "info", id: attrs["ID"] ?? null, duration: null, elapsed, source: "hls", format: "daterange", time };
  if (attrs["ID"]) s.id = attrs["ID"];
  if (key === "SCTE35-OUT" && s.action !== "cancel") s.action = "start";
  if (key === "SCTE35-IN" && s.action !== "cancel") s.action = "end";
  if (s.action === "start") s.duration = duration ?? s.duration;
  return s;
}
const localName = (n) => (n.localName ?? n.nodeName ?? "").replace(/^.*:/, "");
const children = (n) => (n.childNodes ?? []).filter((c) => c && typeof c === "object" && (c.nodeName ?? "") !== "#text");
const find = (n, name) => {
  if (localName(n) === name) return n;
  for (const c of children(n)) {
    const f = find(c, name);
    if (f) return f;
  }
  return void 0;
};
const attr = (n, k) => {
  var _a;
  return (_a = n == null ? void 0 : n.attributes) == null ? void 0 : _a[k];
};
const bool = (v) => v === "true" || v === "1";
const text = (n) => n.__text ?? n.textContent ?? (n.childNodes ?? []).map((c) => c.nodeName === "#text" ? c.nodeValue ?? "" : "").join("");
function nodeFromElement(el) {
  const attributes = {};
  for (const a of Array.from(el.attributes)) attributes[a.name] = a.value;
  return { nodeName: el.nodeName, localName: el.localName, attributes, childNodes: Array.from(el.children, nodeFromElement), __text: el.children.length ? void 0 : el.textContent ?? "" };
}
function signalFromXml(node, base) {
  const binary = find(node, "Binary");
  if (binary) {
    const bytes = decodeBytes(text(binary));
    return bytes ? signalFromBytes(bytes, base) : null;
  }
  const section = find(node, "SpliceInfoSection");
  if (!section) return null;
  const ptsAdjustment = (num(attr(section, "ptsAdjustment")) ?? 0) / 9e4;
  const info = { protocolVersion: 0, sapType: 3, encrypted: false, ptsAdjustment, tier: num(attr(section, "tier")) ?? 4095, commandType: 0, command: "unknown", descriptors: [], crcValid: true };
  const insert = find(section, "SpliceInsert");
  const signal = find(section, "TimeSignal");
  const time = (n) => {
    const st = n && find(n, "SpliceTime");
    const pts = num(attr(st, "ptsTime"));
    return pts === null ? null : (pts / 9e4 + ptsAdjustment) % (PTS_WRAP / 9e4);
  };
  if (insert) {
    const bd = find(insert, "BreakDuration");
    info.commandType = 5;
    info.command = "splice_insert";
    info.spliceInsert = {
      eventId: num(attr(insert, "spliceEventId")) ?? 0,
      cancel: bool(attr(insert, "spliceEventCancelIndicator")),
      outOfNetwork: bool(attr(insert, "outOfNetworkIndicator")),
      programSplice: !find(insert, "Component"),
      immediate: bool(attr(insert, "spliceImmediateFlag")),
      spliceTime: time(insert),
      breakDuration: bd ? { autoReturn: bool(attr(bd, "autoReturn")), seconds: (num(attr(bd, "duration")) ?? 0) / 9e4 } : null,
      uniqueProgramId: num(attr(insert, "uniqueProgramId")) ?? 0,
      availNum: num(attr(insert, "availNum")) ?? 0,
      availsExpected: num(attr(insert, "availsExpected")) ?? 0
    };
  } else if (signal) {
    info.commandType = 6;
    info.command = "time_signal";
    info.timeSignal = { spliceTime: time(signal) };
  } else if (find(section, "SpliceNull")) {
    info.command = "splice_null";
  }
  const collect = (n) => {
    if (localName(n) === "SegmentationDescriptor") {
      const typeId = num(attr(n, "segmentationTypeId"));
      const upidNode = find(n, "SegmentationUpid");
      const cancel = bool(attr(n, "segmentationEventCancelIndicator"));
      info.descriptors.push({
        eventId: num(attr(n, "segmentationEventId")) ?? 0,
        cancel,
        typeId: cancel ? null : typeId,
        type: cancel || typeId === null ? null : SEGMENTATION_TYPES[typeId] ?? `0x${typeId.toString(16)}`,
        duration: attr(n, "segmentationDuration") !== void 0 ? (num(attr(n, "segmentationDuration")) ?? 0) / 9e4 : null,
        upidType: num(attr(upidNode, "segmentationUpidType")) ?? 0,
        upid: upidNode ? text(upidNode).trim() : "",
        segmentNum: num(attr(n, "segmentNum")) ?? 0,
        segmentsExpected: num(attr(n, "segmentsExpected")) ?? 0
      });
      return;
    }
    for (const c of children(n)) collect(c);
  };
  collect(section);
  return signalFromInfo(info, base);
}
function signalFromXmlText(xml, base) {
  try {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    if (doc.getElementsByTagName("parsererror").length) return null;
    return signalFromXml(nodeFromElement(doc.documentElement), base);
  } catch {
    return null;
  }
}
const SCTE_TAG = /SCTE|CUE-(OUT|IN)/i;
const DATERANGE_KEYS = ["SCTE35-OUT", "SCTE35-IN", "SCTE35-CMD"];
const plainAttrs = (attr2) => {
  const out = {};
  for (const [k, v] of Object.entries(attr2)) if (typeof v === "string") out[k.toUpperCase()] = v;
  return out;
};
function scheduler(video) {
  let queue = [];
  const tick = () => {
    const due = queue.filter((q) => q.time <= video.currentTime + 0.05);
    if (!due.length) return;
    queue = queue.filter((q) => !due.includes(q));
    for (const q of due) q.run();
  };
  const ac = new AbortController();
  video.addEventListener("timeupdate", tick, { signal: ac.signal });
  return {
    at(time, run) {
      if (time <= video.currentTime + 0.05) run();
      else queue.push({ time, run });
    },
    stop() {
      queue = [];
      ac.abort();
    }
  };
}
function watchHlsJs(hls, fragChanged, video, push) {
  const seenFrags = /* @__PURE__ */ new Set();
  const seenRanges = /* @__PURE__ */ new Set();
  const sched = scheduler(video);
  const dateRange = (attrs, key, time, elapsed) => {
    const only = { ...attrs };
    for (const k of DATERANGE_KEYS) if (k !== key) delete only[k];
    const s = signalFromDateRange(only, time, elapsed);
    if (s) push(s);
  };
  const onFrag = (_e, data) => {
    var _a, _b;
    const frag = data.frag;
    if (!frag || frag.sn === "initSegment") return;
    const pdt = frag.programDateTime;
    const key = `${frag.cc}|${frag.sn}`;
    if (!seenFrags.has(key)) {
      seenFrags.add(key);
      if (seenFrags.size > 1e3) seenFrags.clear();
      for (const [tag, value = ""] of frag.tagList ?? []) {
        if (!tag || !SCTE_TAG.test(tag) && tag !== "EXT-X-DATERANGE") continue;
        if (tag === "EXT-X-DATERANGE") {
          if (pdt !== null) continue;
          const attrs = Object.fromEntries(Object.entries(parseDateRangeText(value)));
          const id = attrs["ID"] ?? value;
          for (const k of DATERANGE_KEYS) {
            if (!attrs[k] || seenRanges.has(`${id}|${k}`)) continue;
            seenRanges.add(`${id}|${k}`);
            dateRange(attrs, k, frag.start, 0);
          }
          continue;
        }
        const s = signalFromHlsTag(tag, value, frag.start);
        if (s) push(s);
      }
    }
    if (pdt === null) return;
    const ranges = (_b = (_a = hls.levels[frag.level]) == null ? void 0 : _a.details) == null ? void 0 : _b.dateRanges;
    if (!ranges) return;
    const fragEnd = pdt + frag.duration * 1e3;
    for (const dr of Object.values(ranges)) {
      const attrs = plainAttrs(dr.attr);
      attrs["ID"] ?? (attrs["ID"] = dr.id);
      const duration = dr.duration ?? dr.plannedDuration;
      for (const k of DATERANGE_KEYS) {
        if (!attrs[k] || seenRanges.has(`${dr.id}|${k}`)) continue;
        const start = dr.startDate.getTime();
        const at = k === "SCTE35-IN" && dr.endDate ? dr.endDate.getTime() : start;
        if (at >= fragEnd) continue;
        seenRanges.add(`${dr.id}|${k}`);
        if (k !== "SCTE35-IN" && duration !== null && start + duration * 1e3 <= pdt) continue;
        if (k === "SCTE35-IN" && at < pdt - frag.duration * 1e3) continue;
        const mediaTime = frag.start + (at - pdt) / 1e3;
        const elapsed = Math.max(0, (pdt - start) / 1e3);
        sched.at(mediaTime, () => dateRange(attrs, k, Math.max(frag.start, mediaTime), k === "SCTE35-IN" ? 0 : elapsed + Math.max(0, video.currentTime - Math.max(frag.start, mediaTime))));
      }
    }
  };
  hls.on(fragChanged, onFrag);
  return () => {
    hls.off(fragChanged, onFrag);
    sched.stop();
  };
}
function parseDateRangeText(text2) {
  const out = {};
  const re = /([A-Z0-9-]+)=("[^"]*"|[^,]*)/gi;
  let m;
  while (m = re.exec(text2)) out[m[1].toUpperCase()] = m[2].replace(/^"|"$/g, "");
  return out;
}
const toHex = (b) => `0x${Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("")}`;
function watchNativeCues(video, push) {
  const done = /* @__PURE__ */ new WeakSet();
  const ac = new AbortController();
  const listeners = /* @__PURE__ */ new Map();
  const process = (cue) => {
    const c = cue;
    const elapsed = Math.max(0, video.currentTime - cue.startTime);
    if (c.value && typeof c.value.key === "string") {
      const key = c.value.key.toUpperCase();
      const data = c.value.data ?? c.value.value;
      if (DATERANGE_KEYS.includes(key)) {
        const bytes = data instanceof ArrayBuffer ? new Uint8Array(data) : ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : typeof data === "string" ? decodeBytes(data) : null;
        if (!bytes) return;
        const attrs = { [key]: toHex(bytes) };
        if (cue.id) attrs["ID"] = cue.id;
        if (Number.isFinite(cue.endTime) && cue.endTime > cue.startTime) attrs["DURATION"] = String(cue.endTime - cue.startTime);
        const s = signalFromDateRange(attrs, cue.startTime, key === "SCTE35-IN" ? 0 : elapsed);
        if (s) push({ ...s, format: "metadata-cue" });
      } else if (key.startsWith("EXT")) {
        const s = signalFromHlsTag(key, typeof data === "string" ? data : "", cue.startTime);
        if (s) push({ ...s, format: s.format, elapsed: s.elapsed || 0 });
      }
      return;
    }
    const m = typeof c.text === "string" ? /^#?(EXT[^:]+):?(.*)$/.exec(c.text.trim()) : null;
    if (m) {
      const s = signalFromHlsTag(m[1], m[2] ?? "", cue.startTime);
      if (s) push(s);
    }
  };
  const listen = (track) => {
    if (track.kind !== "metadata" || listeners.has(track)) return;
    track.mode = "hidden";
    const onChange = () => {
      const cues = track.activeCues;
      if (!cues) return;
      for (let i = 0; i < cues.length; i++) {
        const cue = cues[i];
        if (done.has(cue)) continue;
        done.add(cue);
        process(cue);
      }
    };
    track.addEventListener("cuechange", onChange, { signal: ac.signal });
    listeners.set(track, onChange);
  };
  const onAdd = (e) => {
    if (e.track) listen(e.track);
  };
  for (let i = 0; i < video.textTracks.length; i++) listen(video.textTracks[i]);
  video.textTracks.addEventListener("addtrack", onAdd, { signal: ac.signal });
  return () => {
    ac.abort();
    listeners.clear();
  };
}
const DASH_SCTE35_SCHEMES = ["urn:scte:scte35:2013:xml", "urn:scte:scte35:2014:xml", "urn:scte:scte35:2014:xml+bin", "urn:scte:scte35:2013:bin", "urn:scte:scte35:2014:bin"];
const asArray = (v) => v === void 0 || v === null ? [] : Array.isArray(v) ? v : [v];
function manifestEvent(player, scheme, ev) {
  var _a, _b, _c, _d, _e, _f, _g;
  try {
    const manifest = (_d = (_c = (_b = (_a = player.getDashAdapter) == null ? void 0 : _a.call(player)) == null ? void 0 : _b.getMpd) == null ? void 0 : _c.call(_b)) == null ? void 0 : _d.manifest;
    for (const period of asArray(manifest == null ? void 0 : manifest.Period)) {
      for (const stream of asArray(period["EventStream"])) {
        if ((((_e = stream.attributes) == null ? void 0 : _e["schemeIdUri"]) ?? stream["schemeIdUri"]) !== scheme) continue;
        for (const e of asArray(stream["Event"])) {
          const id = ((_f = e.attributes) == null ? void 0 : _f["id"]) ?? e["id"];
          const pt = Number(((_g = e.attributes) == null ? void 0 : _g["presentationTime"]) ?? e["presentationTime"] ?? 0);
          if (String(id ?? "") === String(ev.id ?? "") && (ev.presentationTime === void 0 || pt === ev.presentationTime)) return e;
        }
      }
    }
  } catch {
  }
  return null;
}
function watchDash(player, video, push) {
  const handler = (e) => {
    var _a;
    const ev = e.event;
    if (!ev) return;
    const scheme = ((_a = ev.eventStream) == null ? void 0 : _a.schemeIdUri) ?? "";
    const time = ev.calculatedPresentationTime ?? video.currentTime;
    const node = manifestEvent(player, scheme, ev);
    const base = {
      source: "dash",
      format: node || !(ev.messageData instanceof Uint8Array) ? "event-stream" : "emsg",
      time,
      id: ev.id !== null && ev.id !== void 0 ? String(ev.id) : void 0,
      elapsed: Math.max(0, video.currentTime - time)
    };
    const md = ev.messageData;
    let s = null;
    if (md instanceof Uint8Array) s = signalFromBytes(md, base);
    else if (typeof md === "string" && md.trim()) {
      const t = md.trim();
      const bytes = t.startsWith("<") ? null : decodeBytes(t);
      s = t.startsWith("<") ? signalFromXmlText(t, base) : bytes ? signalFromBytes(bytes, base) : null;
    } else if (node) s = signalFromXml(node, base);
    if (!s) return;
    if (s.action === "start" && s.duration === null && ev.duration && ev.duration > 0) s.duration = ev.duration;
    push(s);
  };
  for (const scheme of DASH_SCTE35_SCHEMES) player.on(scheme, handler, null, { mode: "eventModeOnStart" });
  return () => {
    for (const scheme of DASH_SCTE35_SCHEMES) player.off(scheme, handler, null);
  };
}
class Scte35Tracker {
  constructor(host) {
    __publicField(this, "active", null);
    __publicField(this, "recent", /* @__PURE__ */ new Map());
    __publicField(this, "push", (s) => {
      const byTime = !s.id && !s.raw || s.format === "cue-out-cont";
      const key = `${s.format}|${s.action}|${s.id ?? ""}|${s.raw ?? ""}|${byTime ? Math.round(s.time) : ""}`;
      const now = Date.now();
      const last = this.recent.get(key);
      if (last !== void 0 && now - last < 3e4) return;
      this.recent.set(key, now);
      if (this.recent.size > 200) {
        for (const [k, t] of this.recent) if (now - t > 3e4) this.recent.delete(k);
      }
      this.host.dispatchEvent(new CustomEvent("hp:scte35", { detail: s }));
      if (s.action === "start") this.start(s);
      else if (s.action === "end") this.endFrom(s);
      else if (s.action === "cancel" && this.active && (!s.id || !this.active.id || s.id === this.active.id)) this.end("cancel");
    });
    this.host = host;
  }
  get inBreak() {
    return this.active !== null;
  }
  start(s) {
    if (this.active) {
      if (this.active.id && s.id === this.active.id && s.duration !== null && !this.active.timer) this.arm(s.duration - s.elapsed);
      return;
    }
    const remaining = s.duration !== null ? Math.max(0, s.duration - s.elapsed) : null;
    if (remaining !== null && remaining <= 0.5) return;
    this.active = { id: s.id, typeId: s.segmentationTypeId, timer: null };
    if (remaining !== null) this.arm(remaining);
    this.host.dispatchEvent(new CustomEvent("hp:adbreakstart", { detail: { id: s.id, duration: s.duration, remaining, signal: s } }));
  }
  /** Bitiş sinyali gelmezse ara süresi dolunca biter (auto_return). */
  arm(seconds) {
    if (!this.active) return;
    if (this.active.timer) clearTimeout(this.active.timer);
    this.active.timer = setTimeout(() => this.end("duration"), (Math.max(0, seconds) + 1) * 1e3);
  }
  endFrom(s) {
    const a = this.active;
    if (!a) return;
    if (a.typeId !== void 0 && s.segmentationTypeId !== void 0 && s.segmentationTypeId !== a.typeId + 1) return;
    this.end("signal");
  }
  end(reason) {
    const a = this.active;
    if (!a) return;
    if (a.timer) clearTimeout(a.timer);
    this.active = null;
    this.host.dispatchEvent(new CustomEvent("hp:adbreakend", { detail: { id: a.id, reason } }));
  }
  /** Kaynak değişti: açık ara kapanır, geçmiş sinyaller unutulur. */
  reset() {
    this.end("source");
    this.recent.clear();
  }
  destroy() {
    var _a;
    if ((_a = this.active) == null ? void 0 : _a.timer) clearTimeout(this.active.timer);
    this.active = null;
    this.recent.clear();
  }
}
export {
  DASH_SCTE35_SCHEMES,
  Scte35Tracker,
  watchDash,
  watchHlsJs,
  watchNativeCues
};
