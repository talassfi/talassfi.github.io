/* ============================================================================
   A320 MCDU GUIDED TRAINING SCENARIOS (scenarios.js)
   Standalone module for DIFRIP Preflight, Diversion (NEW DEST), Holding,
   and Direct-To line training drills.
   ============================================================================ */
(function () {
  var SCENARIOS = [
    {
      id: "none",
      title: "SCENARIO: OFF (FREE PLAY)",
      steps: []
    },
    {
      id: "difrip_rpll",
      title: "1. DIFRIP PREFLIGHT (RPLL -> RPVM)",
      steps: [
        {
          hint: "STEP 1 (D - DATA): Press DATA key and check A/C STATUS (4L).",
          check: function (s) { return s.page === "DATA" || s.page === "ACSTATUS"; }
        },
        {
          hint: "STEP 2 (I - INIT A): Press INIT, enter RPLL/RPVM into FROM/TO (1R).",
          check: function (s) { return s.from === "RPLL" && s.to === "RPVM"; }
        },
        {
          hint: "STEP 3 (I - INIT A): Enter FLT NBR (e.g. TAL888) into 3L.",
          check: function (s) { return s.from === "RPLL" && s.to === "RPVM" && (s.fltNbr || "").length >= 3; }
        },
        {
          hint: "STEP 4 (I - INIT A): Enter Cost Index (e.g. 25) in 5L & CRZ FL (330) in 6L.",
          check: function (s) { return !!(s.ci && s.crzFl); }
        },
        {
          hint: "STEP 5 (F - F-PLN): Press F-PLN to verify departure and arrival routing.",
          check: function (s) { return s.page === "FPLN" && s.fpln && s.fpln.length >= 2; }
        },
        {
          hint: "STEP 6 (R - RAD NAV): Press RAD NAV and tune VOR1 (e.g. MIA in 1L).",
          check: function (s) { return s.page === "RADNAV" && !!(s.radnav && s.radnav.vor1); }
        },
        {
          hint: "STEP 7 (I - INIT B): Press INIT -> -> (2/2), enter ZFW/ZFWCG (58.4/27.5) in 1R.",
          check: function (s) { return !!(s.zfw && s.zfwcg); }
        },
        {
          hint: "STEP 8 (I - INIT B): Enter BLOCK fuel (e.g. 6.8) in 2R.",
          check: function (s) { return !!s.blockFuel; }
        },
        {
          hint: "STEP 9 (P - PERF): Press PERF and enter V1, VR, V2 speeds (1L, 2L, 3L).",
          check: function (s) { return !!(s.perf && s.perf.v1 && s.perf.vr && s.perf.v2); }
        },
        {
          hint: "COMPLETED: DIFRIP Preflight setup verified! Ready for takeoff.",
          check: function () { return false; }
        }
      ]
    },
    {
      id: "divert_rplc",
      title: "2. INFLIGHT DIVERSION TO RPLC (NEW DEST)",
      setup: function () {
        if (typeof loadDemoRoute === "function") {
          loadDemoRoute();
        }
      },
      steps: [
        {
          hint: "STEP 1: Demo route TAL888 (RPLL->RPVM) loaded. Press 2L on F-PLN (OLIVA) for LAT REV.",
          check: function (s) { return s.page === "LATREV"; }
        },
        {
          hint: "STEP 2: Type RPLC in scratchpad and press 4R (NEW DEST) to divert to Clark.",
          check: function (s) { return s.to === "RPLC"; }
        },
        {
          hint: "STEP 3: Diversion to RPLC active! Press PROG to check updated DEST DIST.",
          check: function (s) { return s.page === "PROG" && s.to === "RPLC"; }
        },
        {
          hint: "COMPLETED: Diversion to RPLC executed cleanly!",
          check: function () { return false; }
        }
      ]
    },
    {
      id: "hold_luban",
      title: "3. ATC HOLDING AT LUBAN (HOLD)",
      setup: function () {
        if (typeof loadDemoRoute === "function") {
          loadDemoRoute();
        }
      },
      steps: [
        {
          hint: "STEP 1: On F-PLN, press left LSK next to LUBAN (3L) to open LAT REV.",
          check: function (s) {
            var w = s.fpln && s.fpln[s.selectedWptIdx];
            return s.page === "LATREV" && w && w.id === "LUBAN";
          }
        },
        {
          hint: "STEP 2: Press 3L (<HOLD) on LAT REV to open COMPUTED HOLD AT LUBAN.",
          check: function (s) { return s.page === "HOLD"; }
        },
        {
          hint: "STEP 3: Enter inbound course 180 in 1L and toggle TURN to L (2L).",
          check: function (s) {
            return s.page === "HOLD" && String(s.hold.inbCrs).indexOf("180") > -1 && s.hold.turn === "L";
          }
        },
        {
          hint: "STEP 4: Press 6L (<RETURN) to insert holding pattern into F-PLN.",
          check: function (s) { return s.page === "FPLN"; }
        },
        {
          hint: "COMPLETED: Holding pattern at LUBAN configured!",
          check: function () { return false; }
        }
      ]
    },
    {
      id: "dir_roxas",
      title: "4. ATC DIRECT-TO ROXAS (DIR TO)",
      setup: function () {
        if (typeof loadDemoRoute === "function") {
          loadDemoRoute();
        }
      },
      steps: [
        {
          hint: "STEP 1: Press the DIR function key to open the DIR TO page.",
          check: function (s) { return s.page === "DIR"; }
        },
        {
          hint: "STEP 2: Select *ROXAS (4L) or type ROXAS into 1L to clear intermediate fixes.",
          check: function (s) {
            return s.page === "FPLN" && s.fpln && s.fpln[1] && s.fpln[1].id === "ROXAS";
          }
        },
        {
          hint: "COMPLETED: Direct-To ROXAS active on F-PLN!",
          check: function () { return false; }
        }
      ]
    }
  ];

  var activeScenario = SCENARIOS[0];
  var currentStepIdx = 0;

  function getStateObj() {
    if (typeof state !== "undefined") return state;
    if (typeof window !== "undefined" && window.state) return window.state;
    return null;
  }

  function evaluateProgress() {
    var s = getStateObj();
    var banner = document.getElementById("scenarioBanner");
    if (!banner) return;

    if (!activeScenario || activeScenario.id === "none" || !activeScenario.steps.length) {
      banner.style.display = "none";
      return;
    }

    banner.style.display = "block";
    if (s && currentStepIdx < activeScenario.steps.length - 1) {
      var step = activeScenario.steps[currentStepIdx];
      if (step && typeof step.check === "function" && step.check(s)) {
        currentStepIdx++;
      }
    }

    var cur = activeScenario.steps[currentStepIdx];
    var isDone = currentStepIdx === activeScenario.steps.length - 1;
    banner.style.borderColor = isDone ? "#22c55e" : "#38bdf8";
    banner.style.color = isDone ? "#86efac" : "#e0f2fe";
    banner.textContent = cur ? cur.hint : "";
  }

  function selectScenario(id) {
    var found = SCENARIOS.find(function (sc) { return sc.id === id; }) || SCENARIOS[0];
    activeScenario = found;
    currentStepIdx = 0;
    if (typeof found.setup === "function") {
      found.setup();
    }
    evaluateProgress();
  }

  function injectScenarioUI() {
    if (document.getElementById("scenarioSelect")) return;
    var bar = document.querySelector(".top-bar, .toolbar, .controls, header, body > div:first-child");
    if (!bar) return;

    var sel = document.createElement("select");
    sel.id = "scenarioSelect";
    sel.style.cssText = "background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:4px;padding:4px 8px;font-size:11px;font-weight:600;cursor:pointer;";
    SCENARIOS.forEach(function (sc) {
      var opt = document.createElement("option");
      opt.value = sc.id;
      opt.textContent = sc.title;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", function () {
      selectScenario(sel.value);
    });
    bar.appendChild(sel);

    var banner = document.createElement("div");
    banner.id = "scenarioBanner";
    banner.style.cssText = "display:none;max-width:632px;margin:6px auto;padding:6px 12px;background:#0f172a;border:1px solid #38bdf8;border-radius:5px;font-family:monospace;font-size:12px;text-align:center;color:#e0f2fe;box-shadow:0 2px 6px rgba(0,0,0,0.4);";
    if (bar.parentNode) {
      bar.parentNode.insertBefore(banner, bar.nextSibling);
    }
  }

  function hookRenderer() {
    if (typeof window.renderScreen === "function" && !window.renderScreen._scenarioHooked) {
      var origRender = window.renderScreen;
      window.renderScreen = function () {
        origRender.apply(this, arguments);
        evaluateProgress();
      };
      window.renderScreen._scenarioHooked = true;
    }
  }

  function initScenarios() {
    injectScenarioUI();
    hookRenderer();
    setInterval(evaluateProgress, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScenarios);
  } else {
    initScenarios();
  }
})();
