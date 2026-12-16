// sim_flight.js - Real-Time Inflight Simulation & Phase Progression Engine
(function () {
  if (window.__simFlightLoaded) return;
  window.__simFlightLoaded = true;

  let simActive = false;
  let simRate = 1; // 1x or 10x
  let simTimer = null;
  let simSecondsElapsed = 0;

  function getFMGSState() {
    if (typeof state !== "undefined" && state) return state;
    if (window.state) return window.state;
    return null;
  }

  function getNavDB() {
    if (typeof DB !== "undefined" && DB) return DB;
    if (window.DB) return window.DB;
    return { airports: {}, waypoints: {}, navaids: {} };
  }

  function refreshMCDU() {
    if (typeof renderScreen === "function") {
      renderScreen();
    } else if (typeof window.renderScreen === "function") {
      window.renderScreen();
    }
  }

  function parseCoords(id) {
    const db = getNavDB();
    if (!id) return null;
    const clean = id.replace(/[^A-Z0-9]/gi, "").toUpperCase();
    const entry =
      (db.airports && db.airports[clean]) ||
      (db.waypoints && db.waypoints[clean]) ||
      (db.navaids && db.navaids[clean]);
    if (!entry) return null;
    if (typeof entry.lat === "number" && typeof entry.lon === "number") {
      return { lat: entry.lat, lon: entry.lon };
    }
    return null;
  }

  function calcDistanceNM(c1, c2) {
    if (!c1 || !c2) return null;
    const R = 3440.065;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(c2.lat - c1.lat);
    const dLon = toRad(c2.lon - c1.lon);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(c1.lat)) *
        Math.cos(toRad(c2.lat)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.max(5, Math.round(R * c));
  }

  function initLegDistances(s) {
    if (!s || !Array.isArray(s.fpln) || s.fpln.length < 2) return;
    for (let i = 1; i < s.fpln.length; i++) {
      const prev = s.fpln[i - 1];
      const curr = s.fpln[i];
      if (typeof curr.remDist !== "number" || curr.remDist <= 0) {
        const c1 = parseCoords(prev.id);
        const c2 = parseCoords(curr.id);
        const d = calcDistanceNM(c1, c2);
        curr.remDist = d !== null ? d : 45;
      }
      if (typeof curr.dist !== "number") {
        curr.dist = curr.remDist;
      }
    }
  }

  function getTotalRemainingNM(s) {
    if (!s || !Array.isArray(s.fpln) || s.fpln.length < 2) return 0;
    let total = 0;
    for (let i = 1; i < s.fpln.length; i++) {
      total += typeof s.fpln[i].remDist === "number" ? s.fpln[i].remDist : 45;
    }
    return Math.round(total);
  }

  function determineFlightPhase(s, remTotalNM) {
    if (!s) return "PREFLIGHT";
    const legsLeft = s.fpln ? s.fpln.length - 1 : 0;
    if (legsLeft <= 0) return "DONE";
    if (simSecondsElapsed < 45 && s.activePhase !== "CLB" && s.activePhase !== "CRZ" && s.activePhase !== "APPR") {
      return "TAKE OFF";
    }
    if (remTotalNM <= 45 || legsLeft === 1) {
      return "APPR";
    }
    if (simSecondsElapsed < 240) {
      return "CLB";
    }
    return "CRZ";
  }

  function syncPhaseToState(s, phaseName) {
    if (!s) return;
    s.activePhase = phaseName;
    s.flightPhase = phaseName;
    const phaseMap = { "TAKE OFF": 0, CLB: 1, CRZ: 2, APPR: 3 };
    if (s.page === "PERF" && typeof phaseMap[phaseName] === "number" && !s.manualPerfBrowse) {
      s.subPage = phaseMap[phaseName];
    }
  }

  function formatUTC(secondsToAdd) {
    const now = new Date(Date.now() + secondsToAdd * 1000);
    const hh = String(now.getUTCHours()).padStart(2, "0");
    const mm = String(now.getUTCMinutes()).padStart(2, "0");
    return `${hh}${mm}`;
  }

  function updateToolbarButtons(s) {
    const simBtn = document.getElementById("btnSimFlight");
    const rateBtn = document.getElementById("btnSimRate");
    if (rateBtn) {
      rateBtn.textContent = `RATE: ${simRate}X`;
    }
    if (!simBtn) return;

    if (!simActive) {
      simBtn.textContent = "SIM FLIGHT: OFF";
      simBtn.style.background = "";
      simBtn.style.color = "";
      return;
    }

    const phase = (s && s.activePhase) || "CLB";
    const nextWpt = s && s.fpln && s.fpln.length > 1 ? s.fpln[1].id : "DEST";
    const nextDist =
      s && s.fpln && s.fpln.length > 1 && typeof s.fpln[1].remDist === "number"
        ? Math.ceil(s.fpln[1].remDist)
        : 0;

    simBtn.textContent = `SIM FLIGHT: ON [${phase} -> ${nextWpt} ${nextDist}NM]`;
    simBtn.style.background = "#15803d";
    simBtn.style.color = "#ffffff";
  }

  function stepSimulation() {
    const s = getFMGSState();
    if (!s || !Array.isArray(s.fpln) || s.fpln.length < 2) {
      stopSimulation("NO F-PLN LOADED");
      return;
    }

    initLegDistances(s);

    const dtSeconds = 1 * simRate;
    simSecondsElapsed += dtSeconds;

    // Groundspeed ~450 kts = 0.125 NM/sec
    const distStepNM = 0.125 * dtSeconds;
    const activeLeg = s.fpln[1];
    activeLeg.remDist = Math.max(0, (activeLeg.remDist || 45) - distStepNM);
    activeLeg.dist = Math.ceil(activeLeg.remDist);

    // Advance UTC clock
    s.utc = formatUTC(simSecondsElapsed);

    // Fuel burn ~2.4 tonnes/hr = 0.000667 t/sec
    const fuelBurn = 0.000667 * dtSeconds;
    if (typeof s.blockFuel === "string" || typeof s.blockFuel === "number") {
      const bf = parseFloat(s.blockFuel);
      if (!isNaN(bf)) {
        s.blockFuel = Math.max(0.4, bf - fuelBurn).toFixed(1);
      }
    }
    if (typeof s.efob === "string" || typeof s.efob === "number") {
      const ef = parseFloat(s.efob);
      if (!isNaN(ef)) {
        s.efob = Math.max(0.4, ef - fuelBurn).toFixed(1);
      }
    }

    // Update PROG live distance & bearing if supported
    const remTotal = getTotalRemainingNM(s);
    s.progDist = remTotal;
    s.toWpt = activeLeg.id;
    s.toDist = Math.ceil(activeLeg.remDist);

    // Sequence waypoint when leg distance reaches 0
    if (activeLeg.remDist <= 0.1) {
      if (s.fpln.length > 2) {
        s.fpln.splice(1, 1);
      } else {
        // Arrived at destination
        s.fpln[1].remDist = 0;
        s.fpln[1].dist = 0;
        syncPhaseToState(s, "DONE");
        updateToolbarButtons(s);
        refreshMCDU();
        stopSimulation("FLIGHT COMPLETE");
        return;
      }
    }

    const phase = determineFlightPhase(s, getTotalRemainingNM(s));
    syncPhaseToState(s, phase);
    updateToolbarButtons(s);
    refreshMCDU();
  }

  function startSimulation() {
    const s = getFMGSState();
    if (!s || !Array.isArray(s.fpln) || s.fpln.length < 2) {
      if (s) {
        s.scratchpad = "LOAD F-PLN FIRST";
        refreshMCDU();
      }
      return;
    }
    initLegDistances(s);
    simActive = true;
    const phase = determineFlightPhase(s, getTotalRemainingNM(s));
    syncPhaseToState(s, phase);
    updateToolbarButtons(s);
    refreshMCDU();

    if (simTimer) clearInterval(simTimer);
    simTimer = setInterval(stepSimulation, 1000);
  }

  function stopSimulation(msg) {
    simActive = false;
    if (simTimer) {
      clearInterval(simTimer);
      simTimer = null;
    }
    const s = getFMGSState();
    if (s && msg) {
      s.scratchpad = msg;
      refreshMCDU();
    }
    updateToolbarButtons(s);
  }

  function toggleSimulation() {
    if (simActive) {
      stopSimulation();
    } else {
      startSimulation();
    }
  }

  function toggleRate() {
    simRate = simRate === 1 ? 10 : 1;
    updateToolbarButtons(getFMGSState());
  }

  function injectToolbarButtons() {
    if (document.getElementById("btnSimFlight")) return;
    const toolbar =
      document.querySelector(".top-bar") ||
      document.querySelector(".controls") ||
      document.querySelector(".toolbar") ||
      document.querySelector("header") ||
      document.body.firstElementChild;

    if (!toolbar) return;

    const btnSim = document.createElement("button");
    btnSim.id = "btnSimFlight";
    btnSim.type = "button";
    btnSim.textContent = "SIM FLIGHT: OFF";
    btnSim.onclick = toggleSimulation;

    const btnRate = document.createElement("button");
    btnRate.id = "btnSimRate";
    btnRate.type = "button";
    btnRate.textContent = "RATE: 1X";
    btnRate.onclick = toggleRate;

    toolbar.appendChild(btnSim);
    toolbar.appendChild(btnRate);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectToolbarButtons);
  } else {
    injectToolbarButtons();
  }
})();
