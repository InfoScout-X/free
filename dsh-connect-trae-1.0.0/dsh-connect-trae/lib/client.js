window.__ModuleLoader__.load({ id: "dsh-connect-trae", factory: (require) => {
var module = { exports: {} };
var exports = module.exports;

var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);

// <define:__CONNECT_REGIONS__>
var define_CONNECT_REGIONS_default = [{ provider: "trae", label: "TRAE", short: "TRAE" }];

// client/index.tsx
var import_react7 = require("react");

// client/config.ts
var ENDPOINT = "connect-trae";
var PLUGIN_ID = "dsh-connect-trae";
var DISPLAY_NAME = "DSH Connect TRAE";
var REGIONS = define_CONNECT_REGIONS_default;
var VERSION = "1.0.0";
var IS_ZCODE = REGIONS.some((r) => r.provider === "zcode");
var CAPSULE_KEY = PLUGIN_ID + ":capsule";
function readCapsulePrefs(provider) {
  try {
    const raw = JSON.parse((provider ? localStorage.getItem(CAPSULE_KEY + ":" + provider) : null) ?? localStorage.getItem(CAPSULE_KEY) ?? "{}");
    return { shown: raw.shown !== false, position: raw.position === "stats" ? "stats" : "composer" };
  } catch {
    return { shown: true, position: "composer" };
  }
}
function writeCapsulePrefs(prefs, provider) {
  try {
    localStorage.setItem(CAPSULE_KEY + ":" + provider, JSON.stringify(prefs));
  } catch {
  }
  window.dispatchEvent(new CustomEvent(PLUGIN_ID + ":capsule-changed"));
}
var PANEL_KEY = PLUGIN_ID + ":sidebar-panel";
function readPanelWanted() {
  try {
    return localStorage.getItem(PANEL_KEY) === "1";
  } catch {
    return false;
  }
}
function writePanelWanted(on) {
  try {
    localStorage.setItem(PANEL_KEY, on ? "1" : "0");
  } catch {
  }
  window.dispatchEvent(new CustomEvent(PLUGIN_ID + ":panel-changed"));
}

// client/styles.ts
var ns = '[data-connect-ui="' + PLUGIN_ID + '"]';
var spin = "conn-spin-" + PLUGIN_ID;
var rules = {
  "": "--c-bg:var(--dsw-alias-bg-layer-2,#25262b);--c-card:var(--dsw-alias-bg-layer-3,#202126);--c-border:var(--dsw-alias-border-l2,#36373b);--c-fg:var(--dsw-alias-label-primary,#e6e6e6);--c-sub:var(--dsw-alias-label-secondary,#bdbdc5);--c-muted:var(--dsw-alias-label-tertiary,#9898a2);--c-dim:var(--dsw-alias-label-dimmed,#777);--c-brand:var(--dsw-alias-brand-primary,#5686fe);--c-ok:var(--dsw-alias-state-success-primary,#65bd87);--c-warn:var(--dsw-alias-state-warn-primary,#cf9c40);--c-err:var(--dsw-alias-state-error-primary,#e98686);color:var(--c-fg);font:inherit;font-size:13px;line-height:1.5;min-width:0",
  " .conn-shell": "display:grid;gap:12px;min-width:0;position:relative",
  " .conn-page": "width:min(100%,1120px);margin:0 auto",
  " .conn-head": "display:flex;align-items:center;gap:9px;flex-wrap:wrap",
  " .conn-head strong": "font-size:16px",
  " .conn-row": "display:flex;align-items:center;gap:6px;flex-wrap:wrap",
  " .conn-toolbar": "display:flex;align-items:center;gap:7px;flex-wrap:wrap",
  " .conn-card": "position:relative;background:var(--c-card);border:1px solid var(--c-border);border-radius:10px;padding:10px 12px",
  " .conn-group": "display:grid;gap:6px",
  " .conn-sub": "display:grid;gap:6px;margin-inline-start:20px;padding-inline-start:12px;border-inline-start:1px solid var(--c-border)",
  " .conn-note": "color:var(--c-muted);font-size:12px",
  " .conn-pill": "display:inline-flex;align-items:center;gap:4px;border:1px solid var(--c-border);border-radius:99px;padding:0 6px;font-size:11px",
  " .conn-dot": "display:inline-block;width:7px;height:7px;flex:none;border-radius:50%;background:currentColor",
  " .conn-ok": "color:var(--c-ok)",
  " .conn-warn": "color:var(--c-warn)",
  " .conn-error": "color:var(--c-err);overflow-wrap:anywhere",
  " .conn-tabs": "display:flex;gap:4px;flex-wrap:wrap;border-bottom:1px solid var(--c-border)",
  " .conn-tabs button": "border:0;border-radius:0;background:none;padding:6px 12px;color:var(--c-sub)",
  " .conn-tabs [aria-pressed=true]": "color:var(--c-fg);box-shadow:inset 0 -2px var(--c-brand)",
  " button": "font:inherit;font-size:12px;background:var(--c-bg);color:var(--c-fg);border:1px solid var(--c-border);border-radius:6px;padding:3px 9px;cursor:pointer",
  " button:not(:disabled):hover": "border-color:var(--c-dim);filter:brightness(1.09)",
  " :is(input,button,select):focus-visible": "outline:2px solid var(--c-brand);outline-offset:2px",
  " :is(input,button,select):disabled": "opacity:.55;cursor:not-allowed",
  " select": "background:var(--c-bg);color:var(--c-fg);border:1px solid var(--c-border);border-radius:5px",
  " option": "background:var(--c-bg);color:var(--c-fg)",
  " .conn-mask": "position:fixed;inset:0;background:rgba(0,0,0,.44);z-index:1100;display:grid;place-items:center",
  " .conn-dialog": "display:grid;gap:12px;width:min(90vw,470px);max-height:82vh;overflow:auto;background:var(--c-bg);color:var(--c-fg);border:1px solid var(--c-border);padding:18px;border-radius:12px;box-shadow:0 10px 36px #0005",
  " .conn-busy": "position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;gap:8px;background:color-mix(in srgb,var(--c-bg) 88%,transparent);border-radius:inherit",
  " .conn-spinner": "width:12px;height:12px;border:2px solid var(--c-border);border-top-color:var(--c-brand);border-radius:50%;animation:" + spin + " .8s linear infinite"
};
var CSS = Object.entries(rules).map(([s, decl]) => ns + s + "{" + decl + "}").join("\n") + "@keyframes " + spin + "{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){" + ns + " .conn-spinner{animation:none}}";
function installStyles() {
  if (typeof document === "undefined" || !document.head || typeof document.createElement !== "function") return () => {
  };
  const node = document.createElement("style");
  node.setAttribute("data-plugin-style", PLUGIN_ID);
  node.textContent = CSS;
  document.head.appendChild(node);
  return () => node.remove();
}

// client/ui-primitives.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function PluginBadge() {
  const [letter, color] = PLUGIN_ID.endsWith("zcode") ? ["Z", "#6554c4"] : PLUGIN_ID.endsWith("qoder") ? ["Q", "#147956"] : ["T", "#176ba0"];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { "data-provider-icon": letter, width: "26", height: "26", viewBox: "0 0 32 32", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { width: "32", height: "32", rx: "9", fill: color }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { x: "16", y: "22", textAnchor: "middle", fontFamily: "system-ui,sans-serif", fontSize: "20", fontWeight: "750", fill: "white", children: letter })
  ] });
}
function BusyOverlay({ label, maxMs = 12e4 }) {
  const [expired, setExpired] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    setExpired(false);
    const timer = setTimeout(() => setExpired(true), maxMs);
    return () => clearTimeout(timer);
  }, [label, maxMs]);
  return expired ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "conn-busy", role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "conn-spinner" }),
    label
  ] });
}
function ConfirmDialog({ title, children, confirmLabel, cancelLabel, onConfirm, onCancel }) {
  const [pending, setPending] = (0, import_react.useState)(false), [error, setError] = (0, import_react.useState)(""), titleId = (0, import_react.useId)();
  const lock = (0, import_react.useRef)(false), cancel = (0, import_react.useRef)(onCancel), root = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    cancel.current = onCancel;
  }, [onCancel]);
  (0, import_react.useEffect)(() => {
    const last = document.activeElement;
    root.current?.querySelector("button")?.focus();
    const key = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (!lock.current) cancel.current();
      } else if (e.key === "Tab") {
        const list = root.current?.querySelectorAll('input:not(:disabled),button:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]');
        if (!list?.length) {
          e.preventDefault();
          return;
        }
        if (e.shiftKey && document.activeElement === list[0]) {
          e.preventDefault();
          list[list.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === list[list.length - 1]) {
          e.preventDefault();
          list[0].focus();
        }
      }
    };
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("keydown", key, true);
      last?.focus?.();
    };
  }, []);
  const confirm = async () => {
    if (lock.current) return;
    lock.current = true;
    setPending(true);
    setError("");
    try {
      await onConfirm();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      lock.current = false;
      setPending(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "conn-mask", onMouseDown: (e) => {
    if (e.target === e.currentTarget && !lock.current) onCancel();
  }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { ref: root, className: "conn-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { id: titleId, children: title }),
    children,
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "alert", className: "conn-error", children: error }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "conn-toolbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { disabled: pending, onClick: onCancel, children: cancelLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { disabled: pending, onClick: () => void confirm(), children: confirmLabel })
    ] })
  ] }) });
}
var CardErrorBoundary = class extends import_react.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { error: null });
  }
  static getDerivedStateFromError(e) {
    return { error: e instanceof Error ? e.message : String(e) };
  }
  render() {
    return this.state.error !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "alert", className: "conn-card conn-error", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: this.props.errorLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: this.state.error }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => this.setState({ error: null }), children: this.props.retryLabel })
    ] }) : this.props.children;
  }
};

// client/ConnectCard.tsx
var import_react5 = require("react");

// client/rpc.ts
var import_react2 = require("react");
function sameTransport(a, b) {
  return a === b || a !== null && b !== null && a.connection === b.connection && a.call === b.call;
}
function useChannelRpc(ctx) {
  const ctxRef = (0, import_react2.useRef)(ctx);
  ctxRef.current = ctx;
  const readTransport = (0, import_react2.useCallback)(() => {
    const current = ctxRef.current;
    let connection;
    try {
      connection = current?.connection;
    } catch {
    }
    if (connection === void 0 || connection === null) {
      try {
        connection = current?.get?.("connection");
      } catch {
      }
    }
    try {
      const call = connection?.rpc?.call;
      return typeof call === "function" ? { connection, call } : null;
    } catch {
      return null;
    }
  }, []);
  const [transport, setTransport] = (0, import_react2.useState)(readTransport);
  (0, import_react2.useEffect)(() => {
    let alive = true;
    const check = () => {
      if (!alive) return;
      const next = readTransport();
      setTransport((prev) => sameTransport(prev, next) ? prev : next);
    };
    check();
    const timer = setInterval(check, 500);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [readTransport]);
  const rpc = (0, import_react2.useCallback)(async (method, payload = {}, timeoutMs = 6e4) => {
    const latest = readTransport();
    if (latest === null) throw new Error("no-connection");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const result = await latest.call.call(latest.connection.rpc, "/api", ENDPOINT, { method, payload }, controller.signal);
      if (result?.ok === true) return result.value;
      if (result?.ok === false) throw new Error(result.error?.message ?? result.error?.code ?? "rpc-failed");
      return result;
    } finally {
      clearTimeout(timer);
    }
  }, [readTransport]);
  return { available: transport !== null, rpc };
}

// client/ModelsTab.tsx
var import_react3 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var secondary = "var(--dsw-alias-label-secondary,#bdbec4)";
var muted = "var(--dsw-alias-label-tertiary,#999)";
var border = "var(--dsw-alias-border-l2,#36373b)";
var fg = "var(--dsw-alias-label-primary,#e6e6e6)";
var bg = "var(--dsw-alias-bg-layer-2,#25262b)";
var card = "var(--dsw-alias-bg-layer-3,#202126)";
var good = "var(--dsw-alias-state-success-primary,#69bc89)";
var warn = "var(--dsw-alias-state-warn-primary,#d9aa59)";
var bad = "var(--dsw-alias-state-error-primary,#ea8787)";
var row = { display: "flex", alignItems: "center", gap: "4px 9px", flexWrap: "wrap" };
var space = { ...row, justifyContent: "space-between" };
var ctl = { border: "1px solid " + border, borderRadius: 6, padding: "3px 8px", fontSize: 12, color: fg, background: bg };
var compact = (n) => n >= 1e6 && n % 1e6 === 0 ? n / 1e6 + "M" : n >= 1024 && n % 1024 === 0 ? n / 1024 + "K" : n >= 1e3 && n % 1e3 === 0 ? n / 1e3 + "K" : String(n);
var err = (e) => e instanceof Error ? e.message : String(e);
function ModelsTab({ t, rpc, provider, channel, initial }) {
  const [catalog, setCatalog] = (0, import_react3.useState)(initial ?? null);
  const [draft, setDraft] = (0, import_react3.useState)({});
  const [busy, setBusy] = (0, import_react3.useState)(false), [notice, setNotice] = (0, import_react3.useState)(""), [error, setError] = (0, import_react3.useState)("");
  const [progress, setProgress] = (0, import_react3.useState)(""), [results, setResults] = (0, import_react3.useState)({});
  const current = (0, import_react3.useRef)(null), alive = (0, import_react3.useRef)(true), group = (0, import_react3.useId)();
  const read = (0, import_react3.useCallback)(async (force = false) => {
    const fresh = await rpc("model.list", { provider, force }, 12e4);
    if (!alive.current) return;
    setCatalog(fresh);
    setDraft((prev) => Object.fromEntries(fresh.models.flatMap((m) => {
      const changes = Object.entries(prev[m.id] ?? {}).filter(([k, v]) => v !== m[k]);
      return changes.length ? [[m.id, Object.fromEntries(changes)]] : [];
    })));
  }, [rpc, provider]);
  const action = async (fn) => {
    setBusy(true);
    setNotice("");
    setError("");
    try {
      await fn();
    } catch (e) {
      if (alive.current) setError(err(e));
    } finally {
      if (alive.current) setBusy(false);
    }
  };
  const stop = (0, import_react3.useCallback)(() => {
    const r = current.current;
    if (!r || r.stop) return;
    r.stop = true;
    if (r.id) void rpc("model.cancelProbe", { provider, requestId: r.id }).catch((e) => {
      if (alive.current) setError(err(e));
    });
  }, [provider, rpc]);
  (0, import_react3.useEffect)(() => {
    alive.current = true;
    void action(() => read());
    return () => {
      alive.current = false;
      stop();
    };
  }, [read, stop]);
  const models = catalog?.models ?? [];
  const patch = (m, next) => setDraft((prev) => {
    const d = { ...prev[m.id], ...next }, all = { ...prev };
    for (const k of Object.keys(d)) if (d[k] === m[k]) delete d[k];
    if (Object.keys(d).length) all[m.id] = d;
    else delete all[m.id];
    return all;
  });
  const enabled = (m) => !m.dead && !(draft[m.id]?.disabled ?? m.disabled);
  const enabledRows = models.filter(enabled);
  const probeUnavailable = catalog?.probeAvailable === false;
  const run = async (list, mode) => {
    if (current.current || busy || probeUnavailable || !list.length) return;
    const r = { stop: false };
    current.current = r;
    setError("");
    setNotice("");
    try {
      for (let i = 0; i < list.length && !r.stop; i++) {
        const m = list[i];
        r.id = crypto.randomUUID();
        setProgress(i + 1 + "/" + list.length);
        let result;
        try {
          const v = await rpc("model." + mode, { provider, modelId: m.id, requestId: r.id }, 12e4);
          const ms = (n) => Number.isFinite(n) ? Math.round(n) + "ms" : "\u2014";
          result = { ok: v.ok === true, text: v.ok ? mode === "test" ? "\u2713 " + t("models.available") + " \xB7 " + ms(v.latencyMs) : "TTFT " + ms(v.ttftMs) + " \xB7 " + ms(v.totalMs) + " \xB7 " + (v.outputTokens ?? "\u2014") + " tok \xB7 " + (Number.isFinite(v.tokensPerSec) ? v.tokensPerSec.toFixed(1) : "\u2014") + " tok/s" : String(v.error ?? t("models.probeFailed")) };
        } catch (e) {
          result = { ok: false, text: err(e) };
        }
        if (alive.current) setResults((prev) => ({ ...prev, [m.id]: result }));
      }
    } catch (e) {
      if (alive.current) setError(err(e));
    } finally {
      current.current = null;
      if (alive.current) {
        setProgress("");
        if (r.stop) setNotice(t("models.stopped"));
      }
    }
  };
  const save = () => action(async () => {
    const overrides = Object.fromEntries(Object.entries(draft).flatMap(([id, { disabled, ...o }]) => Object.keys(o).length ? [[id, o]] : []));
    await rpc("model.saveConfig", { provider, disabledModelIds: models.filter((m) => draft[m.id]?.disabled ?? m.disabled).map((m) => m.id), overrides });
    await read();
    setNotice(t("models.saved"));
  });
  const locked = busy || !!progress, dirty = Object.keys(draft).length > 0;
  const button = (label, fn, disabled = false, primary = false, title) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", title, style: { ...ctl, opacity: disabled ? 0.55 : 1, cursor: disabled ? "default" : "pointer", ...primary && !disabled ? { background: fg, color: bg, fontWeight: 600 } : {} }, disabled, onClick: fn, children: label });
  const probeDisabled = catalog?.probeAvailable === false, probeTitle = probeDisabled ? t("models.noProbe") : void 0;
  const ordered = [...models].sort((a, b) => Number(a.dead || a.disabled) - Number(b.dead || b.disabled));
  const source = catalog?.catalogSource, date = catalog?.catalogUpdatedAt ? new Date(catalog.catalogUpdatedAt) : null;
  const warning = catalog?.catalogWarning;
  const softWarning = warning !== void 0 && (source === "fallback" && (warning.startsWith("\u672A\u68C0\u6D4B\u5230\u672C\u673A Qoder \u7F13\u5B58") || warning.startsWith("\u8FDC\u7AEF\u76EE\u5F55\u6682\u4E0D\u53EF\u7528")) || !warning.includes("\u5931\u8D25") && !warning.includes("\u4E0D\u53EF\u7528"));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { style: { display: "grid", gap: 8, fontSize: 12, color: fg }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { style: space, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { style: { fontSize: 15 }, children: t("tab.models") }),
        catalog && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("models.enabledCount", { n: enabledRows.length }) }),
        source && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { style: { color: muted }, children: [
          t(source === "remote" ? "models.remote" : source === "local-cache" ? "models.cache" : "models.fallback"),
          date && Number.isFinite(date.getTime()) ? " \xB7 " + date.toLocaleString() : ""
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
        button(t("models.refreshFrom", { channel }), () => void action(() => read(true)), locked),
        progress ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          button(t("models.stop"), stop),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "status", children: progress })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          button(t("models.testEnabled"), () => void run(enabledRows, "test"), locked || probeUnavailable || !enabledRows.length),
          button(t("models.testAll"), () => void run(models, "test"), locked || probeUnavailable || !models.length),
          button(t("models.speedEnabled"), () => void run(enabledRows, "speedtest"), locked || probeUnavailable || !enabledRows.length)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
      button(t("models.save"), () => void save(), locked || !dirty, true),
      [false, true].map((off) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: button(t(off ? "models.disableAll" : "models.enableAll"), () => models.filter((m) => !m.dead).forEach((m) => patch(m, { disabled: off })), locked || !models.length) }, String(off))),
      dirty && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { color: warn }, children: t("models.dirty") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { color: secondary }, children: t(probeUnavailable ? "models.probeUnavailable" : "models.cost") }),
    warning && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "status", style: { color: softWarning ? muted : warn }, children: warning }),
    error && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "alert", style: { color: bad }, children: error }),
    notice && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "status", children: notice }),
    !models.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: t(catalog ? "models.empty" : "common.loading") }),
    ordered.map((m) => {
      const d = { ...m, ...draft[m.id] }, efforts = m.efforts ?? [], res = results[m.id], native = m.contextWindow;
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("article", { "data-model": m.id, style: { display: "grid", gap: 4, padding: "7px 10px", border: "1px solid " + border, borderRadius: 8, background: enabled(m) ? bg : card, opacity: enabled(m) ? 1 : 0.75 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { "data-model-row": "primary", style: space, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { style: row, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: enabled(m), disabled: locked || m.dead, onChange: (e) => patch(m, { disabled: !e.target.checked }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: m.displayName || m.name || m.id })
            ] }),
            m.isNew && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "conn-pill conn-ok", children: t("models.new") }),
            m.priceLabel && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { color: muted }, children: m.priceLabel }),
            m.badges?.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { color: b.tone === "info" ? secondary : good, border: "1px solid currentColor", borderRadius: 9, padding: "0 5px" }, children: b.tone === "free" ? t("models.badgeFree") : b.tone === "promo" ? t("models.badgePromo") : b.text }, i)),
            m.dead && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
              t("models.dead"),
              button(t("models.deadRestore"), () => void action(async () => {
                await rpc("model.clearDead", { provider, modelId: m.id });
                await read();
              }), locked)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: !!d.supportsImage, disabled: locked, onChange: (e) => patch(m, { supportsImage: e.target.checked }) }),
              t("models.image")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: m.supportsThinkingOff && !!d.allowThinkingOff, disabled: locked || !m.supportsThinkingOff, onChange: (e) => patch(m, { allowThinkingOff: e.target.checked }) }),
              t("models.thinkingOff")
            ] }),
            !m.supportsThinkingOff && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { color: warn }, children: t("models.noOff") }),
            native != null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "radiogroup", "aria-label": t("models.budget"), style: row, children: [...[2e5, 5e5].filter((n) => n < native), null].map((n) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "radio", name: group + m.id, checked: (d.contextBudget ?? null) === n, disabled: locked, onChange: () => patch(m, { contextBudget: n }) }),
              compact(n ?? native)
            ] }, n ?? "native")) }),
            button(t("models.test"), () => void run([m], "test"), locked || probeUnavailable),
            button(t("models.speed"), () => void run([m], "speedtest"), locked || probeUnavailable)
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { "data-model-row": "metadata", style: { ...space, color: secondary }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
            native != null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("models.maxContext", { n: compact(native) }) }),
            m.maxOutputTokens != null && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
              "\xB7 ",
              t("models.maxOutput", { n: compact(m.maxOutputTokens) })
            ] }),
            efforts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
              t("models.effort"),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { style: ctl, disabled: locked, value: d.defaultReasoningEffort ?? "", onChange: (e) => patch(m, { defaultReasoningEffort: e.target.value || null }), children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: "", children: [
                  t("models.default"),
                  m.nativeDefaultEffort ? " (" + m.nativeDefaultEffort + ")" : ""
                ] }),
                efforts.map((e) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: e.id, children: e.name || e.id }, e.id))
              ] })
            ] })
          ] }),
          res && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "status", style: { color: res.ok ? good : bad, overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: res.text })
        ] })
      ] }, m.id);
    })
  ] });
}

// client/AccountsTab.tsx
var import_react4 = require("react");
function accountCopy(t, en2, zh2) {
  return t("common.cancel") === "Cancel" ? en2 : zh2;
}
function maskedName(value, fallback) {
  const s = String(value || "").trim();
  if (!s || /[\u0000-\u001f]|https?:|bearer|token[=:]|[A-Za-z0-9_\-]{20,}/i.test(s)) return fallback;
  if (s.includes("@")) return s.slice(0, 1) + "\u2022\u2022\u2022@\u2022\u2022\u2022";
  if (/\d[\d\s()+-]{5,}\d/.test(s)) return "\u2022\u2022\u2022" + s.replace(/\D/g, "").slice(-2);
  return s.slice(0, 40);
}
function BackupControls({ t, rpc, provider, accounts, onDone }) {
  const L = (en2, zh2) => accountCopy(t, en2, zh2);
  const [view, V] = (0, import_react4.useState)(""), [rows, R] = (0, import_react4.useState)([]), [ids, I] = (0, import_react4.useState)([]), [mode, M] = (0, import_react4.useState)("merge"), [busy, B] = (0, import_react4.useState)(false), [error, E] = (0, import_react4.useState)(""), [confirm, C] = (0, import_react4.useState)(false), [skipped, K] = (0, import_react4.useState)(0);
  const payload = (0, import_react4.useRef)(null), file = (0, import_react4.useRef)(null);
  const close = () => {
    payload.current = null;
    V("");
    C(false);
    I([]);
    R([]);
    M("merge");
    K(0);
  };
  const preview = async (f) => {
    close();
    E("");
    B(true);
    try {
      if (f.size > 8 * 1024 * 1024) throw Error(L("File exceeds 8 MiB", "\u6587\u4EF6\u8D85\u8FC7 8 MiB"));
      let p;
      try {
        p = JSON.parse(await f.text());
      } catch {
        throw Error(L("Invalid JSON", "JSON \u65E0\u6548"));
      }
      ;
      const v = await rpc("backup.preview", { provider, payload: p });
      if (!Array.isArray(v?.accounts)) throw Error(L("Invalid preview response", "\u9884\u89C8\u54CD\u5E94\u65E0\u6548"));
      payload.current = p;
      R(v.accounts);
      K(v.skippedCount || 0);
      V("import");
    } catch (e) {
      const reason = accountDiagnostic(e);
      E(reason);
      onDone("import", false, reason);
    } finally {
      B(false);
    }
  };
  const apply2 = async () => {
    if (!ids.length) return;
    B(true);
    C(false);
    E("");
    try {
      let detail = L("Selected accounts: ", "\u6240\u9009\u8D26\u53F7\uFF1A") + ids.length;
      if (view === "export") {
        const v = await rpc("backup.export", { provider, accountIds: ids });
        if (!v?.payload) throw Error();
        const url = URL.createObjectURL(new Blob([JSON.stringify(v.payload)], { type: "application/json" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = PLUGIN_ID + "-" + provider + "-backup.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5e3);
      } else {
        const v = await rpc("backup.merge", { provider, payload: payload.current, accountIds: ids, mode }, 12e4);
        detail = t("accounts.importDone", { accounts: v?.accountsImported ?? 0, credentials: v?.credentialsImported ?? 0, skipped: Array.isArray(v?.skipped) ? v.skipped.length : 0 });
      }
      onDone(view, true, detail);
      close();
    } catch (e) {
      const reason = accountDiagnostic(e);
      onDone(view, false, reason);
      E(reason);
    } finally {
      B(false);
    }
  };
  return (0, import_react4.createElement)(
    "div",
    { className: "conn-toolbar" },
    (0, import_react4.createElement)("button", { disabled: busy || !accounts.length, onClick: () => {
      close();
      E("");
      R(accounts);
      I(accounts.map((a) => a.id));
      V("export");
    } }, t("accounts.export")),
    (0, import_react4.createElement)("button", { disabled: busy, onClick: () => file.current?.click() }, t("accounts.import")),
    (0, import_react4.createElement)("input", { type: "file", ref: file, accept: ".json,application/json", hidden: true, onChange: (e) => {
      const f = e.currentTarget.files?.[0];
      e.currentTarget.value = "";
      if (f) void preview(f);
    } }),
    busy && (0, import_react4.createElement)(BusyOverlay, { label: t("common.busy") }),
    error && (0, import_react4.createElement)("span", { role: "alert" }, error),
    view && (0, import_react4.createElement)(
      "fieldset",
      { className: "conn-card", disabled: busy },
      (0, import_react4.createElement)("legend", null, view === "export" ? t("accounts.export") : L("Import preview", "\u5BFC\u5165\u9884\u89C8")),
      (0, import_react4.createElement)("small", null, provider + " \xB7 " + L("Select accounts explicitly", "\u8BF7\u9009\u62E9\u8D26\u53F7") + (view === "import" ? " \xB7 " + L("Skipped: ", "\u5DF2\u8DF3\u8FC7\uFF1A") + skipped : "")),
      rows.map((r, i) => (0, import_react4.createElement)("label", { key: r.id, style: { display: "block" } }, (0, import_react4.createElement)("input", { type: "checkbox", checked: ids.includes(r.id), onChange: (e) => I(e.target.checked ? [...ids, r.id] : ids.filter((x) => x !== r.id)) }), maskedName(r.nickname, "#" + (i + 1)) + (view === "import" ? " \xB7 " + (r.hasCredential ? L("Includes credentials", "\u5305\u542B\u51ED\u636E") : L("No credentials", "\u65E0\u51ED\u636E")) : ""))),
      view === "import" && (0, import_react4.createElement)("select", { value: mode, onChange: (e) => M(e.target.value) }, (0, import_react4.createElement)("option", { value: "merge" }, L("Merge", "\u5408\u5E76")), (0, import_react4.createElement)("option", { value: "replace" }, L("Replace", "\u66FF\u6362"))),
      (0, import_react4.createElement)("button", { disabled: !ids.length, onClick: () => C(true) }, L("Continue", "\u7EE7\u7EED")),
      (0, import_react4.createElement)("button", { onClick: close }, t("common.cancel"))
    ),
    confirm && (0, import_react4.createElement)(
      ConfirmDialog,
      { title: view === "export" ? t("accounts.export") : t("accounts.import"), confirmLabel: L("Confirm", "\u786E\u8BA4"), cancelLabel: t("common.cancel"), onConfirm: apply2, onCancel: () => C(false) },
      view === "export" ? L("The downloaded file contains credentials in plain text. Keep it private.", "\u4E0B\u8F7D\u6587\u4EF6\u542B\u660E\u6587\u51ED\u636E\uFF0C\u8BF7\u59A5\u5584\u4FDD\u7BA1\u3002") : mode === "replace" ? L("Replace the accounts in this channel with your selection? Nonselected accounts may be removed.", "\u7528\u6240\u9009\u8D26\u53F7\u66FF\u6362\u672C\u901A\u9053\u8D26\u53F7\uFF1F\u672A\u9009\u4E2D\u7684\u8D26\u53F7\u53EF\u80FD\u88AB\u79FB\u9664\u3002") : L("Merge the selected accounts into this channel?", "\u5C06\u6240\u9009\u8D26\u53F7\u5408\u5E76\u5230\u672C\u901A\u9053\uFF1F")
    )
  );
}
function accountDiagnostic(value, fallback = "No diagnostic supplied") {
  const e = value, message = typeof e === "string" ? e : typeof e?.message === "string" ? e.message : "";
  const code = String(e?.status ?? e?.code ?? "");
  const prefix = /^(?:\d{3}|E[A-Z_]{2,20})$/.test(code) ? code + " \xB7 " : "";
  const safe = message.split(/[\r\n]/)[0].split(/[\[{]/)[0].replace(/\b(?:authorization|cookie|set-cookie|password|(?:access|refresh|id)[_-]?token|token|secret|api[_-]?key|session(?:id)?|credential|device[_-]?code)\s*[:=].*$/ig, "[redacted]").replace(/\b(?:bearer|basic)\s+\S+/ig, "[redacted]").replace(/(?:https?|wss?):\/\/\S+/ig, "[URL]").replace(/\b\S+@\S+\b/g, "[redacted]").replace(/\b[A-Za-z0-9_.~+/=%-]{16,}\b/g, "[redacted]").replace(/\+?\d[\d ()-]{7,}\d/g, "[redacted]").trim().slice(0, 200);
  return prefix + (safe || fallback);
}
function shareableLoginLink(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || u.username || u.password || u.hash || /(?:access[_-]?token|refresh[_-]?token|id[_-]?token|api[_-]?key|client[_-]?secret|password|bearer|cookie|[?&](?:token|secret|code|key)=)/i.test(decodeURIComponent(raw))) return "";
    return u.href;
  } catch {
    return "";
  }
}

// client/ConnectCard.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var S = {
  root: { display: "flex", flexDirection: "column", gap: 12, padding: 4, fontSize: 13, lineHeight: 1.5 },
  head: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  title: { fontSize: 16, fontWeight: 600 },
  ver: { opacity: 0.55, fontSize: 12 },
  tabs: { display: "flex", gap: 4, borderBottom: "1px solid rgba(127,127,127,.25)", paddingBottom: 0 },
  tab: (on) => ({ padding: "6px 14px", cursor: "pointer", border: "none", background: "none", color: "inherit", fontSize: 13, borderBottom: on ? "2px solid currentColor" : "2px solid transparent", opacity: on ? 1 : 0.6, fontWeight: on ? 600 : 400 }),
  regionTabs: { display: "flex", gap: 6 },
  regionTab: (on) => ({ padding: "4px 12px", borderRadius: 6, border: "1px solid rgba(127,127,127,.35)", background: on ? "rgba(127,127,127,.18)" : "none", color: "inherit", cursor: "pointer", fontSize: 12 }),
  toolbar: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" },
  btn: { padding: "4px 12px", borderRadius: 6, border: "1px solid rgba(127,127,127,.4)", background: "none", color: "inherit", cursor: "pointer", fontSize: 12 },
  select: { padding: "4px 12px", borderRadius: 6, background: "var(--dsw-alias-bg-layer-2, #25262b)", color: "var(--dsw-alias-label-primary, #e6e6e6)", border: "1px solid var(--dsw-alias-border-l2, #36373b)" },
  btnPrimary: { padding: "4px 12px", borderRadius: 6, border: "1px solid rgba(127,127,127,.4)", background: "rgba(127,127,127,.18)", color: "inherit", cursor: "pointer", fontSize: 12, fontWeight: 600 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 12 },
  th: { textAlign: "left", padding: "6px 8px", borderBottom: "1px solid rgba(127,127,127,.3)", opacity: 0.7, fontWeight: 500, whiteSpace: "nowrap" },
  td: { padding: "6px 8px", borderBottom: "1px solid rgba(127,127,127,.15)", verticalAlign: "middle" },
  note: { opacity: 0.6, fontSize: 12 },
  err: { color: "#d44", fontSize: 12, whiteSpace: "pre-wrap" },
  ok: { color: "#2a8", fontSize: 12 },
  msg: { fontSize: 12, padding: "6px 10px", borderRadius: 6, background: "rgba(127,127,127,.12)" },
  dialog: { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3 },
  dialogBody: { background: "var(--dsw-alias-bg-layer-2, #25262b)", color: "var(--dsw-alias-label-primary, #e6e6e6)", border: "1px solid var(--dsw-alias-border-l2, #36373b)", borderRadius: 10, padding: 20, maxWidth: 460, width: "90%", boxShadow: "0 8px 32px rgba(0,0,0,.3)", display: "flex", flexDirection: "column", gap: 12, fontSize: 13 },
  link: { wordBreak: "break-all", fontSize: 11, opacity: 0.8, userSelect: "all" },
  row: { display: "flex", alignItems: "center", gap: 8 },
  badge: { fontSize: 10, padding: "1px 6px", borderRadius: 4, border: "1px solid rgba(127,127,127,.4)", opacity: 0.8 },
  kv: { display: "grid", gridTemplateColumns: "160px 1fr", gap: "4px 12px", fontSize: 12 }
};
function fmtNum(n, unit) {
  if (!Number.isFinite(n)) return "\u2014";
  if (unit === "token") {
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + "M";
    if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(0) + "K";
    return String(n);
  }
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}
function fmtDate(ms) {
  if (ms === void 0 || ms === null || !Number.isFinite(ms)) return "\u2014";
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function errText(e) {
  return e instanceof Error ? e.message : String(e);
}
function ConnectCard(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { "data-connect-ui": PLUGIN_ID, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CardErrorBoundary, { retryLabel: props.t("shell.retry"), errorLabel: props.t("shell.error"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CardBody, { ...props }) }) });
}
function CardBody({ t, ctx, surface, backToConversation }) {
  const { available, rpc } = useChannelRpc(ctx), [idx, select] = (0, import_react5.useState)(0), [tab, setTab] = (0, import_react5.useState)("accounts");
  const [gates, setGates] = (0, import_react5.useState)({}), [pending, setPending] = (0, import_react5.useState)({}), [error, setError] = (0, import_react5.useState)("");
  const region = REGIONS[idx] ?? REGIONS[0], provider = region.provider, closed = gates[provider] === false;
  const sync = (0, import_react5.useCallback)(async () => {
    await Promise.all(REGIONS.map(async (r) => {
      const v = await rpc("provider.availability", { provider: r.provider });
      if (typeof v?.enabled !== "boolean") throw Error("provider.availability: invalid response");
      setGates((old) => ({ ...old, [r.provider]: v.enabled }));
    }));
  }, [rpc]);
  (0, import_react5.useEffect)(() => {
    if (!available) return;
    const refresh = () => {
      void sync().catch((e) => setError(errText(e)));
    };
    refresh();
    window.addEventListener(PLUGIN_ID + ":provider-changed", refresh);
    return () => window.removeEventListener(PLUGIN_ID + ":provider-changed", refresh);
  }, [available, sync]);
  const toggle = async (id, on) => {
    setPending((v) => ({ ...v, [id]: true }));
    setError("");
    try {
      const v = await rpc("provider.availability", { provider: id, enabled: on });
      if (v?.enabled !== on) throw Error("provider.availability: invalid response");
      setGates((old) => ({ ...old, [id]: on }));
      window.dispatchEvent(new CustomEvent(PLUGIN_ID + ":provider-changed"));
      window.dispatchEvent(new CustomEvent(PLUGIN_ID + ":capsule-changed"));
    } catch (e) {
      setError(errText(e));
    } finally {
      setPending((v) => ({ ...v, [id]: false }));
    }
  };
  if (!available) return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-note", children: t("common.noConnection") });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-shell" + (surface === "page" ? " conn-page" : ""), children: [
    surface === "page" && backToConversation && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { onClick: backToConversation, children: [
      "\u2190 ",
      t("page.back")
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "conn-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PluginBadge, {}),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: DISPLAY_NAME }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "conn-pill conn-note", children: "v" + VERSION })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-toolbar", children: REGIONS.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-row conn-card", children: [
      REGIONS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { "aria-pressed": idx === i, onClick: () => select(i), children: r.label }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: r.label }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { title: t("shell.regionHint"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { "aria-label": r.label + " \xB7 " + t("region.enabled"), type: "checkbox", checked: gates[r.provider] === true, disabled: pending[r.provider] || gates[r.provider] === void 0, onChange: (e) => void toggle(r.provider, e.target.checked) }),
        t("region.enabled")
      ] })
    ] }, r.provider)) }),
    closed && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { role: "status", className: "conn-card conn-warn", children: t("shell.closed") }),
    error && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { role: "alert", className: "conn-error", children: error }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-tabs", children: ["accounts", "models", "capabilities", "diagnostics"].map((k) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { "aria-pressed": tab === k, onClick: () => setTab(k), children: t("tab." + k) }, k)) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { hidden: tab !== "accounts", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(AccountsTab, { t, rpc, provider }) }, "a" + provider),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { hidden: tab !== "models", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ModelsTab, { t, rpc, provider, channel: region.label }) }, "m" + provider),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { hidden: tab !== "capabilities", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CapabilitiesTab, { t, rpc, provider, closed }) }, "c" + provider),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { hidden: tab !== "diagnostics", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DiagnosticsTab, { t, rpc, provider }) }, "d" + provider)
  ] });
}
function AccountsTab({ t, rpc, provider }) {
  const [accounts, setAccounts] = (0, import_react5.useState)(null);
  const [balances, setBalances] = (0, import_react5.useState)({});
  const [error, setError] = (0, import_react5.useState)("");
  const [msg, setMsg] = (0, import_react5.useState)("");
  const [busy, setBusy] = (0, import_react5.useState)("");
  const [login, setLogin] = (0, import_react5.useState)(null);
  const [zcodeDomain, setZcodeDomain] = (0, import_react5.useState)("bigmodel");
  const L = (en2, zh2) => accountCopy(t, en2, zh2);
  const [edit, setEdit] = (0, import_react5.useState)(""), [draft, setDraft] = (0, import_react5.useState)(""), [del, setDel] = (0, import_react5.useState)(null);
  const [logs, setLogs] = (0, import_react5.useState)([]);
  const log = (op, ok, detail = "") => setLogs((prev) => [{ op, ok, detail, at: Date.now() }, ...prev].slice(0, 40));
  const failed = L("Operation failed", "\u64CD\u4F5C\u5931\u8D25");
  const [now, clock] = (0, import_react5.useState)(Date.now);
  (0, import_react5.useEffect)(() => {
    const timer = setInterval(() => clock(Date.now()), 3e4);
    return () => clearInterval(timer);
  }, []);
  const load = (0, import_react5.useCallback)(async (forceBalance = false) => {
    setError("");
    try {
      const [a, b] = await Promise.all([
        rpc("account.list", { provider }),
        rpc("credits.balances", { provider, force: forceBalance }).catch((e) => {
          setError(accountDiagnostic(e, failed));
          return { accounts: [] };
        })
      ]);
      setAccounts(a?.accounts ?? []);
      const map = {};
      for (const row2 of b?.accounts ?? []) map[row2.accountId] = row2;
      setBalances(map);
    } catch (e) {
      setError(accountDiagnostic(e, failed));
    }
  }, [rpc, provider, failed]);
  (0, import_react5.useEffect)(() => {
    void load();
  }, [load]);
  const act = async (label, fn, reload = true) => {
    setBusy(label);
    setMsg("");
    setError("");
    try {
      const m = await fn();
      log(label, true, typeof m === "string" ? m : "");
      if (typeof m === "string") setMsg(m);
      if (reload) await load();
    } catch (e) {
      const reason = accountDiagnostic(e, failed);
      log(label, false, reason);
      setError(reason);
    } finally {
      setBusy("");
    }
  };
  const addAccount = () => void act("add", async () => {
    const v = await rpc("account.create", IS_ZCODE ? { provider, zcodeProvider: zcodeDomain } : { provider }, 12e4);
    const url = v?.loginUrl ?? "";
    let blocked = false;
    if (url) {
      try {
        const w = window.open(url, "_blank");
        blocked = w === null;
      } catch {
        blocked = true;
      }
    }
    setLogin({ accountId: v.accountId, url, blocked });
    return t("accounts.loginWaiting");
  });
  const checkin = () => void act("checkin", async () => {
    const v = await rpc("credits.claimAll", { provider }, 18e4);
    const s = v?.summary ?? {};
    return t("accounts.checkinDone", { claimed: s.claimed ?? 0, already: s.alreadyClaimed ?? 0, failed: s.failed ?? 0 });
  });
  const [models, setModels] = (0, import_react5.useState)([]);
  const [testModel, setTestModel] = (0, import_react5.useState)("");
  const [results, setResults] = (0, import_react5.useState)({});
  const [policy, setPolicy] = (0, import_react5.useState)(null);
  const [batch, setBatch] = (0, import_react5.useState)({ running: false, done: 0, total: 0 });
  const stopBatch = (0, import_react5.useRef)(false);
  (0, import_react5.useEffect)(() => {
    void (async () => {
      try {
        const v = await rpc("model.list", { provider }), list = (v?.models ?? []).filter((m) => m.dead !== true);
        setModels(list);
        setTestModel((prev) => prev || list.find((m) => m.isFree === true)?.id || list[0]?.id || "");
      } catch {
      }
      try {
        setPolicy(await rpc("account.pool", { provider }));
      } catch (e) {
        setError(accountDiagnostic(e, failed));
      }
    })();
  }, [rpc, provider]);
  const testOne = async (id) => {
    const res = await rpc("account.test", { accountId: id, ...testModel ? { modelId: testModel } : {} }, 18e4);
    const ok = res?.ok === true;
    const text = ok ? L("OK", "\u6B63\u5E38") + (Number.isFinite(res?.ms) ? " \xB7 " + Math.round(res.ms) + "ms" : "") + (res?.modelId ? " \xB7 " + res.modelId : "") : (res?.message || L("Failed", "\u5931\u8D25")) + (Number.isFinite(res?.resetTimeMs) ? " \xB7 " + new Date(res.resetTimeMs).toLocaleString() + " " + L("reset", "\u89E3\u7981") : "");
    setResults((prev) => ({ ...prev, [id]: { ok, text } }));
    return ok;
  };
  const test = (id) => void act("test", async () => {
    const ok = await testOne(id);
    return ok ? L("Account is usable", "\u8D26\u53F7\u53EF\u7528") : L("Account failed the probe", "\u8D26\u53F7\u63A2\u6D4B\u672A\u901A\u8FC7");
  }, false);
  const retest = () => void act("retestAll", async () => {
    const v = await rpc("account.retestAll", { provider }, 18e4);
    void load();
    return t("accounts.retestDone", { cleared: v?.clearedCount ?? 0 });
  });
  const testAll = () => void act("testAll", async () => {
    const ids = (accounts ?? []).map((a) => a.id);
    if (!ids.length) return;
    stopBatch.current = false;
    setBatch({ running: true, done: 0, total: ids.length });
    let passed = 0;
    for (let i = 0; i < ids.length; i++) {
      if (stopBatch.current) break;
      if (await testOne(ids[i])) passed += 1;
      setBatch((prev) => ({ ...prev, done: i + 1 }));
    }
    const stopped = stopBatch.current;
    setBatch((prev) => ({ ...prev, running: false }));
    return L(`Tested ${passed}/${ids.length}${stopped ? " (stopped)" : ""}`, `\u6D4B\u8BD5\u5B8C\u6210\uFF1A${passed}/${ids.length}${stopped ? "\uFF08\u5DF2\u505C\u6B62\uFF09" : ""}`);
  }, false);
  const policyPatch = (patch) => void act("policy", async () => {
    setPolicy(await rpc("account.pool", { provider, ...patch }));
  }, false);
  const reorder = (id, dir) => void act("reorder", async () => {
    const ids = (accounts ?? []).map((a) => a.id);
    const i = ids.indexOf(id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    await rpc("account.reorder", { provider, orderedIds: ids });
    return "#" + (i + 1) + " \u2192 #" + (j + 1);
  });
  if (accounts === null) return (0, import_react5.createElement)("div", { style: S.note }, error || t("common.loading"));
  return (0, import_react5.createElement)(
    import_react5.Fragment,
    null,
    (0, import_react5.createElement)(
      "div",
      { style: S.toolbar },
      IS_ZCODE ? (0, import_react5.createElement)(
        "select",
        { style: S.select, value: zcodeDomain, onChange: (e) => setZcodeDomain(e.target.value), title: t("accounts.loginDomain") },
        (0, import_react5.createElement)("option", { style: S.select, value: "bigmodel" }, t("accounts.loginBigmodel")),
        (0, import_react5.createElement)("option", { style: S.select, value: "zai" }, t("accounts.loginZai"))
      ) : null,
      (0, import_react5.createElement)("button", { style: S.btnPrimary, disabled: busy !== "", onClick: addAccount }, t(IS_ZCODE ? "accounts.addZcode" : "accounts.add")),
      (0, import_react5.createElement)("button", { style: S.btn, disabled: busy !== "" || accounts.length === 0, onClick: checkin }, t("accounts.checkin")),
      (0, import_react5.createElement)("button", { style: S.btn, disabled: busy !== "" || accounts.length === 0, onClick: retest }, t("accounts.retest")),
      (0, import_react5.createElement)(
        "label",
        { style: S.row },
        L("Test model", "\u6D4B\u8BD5\u6A21\u578B"),
        (0, import_react5.createElement)(
          "select",
          { style: S.select, value: testModel, disabled: busy !== "" || models.length === 0, onChange: (e) => setTestModel(e.target.value) },
          models.length === 0 ? (0, import_react5.createElement)("option", { value: "" }, L("No catalog", "\u65E0\u76EE\u5F55")) : null,
          models.map((m) => (0, import_react5.createElement)("option", { key: m.id, value: m.id }, m.name))
        )
      ),
      (0, import_react5.createElement)("button", { style: S.btn, disabled: busy !== "" || accounts.length === 0, onClick: testAll }, L("Test all accounts", "\u4E00\u952E\u6D4B\u8BD5\u6C60\u5185\u8D26\u53F7")),
      batch.running ? (0, import_react5.createElement)("span", { className: "conn-note" }, batch.done + "/" + batch.total) : null,
      batch.running ? (0, import_react5.createElement)("button", { style: S.btn, onClick: () => {
        stopBatch.current = true;
      } }, L("Stop", "\u505C\u6B62")) : null,
      (0, import_react5.createElement)(
        "label",
        { title: L("Allow switching to another account when one is rate-limited or fails", "\u67D0\u4E2A\u8D26\u53F7\u9650\u6D41\u6216\u5931\u8D25\u65F6\u5141\u8BB8\u81EA\u52A8\u5207\u6362\u5230\u4E0B\u4E00\u4E2A\u8D26\u53F7") },
        (0, import_react5.createElement)("input", { type: "checkbox", checked: policy?.autoRotate !== false, disabled: busy !== "" || policy === null, onChange: (e) => policyPatch({ autoRotate: e.target.checked }) }),
        L("Auto account rotation", "\u542F\u7528\u8D26\u53F7\u6C60\u81EA\u52A8\u6362\u53F7")
      ),
      policy ? (0, import_react5.createElement)("span", { className: "conn-note" }, L("Current service account: ", "\u5F53\u524D\u670D\u52A1\u8D26\u53F7\uFF1A") + maskedName(policy.activeNickname, policy.activeAccountId ? "#" + String(policy.activeAccountId).slice(-4) : L("none", "\u65E0")) + (policy.pinnedAccountId && policy.autoRotate === false ? " \xB7 " + L("pinned", "\u5DF2\u56FA\u5B9A") : "")) : null,
      (0, import_react5.createElement)("button", { style: S.btn, disabled: busy !== "", onClick: () => void load(true) }, t("accounts.refresh")),
      (0, import_react5.createElement)(BackupControls, { t, rpc, provider, accounts, onDone: (op, ok, detail) => {
        log(op, ok, detail);
        if (ok && op === "import") void load();
      } }),
      busy ? (0, import_react5.createElement)(BusyOverlay, { label: t("common.busy"), maxMs: 18e4 }) : null
    ),
    msg ? (0, import_react5.createElement)("div", { style: S.msg }, msg) : null,
    error ? (0, import_react5.createElement)("div", { style: S.err }, t("common.error", { msg: error })) : null,
    accounts.length === 0 ? (0, import_react5.createElement)("div", { style: S.note }, t("accounts.empty")) : (0, import_react5.createElement)(
      "table",
      { style: S.table },
      (0, import_react5.createElement)("thead", null, (0, import_react5.createElement)("tr", null, ["accounts.colPool", "accounts.colNick", "accounts.colBalance", "accounts.colExpiry", "accounts.colState", "accounts.colActions"].map((k) => (0, import_react5.createElement)("th", { key: k, style: S.th }, t(k))))),
      (0, import_react5.createElement)("tbody", null, accounts.map((a, idx) => {
        const bal = balances[a.id];
        const unit = bal?.balance?.packages?.find((p) => p.active !== false)?.unit;
        const resets = Object.values(a.modelRateLimits || {}).filter((n) => Number.isFinite(n) && n > now), limits = resets.length, earliest = Math.min(...resets);
        const expired = typeof a.expiresAt === "number" && a.expiresAt <= now;
        return (0, import_react5.createElement)(
          "tr",
          { key: a.id, style: a.enabled ? void 0 : { opacity: 0.55 } },
          (0, import_react5.createElement)("td", { style: S.td }, (0, import_react5.createElement)("input", { type: "checkbox", checked: a.enabled === true, disabled: busy !== "", onChange: (e) => void act("toggle", () => rpc("account.update", { accountId: a.id, patch: { enabled: e.target.checked } }).then(() => void 0)) })),
          (0, import_react5.createElement)(
            "td",
            { style: S.td },
            (0, import_react5.createElement)(
              "div",
              { style: S.row },
              edit === a.id ? (0, import_react5.createElement)(
                "form",
                { onSubmit: (e) => {
                  e.preventDefault();
                  const name2 = draft.trim();
                  if (!name2) return;
                  void act("rename", async () => {
                    await rpc("account.update", { accountId: a.id, patch: { nickname: name2 } });
                    setEdit("");
                  });
                } },
                (0, import_react5.createElement)("input", { autoFocus: true, value: draft, maxLength: 60, "aria-label": t("accounts.rename"), onChange: (e) => setDraft(e.target.value), onKeyDown: (e) => {
                  if (e.key === "Escape") setEdit("");
                } }),
                (0, import_react5.createElement)("button", { disabled: !!busy || !draft.trim() }, L("Save", "\u4FDD\u5B58")),
                (0, import_react5.createElement)("button", { type: "button", onClick: () => setEdit("") }, t("common.cancel"))
              ) : (0, import_react5.createElement)(import_react5.Fragment, null, (0, import_react5.createElement)("span", null, maskedName(a.nickname, "#" + (idx + 1))), (0, import_react5.createElement)("button", { style: S.btn, disabled: !!busy, onClick: () => {
                setEdit(a.id);
                setDraft(a.nickname || "");
              } }, t("accounts.rename")))
            ),
            a.accountName || a.phone ? (0, import_react5.createElement)("small", null, "\u2022\u2022\u2022" + String(a.phone || a.accountName).slice(-2)) : null
          ),
          (0, import_react5.createElement)(
            "td",
            { style: S.td },
            bal?.balance && Number.isFinite(bal.balance.total) ? fmtNum(bal.balance.total, unit) + " " + (unit === "token" ? "token" : L("credits", "\u79EF\u5206")) : L("Not reported", "\u672A\u62A5\u544A"),
            bal?.error ? (0, import_react5.createElement)("small", { className: "conn-error" }, accountDiagnostic(bal.error)) : null,
            bal?.balance?.packages?.length ? (0, import_react5.createElement)("details", null, (0, import_react5.createElement)("summary", null, L("Usage details", "\u7528\u91CF\u660E\u7EC6")), bal.balance.packages.map((v, i) => (0, import_react5.createElement)("div", { key: i }, "#" + (i + 1) + " \xB7 " + (v.active === false ? L("Inactive", "\u65E0\u6548") : L("Used / total", "\u5DF2\u7528 / \u603B\u91CF")) + " " + fmtNum(v.used) + " / " + fmtNum(v.total) + " " + (v.unit === "token" ? "token" : L("credits", "\u79EF\u5206")) + (Number.isFinite(Date.parse(v.expiredTime)) ? " \xB7 " + L("Expires ", "\u5230\u671F ") + fmtDate(Date.parse(v.expiredTime)) : "")))) : null
          ),
          (0, import_react5.createElement)("td", { style: S.td }, a.expiresAt === void 0 ? L("Not reported", "\u672A\u62A5\u544A") : expired ? (0, import_react5.createElement)("span", { style: S.err }, t("accounts.expired") + " " + fmtDate(a.expiresAt)) : (0, import_react5.createElement)("span", { className: a.expiresAt - now <= 3 * 864e5 ? "conn-warn" : "" }, fmtDate(a.expiresAt))),
          (0, import_react5.createElement)("td", { style: S.td }, !a.enabled ? L("Disabled", "\u5DF2\u505C\u7528") : expired ? t("accounts.expired") : a.refreshError ? accountDiagnostic(a.refreshError, L("Refresh failed", "\u7EED\u671F\u5931\u8D25")) : limits ? (0, import_react5.createElement)("span", { className: "conn-warn", title: new Date(earliest).toLocaleString() }, t("accounts.rateLimited", { n: limits }) + " \xB7 " + Math.ceil((earliest - now) / 6e4) + " min") : L("Enabled \xB7 not tested", "\u5DF2\u542F\u7528 \xB7 \u672A\u9A8C\u8BC1")),
          (0, import_react5.createElement)(
            "td",
            { style: S.td },
            (0, import_react5.createElement)("button", { style: S.btn, disabled: !!busy, onClick: () => test(a.id) }, L("Test", "\u6D4B\u8BD5")),
            " ",
            policy && policy.autoRotate === false && policy.pinnedAccountId !== a.id ? (0, import_react5.createElement)("button", { style: S.btn, disabled: !!busy, onClick: () => policyPatch({ pinnedAccountId: a.id, autoRotate: false }) }, L("Set current", "\u8BBE\u4E3A\u5F53\u524D")) : null,
            results[a.id] ? (0, import_react5.createElement)("small", { role: "status", className: results[a.id].ok ? "conn-ok" : "conn-error" }, results[a.id].text) : null,
            a.refreshable ? (0, import_react5.createElement)(import_react5.Fragment, null, (0, import_react5.createElement)("button", { style: S.btn, disabled: busy !== "", onClick: () => void act("renew", async () => {
              await rpc("account.refresh", { accountId: a.id }, 12e4);
              return t("accounts.refreshOk");
            }) }, t("accounts.refreshCred")), " ") : null,
            (0, import_react5.createElement)("button", { style: S.btn, disabled: busy !== "" || idx === 0, onClick: () => reorder(a.id, -1), title: t("accounts.moveUp") }, "\u2191"),
            " ",
            (0, import_react5.createElement)("button", { style: S.btn, disabled: busy !== "" || idx === accounts.length - 1, onClick: () => reorder(a.id, 1), title: t("accounts.moveDown") }, "\u2193"),
            " ",
            (0, import_react5.createElement)("button", { style: S.btn, disabled: !!busy, onClick: () => setDel({ id: a.id, label: maskedName(a.nickname, "#" + (idx + 1)) }) }, t("accounts.delete"))
          )
        );
      }))
    ),
    del && (0, import_react5.createElement)(ConfirmDialog, { title: t("accounts.delete"), confirmLabel: t("accounts.delete"), cancelLabel: t("common.cancel"), onCancel: () => setDel(null), onConfirm: () => {
      const id = del.id;
      setDel(null);
      return act("delete", async () => {
        await rpc("account.delete", { accountId: id });
      });
    } }, t("accounts.deleteConfirm", { nick: del.label })),
    (0, import_react5.createElement)("details", { className: "conn-card" }, (0, import_react5.createElement)("summary", null, L("Session activity", "\u672C\u6B21\u64CD\u4F5C\u65E5\u5FD7") + " (" + logs.length + ")"), logs.length > 0 && (0, import_react5.createElement)("button", { onClick: () => setLogs([]) }, L("Clear", "\u6E05\u7A7A")), logs.length ? logs.map((r, i) => (0, import_react5.createElement)("div", { key: i, className: r.ok ? "conn-ok" : "conn-error" }, new Date(r.at).toLocaleTimeString() + " \xB7 " + ({ test: L("Test", "\u6D4B\u8BD5"), testAll: L("Test all", "\u4E00\u952E\u6D4B\u8BD5"), retestAll: t("accounts.retest"), policy: L("Pool policy", "\u9009\u53F7\u7B56\u7565"), import: t("accounts.import"), export: t("accounts.export"), rename: t("accounts.rename"), delete: t("accounts.delete"), checkin: t("accounts.checkin"), add: t("accounts.add"), renew: t("accounts.refreshCred"), toggle: L("Enable / disable", "\u542F\u505C"), reorder: L("Reorder", "\u6392\u5E8F") }[r.op] || L("Account operation", "\u8D26\u53F7\u64CD\u4F5C")) + " \xB7 " + (r.detail || (r.ok ? L("Completed", "\u5B8C\u6210") : failed)))) : L("No operations yet", "\u6682\u65E0\u8BB0\u5F55")),
    login ? (0, import_react5.createElement)(LoginDialog, { t, rpc, provider, login, onClose: () => {
      setLogin(null);
      void load(true);
    } }) : null
  );
}
function LoginDialog({ t, rpc, provider, login, onClose }) {
  const [state, setState] = (0, import_react5.useState)("waiting");
  const [errMsg, setErrMsg] = (0, import_react5.useState)("");
  const [copied, setCopied] = (0, import_react5.useState)(false);
  const safeLink = shareableLoginLink(login.url);
  const closeRef = (0, import_react5.useRef)(onClose);
  (0, import_react5.useEffect)(() => {
    closeRef.current = onClose;
  }, [onClose]);
  (0, import_react5.useEffect)(() => {
    let alive = true;
    const started = Date.now();
    const tick = async () => {
      if (!alive) return;
      if (Date.now() - started > 10 * 6e4) {
        setState("timeout");
        return;
      }
      try {
        const v = await rpc("login.poll", { accountId: login.accountId, provider }, 3e4);
        if (!alive) return;
        setErrMsg("");
        if (v?.done === true) {
          if (v.success === true) {
            setState("success");
            setTimeout(() => {
              if (alive) closeRef.current();
            }, 1200);
          } else {
            setState("failed");
            setErrMsg(accountDiagnostic(v.error, accountCopy(t, "No error detail supplied", "\u672A\u63D0\u4F9B\u9519\u8BEF\u8BE6\u60C5")));
          }
          return;
        }
      } catch (e) {
        if (alive) setErrMsg(accountDiagnostic(e));
      }
      if (alive) setTimeout(tick, 2e3);
    };
    void tick();
    return () => {
      alive = false;
    };
  }, [rpc, provider, login.accountId]);
  return (0, import_react5.createElement)(
    "div",
    { style: S.dialog, onClick: onClose },
    (0, import_react5.createElement)(
      "div",
      { style: S.dialogBody, onClick: (e) => e.stopPropagation() },
      state === "waiting" ? (0, import_react5.createElement)("div", null, t("accounts.loginWaiting")) : state === "success" ? (0, import_react5.createElement)("div", { style: S.ok }, t("accounts.loginSuccess")) : state === "timeout" ? (0, import_react5.createElement)("div", { style: S.err }, t("accounts.loginTimeout")) : (0, import_react5.createElement)("div", { style: S.err }, t("accounts.loginFailed", { msg: errMsg })),
      errMsg && (state === "waiting" || state === "timeout") && (0, import_react5.createElement)("div", { role: "status", className: "conn-warn" }, errMsg),
      login.url && state === "waiting" ? (0, import_react5.createElement)(
        import_react5.Fragment,
        null,
        safeLink && (0, import_react5.createElement)("input", { readOnly: true, value: safeLink, "aria-label": t("accounts.loginCopy"), onFocus: (e) => e.currentTarget.select() }),
        login.blocked ? (0, import_react5.createElement)("div", { style: S.note }, t("accounts.loginOpenFailed")) : null,
        (0, import_react5.createElement)(
          "div",
          { style: S.row },
          (0, import_react5.createElement)("button", { style: S.btn, onClick: () => {
            try {
              window.open(login.url, "_blank");
            } catch {
            }
          } }, t("accounts.loginReopen")),
          safeLink && (0, import_react5.createElement)("button", { style: S.btn, onClick: async () => {
            try {
              await navigator.clipboard.writeText(safeLink);
              setCopied(true);
            } catch (e) {
              setErrMsg(accountDiagnostic(e));
            }
          } }, copied ? "\u2713" : t("accounts.loginCopy"))
        )
      ) : null,
      (0, import_react5.createElement)(
        "div",
        { style: { ...S.row, justifyContent: "flex-end" } },
        (0, import_react5.createElement)("button", { style: S.btn, onClick: onClose }, state === "waiting" ? t("accounts.loginCancel") : t("common.close"))
      )
    )
  );
}
function CapabilitiesTab({ t, rpc, provider, closed }) {
  const [caps, setCaps] = (0, import_react5.useState)(() => readCapsulePrefs(provider)), [panel, setPanel] = (0, import_react5.useState)(readPanelWanted);
  const [pref, setPref] = (0, import_react5.useState)(null), [error, setError] = (0, import_react5.useState)("");
  const [net, setNet] = (0, import_react5.useState)(null);
  const [netMode, setNetMode] = (0, import_react5.useState)("auto"), [netUrl, setNetUrl] = (0, import_react5.useState)(""), [netBusy, setNetBusy] = (0, import_react5.useState)(false), [netMsg, setNetMsg] = (0, import_react5.useState)("");
  const [routing, setRouting] = (0, import_react5.useState)(null);
  const [routingPick, setRoutingPick] = (0, import_react5.useState)(""), [models, setModels] = (0, import_react5.useState)([]);
  const [checkin, setCheckin] = (0, import_react5.useState)(null);
  const L = (en2, zh2) => accountCopy(t, en2, zh2);
  (0, import_react5.useEffect)(() => {
    let alive = true;
    const sync = () => {
      setCaps(readCapsulePrefs(provider));
      setPanel(readPanelWanted());
      if (provider !== "trae") void rpc("usage.badgePreference", {}).then((v) => {
        if (alive) setPref(v?.preference ?? "auto");
      }).catch((e) => {
        if (alive) setError(errText(e));
      });
      void rpc("network.config", {}).then((v) => {
        if (!alive) return;
        const n = v?.network ?? {};
        setNet(n);
        setNetMode(typeof n.mode === "string" ? n.mode : "auto");
        setNetUrl(typeof n.proxyUrl === "string" ? n.proxyUrl : "");
      }).catch((e) => {
        if (alive) setError(errText(e));
      });
      void rpc("title.routing", { provider }).then((v) => {
        if (!alive) return;
        const r = v?.routing ?? {};
        setRouting(r);
        setRoutingPick((prev) => prev || (typeof r.modelId === "string" ? r.modelId : ""));
      }).catch((e) => {
        if (alive) setError(errText(e));
      });
      void rpc("usage.autoCheckin", {}).then((v) => {
        if (alive) setCheckin(v?.autoCheckin ?? null);
      }).catch((e) => {
        if (alive) setError(errText(e));
      });
      void rpc("model.list", { provider }).then((v) => {
        if (!alive) return;
        const list = (v?.models ?? []).filter((m) => m.dead !== true);
        setModels(list);
        setRoutingPick((prev) => prev || list.find((m) => m.isFree === true)?.id || list[0]?.id || "");
      }).catch(() => {
      });
    };
    sync();
    window.addEventListener(PLUGIN_ID + ":capsule-changed", sync);
    window.addEventListener(PLUGIN_ID + ":panel-changed", sync);
    return () => {
      alive = false;
      window.removeEventListener(PLUGIN_ID + ":capsule-changed", sync);
      window.removeEventListener(PLUGIN_ID + ":panel-changed", sync);
    };
  }, [provider, rpc]);
  const saveNetwork = async () => {
    setNetBusy(true);
    setNetMsg("");
    setError("");
    try {
      const v = await rpc("network.config", { mode: netMode, ...netMode === "proxy" ? { proxyUrl: netUrl } : {} });
      setNet(v?.network ?? null);
      setNetMsg(L("Saved \u2014 applies to the next channel request", "\u5DF2\u4FDD\u5B58\uFF0C\u4E0B\u4E00\u4E2A\u6E20\u9053\u8BF7\u6C42\u5373\u751F\u6548"));
    } catch (e) {
      setError(errText(e));
    } finally {
      setNetBusy(false);
    }
  };
  const writeRouting = async (on, modelIdOverride) => {
    setError("");
    try {
      const v = await rpc("title.routing", { enabled: on, provider, modelId: modelIdOverride ?? routingPick });
      setRouting(v?.routing ?? null);
    } catch (e) {
      setError(errText(e));
    }
  };
  const pickRoutingModel = async (id) => {
    setRoutingPick(id);
    if (routing?.enabled) await writeRouting(true, id);
  };
  const writeCheckin = async (on) => {
    setError("");
    try {
      const v = await rpc("usage.autoCheckin", { enabled: on });
      setCheckin(v?.autoCheckin ?? null);
    } catch (e) {
      setError(errText(e));
    }
  };
  const writeCaps = (next) => {
    setCaps(next);
    writeCapsulePrefs(next, provider);
  };
  const writePref = async (p) => {
    const old = pref;
    setPref(null);
    setError("");
    try {
      await rpc("usage.badgePreference", { preference: p });
      setPref(p);
      window.dispatchEvent(new CustomEvent(PLUGIN_ID + ":capsule-changed"));
    } catch (e) {
      setPref(old);
      setError(errText(e));
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-group", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "conn-card conn-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", disabled: closed, checked: caps.shown && !closed, onChange: (e) => writeCaps({ ...caps, shown: e.target.checked }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: t("caps.capsule") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-note", children: t(closed ? "shell.capsClosed" : "caps.capsuleHint") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-sub", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
          t("caps.position"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("select", { value: caps.position, disabled: closed || !caps.shown, onChange: (e) => writeCaps({ ...caps, position: e.target.value }), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "composer", children: t("caps.posComposer") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "stats", children: t("caps.posStats") })
          ] })
        ] }),
        provider !== "trae" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
          t("caps.badgePref"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("select", { disabled: closed || !caps.shown || pref === null, value: pref ?? "auto", onChange: (e) => void writePref(e.target.value), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "auto", children: t("caps.badgeAuto") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "subscription", children: t("caps.badgeSubscription") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "credits", children: t("caps.badgeCredits") })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "conn-card conn-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", checked: panel, onChange: (e) => {
          const on = e.target.checked;
          setPanel(on);
          writePanelWanted(on);
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: t("caps.panel") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-note", children: t("caps.panelHint") }),
      panel ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-note", children: L("Open it from the sidebar row; closing it disposes the page entry immediately.", "\u4ECE\u4FA7\u8FB9\u680F\u90A3\u4E00\u884C\u6253\u5F00\uFF1B\u5173\u95ED\u4F1A\u7ACB\u523B\u91CA\u653E\u6574\u9875\u5165\u53E3\u3002") }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "conn-card conn-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: L("Network outlet", "\u7F51\u7EDC\u51FA\u53E3") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-note", children: [
        L("Controls how channel requests leave this machine.", "\u63A7\u5236\u6E20\u9053\u8BF7\u6C42\u5982\u4F55\u51FA\u7F51\u3002"),
        net?.label || net?.mode ? ` \xB7 ${L("current", "\u5F53\u524D")}: ${net?.label || net?.mode}` : ""
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-sub", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
          L("Mode", "\u6A21\u5F0F"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("select", { value: netMode, disabled: netBusy, onChange: (e) => setNetMode(e.target.value), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "auto", children: L("auto (env / system proxy)", "auto\uFF08\u73AF\u5883 / \u7CFB\u7EDF\u4EE3\u7406\uFF09") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "direct", children: L("direct", "\u76F4\u8FDE") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "proxy", children: L("custom proxy", "\u81EA\u5B9A\u4E49\u4EE3\u7406") })
          ] })
        ] }),
        netMode === "proxy" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
          L("Proxy URL", "\u4EE3\u7406\u5730\u5740"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { value: netUrl, placeholder: "http://127.0.0.1:7897", onChange: (e) => setNetUrl(e.target.value) })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { disabled: netBusy || closed, onClick: () => void saveNetwork(), children: L("Save", "\u4FDD\u5B58") }),
        netMsg ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "conn-ok", children: netMsg }) : null
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "conn-card conn-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", disabled: closed || routing === null, checked: routing?.enabled === true, onChange: (e) => void writeRouting(e.target.checked) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: L("Route new-session titles to a light model", "\u65B0\u4F1A\u8BDD\u6807\u9898\u6539\u8D70\u8F7B\u91CF\u6A21\u578B") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-note", children: L("Only exact DSH title-generation requests are rewritten; everything else passes through unchanged.", "\u4EC5\u4E25\u683C\u5339\u914D DSH \u6807\u9898\u751F\u6210\u6A21\u677F\u7684\u5355\u8F6E\u8BF7\u6C42\u4F1A\u88AB\u6539\u5199\uFF0C\u5176\u4F59\u539F\u6837\u900F\u4F20\u3002") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-sub", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
          L("Title model", "\u6807\u9898\u6A21\u578B"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("select", { value: routingPick, disabled: closed || !models.length, onChange: (e) => void pickRoutingModel(e.target.value), children: models.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: L("No catalog", "\u65E0\u76EE\u5F55") }) : models.map((m) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: m.id, children: m.name }, m.id)) })
        ] }),
        !routing?.enabled ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "conn-note", children: L("off by default", "\u9ED8\u8BA4\u5173\u95ED") }) : null
      ] })
    ] }),
    provider === "zcode" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("section", { className: "conn-card conn-note", children: L("ZCode needs an Aliyun captcha for every check-in, so background auto check-in is not offered; use the manual button on the accounts tab.", "ZCode \u6BCF\u6B21\u7B7E\u5230\u90FD\u9700\u8981\u963F\u91CC\u4E91\u9A8C\u8BC1\u7801\uFF0C\u56E0\u6B64\u4E0D\u5F00\u653E\u540E\u53F0\u81EA\u52A8\u7B7E\u5230\uFF1B\u8BF7\u7528\u8D26\u53F7\u680F\u7684\u624B\u52A8\u9886\u53D6\u3002") }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "conn-card conn-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", disabled: closed || checkin === null, checked: checkin?.enabled === true, onChange: (e) => void writeCheckin(e.target.checked) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: L("Daily background auto check-in", "\u6BCF\u65E5\u540E\u53F0\u81EA\u52A8\u7B7E\u5230") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "conn-note", children: [
        L("Off by default. Turning it on runs one round immediately (if today has not run yet) and schedules a daily tick; turning it off stops the schedule.", "\u9ED8\u8BA4\u5173\u95ED\u3002\u6253\u5F00\u540E\u4F1A\u7ACB\u523B\u5C1D\u8BD5\u4E00\u8F6E\uFF08\u4ECA\u5929\u672A\u8DD1\u8FC7\u65F6\uFF09\uFF0C\u5E76\u6392\u5B9A\u6BCF\u65E5\u5DE1\u68C0\uFF1B\u5173\u95ED\u5373\u505C\u6B62\u6392\u5B9A\u3002"),
        checkin?.lastResult ? ` \xB7 ${checkin.lastResult}` : "",
        checkin?.running ? ` \xB7 ${L("running", "\u8FDB\u884C\u4E2D")}` : ""
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-card conn-note", children: t(provider === "zcode" ? "shell.manualZ" : "shell.manual") }),
    error && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "conn-error", role: "alert", children: error })
  ] });
}
function DiagnosticsTab({ t, rpc, provider }) {
  const [snapshot, setSnapshot] = (0, import_react5.useState)(null);
  const [enabled, setEnabled] = (0, import_react5.useState)(null);
  const [status, setStatus] = (0, import_react5.useState)("loading");
  const [copied, setCopied] = (0, import_react5.useState)(false);
  const reload = (0, import_react5.useCallback)(async () => {
    setStatus("loading");
    setCopied(false);
    try {
      const [data, availability] = await Promise.all([
        rpc("diagnostics.snapshot", { provider }),
        rpc("provider.availability", { provider })
      ]);
      setSnapshot(data);
      setEnabled(availability.enabled);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [rpc, provider]);
  (0, import_react5.useEffect)(() => {
    void reload();
  }, [reload]);
  const unknown = t("diag.unobserved");
  const source = snapshot?.catalogSource;
  const rows = [
    [t("diag.plugin"), PLUGIN_ID],
    [t("diag.version"), VERSION],
    [t("diag.provider"), provider],
    [t("diag.closed"), enabled === null ? unknown : t(enabled ? "diag.no" : "diag.yes")],
    [t("diag.source"), source ? t(source === "remote" ? "models.remote" : source === "local-cache" ? "models.cache" : "models.fallback") : unknown],
    [t("diag.catalogUpdated"), snapshot?.catalogUpdatedAt ?? unknown],
    [t("diag.stateDir"), snapshot?.stateDirectory ?? unknown],
    [t("diag.network"), typeof snapshot?.networkMode === "string" && snapshot.networkMode !== "unknown" ? snapshot.networkMode : unknown],
    [t("diag.activeAccount"), snapshot?.activeAccount ?? unknown],
    [t("diag.preferredAccount"), snapshot?.preferredAccount ?? unknown],
    [t("diag.accountsTotal"), String(snapshot?.accountsTotal ?? unknown)],
    [t("diag.accountsEnabled"), String(snapshot?.accountsEnabled ?? unknown)],
    [t("diag.modelsTotal"), String(snapshot?.modelsTotal ?? unknown)],
    [t("diag.modelsDisabled"), String(snapshot?.modelsDisabled ?? unknown)],
    [t("diag.credentialStatus"), !snapshot?.credentialHealth || snapshot.credentialHealth === "unknown" ? unknown : snapshot.credentialHealth],
    [accountCopy(t, "Catalog warning", "\u76EE\u5F55\u63D0\u793A"), snapshot?.catalogWarning ?? unknown]
  ];
  if (provider === "qoder" || provider === "qodercn") {
    rows.push([t("diag.wasmPresent"), snapshot?.wasmPresent == null ? unknown : t(snapshot.wasmPresent ? "diag.yes" : "diag.no")]);
    rows.push([t("diag.wasmLoaded"), snapshot?.wasmLoaded == null ? unknown : t(snapshot.wasmLoaded ? "diag.yes" : "diag.no")]);
    rows.push(["catalog-v6", snapshot?.catalogV6Available == null ? unknown : t(snapshot.catalogV6Available ? "diag.yes" : "diag.no")]);
    if (typeof snapshot?.catalogV6Path === "string") rows.push(["catalog-v6 path", snapshot.catalogV6Path]);
    if (typeof snapshot?.catalogV6UpdatedAt === "string") rows.push(["catalog-v6 updated", snapshot.catalogV6UpdatedAt]);
  }
  if (provider === "zcode") {
    const c = snapshot?.captcha;
    rows.push([accountCopy(t, "Captcha memory", "\u9A8C\u8BC1\u7801\u8BB0\u5FC6"), c ? `${c.active}/${c.tracked} \xB7 probe ${c.probeFirstCount} \xB7 known ${c.knownRequiredCount}` : unknown]);
    const z = snapshot?.zcodeStats;
    rows.push([accountCopy(t, "ZCode requests", "ZCode \u8BF7\u6C42"), z ? `${z.sent} sent \xB7 ${z.failed} failed` : unknown]);
  }
  const errors = Array.isArray(snapshot?.recentErrors) ? snapshot.recentErrors.filter((x) => typeof x === "string") : [];
  const history = errors.length ? errors.join("\n") : snapshot?.errorHistoryAvailable === true ? t("diag.noErrors") : unknown;
  const copyAll = async () => {
    const text = rows.map(([k, v]) => k + ": " + String(v)).join("\n") + "\n" + t("diag.lastErrors") + ":\n" + history;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (0, import_react5.createElement)(
    "div",
    { className: "conn-card", style: { display: "grid", gap: 10 } },
    (0, import_react5.createElement)("div", { className: "conn-note" }, t("diag.title")),
    status === "error" ? (0, import_react5.createElement)("p", { role: "alert" }, t("diag.unavailable")) : null,
    (0, import_react5.createElement)("dl", { style: { margin: 0, display: "grid", gridTemplateColumns: "max-content minmax(0,1fr)", gap: 8 } }, rows.map(([k, v]) => (0, import_react5.createElement)(import_react5.Fragment, { key: k }, (0, import_react5.createElement)("dt", { className: "conn-note" }, k), (0, import_react5.createElement)("dd", { style: { margin: 0, overflowWrap: "anywhere" } }, v)))),
    (0, import_react5.createElement)("div", { className: "conn-note" }, t("diag.lastErrors")),
    (0, import_react5.createElement)("pre", { style: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } }, history),
    (0, import_react5.createElement)(
      "div",
      { className: "conn-toolbar" },
      (0, import_react5.createElement)("button", { type: "button", disabled: status === "loading", onClick: () => void reload() }, t("diag.refresh")),
      (0, import_react5.createElement)("button", { type: "button", disabled: status !== "ready", onClick: () => void copyAll() }, copied ? t("diag.copied") : t("diag.copy"))
    )
  );
}

// client/ComposerCredits.tsx
var import_react6 = require("react");
var import_react_dom = require("react-dom");

// client/capsule-model.mjs
async function moveToFront(rpc, provider, accountId) {
  const { accounts } = await rpc("account.list", { provider });
  const target = accounts.find((a) => a.id === accountId);
  if (!target || target.enabled === false || restrictions(target).expired) throw new Error("Account ordering unavailable");
  const ids = accounts.map((a) => a.id);
  if (!ids.includes(accountId)) throw new Error("Account no longer exists: " + accountId);
  await rpc("account.reorder", { provider, orderedIds: [accountId, ...ids.filter((id) => id !== accountId)] });
}
function reading(badge, short, fmt) {
  const rows = badge.accounts ?? [];
  const valid = rows.filter((a) => Number.isFinite(a.balance?.total));
  const plans = new Map((badge.preference !== "credits" && badge.subscription?.kind === "plan" ? badge.subscription.accounts : []).map((a) => [a.accountId, a.plan]));
  const active = [...plans.values()].filter(Boolean);
  const amount = (n, unit) => fmt(n, unit) + (unit === "token" ? " token" : "");
  const quota = (p) => fmt(p.remaining, p.unit) + " / " + amount(p.total, p.unit);
  const units = new Set(valid.map((a) => a.balance.packages?.[0]?.unit));
  const planUnits = new Set(active.map((p) => p.unit));
  const overall = !valid.length || units.size > 1 || planUnits.size > 1 ? "\u26A0" : active.length ? quota({ unit: active[0].unit, remaining: active.reduce((n, p) => n + p.remaining, 0), total: active.reduce((n, p) => n + p.total, 0) }) : amount(valid.reduce((n, a) => n + a.balance.total, 0), valid[0]?.balance.packages?.[0]?.unit);
  return { label: short + " \xB7 " + overall, detail(a) {
    const p = plans.get(a.accountId);
    return a.error || (p ? p.name + ": " + quota(p) : !Number.isFinite(a.balance?.total) ? "\u2014" : amount(a.balance.total, a.balance.packages?.[0]?.unit));
  } };
}
function restrictions(row2, now = Date.now()) {
  const expired = Number.isFinite(row2?.expiresAt) && row2.expiresAt <= now;
  const limits = Object.entries(row2?.modelRateLimits ?? {}).filter(([, v]) => Number.isFinite(v) && v > now);
  return { expired, limits };
}
function capsuleReader(rpc, provider, publish) {
  let generation = 0;
  return {
    invalidate() {
      generation++;
    },
    async load(mode = "snapshot") {
      const id = ++generation;
      const [a, b] = await Promise.allSettled([rpc("account.list", { provider }), mode === "snapshot" ? rpc("usage.badgeSnapshot", { provider }) : rpc("usage.badge", { provider, force: mode === "force" }, 9e4)]);
      if (id !== generation) return;
      const badge = b.status === "fulfilled" ? mode === "snapshot" ? b.value?.badge : b.value : null;
      const cached = b.status === "fulfilled" && mode === "snapshot" ? b.value?.summary : null;
      publish({
        summary: cached?.provider === provider ? cached : null,
        rows: a.status === "fulfilled" && Array.isArray(a.value?.accounts) ? a.value.accounts : null,
        badge: badge?.provider === provider ? badge : null,
        failedRead: b.status === "rejected",
        error: [a, b].flatMap((r) => r.status === "rejected" ? [String(r.reason?.message ?? r.reason)] : []).join("; ")
      });
    }
  };
}
function rowLimited(row2) {
  return restrictions(row2).limits.length > 0 || /\b429\b|rate.limit|限流/i.test(row2.error ?? "");
}

// client/ComposerCredits.tsx
function fmtNum2(n, unit) {
  if (!Number.isFinite(n)) return "\u2014";
  if (unit === "token") {
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + "M";
    if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(0) + "K";
    return String(n);
  }
  return n.toLocaleString(void 0, { maximumFractionDigits: 2 });
}
function ComposerCreditsGate(props) {
  const { t, ctx, position, useProjection, openSettings } = props;
  const [, force] = (0, import_react6.useState)(0);
  (0, import_react6.useEffect)(() => {
    const bump = () => force((v) => v + 1);
    window.addEventListener(PLUGIN_ID + ":capsule-changed", bump);
    return () => window.removeEventListener(PLUGIN_ID + ":capsule-changed", bump);
  }, []);
  const projection = useProjection?.("modelSelection");
  const provider = (projection?.next ?? projection?.lastUsed)?.provider;
  if (typeof provider !== "string" || !REGIONS.some((r) => r.provider === provider)) return null;
  const prefs = readCapsulePrefs(provider);
  if (!prefs.shown || prefs.position !== position) return null;
  return (0, import_react6.createElement)(ComposerCredits, { key: provider, t, ctx, provider, openSettings });
}
var control = { background: "none", color: "inherit", border: "1px solid var(--dsw-alias-border-l2, #696a70)", borderRadius: 8, padding: "3px 8px", cursor: "pointer" };
function ComposerCredits({ t, ctx, provider, openSettings }) {
  const { available, rpc } = useChannelRpc(ctx);
  const [enabledHere, setEnabledHere] = (0, import_react6.useState)(false);
  (0, import_react6.useEffect)(() => {
    if (!available) return;
    let pending = 0;
    const check = async () => {
      const id = ++pending;
      try {
        const result = await rpc("provider.availability", { provider });
        if (pending === id) setEnabledHere(result?.enabled === true);
      } catch {
        if (pending === id) setEnabledHere(false);
      }
    };
    void check();
    window.addEventListener(PLUGIN_ID + ":provider-changed", check);
    return () => {
      ++pending;
      window.removeEventListener(PLUGIN_ID + ":provider-changed", check);
    };
  }, [rpc, available, provider]);
  (0, import_react6.useEffect)(() => {
    if (!enabledHere) setOpen(false);
  }, [enabledHere]);
  const [badge, setBadge] = (0, import_react6.useState)(null);
  const [summary, setSummary] = (0, import_react6.useState)(null);
  const [rows, setRows] = (0, import_react6.useState)(null);
  const [open, setOpen] = (0, import_react6.useState)(false);
  const [busy, setBusy] = (0, import_react6.useState)(false);
  const [error, setError] = (0, import_react6.useState)("");
  const [failedRead, setFailedRead] = (0, import_react6.useState)(false);
  const anchor = (0, import_react6.useRef)(null);
  const panel = (0, import_react6.useRef)(null);
  const flight = (0, import_react6.useRef)(false);
  const life = (0, import_react6.useRef)(0);
  const reader = (0, import_react6.useMemo)(() => capsuleReader(rpc, provider, (next) => {
    setRows(next.rows);
    setBadge(next.badge);
    setSummary(next.summary);
    setFailedRead(next.failedRead);
    setError(next.error ? accountDiagnostic(next.error) : "");
  }), [rpc, provider]);
  (0, import_react6.useEffect)(() => {
    if (!enabledHere || !available) return;
    const refresh = () => {
      if (!flight.current) void reader.load("snapshot");
    };
    refresh();
    const timer = window.setInterval(refresh, 5 * 6e4);
    window.addEventListener(PLUGIN_ID + ":capsule-changed", refresh);
    return () => {
      life.current++;
      reader.invalidate();
      flight.current = false;
      setBusy(false);
      window.clearInterval(timer);
      window.removeEventListener(PLUGIN_ID + ":capsule-changed", refresh);
    };
  }, [reader, enabledHere, available]);
  const load = async (mode) => {
    if (flight.current || !enabledHere || !available) return;
    flight.current = true;
    setBusy(true);
    const epoch = life.current;
    try {
      await reader.load(mode);
    } finally {
      if (epoch === life.current) {
        flight.current = false;
        setBusy(false);
      }
    }
  };
  const toggle = () => {
    if (!open) void load("open");
    setOpen(!open);
  };
  (0, import_react6.useLayoutEffect)(() => {
    if (!open || !panel.current || !anchor.current) return;
    const box = panel.current, button = anchor.current;
    const position = () => {
      const r = button.getBoundingClientRect(), w = window.innerWidth, h5 = window.innerHeight;
      if (r.bottom <= 0 || r.top >= h5 || r.right <= 0 || r.left >= w) {
        setOpen(false);
        return;
      }
      const top = r.top - 6 - box.offsetHeight;
      box.style.left = Math.max(6, Math.min(w - box.offsetWidth - 6, r.right - box.offsetWidth)) + "px";
      box.style.top = Math.max(6, Math.min(h5 - box.offsetHeight - 6, top >= 6 ? top : r.bottom + 6)) + "px";
    };
    const closeOutside = (e) => {
      if (!box.contains(e.target) && !button.contains(e.target)) setOpen(false);
    };
    const esc = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.focus();
      }
    };
    position();
    const obs = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(position);
    obs?.observe(box);
    obs?.observe(button);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", esc);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      obs?.disconnect();
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", esc);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [open]);
  if (!available || !enabledHere) return null;
  const short = REGIONS.find((r) => r.provider === provider)?.short ?? provider;
  const enabled = rows?.filter((a) => a.enabled !== false);
  const byId = new Map((badge?.accounts ?? []).map((b) => [b.accountId, b]));
  const accounts = enabled?.map((a) => ({ ...byId.get(a.id), ...a, accountId: a.id })) ?? badge?.accounts ?? [];
  const anyLimited = accounts.some(rowLimited);
  const bad2 = accounts.filter((a) => restrictions(a).expired || a.error || a.refreshError).length;
  const unknown = !badge && !failedRead;
  const severity = unknown ? "neutral" : failedRead || !accounts.length || bad2 === accounts.length ? "error" : bad2 || anyLimited || !rows || accounts.some((a) => !a.balance) ? "warn" : "success";
  const health = t(unknown ? "capsule.pending" : severity === "error" ? "capsule.healthBad" : severity === "warn" ? "capsule.healthWarn" : "capsule.healthOk");
  const dot = (color2) => (0, import_react6.createElement)("span", { "data-connect-status-dot": true, "aria-hidden": true, style: { display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: color2, marginRight: 6 } });
  const spin2 = PLUGIN_ID.replace(/[^a-zA-Z0-9_-]/g, "") + "-capsule-spin";
  const color = severity === "neutral" ? "currentColor" : "var(--dsw-alias-state-" + severity + "-primary," + { success: "#33915e", warn: "#d99528", error: "#d34b4b" }[severity] + ")";
  const { label, detail } = reading(badge ?? {}, short, fmtNum2);
  const historical = !badge && !!summary && !failedRead;
  const historicalText = historical ? short + " \xB7 " + fmtNum2(summary.remaining, summary.unit) + (summary.total === void 0 ? "" : " / " + fmtNum2(summary.total, summary.unit)) + (summary.unit === "token" ? " token" : "") : "";
  const historicalAt = historical ? new Date(summary.generatedAt).toLocaleString() : "";
  const switchTo = async (id) => {
    if (flight.current) return;
    const epoch = life.current;
    flight.current = true;
    setBusy(true);
    setError("");
    try {
      await moveToFront(rpc, provider, id);
      if (epoch === life.current) await reader.load("snapshot");
    } catch (e) {
      if (epoch === life.current) setError(String(e instanceof Error ? e.message : e));
    } finally {
      if (epoch === life.current) {
        flight.current = false;
        setBusy(false);
      }
    }
  };
  return (0, import_react6.createElement)(
    "span",
    { style: { display: "inline-flex", alignItems: "center", gap: 3 } },
    (0, import_react6.createElement)(
      "button",
      { ref: anchor, type: "button", "aria-expanded": open, "aria-haspopup": "dialog", title: historical ? t("capsule.cachedAt", { time: historicalAt }) : health, onClick: toggle, style: { ...control, fontSize: 11, whiteSpace: "nowrap" } },
      dot(color),
      historical ? historicalText + " \xB7 " + t("capsule.cached") : unknown ? short + " \xB7 \u2014" : failedRead ? short + " \xB7 \u26A0" : label
    ),
    badge?.newModelCount > 0 && openSettings ? (0, import_react6.createElement)("button", { type: "button", style: control, onClick: openSettings }, "\xB7 " + t("capsule.newModels", { n: badge.newModelCount })) : null,
    open && typeof document !== "undefined" ? (0, import_react_dom.createPortal)((0, import_react6.createElement)(
      "div",
      { ref: panel, role: "dialog", "aria-label": short, "data-connect-capsule-panel": true, style: {
        position: "fixed",
        zIndex: 2e3,
        width: 350,
        maxWidth: "calc(100vw - 12px)",
        maxHeight: "calc(100vh - 12px)",
        overflow: "auto",
        boxSizing: "border-box",
        background: "var(--dsw-alias-bg-layer-2,#25262b)",
        color: "var(--dsw-alias-label-primary,#eee)",
        border: "1px solid var(--dsw-alias-border-l2,#555)",
        borderRadius: 10,
        padding: 12,
        boxShadow: "0 6px 24px #0004",
        fontSize: 12,
        display: "grid",
        gap: 6
      } },
      (0, import_react6.createElement)("style", null, "@keyframes " + spin2 + '{to{transform:rotate(360deg)}} @media(prefers-reduced-motion:reduce){[data-capsule-spin="' + spin2 + '"]{animation:none!important}}'),
      (0, import_react6.createElement)(
        "header",
        { style: { display: "flex", alignItems: "center", gap: 5 } },
        (0, import_react6.createElement)("strong", { style: { flex: 1 } }, REGIONS.find((r) => r.provider === provider)?.label ?? short),
        (0, import_react6.createElement)("button", { type: "button", title: t("capsule.refresh"), "aria-label": t("capsule.refresh"), onClick: () => load("force"), disabled: busy, style: control }, (0, import_react6.createElement)("span", { "data-capsule-spin": spin2, style: { display: "inline-block", animation: busy ? spin2 + " 1s linear infinite" : void 0 } }, "\u21BB")),
        openSettings ? (0, import_react6.createElement)("button", { type: "button", title: t("capsule.openSettings"), "aria-label": t("capsule.openSettings"), style: control, onClick: () => {
          if (openSettings()) setOpen(false);
        } }, "\u2699") : null
      ),
      error ? (0, import_react6.createElement)("div", { role: "alert" }, error) : null,
      historical ? (0, import_react6.createElement)("small", null, t("capsule.cachedAt", { time: historicalAt })) : null,
      !accounts.length ? (0, import_react6.createElement)("div", null, busy ? t("common.loading") : !rows && !badge ? "\u2014" : t("capsule.noAccounts")) : accounts.map((a, i) => {
        const { expired, limits } = restrictions(a);
        const title = limits.map(([m, ts]) => m + ": " + new Date(ts).toLocaleString()).join("\n");
        const earliest = Math.min(...limits.map(([, ts]) => ts));
        const reason = expired ? t("accounts.expired") : limits.length ? t("capsule.limited", { n: Math.max(1, Math.ceil((earliest - Date.now()) / 6e4)) }) : a.refreshError ? accountDiagnostic(a.refreshError) : void 0;
        const limitedHere = rowLimited(a);
        const current = badge?.currentAccountId === a.accountId;
        return (0, import_react6.createElement)(
          "button",
          { key: a.accountId, type: "button", disabled: busy || !rows || expired || limitedHere || Boolean(a.error || a.refreshError), onClick: () => switchTo(a.accountId), title: title || reason || t("capsule.switchHint"), style: { ...control, textAlign: "left", padding: 7 } },
          (0, import_react6.createElement)("div", { style: { display: "flex", justifyContent: "space-between", gap: 6 } }, (0, import_react6.createElement)("strong", null, a.nickname || a.accountId), (0, import_react6.createElement)("span", null, a.error ? accountDiagnostic(a.error) : detail(a))),
          current ? (0, import_react6.createElement)("small", null, dot("var(--dsw-alias-state-success-primary,#398a62)"), t("capsule.current")) : i === 0 && rows ? (0, import_react6.createElement)("small", null, t("capsule.priority")) : null,
          reason ? (0, import_react6.createElement)("small", { style: { display: "block" } }, reason) : null
        );
      }),
      (0, import_react6.createElement)(
        "footer",
        { style: { opacity: 0.72 } },
        Number.isInteger(badge?.disabledCount) ? t("capsule.disabledFootnote", { n: badge.disabledCount }) + " \xB7 " : null,
        Number.isFinite(badge?.generatedAt) ? t("capsule.updatedAt", { time: new Date(badge.generatedAt).toLocaleTimeString() }) : null
      )
    ), document.body) : null
  );
}

// client/capsule-locales.ts
var capsuleZh = {
  "capsule.newModels": "{n} \u65B0\u6A21\u578B",
  "capsule.current": "\u5F53\u524D\u9009\u7528",
  "capsule.priority": "\u9996\u9009\u987A\u5E8F",
  "capsule.limited": "\u6A21\u578B\u9650\u6D41 \xB7 \u7EA6 {n} \u5206\u949F\u540E",
  "capsule.pending": "\u5C1A\u672A\u8BFB\u53D6\u4F59\u989D",
  "capsule.cached": "\u4E0A\u6B21\u8BFB\u6570",
  "capsule.cachedAt": "\u4E0A\u6B21\u8BFB\u53D6\uFF1A{time}\u3002\u7F13\u5B58\u4EC5\u4F9B\u53C2\u8003\u3002",
  "capsule.healthOk": "\u6B63\u5E38",
  "capsule.healthWarn": "\u90E8\u5206\u53D7\u9650\u6216\u72B6\u6001\u4E0D\u5B8C\u6574",
  "capsule.healthBad": "\u65E0\u53EF\u7528\u8D26\u53F7\u6216\u4F59\u989D\u8BFB\u53D6\u5931\u8D25"
};
var capsuleEn = {
  "capsule.newModels": "{n} new models",
  "capsule.current": "Currently selected",
  "capsule.priority": "First in order",
  "capsule.limited": "Model limited \xB7 ~{n} min",
  "capsule.pending": "Balance not yet read",
  "capsule.cached": "Cached",
  "capsule.cachedAt": "Last read: {time}. Cached value for reference only.",
  "capsule.healthOk": "Healthy",
  "capsule.healthWarn": "Partially restricted or incomplete",
  "capsule.healthBad": "No available account or balance read failed"
};

// client/locales.ts
var zh = {
  ...capsuleZh,
  "shell.retry": "\u91CD\u8BD5",
  "shell.error": "\u5361\u7247\u52A0\u8F7D\u5931\u8D25",
  "shell.regionHint": "\u4EC5\u5207\u6362\u4F9B\u5E94\u5546\u53EF\u7528\u6027\uFF0C\u4FDD\u7559\u8D26\u53F7\u3001\u6A21\u578B\u52FE\u9009\u548C\u8BBE\u7F6E\u3002",
  "shell.closed": "\u5DF2\u5173\u95ED\uFF1A\u8BE5\u4F9B\u5E94\u5546\u6A21\u578B\u5DF2\u4ECE\u9009\u62E9\u5668\u64A4\u51FA\uFF0C\u8D26\u53F7\u4E0E\u8BBE\u7F6E\u4FDD\u7559\u3002\u4F7F\u7528\u8FD9\u4E9B\u6A21\u578B\u7684\u65E7\u4F1A\u8BDD\u9700\u5148\u66F4\u6362\u6A21\u578B\uFF0C\u6216\u91CD\u65B0\u542F\u7528\u8BE5\u4F9B\u5E94\u5546\u3002",
  "shell.capsClosed": "\u6B64\u533A\u57DF\u5DF2\u5173\u95ED\uFF0C\u80F6\u56CA\u6682\u505C\u663E\u793A\uFF0C\u539F\u6709\u504F\u597D\u4FDD\u7559\u3002",
  "shell.manualZ": "\u7B7E\u5230\u4EC5\u652F\u6301\u624B\u52A8\u64CD\u4F5C\uFF1BZCode \u7B7E\u5230\u9700\u8981\u9A8C\u8BC1\u7801\u3002",
  "shell.manual": "\u7B7E\u5230\u4EC5\u652F\u6301\u624B\u52A8\u64CD\u4F5C\uFF0C\u4E0D\u4F1A\u5728\u540E\u53F0\u81EA\u52A8\u53D1\u8D77\u3002",
  "tab.accounts": "\u8D26\u53F7",
  "tab.models": "\u6A21\u578B",
  "tab.capabilities": "\u80FD\u529B",
  "tab.diagnostics": "\u8BCA\u65AD",
  "region.enabled": "\u542F\u7528\u8BE5\u4F9B\u5E94\u5546",
  "region.enabledHint": "\u53D6\u6D88\u52FE\u9009\u4F1A\u628A\u8BE5\u4F9B\u5E94\u5546\u7684\u6A21\u578B\u5168\u90E8\u64A4\u51FA\u9009\u62E9\u5668\u5E76\u505C\u7528\u5176\u8D26\u53F7\uFF1B\u91CD\u65B0\u52FE\u9009\u5373\u6062\u590D\u3002",
  "accounts.add": "\u6DFB\u52A0\u8D26\u53F7",
  "accounts.addZcode": "\u767B\u5F55",
  "accounts.loginDomain": "\u767B\u5F55\u6E20\u9053",
  "accounts.loginBigmodel": "\u667A\u8C31\u5F00\u653E\u5E73\u53F0\uFF08\u56FD\u5185 bigmodel.cn\uFF09",
  "accounts.loginZai": "Z.ai \u56FD\u9645\u7248\uFF08chat.z.ai\uFF09",
  "accounts.checkin": "\u7B7E\u5230\u6C60\u5185\u8D26\u53F7",
  "accounts.checkinDone": "\u7B7E\u5230\u5B8C\u6210\uFF1A\u9886\u53D6 {claimed}\uFF0C\u5DF2\u9886 {already}\uFF0C\u5931\u8D25 {failed}",
  "accounts.retest": "\u91CD\u6D4B\u9650\u6D41\u6807\u8BB0",
  "accounts.retestDone": "\u91CD\u6D4B\u5B8C\u6210\uFF0C\u6E05\u9664 {cleared} \u6761\u9650\u6D41\u6807\u8BB0",
  "accounts.refresh": "\u5237\u65B0",
  "accounts.export": "\u5BFC\u51FA",
  "accounts.import": "\u5BFC\u5165",
  "accounts.importConfirm": "\u5C06\u5BFC\u5165 {accounts} \u4E2A\u8D26\u53F7\u3001{credentials} \u6761\u51ED\u636E\uFF0C\u540C\u540D\u8D26\u53F7\u4F1A\u88AB\u8986\u76D6\u3002\u7EE7\u7EED\uFF1F",
  "accounts.importDone": "\u5BFC\u5165\u5B8C\u6210\uFF1A\u8D26\u53F7 {accounts}\uFF0C\u51ED\u636E {credentials}\uFF0C\u8DF3\u8FC7 {skipped}",
  "accounts.empty": "\u8FD8\u6CA1\u6709\u8D26\u53F7\u3002\u70B9\u300C\u6DFB\u52A0\u8D26\u53F7\u300D\u5728\u6D4F\u89C8\u5668\u91CC\u767B\u5F55\u4E00\u6B21\u5373\u53EF\u3002",
  "accounts.colNick": "\u8D26\u53F7",
  "accounts.colPool": "\u53C2\u4E0E\u9009\u53F7",
  "accounts.colBalance": "\u4F59\u989D",
  "accounts.colExpiry": "\u51ED\u636E\u6709\u6548\u671F",
  "accounts.colState": "\u72B6\u6001",
  "accounts.colActions": "\u64CD\u4F5C",
  "accounts.expiryNever": "\u957F\u671F\u6709\u6548",
  "accounts.expired": "\u5DF2\u8FC7\u671F",
  "accounts.rateLimited": "{n} \u4E2A\u6A21\u578B\u9650\u6D41\u4E2D",
  "accounts.test": "\u6D4B\u8BD5",
  "accounts.testOk": "\u53EF\u7528\uFF08{ms} ms\uFF0C\u6A21\u578B {model}\uFF09",
  "accounts.testFail": "\u4E0D\u53EF\u7528\uFF1A{msg}",
  "accounts.refreshCred": "\u7EED\u671F",
  "accounts.refreshOk": "\u7EED\u671F\u6210\u529F",
  "accounts.moveUp": "\u4E0A\u79FB",
  "accounts.moveDown": "\u4E0B\u79FB",
  "accounts.delete": "\u5220\u9664",
  "accounts.rename": "\u6539\u540D",
  "accounts.deleteConfirm": "\u5220\u9664\u8D26\u53F7\u300C{nick}\u300D\uFF1F\u53EA\u5220\u672C\u63D2\u4EF6\u4FDD\u5B58\u7684\u51ED\u636E\uFF0C\u4E0D\u5F71\u54CD\u4E0A\u6E38\u8D26\u53F7\u672C\u8EAB\u3002",
  "accounts.balanceError": "\u67E5\u8BE2\u5931\u8D25",
  "accounts.loginWaiting": "\u5DF2\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u6388\u6743\u9875\uFF0C\u7B49\u5F85\u6388\u6743\u5B8C\u6210\u2026",
  "accounts.loginOpenFailed": "\u6D4F\u89C8\u5668\u62E6\u622A\u4E86\u5F39\u7A97\u3002\u8BF7\u624B\u52A8\u590D\u5236\u4E0B\u9762\u7684\u94FE\u63A5\u6253\u5F00\uFF1A",
  "accounts.loginCopy": "\u590D\u5236\u94FE\u63A5",
  "accounts.loginReopen": "\u91CD\u65B0\u6253\u5F00",
  "accounts.loginSuccess": "\u767B\u5F55\u6210\u529F",
  "accounts.loginFailed": "\u767B\u5F55\u5931\u8D25\uFF1A{msg}",
  "accounts.loginCancel": "\u53D6\u6D88\u767B\u5F55",
  "accounts.loginTimeout": "\u767B\u5F55\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5",
  "models.enabledCount": "\u5DF2\u542F\u7528 {n} \u4E2A",
  "models.refreshFrom": "\u4ECE {channel} \u5237\u65B0",
  "models.remote": "\u4E0A\u6E38\u76EE\u5F55",
  "models.cache": "\u672C\u673A\u7F13\u5B58",
  "models.fallback": "\u515C\u5E95\u76EE\u5F55",
  "models.stop": "\u505C\u6B62",
  "models.stopped": "\u5DF2\u505C\u6B62",
  "models.testEnabled": "\u4E00\u952E\u6D4B\u8BD5\u542F\u7528\u6A21\u578B",
  "models.testAll": "\u4E00\u952E\u6D4B\u8BD5\u6240\u6709\u6A21\u578B",
  "models.speedEnabled": "\u4E00\u952E\u6D4B\u901F\u542F\u7528\u6A21\u578B",
  "models.cost": "\u6D4B\u8BD5\u548C\u6D4B\u901F\u4F1A\u5411\u4E0A\u6E38\u53D1\u9001\u8BF7\u6C42\uFF0C\u53EF\u80FD\u6D88\u8017\u989D\u5EA6\u3002\u6279\u91CF\u64CD\u4F5C\u9010\u4E2A\u6267\u884C\uFF0C\u53EF\u968F\u65F6\u505C\u6B62\u3002",
  "models.badgeFree": "\u514D\u8D39",
  "models.badgePromo": "\u6298\u6263",
  "models.probeUnavailable": "\u672A\u914D\u7F6E\u53EF\u6388\u6743\u6D4B\u8BD5\u7684\u8FDE\u63A5\uFF0C\u6682\u4E0D\u80FD\u6D4B\u8BD5\u6216\u6D4B\u901F\u3002",
  "models.image": "\u56FE\u7247",
  "models.thinkingOff": "\u53EF\u5173\u95ED\u601D\u8003",
  "models.noOff": "\u62D2\u7EDD off",
  "models.budget": "\u4E0A\u4E0B\u6587\u9884\u7B97",
  "models.maxContext": "\u6700\u5927\u4E0A\u4E0B\u6587 {n}",
  "models.maxOutput": "\u6700\u5927\u8F93\u51FA {n}",
  "models.effort": "\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6",
  "models.default": "\u9ED8\u8BA4",
  "models.test": "\u6D4B\u8BD5",
  "models.speed": "\u6D4B\u901F",
  "models.available": "\u53EF\u7528",
  "models.probeFailed": "\u63A2\u9488\u5931\u8D25",
  "models.noProbe": "\u6CA1\u6709\u5DF2\u6388\u6743\u7684\u6A21\u578B\u6D4B\u8BD5\u8FDE\u63A5",
  "models.new": "\u65B0",
  "models.refresh": "\u5237\u65B0\u76EE\u5F55",
  "models.save": "\u4FDD\u5B58\u52FE\u9009\u4E0E\u8BBE\u7F6E",
  "models.saved": "\u5DF2\u4FDD\u5B58",
  "models.dirty": "\u6709\u672A\u4FDD\u5B58\u6539\u52A8",
  "models.enableAll": "\u5168\u90E8\u6253\u5F00",
  "models.disableAll": "\u5168\u90E8\u5173\u95ED",
  "models.colEnabled": "\u542F\u7528",
  "models.colName": "\u6A21\u578B",
  "models.free": "\u514D\u8D39",
  "models.dead": "\u5DF2\u5931\u6548",
  "models.deadRestore": "\u91CD\u65B0\u663E\u793A",
  "models.empty": "\u76EE\u5F55\u4E3A\u7A7A\u3002\u767B\u5F55\u8D26\u53F7\u540E\u70B9\u300C\u5237\u65B0\u76EE\u5F55\u300D\u3002",
  "caps.capsule": "\u5728\u8F93\u5165\u6846\u663E\u793A\u79EF\u5206\u8BFB\u6570",
  "caps.capsuleHint": "\u9009\u4E2D\u672C\u63D2\u4EF6\u7684\u6A21\u578B\u65F6\uFF0C\u8F93\u5165\u6846\u65C1\u663E\u793A\u4F59\u989D\u80F6\u56CA\uFF1B\u70B9\u51FB\u53EF\u5C55\u5F00\u8D26\u53F7\u9762\u677F\u5E76\u5207\u6362\u8D26\u53F7\u3002",
  "caps.position": "\u663E\u793A\u4F4D\u7F6E",
  "caps.posComposer": "\u8F93\u5165\u6846\u5DE5\u5177\u680F\uFF08\u6A21\u578B\u9009\u62E9\u5668\u65C1\uFF09",
  "caps.posStats": "\u8F93\u5165\u6846\u4E0B\u65B9\u7EDF\u8BA1\u884C",
  "caps.panel": "\u4FA7\u8FB9\u680F\u6574\u9875\u9762\u677F",
  "caps.panelHint": "\u5728\u4FA7\u8FB9\u680F\u52A0\u4E00\u884C\u5165\u53E3\uFF0C\u70B9\u5F00\u662F\u8FD9\u5F20\u5361\u7247\u7684\u6574\u9875\u7248\u3002\u9ED8\u8BA4\u5173\u95ED\u3002",
  "caps.badgePref": "\u80F6\u56CA\u8BFB\u6570\u53E3\u5F84",
  "caps.badgeAuto": "\u81EA\u52A8\uFF08\u8BA2\u9605\u4F18\u5148\uFF0C\u79EF\u5206\u515C\u5E95\uFF09",
  "caps.badgeSubscription": "\u53EA\u770B\u5957\u9910",
  "caps.badgeCredits": "\u53EA\u770B\u79EF\u5206",
  "caps.note": "\u5F00\u5173\u70B9\u4E00\u4E0B\u5373\u751F\u6548\uFF0C\u4E0D\u9700\u8981\u4FDD\u5B58\u3002",
  "diag.title": "\u53EA\u8BFB\u4E8B\u5B9E\uFF08\u53EF\u6574\u6BB5\u590D\u5236\u8FDB\u95EE\u9898\u53CD\u9988\uFF09",
  "diag.plugin": "\u63D2\u4EF6",
  "diag.version": "\u7248\u672C",
  "diag.endpoint": "RPC \u7AEF\u70B9",
  "diag.provider": "\u4F9B\u5E94\u5546 id",
  "diag.upstream": "\u4E0A\u6E38",
  "diag.modelsTotal": "\u76EE\u5F55\u6A21\u578B\u6570",
  "diag.modelsDisabled": "\u5DF2\u5173\u95ED\u6A21\u578B\u6570",
  "diag.accountsTotal": "\u8D26\u53F7\u6570",
  "diag.accountsEnabled": "\u53C2\u4E0E\u9009\u53F7\u8D26\u53F7\u6570",
  "diag.closed": "\u4F9B\u5E94\u5546\u5DF2\u6574\u4F53\u5173\u95ED",
  "diag.yes": "\u662F",
  "diag.no": "\u5426",
  "diag.lastErrors": "\u6700\u8FD1\u8D26\u53F7\u9519\u8BEF\uFF08\u539F\u6587\uFF09",
  "diag.noErrors": "\u65E0",
  "diag.copy": "\u590D\u5236\u5168\u90E8",
  "diag.unobserved": "\u672A\u89C2\u6D4B",
  "diag.unavailable": "\u65E0\u6CD5\u8BFB\u53D6\u672C\u5730\u8BCA\u65AD\u3002",
  "diag.source": "\u6A21\u578B\u76EE\u5F55\u6765\u6E90",
  "diag.catalogUpdated": "\u76EE\u5F55\u89C2\u6D4B\u65F6\u95F4",
  "diag.stateDir": "\u72B6\u6001\u76EE\u5F55",
  "diag.network": "\u7F51\u7EDC\u51FA\u53E3",
  "diag.activeAccount": "\u5B9E\u9645\u670D\u52A1\u8D26\u53F7",
  "diag.preferredAccount": "\u9996\u9009\u542F\u7528\u8D26\u53F7\uFF08\u4E0D\u7B49\u4E8E\u6B63\u5728\u670D\u52A1\uFF09",
  "diag.wasmPresent": "Qoder WASM \u6587\u4EF6\u5B58\u5728",
  "diag.wasmLoaded": "Qoder WASM \u5DF2\u52A0\u8F7D",
  "diag.credentialStatus": "\u51ED\u636E\u72B6\u6001",
  "diag.refresh": "\u5237\u65B0\u8BCA\u65AD",
  "diag.copied": "\u5DF2\u590D\u5236",
  "capsule.refresh": "\u5237\u65B0",
  "capsule.updatedAt": "\u66F4\u65B0\u4E8E {time}",
  "capsule.switchHint": "\u70B9\u4E00\u884C\u628A\u5B83\u6392\u5230\u9009\u53F7\u9996\u4F4D",
  "capsule.disabledFootnote": "\u53E6\u6709 {n} \u4E2A\u505C\u7528\u8D26\u53F7\u672A\u8BA1\u5165",
  "capsule.openSettings": "\u6253\u5F00\u63D2\u4EF6\u8BBE\u7F6E",
  "capsule.noAccounts": "\u6CA1\u6709\u542F\u7528\u4E2D\u7684\u8D26\u53F7",
  "capsule.unitToken": "token",
  "capsule.unitCredit": "\u79EF\u5206",
  "common.loading": "\u52A0\u8F7D\u4E2D\u2026",
  "common.error": "\u51FA\u9519\uFF1A{msg}",
  "common.noConnection": "\u5BBF\u4E3B\u8FDE\u63A5\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u9875\u9762\u65E0\u6CD5\u8BFB\u5199\u63D2\u4EF6\u72B6\u6001\u3002",
  "common.close": "\u5173\u95ED",
  "common.confirm": "\u786E\u5B9A",
  "common.cancel": "\u53D6\u6D88",
  "common.busy": "\u5904\u7406\u4E2D\u2026",
  "nav.panel": "\u6E20\u9053\u8FDE\u63A5",
  "page.back": "\u8FD4\u56DE\u4F1A\u8BDD"
};
var en = {
  ...capsuleEn,
  "shell.retry": "Retry",
  "shell.error": "Could not render this card",
  "shell.regionHint": "Change provider availability without changing accounts or model settings.",
  "shell.closed": "Provider disabled. Its models are hidden, and accounts and settings are preserved. Switch models in existing conversations or re-enable this provider.",
  "shell.capsClosed": "This region is disabled. Its capsule is hidden and its preferences are preserved.",
  "shell.manualZ": "Check-in is manual. ZCode requires a verification challenge.",
  "shell.manual": "Check-in is manual and never runs in the background.",
  "tab.accounts": "Accounts",
  "tab.models": "Models",
  "tab.capabilities": "Capabilities",
  "tab.diagnostics": "Diagnostics",
  "region.enabled": "Enable this provider",
  "region.enabledHint": "Unchecking withdraws all its models from the picker and disables its accounts; re-checking restores them.",
  "accounts.add": "Add account",
  "accounts.addZcode": "Sign in",
  "accounts.loginDomain": "Login channel",
  "accounts.loginBigmodel": "Zhipu Open Platform (CN, bigmodel.cn)",
  "accounts.loginZai": "Z.ai International (chat.z.ai)",
  "accounts.checkin": "Check in pooled accounts",
  "accounts.checkinDone": "Check-in done: claimed {claimed}, already {already}, failed {failed}",
  "accounts.retest": "Retest rate limits",
  "accounts.retestDone": "Retest done, {cleared} limit marks cleared",
  "accounts.refresh": "Refresh",
  "accounts.export": "Export",
  "accounts.import": "Import",
  "accounts.importConfirm": "Import {accounts} accounts and {credentials} credentials? Existing accounts will be overwritten.",
  "accounts.importDone": "Imported: {accounts} accounts, {credentials} credentials, {skipped} skipped",
  "accounts.empty": 'No accounts yet. Click "Add account" and sign in once in the browser.',
  "accounts.colNick": "Account",
  "accounts.colPool": "In pool",
  "accounts.colBalance": "Balance",
  "accounts.colExpiry": "Credential expiry",
  "accounts.colState": "State",
  "accounts.colActions": "Actions",
  "accounts.expiryNever": "Long-lived",
  "accounts.expired": "Expired",
  "accounts.rateLimited": "{n} models rate-limited",
  "accounts.test": "Test",
  "accounts.testOk": "Available ({ms} ms, model {model})",
  "accounts.testFail": "Unavailable: {msg}",
  "accounts.refreshCred": "Renew",
  "accounts.refreshOk": "Renewed",
  "accounts.moveUp": "Move up",
  "accounts.moveDown": "Move down",
  "accounts.delete": "Delete",
  "accounts.rename": "Rename",
  "accounts.deleteConfirm": 'Delete account "{nick}"? Only the credential stored by this plugin is removed.',
  "accounts.balanceError": "Query failed",
  "accounts.loginWaiting": "Authorization page opened in browser; waiting\u2026",
  "accounts.loginOpenFailed": "The browser blocked the popup. Copy and open this link manually:",
  "accounts.loginCopy": "Copy link",
  "accounts.loginReopen": "Reopen",
  "accounts.loginSuccess": "Signed in",
  "accounts.loginFailed": "Sign-in failed: {msg}",
  "accounts.loginCancel": "Cancel",
  "accounts.loginTimeout": "Sign-in timed out, please retry",
  "models.enabledCount": "{n} enabled",
  "models.refreshFrom": "Refresh from {channel}",
  "models.remote": "Upstream catalog",
  "models.cache": "Local cache",
  "models.fallback": "Fallback catalog",
  "models.stop": "Stop",
  "models.stopped": "Stopped",
  "models.testEnabled": "Test enabled models",
  "models.testAll": "Test all models",
  "models.speedEnabled": "Benchmark enabled models",
  "models.cost": "Tests and benchmarks send upstream requests and may use credits. Batch runs test one model at a time and can be stopped.",
  "models.badgeFree": "Free",
  "models.badgePromo": "Discount",
  "models.probeUnavailable": "Testing is unavailable until an authorized connection is configured.",
  "models.image": "Image",
  "models.thinkingOff": "Allow thinking off",
  "models.noOff": "Off unavailable",
  "models.budget": "Context budget",
  "models.maxContext": "Max context {n}",
  "models.maxOutput": "Max output {n}",
  "models.effort": "Default reasoning effort",
  "models.default": "Default",
  "models.test": "Test",
  "models.speed": "Benchmark",
  "models.available": "Available",
  "models.probeFailed": "Probe failed",
  "models.noProbe": "No authorized model test connection",
  "models.new": "New",
  "models.refresh": "Refresh catalog",
  "models.save": "Save selection and settings",
  "models.saved": "Saved",
  "models.dirty": "Unsaved changes",
  "models.enableAll": "Enable all",
  "models.disableAll": "Disable all",
  "models.colEnabled": "On",
  "models.colName": "Model",
  "models.free": "Free",
  "models.dead": "Retired",
  "models.deadRestore": "Show again",
  "models.empty": 'Catalog empty. Sign in and click "Refresh catalog".',
  "caps.capsule": "Show credit readout in composer",
  "caps.capsuleHint": "While a model of this plugin is selected, a balance capsule appears near the composer; click it for the account panel.",
  "caps.position": "Position",
  "caps.posComposer": "Composer toolbar (next to model picker)",
  "caps.posStats": "Stats row below composer",
  "caps.panel": "Sidebar full-page panel",
  "caps.panelHint": "Adds a sidebar row opening a full-page version of this card. Off by default.",
  "caps.badgePref": "Capsule reading mode",
  "caps.badgeAuto": "Auto (subscription first, credits fallback)",
  "caps.badgeSubscription": "Subscription only",
  "caps.badgeCredits": "Credits only",
  "caps.note": "Switches apply immediately; no save needed.",
  "diag.title": "Read-only facts (copy into bug reports)",
  "diag.plugin": "Plugin",
  "diag.version": "Version",
  "diag.endpoint": "RPC endpoint",
  "diag.provider": "Provider id",
  "diag.upstream": "Upstream",
  "diag.modelsTotal": "Catalog models",
  "diag.modelsDisabled": "Disabled models",
  "diag.accountsTotal": "Accounts",
  "diag.accountsEnabled": "Pooled accounts",
  "diag.closed": "Provider fully closed",
  "diag.yes": "Yes",
  "diag.no": "No",
  "diag.lastErrors": "Recent account errors (verbatim)",
  "diag.noErrors": "None",
  "diag.copy": "Copy all",
  "diag.unobserved": "Not observed",
  "diag.unavailable": "Could not read local diagnostics.",
  "diag.source": "Catalog source",
  "diag.catalogUpdated": "Catalog observed at",
  "diag.stateDir": "State directory",
  "diag.network": "Network route",
  "diag.activeAccount": "Serving account",
  "diag.preferredAccount": "Preferred enabled account (not serving status)",
  "diag.wasmPresent": "Qoder WASM file present",
  "diag.wasmLoaded": "Qoder WASM loaded",
  "diag.credentialStatus": "Credential status",
  "diag.refresh": "Refresh diagnostics",
  "diag.copied": "Copied",
  "capsule.refresh": "Refresh",
  "capsule.updatedAt": "Updated {time}",
  "capsule.switchHint": "Click a row to move it to the front of selection order",
  "capsule.disabledFootnote": "{n} disabled accounts not counted",
  "capsule.openSettings": "Open plugin settings",
  "capsule.noAccounts": "No enabled accounts",
  "capsule.unitToken": "tokens",
  "capsule.unitCredit": "credits",
  "common.loading": "Loading\u2026",
  "common.error": "Error: {msg}",
  "common.noConnection": "Host connection service unavailable; this page cannot read or write plugin state.",
  "common.close": "Close",
  "common.confirm": "OK",
  "common.cancel": "Cancel",
  "common.busy": "Working\u2026",
  "nav.panel": "Channel Connect",
  "page.back": "Back to conversation"
};

// client/index.tsx
var name = PLUGIN_ID + "-client";
var inject = ["slots", "locale"];
function softGet(ctx, key) {
  try {
    return ctx.get?.(key);
  } catch {
    return void 0;
  }
}
function openPluginSettingsPage(ctx) {
  const nav = softGet(ctx, "pluginNavigation");
  if (nav && typeof nav.openBundle === "function") {
    try {
      nav.openBundle(PLUGIN_ID);
      return true;
    } catch {
    }
  }
  const layout = softGet(ctx, "layout");
  if (layout && typeof layout.selectPanel === "function") {
    try {
      layout.selectPanel("plugins");
      return true;
    } catch {
    }
  }
  return false;
}
var LOCALE_NS = "settings." + PLUGIN_ID.replace(/^dsh-/, "");
function apply(ctx) {
  try {
    if (ctx.locale && typeof ctx.locale.register === "function") {
      ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh, en }), `${PLUGIN_ID}: locale tables`);
    }
    const t = ctx.locale && typeof ctx.locale.bind === "function" ? ctx.locale.bind(LOCALE_NS) : (key, params) => {
      let s = zh[key] ?? key;
      if (params) for (const [k, v] of Object.entries(params)) s = s.split("{" + k + "}").join(String(v));
      return s;
    };
    ctx.effect(installStyles, PLUGIN_ID + ":styles");
    const slots = ctx.slots;
    if (!slots || typeof slots.register !== "function") return;
    const whenDeclared = (slotName, make) => {
      try {
        if (typeof slots.inject === "function") return slots.inject(slotName, make);
        return make();
      } catch (err2) {
        try {
          console.error(`[${PLUGIN_ID}] slot "${slotName}" failed to register (host unaffected):`, err2);
        } catch {
        }
        return void 0;
      }
    };
    const cardKeys = [PLUGIN_ID, "include:" + PLUGIN_ID];
    const cardInject = () => ({ t, ctx });
    for (const key of cardKeys) {
      whenDeclared("plugins.bundle.config", () => slots.register(
        { name: "plugins.bundle.config", key, priority: 30, inject: cardInject },
        ConnectCard
      ));
      whenDeclared("plugins.row.config", () => slots.register(
        { name: "plugins.row.config", key: `${key}#${key}`, priority: 30, inject: cardInject },
        ConnectCard
      ));
    }
    const composerInject = (position) => () => ({
      t,
      ctx,
      position,
      openSettings: () => openPluginSettingsPage(ctx)
    });
    whenDeclared("conversation.input.right", () => slots.register({
      name: "conversation.input.right",
      id: PLUGIN_ID + "-composer-credits",
      order: 4,
      locale: LOCALE_NS,
      inject: composerInject("composer")
    }, ComposerCreditsGate));
    whenDeclared("conversation.composer.dock", () => slots.register({
      name: "conversation.composer.dock",
      id: PLUGIN_ID + "-composer-credits",
      order: 10,
      locale: LOCALE_NS,
      inject: composerInject("stats")
    }, ComposerCreditsGate));
    const PANEL_ID = PLUGIN_ID + "-panel";
    let unregister;
    const syncPanel = () => {
      const wanted = readPanelWanted();
      if (wanted && unregister === void 0) {
        const disposers = [];
        const reg = (r) => {
          if (typeof r === "function") disposers.push(r);
        };
        reg(whenDeclared("sidebar.panellist", () => slots.register(
          { name: "sidebar.panellist", id: PANEL_ID, order: 100, label: () => DISPLAY_NAME, inject: () => ({ t, ctx }) },
          PanelRow
        )));
        reg(whenDeclared("main", () => slots.register(
          { name: "main", key: PANEL_ID, inject: () => ({ t, ctx }) },
          PanelPage
        )));
        unregister = () => {
          for (const d of disposers.reverse()) {
            try {
              d();
            } catch {
            }
          }
        };
      } else if (!wanted && unregister !== void 0) {
        unregister();
        unregister = void 0;
      }
    };
    syncPanel();
    const onPanelChanged = () => syncPanel();
    window.addEventListener(PLUGIN_ID + ":panel-changed", onPanelChanged);
    ctx.effect(() => () => {
      window.removeEventListener(PLUGIN_ID + ":panel-changed", onPanelChanged);
      unregister?.();
    }, `${PLUGIN_ID}: panel`);
  } catch (err2) {
    try {
      ctx.logger?.warn?.(`[${PLUGIN_ID}] client mount error:`, err2);
    } catch {
    }
  }
}
function PanelRow({ t, ctx }) {
  return (0, import_react7.createElement)("button", {
    style: { display: "flex", width: "100%", alignItems: "center", gap: 8, padding: "6px 10px", border: "none", background: "none", color: "inherit", cursor: "pointer", fontSize: 13, textAlign: "left" },
    onClick: () => {
      try {
        softGet(ctx, "layout")?.selectPanel?.(PLUGIN_ID + "-panel");
      } catch {
      }
    }
  }, (0, import_react7.createElement)(PluginBadge), (0, import_react7.createElement)("span", null, DISPLAY_NAME));
}
function PanelPage({ t, ctx }) {
  const back = () => {
    const layout = softGet(ctx, "layout");
    try {
      layout?.selectPanel?.(null);
    } catch {
    }
  };
  return (0, import_react7.createElement)(
    "div",
    { style: { padding: 16, maxWidth: 1120, margin: "0 auto" } },
    (0, import_react7.createElement)(ConnectCard, { t, ctx, surface: "page", backToConversation: back })
  );
}

return module.exports;
} })

