/* ==========================================================================
   explorable-report — Declarative Interactive Runtime (v1.1.0)
   Zero dependencies. Full i18n (en / zh-CN). Backward compatible with v1.0.0.
   Primitives:
     1. data-scrub      : inline/mirrored drag numerals -> monograph:state
     2. data-scrolly    : scroll-driven step progression -> monograph:step
     3. data-focus      : prose <-> graphic cross-highlight -> monograph:focus
     4. data-quiz       : active predict/choose/draw-then-reveal checks
     5. data-cite       : floating archival citation cards hydrated from JSON
     6. data-theme-toggle : paper <-> charcoal switcher -> monograph:theme
   ========================================================================== */
(function (global, doc) {
  var I18N = {
    "zh-CN": {
      themeToCharcoal: "切换炭黑纸基",
      themeToPaper: "切换浅色纸刊",
      scrubHint: "左右拖动、方向键微调或双击重置",
      correct: "判断准确",
      revisit: "结论有偏差，看下方机制拆解",
      predictClose: "预测准确（你的预测 {guess}，真实结果 {target}）",
      predictOff: "预测偏离（你的预测 {guess}，真实结果 {target}）",
      lockReveal: "锁定预测并揭晓结果",
      locked: "已揭晓",
      yourGuess: "你的预测",
      actualResult: "真实结果",
      drawHint: "在虚线柱上拖动或点击刻度预测，再锁定揭晓",
      offlineNote: "离线兼容模式已启用：外部图表或公式库未加载，内联矢量图、正文、数据表与交互控件仍可完整使用。",
      openSource: "打开核验原文 ↗",
      sourceLabel: "核验来源"
    },
    en: {
      themeToCharcoal: "Charcoal mode",
      themeToPaper: "Paper mode",
      scrubHint: "Drag horizontally, use arrow keys, or double-click to reset",
      correct: "Spot on",
      revisit: "Not quite — check the mechanism below",
      predictClose: "On target (your guess {guess}, actual {target})",
      predictOff: "Off target (your guess {guess}, actual {target})",
      lockReveal: "Lock prediction & reveal",
      locked: "Revealed",
      yourGuess: "Your guess",
      actualResult: "Actual",
      drawHint: "Drag or click the dashed bar height, then lock to reveal",
      offlineNote: "Offline fallback active: external libraries did not load; inline SVG visuals, prose, tables, and declarative controls remain fully usable.",
      openSource: "Open primary source ↗",
      sourceLabel: "Verified Source"
    }
  };

  function getLocale() {
    var lang = (doc.documentElement.getAttribute("lang") || "en").toLowerCase();
    return lang.indexOf("zh") === 0 ? I18N["zh-CN"] : I18N.en;
  }

  function fmt(template, vars) {
    return template.replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] !== undefined ? String(vars[k]) : "";
    });
  }

  function escapeAttr(val) {
    var str = String(val);
    if (global.CSS && typeof global.CSS.escape === "function") {
      return global.CSS.escape(str);
    }
    return str.replace(/(["\\])/g, "\\$1");
  }

  var state = {};
  var defaults = {};

  function emit(name, detail) {
    doc.dispatchEvent(new CustomEvent(name, { detail: detail }));
  }

  function formatValue(val, decimals) {
    var num = Number(val);
    if (!Number.isFinite(num)) return String(val);
    return decimals > 0 ? num.toFixed(decimals) : String(Math.round(num));
  }

  function decimalsOf(step) {
    var s = String(step);
    var i = s.indexOf(".");
    return i === -1 ? 0 : s.length - i - 1;
  }

  function syncBindings(key, value) {
    var val = Number(value);
    state[key] = val;
    var escKey = escapeAttr(key);

    doc.querySelectorAll('[data-scrub="' + escKey + '"]').forEach(function (el) {
      var rawStep = Number(el.dataset.step);
      var step = (Number.isFinite(rawStep) && rawStep > 0) ? rawStep : 1;
      var unit = el.dataset.unit || "";
      var prefix = el.dataset.prefix || "";
      el.dataset.value = String(val);
      el.setAttribute("aria-valuenow", String(val));
      el.textContent = prefix + formatValue(val, decimalsOf(step)) + unit;
    });

    doc.querySelectorAll('[data-bind="' + escKey + '"]').forEach(function (el) {
      var decimals = el.dataset.decimals !== undefined ? Number(el.dataset.decimals) : 0;
      var unit = el.dataset.unit || "";
      var prefix = el.dataset.prefix || "";
      el.textContent = prefix + formatValue(val, Number.isFinite(decimals) ? decimals : 0) + unit;
    });

    emit("monograph:state", { key: key, value: val, state: Object.assign({}, state) });
  }

  function showOfflineNote(customMessage) {
    var el = doc.getElementById("mg-offline-note");
    if (!el) return;
    var t = getLocale();
    if (customMessage) {
      el.textContent = String(customMessage);
      el.dataset.runtimeHydrated = "true";
    } else if (el.dataset.runtimeHydrated === "true" || !el.textContent.trim()) {
      el.textContent = t.offlineNote;
      el.dataset.runtimeHydrated = "true";
    }
    el.classList.add("is-visible");
  }

  function initProgressBar() {
    var bar = doc.querySelector(".mg-progress");
    if (!bar) return;
    function update() {
      var scrollTop = global.scrollY || doc.documentElement.scrollTop;
      var max = doc.documentElement.scrollHeight - global.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (scrollTop / max) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + "%";
    }
    global.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initThemeToggle() {
    var t = getLocale();
    var root = doc.documentElement;
    if (!root.dataset.theme) root.dataset.theme = "paper";

    function updateLabels() {
      var isCharcoal = root.dataset.theme === "charcoal";
      doc.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
        btn.textContent = isCharcoal ? t.themeToPaper : t.themeToCharcoal;
        btn.setAttribute("aria-pressed", String(isCharcoal));
      });
    }

    doc.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        root.dataset.theme = root.dataset.theme === "charcoal" ? "paper" : "charcoal";
        updateLabels();
        emit("monograph:theme", { theme: root.dataset.theme });
      });
    });
    updateLabels();
  }

  /* ── 1. data-scrub: Inline & Mirrored Draggable Numerals ─────────────── */
  function initScrubbers() {
    var t = getLocale();
    doc.querySelectorAll("[data-scrub]").forEach(function (el) {
      var key = el.dataset.scrub;
      if (!key) return;
      var min = Number(el.dataset.min !== undefined ? el.dataset.min : 1);
      var max = Number(el.dataset.max !== undefined ? el.dataset.max : 100);
      var rawStep = Number(el.dataset.step);
      var step = (Number.isFinite(rawStep) && rawStep > 0) ? rawStep : 1;
      var initVal = Number(el.dataset.value !== undefined ? el.dataset.value : min);
      if (!Number.isFinite(min)) min = 1;
      if (!Number.isFinite(max) || max < min) max = min + 100;
      if (!Number.isFinite(initVal)) initVal = min;
      var dec = decimalsOf(step);

      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "slider");
      el.setAttribute("aria-valuemin", String(min));
      el.setAttribute("aria-valuemax", String(max));
      el.setAttribute("title", t.scrubHint);

      if (state[key] === undefined) {
        state[key] = initVal;
        var defVal = Number(el.dataset.default !== undefined ? el.dataset.default : initVal);
        defaults[key] = Number.isFinite(defVal) ? defVal : initVal;
      }

      var cur = state[key];
      el.dataset.value = String(cur);
      el.setAttribute("aria-valuenow", String(cur));
      el.textContent = (el.dataset.prefix || "") + formatValue(cur, dec) + (el.dataset.unit || "");

      var startX = 0;
      var startVal = cur;
      var dragging = false;

      function clamp(v) {
        var snapped = Math.round((v - min) / step) * step + min;
        var bounded = Math.min(max, Math.max(min, snapped));
        return Number(bounded.toFixed(dec));
      }

      el.addEventListener("pointerdown", function (e) {
        dragging = true;
        startX = e.clientX;
        startVal = Number(state[key] !== undefined ? state[key] : initVal);
        el.classList.add("is-scrubbing");
        if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
        e.preventDefault();
      });

      el.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        var rawSens = Number(el.dataset.sensitivity);
        var pxPerStep = (Number.isFinite(rawSens) && rawSens > 0) ? rawSens : 10;
        var next = clamp(startVal + Math.round(dx / pxPerStep) * step);
        if (next !== state[key]) {
          syncBindings(key, next);
        }
      });

      function stopDrag() {
        if (!dragging) return;
        dragging = false;
        el.classList.remove("is-scrubbing");
      }

      el.addEventListener("pointerup", stopDrag);
      el.addEventListener("pointercancel", stopDrag);

      el.addEventListener("dblclick", function () {
        var def = defaults[key] !== undefined ? defaults[key] : initVal;
        syncBindings(key, clamp(def));
      });

      el.addEventListener("keydown", function (e) {
        var c = Number(state[key] !== undefined ? state[key] : initVal);
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          syncBindings(key, clamp(c + step));
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          syncBindings(key, clamp(c - step));
        } else if (e.key === "Home") {
          e.preventDefault();
          syncBindings(key, clamp(min));
        } else if (e.key === "End") {
          e.preventDefault();
          syncBindings(key, clamp(max));
        }
      });
    });
  }

  /* ── 2. data-scrolly & data-focus ─────────────────────────────────────── */
  function initScrolly() {
    doc.querySelectorAll("[data-scrolly]").forEach(function (container) {
      var group = container.dataset.scrolly || "default";
      var steps = Array.prototype.slice.call(container.querySelectorAll("[data-scrolly-step]"));
      if (!steps.length) return;

      function activate(stepEl) {
        var stepId = stepEl.dataset.scrollyStep;
        steps.forEach(function (s) {
          s.classList.toggle("is-active", s === stepEl);
        });
        emit("monograph:step", { group: group, step: stepId, element: stepEl });
      }

      steps.forEach(function (stepEl) {
        stepEl.addEventListener("click", function () {
          activate(stepEl);
        });
      });

      if ("IntersectionObserver" in global) {
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                activate(entry.target);
              }
            });
          },
          { rootMargin: "-28% 0px -42% 0px", threshold: 0.1 }
        );
        steps.forEach(function (s) { io.observe(s); });
      }

      activate(steps[0]);
    });
  }

  function initFocusCrossHighlight() {
    var triggers = doc.querySelectorAll("[data-focus]");
    triggers.forEach(function (el) {
      var target = el.dataset.focus;
      if (!target) return;
      var escTarget = escapeAttr(target);
      function setFocus(active) {
        doc.querySelectorAll('[data-focus="' + escTarget + '"]').forEach(function (t) {
          t.classList.toggle("is-focused", active);
        });
        var targets = doc.querySelectorAll("[data-focus-target]");
        targets.forEach(function (node) {
          if (!active) {
            node.classList.remove("mg-focus-dim", "mg-focus-hit");
          } else if (node.dataset.focusTarget === target) {
            node.classList.add("mg-focus-hit");
            node.classList.remove("mg-focus-dim");
          } else {
            node.classList.add("mg-focus-dim");
            node.classList.remove("mg-focus-hit");
          }
        });
        emit("monograph:focus", { target: active ? target : null });
      }
      el.addEventListener("mouseenter", function () { setFocus(true); });
      el.addEventListener("mouseleave", function () { setFocus(false); });
      el.addEventListener("focus", function () { setFocus(true); });
      el.addEventListener("blur", function () { setFocus(false); });
    });
  }

  /* ── 3. Active Predict / Choose / "You Draw It" Comprehension Checks ──── */
  function createSvgEl(tag, attrs) {
    var el = doc.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function initQuizDraw(card, box, t, reveal, verdictEl) {
    var rawMin = Number(box.dataset.min !== undefined ? box.dataset.min : 0);
    var min = Number.isFinite(rawMin) ? rawMin : 0;
    var rawMax = Number(box.dataset.max !== undefined ? box.dataset.max : 25);
    var max = (Number.isFinite(rawMax) && rawMax > min) ? rawMax : min + 25;
    var rawStep = Number(box.dataset.step);
    var step = (Number.isFinite(rawStep) && rawStep > 0) ? rawStep : 1;
    var dec = decimalsOf(step);

    var rawGuess = Number(box.dataset.initial !== undefined ? box.dataset.initial : min);
    var guess = Number.isFinite(rawGuess) ? Math.min(max, Math.max(min, rawGuess)) : min;
    var rawTarget = Number(box.dataset.target);
    var target = Number.isFinite(rawTarget) ? rawTarget : min;
    var rawTol = Number(box.dataset.tolerance);
    var tol = (Number.isFinite(rawTol) && rawTol >= 0) ? rawTol : 0;

    var unit = box.dataset.unit || "";
    var rawBaseline = box.dataset.baseline !== undefined ? Number(box.dataset.baseline) : NaN;
    var baseline = Number.isFinite(rawBaseline) ? rawBaseline : null;
    var baselineLabel = box.dataset.baselineLabel || "";
    var predictLabel = box.dataset.predictLabel || t.yourGuess;
    var actualLabel = box.dataset.actualLabel || t.actualResult;

    var contextBars = [];
    if (box.dataset.contextBars) {
      try {
        var parsed = JSON.parse(box.dataset.contextBars);
        if (Array.isArray(parsed)) {
          contextBars = parsed
            .filter(function (b) { return b && typeof b === "object" && Number.isFinite(Number(b.value)); })
            .map(function (b) { return { label: b.label ? String(b.label) : "", value: Number(b.value) }; });
        }
      } catch (_) {
        contextBars = [];
      }
    }

    var W = 480;
    var H = 204;
    var pad = { top: 24, right: 20, bottom: 32, left: 42 };
    var plotW = W - pad.left - pad.right;
    var plotH = H - pad.top - pad.bottom;

    function yFor(v) {
      var num = Number(v);
      var ratio = Number.isFinite(num) ? (num - min) / (max - min || 1) : 0;
      return pad.top + plotH * (1 - Math.min(1, Math.max(0, ratio)));
    }

    function valFromClientY(svg, clientY) {
      var rect = svg.getBoundingClientRect();
      var svgY = ((clientY - rect.top) / (rect.height || 1)) * H;
      var ratio = 1 - (svgY - pad.top) / plotH;
      var raw = min + ratio * (max - min);
      var snapped = Math.round((raw - min) / step) * step + min;
      return Number(Math.min(max, Math.max(min, snapped)).toFixed(dec));
    }

    var svg = createSvgEl("svg", {
      class: "mg-quiz-draw-svg",
      viewBox: "0 0 " + W + " " + H,
      role: "group",
      "aria-label": predictLabel
    });

    // Horizontal grid ticks (4 intervals)
    var tickCount = 4;
    for (var i = 0; i <= tickCount; i++) {
      var tv = min + ((max - min) * i) / tickCount;
      var ty = yFor(tv);
      svg.appendChild(createSvgEl("line", {
        x1: pad.left, y1: ty, x2: W - pad.right, y2: ty,
        stroke: "var(--rule-hairline)", "stroke-width": 1,
        "stroke-dasharray": i === 0 ? "none" : "3 3"
      }));
      var tickText = createSvgEl("text", {
        x: pad.left - 8, y: ty + 4,
        "text-anchor": "end",
        fill: "var(--ink-muted)",
        "font-family": "var(--font-mono)",
        "font-size": 10
      });
      tickText.textContent = formatValue(tv, dec);
      svg.appendChild(tickText);
    }

    // X baseline axis
    svg.appendChild(createSvgEl("line", {
      x1: pad.left, y1: yFor(min), x2: W - pad.right, y2: yFor(min),
      stroke: "var(--rule-strong)", "stroke-width": 1.2
    }));

    // Optional reference baseline (e.g., quota C = 10)
    if (baseline !== null) {
      var by = yFor(baseline);
      svg.appendChild(createSvgEl("line", {
        x1: pad.left, y1: by, x2: W - pad.right, y2: by,
        stroke: "var(--accent-secondary)", "stroke-width": 1.2, "stroke-dasharray": "5 3"
      }));
      if (baselineLabel) {
        var bLbl = createSvgEl("text", {
          x: pad.left + 4, y: by - 5,
          fill: "var(--accent-secondary)",
          "font-family": "var(--font-sans)",
          "font-size": 10,
          "font-weight": 600
        });
        bLbl.textContent = baselineLabel;
        svg.appendChild(bLbl);
      }
    }

    var totalSlots = contextBars.length + 1;
    var slotW = plotW / totalSlots;
    var barW = Math.min(54, slotW * 0.48);

    contextBars.forEach(function (bar, idx) {
      var cx = pad.left + slotW * (idx + 0.5);
      var bx = cx - barW / 2;
      var byVal = yFor(bar.value);
      var bh = Math.max(0, yFor(min) - byVal);
      svg.appendChild(createSvgEl("rect", {
        x: bx, y: byVal, width: barW, height: bh, rx: 2,
        fill: "var(--series-muted)"
      }));
      var valTxt = createSvgEl("text", {
        x: cx, y: byVal - 5, "text-anchor": "middle",
        fill: "var(--ink-secondary)", "font-family": "var(--font-mono)", "font-size": 10
      });
      valTxt.textContent = formatValue(bar.value, dec) + unit;
      svg.appendChild(valTxt);

      var xTxt = createSvgEl("text", {
        x: cx, y: H - 10, "text-anchor": "middle",
        fill: "var(--ink-secondary)", "font-family": "var(--font-sans)", "font-size": 11
      });
      xTxt.textContent = bar.label;
      svg.appendChild(xTxt);
    });

    // Interactive prediction slot (last slot)
    var pSlotIdx = contextBars.length;
    var pCenterX = pad.left + slotW * (pSlotIdx + 0.5);
    var pFullW = Math.min(72, slotW * 0.56);
    var pGuessX = pCenterX - pFullW / 2;

    var xPredTxt = createSvgEl("text", {
      x: pCenterX, y: H - 10, "text-anchor": "middle",
      fill: "var(--accent)", "font-family": "var(--font-sans)", "font-size": 11, "font-weight": 600
    });
    xPredTxt.textContent = predictLabel;
    svg.appendChild(xPredTxt);

    var guessRect = createSvgEl("rect", {
      class: "mg-quiz-draw-bar-guess",
      x: pGuessX, y: yFor(guess), width: pFullW, height: Math.max(2, yFor(min) - yFor(guess)),
      rx: 2, fill: "var(--accent-soft)", stroke: "var(--accent)",
      "stroke-width": 1.6, "stroke-dasharray": "4 3"
    });
    var handleLine = createSvgEl("line", {
      x1: pGuessX - 4, y1: yFor(guess), x2: pGuessX + pFullW + 4, y2: yFor(guess),
      stroke: "var(--accent)", "stroke-width": 2.5, "stroke-linecap": "round"
    });
    var guessLabel = createSvgEl("text", {
      x: pCenterX, y: yFor(guess) - 7, "text-anchor": "middle",
      fill: "var(--accent)", "font-family": "var(--font-mono)", "font-size": 11, "font-weight": 700
    });
    guessLabel.textContent = formatValue(guess, dec) + unit;

    // Hidden actual bar (animates in on lock)
    var actualBarW = Math.min(34, pFullW * 0.48);
    var actualBarX = pCenterX + 3;
    var actualRect = createSvgEl("rect", {
      class: "mg-quiz-draw-bar-actual",
      x: actualBarX, y: yFor(min), width: actualBarW, height: 0,
      rx: 2, fill: "var(--accent)", opacity: 0
    });
    var actualValText = createSvgEl("text", {
      x: actualBarX + actualBarW / 2, y: yFor(target) - 7, "text-anchor": "middle",
      fill: "var(--accent)", "font-family": "var(--font-mono)", "font-size": 11, "font-weight": 700,
      opacity: 0
    });
    actualValText.textContent = formatValue(target, dec) + unit;

    // Transparent hit area covering prediction column for effortless drag/click
    var hitZone = createSvgEl("rect", {
      x: pad.left + slotW * pSlotIdx, y: pad.top - 8,
      width: slotW, height: plotH + 16,
      fill: "transparent", cursor: "ns-resize",
      tabindex: "0", role: "slider",
      "aria-label": predictLabel,
      "aria-valuemin": String(min),
      "aria-valuemax": String(max),
      "aria-valuenow": String(guess)
    });

    svg.appendChild(guessRect);
    svg.appendChild(handleLine);
    svg.appendChild(guessLabel);
    svg.appendChild(actualRect);
    svg.appendChild(actualValText);
    svg.appendChild(hitZone);
    box.appendChild(svg);

    var controls = box.querySelector(".mg-quiz-draw-controls") || doc.createElement("div");
    if (!controls.parentNode) {
      controls.className = "mg-quiz-draw-controls";
      box.appendChild(controls);
    }

    var readout = controls.querySelector(".mg-quiz-guess-readout") || doc.createElement("span");
    if (!readout.parentNode) {
      readout.className = "mg-quiz-guess-readout";
      controls.appendChild(readout);
    }

    var submit = card.querySelector("[data-quiz-submit]") || doc.createElement("button");
    if (!submit.parentNode) {
      submit.type = "button";
      submit.className = "mg-btn mg-btn-primary";
      submit.setAttribute("data-quiz-submit", "");
      controls.appendChild(submit);
    }
    if (!submit.textContent.trim()) submit.textContent = t.lockReveal;

    var hint = doc.createElement("span");
    hint.className = "mg-caption";
    hint.style.marginTop = "0";
    hint.textContent = t.drawHint;
    controls.appendChild(hint);

    function renderGuess() {
      var gy = yFor(guess);
      var gh = Math.max(2, yFor(min) - gy);
      guessRect.setAttribute("y", gy);
      guessRect.setAttribute("height", gh);
      handleLine.setAttribute("y1", gy);
      handleLine.setAttribute("y2", gy);
      guessLabel.setAttribute("y", Math.max(12, gy - 7));
      guessLabel.textContent = formatValue(guess, dec) + unit;
      hitZone.setAttribute("aria-valuenow", String(guess));
      readout.textContent = t.yourGuess + ": " + formatValue(guess, dec) + unit;
    }

    renderGuess();

    var locked = false;
    var dragging = false;

    function updateFromPointer(e) {
      if (locked) return;
      guess = valFromClientY(svg, e.clientY);
      renderGuess();
    }

    hitZone.addEventListener("pointerdown", function (e) {
      if (locked) return;
      dragging = true;
      if (hitZone.setPointerCapture) hitZone.setPointerCapture(e.pointerId);
      updateFromPointer(e);
      e.preventDefault();
    });
    hitZone.addEventListener("pointermove", function (e) {
      if (!dragging || locked) return;
      updateFromPointer(e);
    });
    function endDraw() { dragging = false; }
    hitZone.addEventListener("pointerup", endDraw);
    hitZone.addEventListener("pointercancel", endDraw);

    hitZone.addEventListener("keydown", function (e) {
      if (locked) return;
      if (e.key === "ArrowUp" || e.key === "ArrowRight") {
        e.preventDefault();
        guess = Number(Math.min(max, guess + step).toFixed(dec));
        renderGuess();
      } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
        e.preventDefault();
        guess = Number(Math.max(min, guess - step).toFixed(dec));
        renderGuess();
      }
    });

    submit.addEventListener("click", function () {
      if (locked) return;
      locked = true;
      hitZone.style.cursor = "default";
      submit.disabled = true;
      submit.textContent = t.locked;

      var halfW = Math.min(32, pFullW * 0.44);
      var leftX = pCenterX - halfW - 3;
      guessRect.setAttribute("x", leftX);
      guessRect.setAttribute("width", halfW);
      handleLine.setAttribute("x1", leftX - 2);
      handleLine.setAttribute("x2", leftX + halfW + 2);
      guessLabel.setAttribute("x", leftX + halfW / 2);

      var ty = yFor(target);
      var th = Math.max(2, yFor(min) - ty);
      actualRect.setAttribute("opacity", "1");
      requestAnimationFrame(function () {
        actualRect.setAttribute("y", ty);
        actualRect.setAttribute("height", th);
        actualValText.setAttribute("y", Math.max(12, ty - 7));
        actualValText.setAttribute("opacity", "1");
      });
      hint.textContent = actualLabel;

      var ok = Math.abs(guess - target) <= tol;
      if (verdictEl) {
        verdictEl.textContent = fmt(ok ? t.predictClose : t.predictOff, {
          guess: formatValue(guess, dec) + unit,
          target: formatValue(target, dec) + unit
        });
      }
      if (reveal) {
        reveal.classList.add("is-open");
        reveal.classList.toggle("is-wrong", !ok);
      }
      emit("monograph:quiz-predict", { quizId: card.dataset.quiz, guess: guess, target: target, ok: ok });
      emit("monograph:quiz-draw", { quizId: card.dataset.quiz, guess: guess, target: target, ok: ok });
    });
  }

  function initQuizzes() {
    var t = getLocale();
    doc.querySelectorAll("[data-quiz]").forEach(function (card) {
      try {
        var reveal = card.querySelector(".mg-quiz-reveal");
        var verdictEl = card.querySelector(".mg-quiz-verdict");

        // Mode A: Multiple-choice active selection
        var options = card.querySelectorAll("[data-quiz-option]");
        if (options.length) {
          options.forEach(function (btn) {
            btn.addEventListener("click", function () {
              var isCorrect = btn.dataset.correct === "true";
              options.forEach(function (other) {
                other.disabled = true;
                if (other.dataset.correct === "true") {
                  other.classList.add("is-correct");
                } else if (other === btn && !isCorrect) {
                  other.classList.add("is-wrong");
                }
              });
              if (verdictEl) {
                verdictEl.textContent = isCorrect ? t.correct : t.revisit;
              }
              if (reveal) {
                reveal.classList.add("is-open");
                reveal.classList.toggle("is-wrong", !isCorrect);
              }
            });
          });
        }

        // Mode B: Numeric prediction slider -> lock & reveal
        var predictBox = card.querySelector("[data-quiz-predict]");
        if (predictBox) {
          var input = predictBox.querySelector('input[type="range"]');
          var readout = predictBox.querySelector(".mg-quiz-guess-readout");
          var submit = predictBox.querySelector("[data-quiz-submit]");
          var unit = predictBox.dataset.unit || "";
          var target = Number(predictBox.dataset.target);
          var tol = Number(predictBox.dataset.tolerance || 0);

          if (input && readout) {
            readout.textContent = input.value + unit;
            input.addEventListener("input", function () {
              readout.textContent = input.value + unit;
            });
          }
          if (submit && input) {
            if (!submit.textContent.trim()) submit.textContent = t.lockReveal;
            submit.addEventListener("click", function () {
              var guess = Number(input.value);
              var ok = Math.abs(guess - target) <= tol;
              input.disabled = true;
              submit.disabled = true;
              submit.textContent = t.locked;
              if (verdictEl) {
                verdictEl.textContent = fmt(ok ? t.predictClose : t.predictOff, {
                  guess: guess + unit,
                  target: target + unit
                });
              }
              if (reveal) {
                reveal.classList.add("is-open");
                reveal.classList.toggle("is-wrong", !ok);
              }
              emit("monograph:quiz-predict", { quizId: card.dataset.quiz, guess: guess, target: target, ok: ok });
            });
          }
        }

        // Mode C: "You Draw It" interactive SVG bar prediction -> lock & reveal
        var drawBox = card.querySelector("[data-quiz-draw]");
        if (drawBox) {
          initQuizDraw(card, drawBox, t, reveal, verdictEl);
        }
      } catch (_) {
        // Isolate malformed quiz card so citations and remaining primitives continue initializing
      }
    });
  }

  /* ── 4. data-cite Floating Archival Citation Cards ────────────────────── */
  function initCitations() {
    var manifestEl = doc.getElementById("monograph-sources");
    if (!manifestEl) return;
    var sources = {};
    try {
      var list = JSON.parse(manifestEl.textContent || "[]");
      list.forEach(function (item) {
        if (item && item.id) sources[item.id] = item;
      });
    } catch (_) {
      return;
    }

    var t = getLocale();
    var pop = doc.createElement("aside");
    pop.className = "mg-cite-popover";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", t.sourceLabel);

    var metaEl = doc.createElement("div");
    metaEl.className = "mg-cite-pop-meta";
    var titleEl = doc.createElement("div");
    titleEl.className = "mg-cite-pop-title";
    var excerptEl = doc.createElement("p");
    excerptEl.className = "mg-cite-pop-excerpt";
    var linkEl = doc.createElement("a");
    linkEl.className = "mg-cite-pop-link";
    linkEl.target = "_blank";
    linkEl.rel = "noopener noreferrer";

    pop.appendChild(metaEl);
    pop.appendChild(titleEl);
    pop.appendChild(excerptEl);
    pop.appendChild(linkEl);
    doc.body.appendChild(pop);

    var hideTimer = null;
    function hide() {
      pop.classList.remove("is-open");
    }

    function show(anchor, src) {
      clearTimeout(hideTimer);
      metaEl.textContent = t.sourceLabel + (src.publishedAt ? " · " + src.publishedAt : "");
      titleEl.textContent = src.label || src.id;
      excerptEl.textContent = src.keyExcerpt || "";
      if (src.url && /^https?:\/\//i.test(src.url)) {
        linkEl.href = src.url;
        linkEl.textContent = t.openSource;
        linkEl.style.display = "inline";
      } else {
        linkEl.style.display = "none";
      }

      pop.classList.add("is-open");
      var rect = anchor.getBoundingClientRect();
      var popRect = pop.getBoundingClientRect();
      var left = Math.min(global.innerWidth - popRect.width - 12, Math.max(12, rect.left));
      var top = rect.bottom + 8;
      if (top + popRect.height > global.innerHeight - 12) {
        top = Math.max(12, rect.top - popRect.height - 8);
      }
      pop.style.left = left + "px";
      pop.style.top = top + "px";
    }

    pop.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
    pop.addEventListener("mouseleave", function () { hideTimer = setTimeout(hide, 180); });

    doc.querySelectorAll("[data-cite]").forEach(function (el) {
      var id = el.dataset.cite;
      var src = sources[id];
      if (!src) return;
      el.setAttribute("tabindex", "0");
      el.addEventListener("mouseenter", function () { show(el, src); });
      el.addEventListener("mouseleave", function () { hideTimer = setTimeout(hide, 220); });
      el.addEventListener("click", function (e) {
        e.preventDefault();
        show(el, src);
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          show(el, src);
        } else if (e.key === "Escape") {
          hide();
        }
      });
    });

    doc.addEventListener("click", function (e) {
      if (!pop.contains(e.target) && !e.target.closest("[data-cite]")) {
        hide();
      }
    });
  }

  global.MonographInteract = {
    getState: function () { return Object.assign({}, state); },
    setState: function (key, value) { syncBindings(key, value); },
    getTheme: function () { return doc.documentElement.dataset.theme || "paper"; },
    showOfflineNote: showOfflineNote,
    init: function () {
      initProgressBar();
      initThemeToggle();
      initScrubbers();
      initScrolly();
      initFocusCrossHighlight();
      initQuizzes();
      initCitations();
    }
  };

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", global.MonographInteract.init);
  } else {
    global.MonographInteract.init();
  }
})(window, document);
