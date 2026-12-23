/* ==========================================================================
   explorable-report — Declarative Interactive Runtime (v1.0.0)
   Zero dependencies. Full i18n (en / zh-CN).
   Primitives:
     1. data-scrub   : inline horizontal drag numerals -> monograph:state
     2. data-scrolly : scroll-driven step progression  -> monograph:step
     3. data-focus   : prose <-> graphic cross-highlight -> monograph:focus
     4. data-quiz    : active predict/choose-then-reveal comprehension checks
     5. data-cite    : floating archival citation cards hydrated from JSON
     6. data-theme-toggle : paper <-> charcoal switcher -> monograph:theme
   ========================================================================== */
(function (global, doc) {
  var I18N = {
    "zh-CN": {
      themeToCharcoal: "切换炭黑纸基",
      themeToPaper: "切换浅色纸刊",
      scrubHint: "左右拖动或方向键微调数值",
      correct: "判断准确",
      revisit: "结论有偏差，看下方机制拆解",
      predictClose: "预测准确（你的预测 {guess}，真实结果 {target}）",
      predictOff: "预测偏离（你的预测 {guess}，真实结果 {target}）",
      lockReveal: "锁定预测并揭晓结果",
      locked: "已揭晓",
      openSource: "打开核验原文 ↗",
      sourceLabel: "核验来源"
    },
    en: {
      themeToCharcoal: "Charcoal mode",
      themeToPaper: "Paper mode",
      scrubHint: "Drag horizontally or use arrow keys to adjust",
      correct: "Spot on",
      revisit: "Not quite — check the mechanism below",
      predictClose: "On target (your guess {guess}, actual {target})",
      predictOff: "Off target (your guess {guess}, actual {target})",
      lockReveal: "Lock prediction & reveal",
      locked: "Revealed",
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

  var state = {};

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

    doc.querySelectorAll('[data-scrub="' + key + '"]').forEach(function (el) {
      var step = Number(el.dataset.step || 1);
      var unit = el.dataset.unit || "";
      el.dataset.value = String(val);
      el.setAttribute("aria-valuenow", String(val));
      el.textContent = formatValue(val, decimalsOf(step)) + unit;
    });

    doc.querySelectorAll('[data-bind="' + key + '"]').forEach(function (el) {
      var decimals = el.dataset.decimals !== undefined ? Number(el.dataset.decimals) : 0;
      var unit = el.dataset.unit || "";
      el.textContent = formatValue(val, decimals) + unit;
    });

    emit("monograph:state", { key: key, value: val, state: Object.assign({}, state) });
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

  /* ── 1. data-scrub: Inline Draggable Numerals ─────────────────────────── */
  function initScrubbers() {
    var t = getLocale();
    doc.querySelectorAll("[data-scrub]").forEach(function (el) {
      var key = el.dataset.scrub;
      var min = Number(el.dataset.min !== undefined ? el.dataset.min : 1);
      var max = Number(el.dataset.max !== undefined ? el.dataset.max : 100);
      var step = Number(el.dataset.step || 1);
      var initVal = Number(el.dataset.value !== undefined ? el.dataset.value : min);
      var dec = decimalsOf(step);

      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "slider");
      el.setAttribute("aria-valuemin", String(min));
      el.setAttribute("aria-valuemax", String(max));
      el.setAttribute("title", t.scrubHint);

      if (state[key] === undefined) {
        state[key] = initVal;
      }
      el.textContent = formatValue(state[key], dec) + (el.dataset.unit || "");

      var startX = 0;
      var startVal = initVal;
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
        var pxPerStep = Number(el.dataset.sensitivity || 10);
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

      el.addEventListener("keydown", function (e) {
        var cur = Number(state[key] !== undefined ? state[key] : initVal);
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          syncBindings(key, clamp(cur + step));
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          syncBindings(key, clamp(cur - step));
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
          { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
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
      function setFocus(active) {
        doc.querySelectorAll('[data-focus="' + target + '"]').forEach(function (t) {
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

  /* ── 3. Active Predict / Choose-Then-Reveal Comprehension Checks ──────── */
  function initQuizzes() {
    var t = getLocale();
    doc.querySelectorAll("[data-quiz]").forEach(function (card) {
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
