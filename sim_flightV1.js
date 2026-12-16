// Real-Time Inflight Simulation Engine (sim_flight.js)
(function() {
  const simState = {
    running: false,
    timer: null,
    speedMult: 1,
    utcMinutes: 480,
    legDistRem: 42.0,
    fuelRem: 6.8,
    gs: 440,
    initialized: false
  };

  function pad2(n) { return String(Math.floor(n)).padStart(2, "0"); }
  function fmtUtc(mins) {
    const m = Math.floor(mins) % 1440;
    return `${pad2(m / 60)}${pad2(m % 60)}`;
  }

  function injectSimControls() {
    const bar = document.querySelector(".top-bar");
    if (!bar || document.getElementById("simPlayBtn")) return;

    const playBtn = document.createElement("button");
    playBtn.id = "simPlayBtn";
    playBtn.textContent = "SIM FLIGHT: OFF";
    playBtn.onclick = toggleSimFlight;

    const rateBtn = document.createElement("button");
    rateBtn.id = "simRateBtn";
    rateBtn.textContent = "RATE: 1X";
    rateBtn.onclick = toggleSimRate;

    bar.appendChild(playBtn);
    bar.appendChild(rateBtn);
  }

  function toggleSimRate() {
    simState.speedMult = simState.speedMult === 1 ? 10 : 1;
    const btn = document.getElementById("simRateBtn");
    if (btn) btn.textContent = `RATE: ${simState.speedMult}X`;
  }

  function toggleSimFlight() {
    if (!window.state || !state.fpln || state.fpln.length < 2) {
      if (window.state) {
        state.scratchpad = "LOAD F-PLN FIRST";
        render();
      }
      return;
    }
    simState.running = !simState.running;
    const btn = document.getElementById("simPlayBtn");
    if (btn) btn.textContent = simState.running ? "SIM FLIGHT: ON" : "SIM FLIGHT: OFF";

    if (simState.running) {
      if (!simState.initialized) {
        simState.fuelRem = parseFloat(state.blockFuel) || 6.8;
        simState.legDistRem = 42.0;
        simState.initialized = true;
      }
      if (!simState.timer) {
        simState.timer = setInterval(tickSim, 1000);
      }
    } else if (simState.timer) {
      clearInterval(simState.timer);
      simState.timer = null;
    }
    render();
  }

  function tickSim() {
    if (!simState.running) return;
    const dtHours = (1 / 3600) * simState.speedMult * 15;
    simState.utcMinutes += dtHours * 60;
    simState.fuelRem = Math.max(0.5, simState.fuelRem - 2.4 * dtHours);
    simState.legDistRem -= simState.gs * dtHours;

    if (simState.legDistRem <= 0) {
      if (state.fpln.length > 2) {
        state.fpln.splice(1, 1);
        if (state.fpln[1] && state.fpln[1].isDisc) state.fpln.splice(1, 1);
        simState.legDistRem = 48.0;
      } else {
        simState.running = false;
        simState.initialized = false;
        clearInterval(simState.timer);
        simState.timer = null;
        const btn = document.getElementById("simPlayBtn");
        if (btn) btn.textContent = "SIM FLIGHT: ARR";
        state.scratchpad = "DEST REACHED";
      }
    }
    render();
  }

  const origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function() {
      origRender();
      if (!simState.initialized) return;

      const crt = document.getElementById("crtScreen");
      if (!crt) return;

      const remLegs = Math.max(0, state.fpln.length - 2);
      const totalRemDist = Math.round(simState.legDistRem + remLegs * 48);
      const remHours = totalRemDist / simState.gs;
      const destEfob = Math.max(0.4, simState.fuelRem - remHours * 2.4).toFixed(1);
      const destUtc = fmtUtc(simState.utcMinutes + remHours * 60);

      if (state.page === "FPLN") {
        const pairs = crt.querySelectorAll(".row-pair");
        if (pairs.length >= 6) {
          const topVal = pairs[0].querySelector(".val-row span:first-child");
          if (topVal && state.fpln[state.scrollIdx]) {
            topVal.textContent = `${state.fpln[state.scrollIdx].id} ${fmtUtc(simState.utcMinutes)}`;
          }
          const destRow = pairs[5].querySelector(".val-row");
          if (destRow) {
            destRow.innerHTML = `<span class="w">${state.to || "----"} ${destUtc}</span><span class="g">${destEfob}</span>`;
          }
        }
      } else if (state.page === "FUEL") {
        const pairs = crt.querySelectorAll(".row-pair");
        if (pairs.length >= 1) {
          const atRow = pairs[0].querySelector(".val-row");
          if (atRow) {
            atRow.innerHTML = `<span class="g">${state.to || "DEST"}</span><span class="g">${destEfob} /${destUtc}</span>`;
          }
        }
      } else if (state.page === "PROG") {
        const pairs = crt.querySelectorAll(".row-pair");
        if (pairs.length >= 4) {
          const brgRow = pairs[3].querySelector(".val-row span:first-child");
          if (brgRow) {
            brgRow.textContent = `148° / ${totalRemDist}`;
          }
        }
      }
    };
  }

  window.addEventListener("DOMContentLoaded", injectSimControls);
  if (document.readyState !== "loading") injectSimControls();
})();
