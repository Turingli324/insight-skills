/* ==========================================================================
   explorable-report — Locked ECharts Editorial Themes (v1.1.0)
   Registers "monograph-paper" and "monograph-charcoal" matching monograph.css
   and Typst Lilaq vector plots. Zero neon glows, zero default rainbow hues.
   ========================================================================== */
(function (global) {
  var fontSans = '"Inter", "PingFang SC", "Noto Sans SC", "Segoe UI", sans-serif';
  var fontMono = '"JetBrains Mono", "Cascadia Mono", Consolas, monospace';

  var PALETTES = {
    paper: {
      ink: "#141518",
      secondary: "#525760",
      muted: "#7a7f8a",
      hairline: "#e5e3dc",
      surface: "#f5f4f0",
      bgElevated: "#ffffff",
      accent: "#b43620",
      accentSecondary: "#1f446e",
      ok: "#25644a",
      warn: "#9a5b13",
      seriesMuted: "#cfd3d9"
    },
    charcoal: {
      ink: "#eae8e2",
      secondary: "#a6a49d",
      muted: "#787771",
      hairline: "#2a2d33",
      surface: "#1a1c1f",
      bgElevated: "#202327",
      accent: "#d46a4e",
      accentSecondary: "#7ea1c4",
      ok: "#6ea88b",
      warn: "#c99752",
      seriesMuted: "#3e4249"
    }
  };

  function registerMonographThemes(echartsLib) {
    if (!echartsLib || typeof echartsLib.registerTheme !== "function") return;

    echartsLib.registerTheme("monograph-paper", {
      color: ["#b43620", "#1f446e", "#25644a", "#8a5a18", "#6d597a", "#7a7f8a"],
      backgroundColor: "transparent",
      textStyle: {
        fontFamily: fontSans,
        color: "#141518"
      },
      title: {
        textStyle: { color: "#141518", fontWeight: 700, fontSize: 13, fontFamily: fontSans },
        subtextStyle: { color: "#7a7f8a", fontSize: 11, fontFamily: fontSans }
      },
      legend: {
        textStyle: { color: "#525760", fontSize: 11, fontFamily: fontSans },
        icon: "rect",
        itemWidth: 12,
        itemHeight: 3
      },
      tooltip: {
        backgroundColor: "#ffffff",
        borderColor: "#141518",
        borderWidth: 1,
        textStyle: { color: "#141518", fontSize: 12, fontFamily: fontSans }
      },
      categoryAxis: {
        axisLine: { show: true, lineStyle: { color: "#141518", width: 1 } },
        axisTick: { show: true, lineStyle: { color: "#7a7f8a" } },
        axisLabel: { color: "#525760", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: false }
      },
      valueAxis: {
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#525760", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: true, lineStyle: { color: "#e5e3dc", type: "dashed" } }
      },
      line: {
        symbolSize: 5,
        lineStyle: { width: 2 }
      }
    });

    echartsLib.registerTheme("monograph-charcoal", {
      color: ["#d46a4e", "#7ea1c4", "#6ea88b", "#c99752", "#a78bfa", "#787771"],
      backgroundColor: "transparent",
      textStyle: {
        fontFamily: fontSans,
        color: "#eae8e2"
      },
      title: {
        textStyle: { color: "#eae8e2", fontWeight: 700, fontSize: 13, fontFamily: fontSans },
        subtextStyle: { color: "#787771", fontSize: 11, fontFamily: fontSans }
      },
      legend: {
        textStyle: { color: "#a6a49d", fontSize: 11, fontFamily: fontSans },
        icon: "rect",
        itemWidth: 12,
        itemHeight: 3
      },
      tooltip: {
        backgroundColor: "#202327",
        borderColor: "#d4d1c9",
        borderWidth: 1,
        textStyle: { color: "#eae8e2", fontSize: 12, fontFamily: fontSans }
      },
      categoryAxis: {
        axisLine: { show: true, lineStyle: { color: "#a6a49d", width: 1 } },
        axisTick: { show: true, lineStyle: { color: "#787771" } },
        axisLabel: { color: "#a6a49d", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: false }
      },
      valueAxis: {
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#a6a49d", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: true, lineStyle: { color: "#2a2d33", type: "dashed" } }
      },
      line: {
        symbolSize: 5,
        lineStyle: { width: 2 }
      }
    });
  }

  global.MonographECharts = {
    register: registerMonographThemes,
    themeFor: function (themeName) {
      return themeName === "charcoal" ? "monograph-charcoal" : "monograph-paper";
    },
    paletteFor: function (themeName) {
      return themeName === "charcoal" ? PALETTES.charcoal : PALETTES.paper;
    },
    mutedColor: function (themeName) {
      return themeName === "charcoal" ? PALETTES.charcoal.seriesMuted : PALETTES.paper.seriesMuted;
    },
    directEndLabel: function (labelText, color, offsetY) {
      return {
        show: true,
        formatter: function () { return labelText; },
        color: color,
        fontFamily: fontSans,
        fontSize: 11,
        fontWeight: 600,
        distance: 6,
        offset: [0, offsetY || 0]
      };
    }
  };

  if (global.echarts) {
    registerMonographThemes(global.echarts);
  }
})(window);
