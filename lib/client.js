/**
 * dsh-skin-pack — browser half（手写 bundle，无需构建）。
 *
 * 8 套皮肤合集：苹果风 / 赛博朋克 / 魔兽世界 / 极光 / 暗黑金 / 樱花 /
 * 复古终端 / 深空。每套皮肤 = 一个精简调色板，由 buildTokens() 生成
 * 完整的 --dsw-* token 表（145 键，与官方主题服务同构），注册到
 * ctx.theme 供设置面板切换；安装后默认启用第一套（苹果风）。
 */
window.__ModuleLoader__.load({
  id: "dsh-skin-pack",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

    // ── 颜色工具 ────────────────────────────────────────────────
    function hexToRgb(h) {
      var s = String(h).replace("#", "");
      if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
      var n = parseInt(s, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    /** amt>0 向白混（提亮），amt<0 向黑混（压暗）；amt∈[-100,100] */
    function shade(hex, amt) {
      var rgb = hexToRgb(hex);
      var t = amt / 100;
      var mix = t >= 0 ? 255 : 0;
      var a = Math.abs(t);
      var out = rgb.map(function (c) { return Math.round(c + (mix - c) * a); });
      return "rgb(" + out.join(", ") + ")";
    }
    function rgba(hex, a) {
      var rgb = hexToRgb(hex);
      return "rgba(" + rgb.join(", ") + ", " + a + ")";
    }
    function mix(hexA, hexB, t) {
      var a = hexToRgb(hexA), b = hexToRgb(hexB);
      var out = a.map(function (c, i) { return Math.round(c + (b[i] - c) * t); });
      return "rgb(" + out.join(", ") + ")";
    }
    /** 从 bg 到 labelPrimary 的插值刻度（00..1000 共 18 个中性键，两位补零）。 */
    function neutralScale(bg, label, steps) {
      var out = {};
      for (var i = 0; i < steps.length; i++) {
        var idx = steps[i];
        var t = idx / 1000;
        out["--dsw-static-neutral-bluish-" + String(idx).padStart(2, "0")] = mix(bg, label, t);
      }
      return out;
    }
    /** 从主色按给定阶生成色阶（50 最亮 → 900/950 最暗）。 */
    function ramp(base, steps) {
      var out = {};
      for (var i = 0; i < steps.length; i++) {
        var s = steps[i];
        out[s] = s === 50 ? shade(base, 88) : s === 100 ? shade(base, 70) : s === 200 ? shade(base, 52)
          : s === 300 ? shade(base, 34) : s === 400 ? shade(base, 16) : s === 450 ? shade(base, 8)
          : s === 500 ? base : s === 600 ? shade(base, -14) : s === 700 ? shade(base, -30)
          : s === 800 ? shade(base, -46) : s === 900 ? shade(base, -62) : shade(base, -72);
      }
      return out;
    }

    // ── 8 套皮肤调色板 ──────────────────────────────────────────
    var PALETTES = [
      { id: "dsh-skin-apple", name: "Apple 苹果风", colorScheme: "light",
        bg: "#f5f5f7", surface: "#ffffff", surface2: "#f0f0f2", surface3: "#e8e8ed",
        labelA: "#1d1d1f", labelB: "#6e6e73", labelC: "#86868b",
        brand: "#0071e3", accent: "#0a84ff", error: "#ff3b30", success: "#34c759", warn: "#ff9f0a" },
      { id: "dsh-skin-cyber", name: "Cyberpunk 赛博朋克", colorScheme: "dark",
        bg: "#0a0a14", surface: "#12121f", surface2: "#171728", surface3: "#1d1d33",
        labelA: "#f0f6ff", labelB: "#9aa8c8", labelC: "#6b7899",
        brand: "#fce300", accent: "#00f0ff", error: "#ff2ea6", success: "#00f5a0", warn: "#ffb300" },
      { id: "dsh-skin-wow", name: "Warcraft 魔兽世界", colorScheme: "dark",
        bg: "#0d0a06", surface: "#171008", surface2: "#201509", surface3: "#2a1c0c",
        labelA: "#e8dcc0", labelB: "#b0a184", labelC: "#8a7b5e",
        brand: "#c8a24a", accent: "#7ba3d9", error: "#b3392d", success: "#4a9e5f", warn: "#d9a03c" },
      { id: "dsh-skin-aurora", name: "Aurora 极光", colorScheme: "dark",
        bg: "#060a14", surface: "#0b1220", surface2: "#101a2e", surface3: "#16233c",
        labelA: "#e6f0ff", labelB: "#93a8c8", labelC: "#64789a",
        brand: "#00e5a0", accent: "#7b5cff", error: "#ff5c7a", success: "#00e5a0", warn: "#ffc94d" },
      { id: "dsh-skin-blackgold", name: "Black Gold 暗黑金", colorScheme: "dark",
        bg: "#050505", surface: "#0c0c0c", surface2: "#141414", surface3: "#1c1c1c",
        labelA: "#f5f0e6", labelB: "#b8b0a2", labelC: "#857e70",
        brand: "#d4af37", accent: "#c9a227", error: "#e04545", success: "#4caf50", warn: "#ffb300" },
      { id: "dsh-skin-sakura", name: "Sakura 樱花", colorScheme: "light",
        bg: "#fff7f9", surface: "#ffffff", surface2: "#fff0f4", surface3: "#ffe7ee",
        labelA: "#3a2a2e", labelB: "#8a6a72", labelC: "#b08a93",
        brand: "#e86a9e", accent: "#f78fb3", error: "#e5484d", success: "#5bb98c", warn: "#f59e0b" },
      { id: "dsh-skin-retro", name: "Retro Terminal 复古终端", colorScheme: "dark",
        bg: "#000a00", surface: "#001300", surface2: "#001a00", surface3: "#00240a",
        labelA: "#33ff66", labelB: "#1fbf4f", labelC: "#159a3e",
        brand: "#33ff66", accent: "#00ff88", error: "#ff5533", success: "#33ff66", warn: "#ffcc33" },
      { id: "dsh-skin-deepspace", name: "Deep Space 深空", colorScheme: "dark",
        bg: "#05030f", surface: "#0b0820", surface2: "#120d2c", surface3: "#181240",
        labelA: "#e0dcf8", labelB: "#a49cd8", labelC: "#6f68a8",
        brand: "#8b5cf6", accent: "#38bdf8", error: "#f43f5e", success: "#34d399", warn: "#fbbf24" },
      { id: "dsh-skin-whale", name: "鲸窗蓝 Whale Blue", colorScheme: "dark",
        bg: "#04121f", surface: "#082036", surface2: "#0c2a44", surface3: "#103453",
        labelA: "#d9f2ff", labelB: "#8fc3e8", labelC: "#5f8fb5",
        brand: "#38bdf8", accent: "#0ea5e9", error: "#f87171", success: "#34d399", warn: "#fbbf24" },
    ];

    // ── token 生成：调色板 → 145 个 --dsw-* 变量 ────────────────
    function buildTokens(p) {
      var onBrand = p.colorScheme === "light" ? "#0a0f18" : "#ffffff";
      var t = {};

      // surfaces
      t["--dsw-alias-bg-base"] = p.bg;
      t["--dsw-alias-bg-layer-1"] = p.surface;
      t["--dsw-alias-bg-layer-2"] = p.surface2;
      t["--dsw-alias-bg-layer-3"] = p.surface3;
      t["--dsw-alias-bg-overlay"] = p.surface3;
      t["--dsw-alias-bg-module-platform"] = p.surface2;
      t["--dsw-alias-bg-multi-select"] = p.surface3;
      t["--dsw-alias-bg-skeleton"] = rgba(p.accent, 0.07);
      t["--dsw-alias-bg-mask-1"] = "rgba(0, 0, 0, 0.72)";
      t["--dsw-alias-bg-mask-2"] = "rgba(0, 0, 0, 0.4)";
      t["--dsw-alias-bg-mask-3"] = "rgba(0, 0, 0, 0.72)";
      t["--dsw-alias-bg-mask-photo"] = "rgba(0, 0, 0, 0.9)";
      t["--dsw-alias-bg-mask-drop"] = rgba(p.bg, 0.72);

      // labels
      t["--dsw-alias-label-primary"] = p.labelA;
      t["--dsw-alias-label-secondary"] = p.labelB;
      t["--dsw-alias-label-tertiary"] = p.labelC;
      t["--dsw-alias-label-caption"] = p.labelB;
      t["--dsw-alias-label-dimmed"] = shade(p.labelC, -10);
      t["--dsw-alias-label-primary-bluish"] = p.labelA;
      t["--dsw-alias-label-primary-dimmed"] = shade(p.labelA, -10);
      t["--dsw-alias-label-primary-foreground"] = onBrand;
      t["--dsw-alias-label-primary-inverted"] = onBrand === "#ffffff" ? "#0a0f18" : "#ffffff";

      // brand
      t["--dsw-alias-brand-primary"] = p.brand;
      t["--dsw-alias-brand-text"] = p.brand;
      t["--dsw-alias-brand-primary-invert"] = p.colorScheme === "light" ? "#0a0f18" : "#ffffff";
      t["--dsw-alias-brand-primary-new-colorprimary-new-color"] = p.accent;

      // buttons
      t["--dsw-alias-button-primary-fill"] = p.brand;
      t["--dsw-alias-button-primary-hover"] = shade(p.brand, 10);
      t["--dsw-alias-button-primary-dimmed"] = rgba(p.brand, 0.12);
      t["--dsw-alias-button-contrast-fill"] = p.labelA;
      t["--dsw-alias-button-elevated-fill"] = p.surface2;
      t["--dsw-alias-button-floating-fill"] = p.surface3;
      t["--dsw-alias-button-floating-hover"] = shade(p.surface3, 8);
      t["--dsw-alias-button-ghost-active-fill"] = p.surface3;
      t["--dsw-alias-button-ghost-active-hover"] = shade(p.surface3, 10);
      t["--dsw-alias-button-info-fill"] = p.accent;
      t["--dsw-alias-button-info-hover"] = shade(p.accent, 10);
      t["--dsw-alias-button-tool-bar-fill-invisible"] = rgba(p.accent, 0.08);
      t["--dsw-alias-button-tool-bar-fill"] = rgba(p.accent, 0.14);
      t["--dsw-alias-button-tool-bar-hover"] = rgba(p.accent, 0.22);
      t["--dsw-alias-button-ghost-active-border"] = p.accent;

      // interactive
      t["--dsw-alias-interactive-bg-hover"] = rgba(p.accent, 0.09);
      t["--dsw-alias-interactive-bg-active"] = rgba(p.accent, 0.15);
      t["--dsw-alias-interactive-bg-hover-accent"] = rgba(p.brand, 0.14);
      t["--dsw-alias-interactive-bg-hover-danger"] = rgba(p.error, 0.14);
      t["--dsw-alias-interactive-bg-hover-solid"] = p.surface3;

      // borders
      t["--dsw-alias-border-l1"] = rgba(p.accent, 0.12);
      t["--dsw-alias-border-l2"] = rgba(p.accent, 0.2);
      t["--dsw-alias-border-l2-darkmode-thin"] = rgba(p.accent, 0.1);
      t["--dsw-alias-border-l3"] = rgba(p.brand, 0.22);
      t["--dsw-alias-border-l4"] = rgba(p.accent, 0.34);
      t["--dsw-alias-border-inverted"] = "rgba(255, 255, 255, 0.1)";
      t["--dsw-alias-border-inverted2"] = "rgba(255, 255, 255, 0.14)";

      // states
      t["--dsw-alias-state-business-primary"] = p.accent;
      t["--dsw-alias-state-business-tertiary"] = rgba(p.accent, 0.15);
      t["--dsw-alias-state-error-primary"] = p.error;
      t["--dsw-alias-state-error-secondary"] = shade(p.error, 10);
      t["--dsw-alias-state-success-primary"] = p.success;
      t["--dsw-alias-state-success-secondary"] = shade(p.success, 10);
      t["--dsw-alias-state-success-tertiary"] = rgba(p.success, 0.15);
      t["--dsw-alias-state-warn-label"] = p.warn;
      t["--dsw-alias-state-warn-primary"] = p.warn;
      t["--dsw-alias-state-warn-secondary"] = shade(p.warn, 10);
      t["--dsw-alias-state-warn-tertiary"] = rgba(p.warn, 0.15);

      // markdown / code
      t["--dsw-alias-markdown-code-block"] = shade(p.bg, -2);
      t["--dsw-alias-markdown-code-block-banner"] = shade(p.bg, 4);
      t["--dsw-alias-markdown-inline-code"] = p.surface3;
      t["--dsw-alias-markdown-placeholder"] = p.surface2;
      t["--dsw-alias-markdown-tag"] = p.surface3;
      t["--dsw-alias-markdown-citation"] = p.surface2;
      t["--dsw-alias-markdown-code-segment-selected"] = p.surface3;
      t["--dsw-alias-markdown-code-segment-unselected"] = shade(p.bg, -2);

      // scrollbar
      t["--dsw-alias-scrollbar-bg-l1"] = rgba(p.brand, 0.26);
      t["--dsw-alias-scrollbar-bg-l2"] = rgba(p.brand, 0.32);
      t["--dsw-alias-scrollbar-hover-l1"] = rgba(p.brand, 0.48);
      t["--dsw-alias-scrollbar-hover-l2"] = rgba(p.brand, 0.55);

      // toast / tooltip
      t["--dsw-alias-toast-bg"] = p.surface3;
      t["--dsw-alias-tooltip-bg"] = shade(p.surface3, 8);

      // specific surfaces
      t["--dsw-specific-bubble"] = p.surface;
      t["--dsw-specific-bubble-highlight"] = p.surface3;
      t["--dsw-specific-input-major"] = shade(p.bg, -2);
      t["--dsw-specific-login-input"] = shade(p.bg, -2);
      t["--dsw-specific-menu"] = p.surface3;
      t["--dsw-specific-selector"] = p.surface2;
      t["--dsw-specific-tip"] = p.surface2;
      t["--dsw-specific-sidebar-fill"] = shade(p.bg, -2);
      t["--dsw-specific-sidebar-nav-item-active"] = p.surface3;
      t["--dsw-specific-sidebar-nav-item-active-accent"] = p.brand;
      t["--dsw-specific-sidebar-nav-item-hover"] = p.surface2;

      // statics: neutral scale + brand ramps
      var steps = [0, 50, 60, 75, 100, 200, 300, 400, 500, 600, 700, 750, 800, 850, 875, 900, 950, 1000];
      var ns = neutralScale(p.bg, p.labelA, steps);
      Object.keys(ns).forEach(function (k) { t[k] = ns[k]; });
      var dr = ramp(p.accent, [50, 100, 200, 300, 400, 450, 500, 600, 700, 800, 900]);
      Object.keys(dr).forEach(function (k) { t["--dsw-static-deepseek-" + k] = dr[k]; });
      var br = ramp(p.colorScheme === "light" ? "#0a84ff" : "#3b82f6", [50, 75, 100, 300, 400, 450, 500, 600, 800, 900, 950]);
      Object.keys(br).forEach(function (k) { t["--dsw-static-blue-" + k] = br[k]; });
      t["--dsw-static-blue-50p"] = rgba("#0a84ff", 0.05);
      t["--dsw-static-green-400"] = p.success;
      t["--dsw-static-green-500"] = shade(p.success, -6);
      t["--dsw-static-green-100"] = shade(p.success, 62);
      t["--dsw-static-green-900"] = shade(p.success, -55);
      t["--dsw-static-red-400"] = p.error;
      t["--dsw-static-red-500"] = shade(p.error, -6);
      t["--dsw-static-red-600"] = shade(p.error, -16);
      t["--dsw-static-red-100"] = shade(p.error, 62);
      t["--dsw-static-red-50"] = shade(p.error, 72);
      t["--dsw-static-red-900"] = shade(p.error, -55);
      t["--dsw-static-amber-400"] = p.warn;
      t["--dsw-static-amber-500"] = shade(p.warn, -6);
      t["--dsw-static-amber-600"] = shade(p.warn, -16);
      t["--dsw-static-amber-100"] = shade(p.warn, 62);
      t["--dsw-static-amber-900"] = shade(p.warn, -55);
      t["--dsw-static-deepseek-700-delete"] = shade(p.accent, -30);

      return t;
    }

    // ── 注册全部皮肤 ────────────────────────────────────────────
    function apply(ctx) {
      ctx.effect(function () {
        try {
          for (var i = 0; i < PALETTES.length; i++) {
            var p = PALETTES[i];
            ctx.theme.register({
              id: p.id,
              name: p.name,
              colorScheme: p.colorScheme,
              tokens: buildTokens(p),
            });
          }
          // 安装后默认启用第一套（苹果风）；可在主题设置里切换其余 7 套
          ctx.theme.setTheme(PALETTES[0].id);
        } catch (e) {
          console.error("dsh-skin-pack theme register failed", e);
        }
        return function () {};
      }, "dsh-skin-pack: register");
    }

    exports.isPlugin = true;
    exports.inject = ["theme"];
    exports.apply = apply;
    return module.exports;
  }
});
