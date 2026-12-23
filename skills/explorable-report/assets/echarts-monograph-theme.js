/* ==========================================================================
   explorable-report — Locked ECharts Editorial Themes (v1.0.0)
   Registers "monograph-paper" and "monograph-charcoal" matching monograph.css
   and Typst Lilaq vector plots. Zero neon glows, zero default rainbow hues.
   ========================================================================== */
(function (global) {
  function registerMonographThemes(echartsLib) {
    if (!echartsLib || typeof echartsLib.registerTheme !== "function") return;

    var fontMono = '"Cascadia Mono", "JetBrains Mono", Consolas, monospace';
    var fontSans = '"Noto Sans SC", "PingFang SC", "Segoe UI", sans-serif';

    echartsLib.registerTheme("monograph-paper", {
      color: ["#b43620", "#1f446e", "#25644a", "#8a5a18", "#6d597a", "#64748b"],
      backgroundColor: "transparent",
      textStyle: {
        fontFamily: fontSans,
        color: "#18191d"
      },
      title: {
        textStyle: { color: "#18191d", fontWeight: 700, fontSize: 13 },
        subtextStyle: { color: "#767b87", fontSize: 11 }
      },
      legend: {
        textStyle: { color: "#4e535e", fontSize: 11, fontFamily: fontSans },
        icon: "rect",
        itemWidth: 12,
        itemHeight: 3
      },
      tooltip: {
        backgroundColor: "#ffffff",
        borderColor: "#18191d",
        borderWidth: 1,
        textStyle: { color: "#18191d", fontSize: 12, fontFamily: fontSans }
      },
      categoryAxis: {
        axisLine: { show: true, lineStyle: { color: "#18191d", width: 1 } },
        axisTick: { show: true, lineStyle: { color: "#767b87" } },
        axisLabel: { color: "#4e535e", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: false }
      },
      valueAxis: {
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#4e535e", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: true, lineStyle: { color: "#e6e2d8", type: "dashed" } }
      },
      line: {
        symbolSize: 5,
        lineStyle: { width: 2 }
      }
    });

    echartsLib.registerTheme("monograph-charcoal", {
      color: ["#d46a4e", "#7ea1c4", "#6ea88b", "#c99752", "#a78bfa", "#94a3b8"],
      backgroundColor: "transparent",
      textStyle: {
        fontFamily: fontSans,
        color: "#e8e6e0"
      },
      title: {
        textStyle: { color: "#e8e6e0", fontWeight: 700, fontSize: 13 },
        subtextStyle: { color: "#7e7d77", fontSize: 11 }
      },
      legend: {
        textStyle: { color: "#a8a69f", fontSize: 11, fontFamily: fontSans },
        icon: "rect",
        itemWidth: 12,
        itemHeight: 3
      },
      tooltip: {
        backgroundColor: "#202327",
        borderColor: "#d4d1c9",
        borderWidth: 1,
        textStyle: { color: "#e8e6e0", fontSize: 12, fontFamily: fontSans }
      },
      categoryAxis: {
        axisLine: { show: true, lineStyle: { color: "#a8a69f", width: 1 } },
        axisTick: { show: true, lineStyle: { color: "#7e7d77" } },
        axisLabel: { color: "#a8a69f", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: false }
      },
      valueAxis: {
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#a8a69f", fontFamily: fontMono, fontSize: 11 },
        splitLine: { show: true, lineStyle: { color: "#2c2f35", type: "dashed" } }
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
    }
  };

  if (global.echarts) {
    registerMonographThemes(global.echarts);
  }
})(window);
