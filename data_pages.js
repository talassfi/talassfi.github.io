// A320 Thales FMS2 DATA Index 1/2 & 2/2 Extension (data_pages.js)
(function() {
  state.dataQuery = "";
  state.dataRes = null;
  state.pilotWpts = {};
  state.pilotNavaids = {};
  state.pWptIdent = "";
  state.pWptCoord = "";
  state.pNavIdent = "";
  state.pNavFreq = "";

  const origSlew = window.slew;
  window.slew = function(dir) {
    if ((dir === "LEFT" || dir === "RIGHT") && state.page === "DATA") {
      state.subPage = state.subPage === 0 ? 1 : 0;
      render();
      return;
    }
    origSlew(dir);
  };

  const origPressLSK = window.pressLSK;
  window.pressLSK = function(key) {
    const sp = state.scratchpad.trim();

    if (state.page === "DATA") {
      if (state.subPage === 0) {
        if (key === "1L") { setPage("POSMON"); return; }
        if (key === "2L") { setPage("IRSMON"); return; }
        if (key === "3L") { setPage("GPSMON"); return; }
        if (key === "4L") { setPage("ACSTATUS"); return; }
        if (key === "5L") { setPage("CLOSESTAPT"); return; }
      } else {
        state.dataQuery = ""; state.dataRes = null;
        if (key === "1L") { setPage("DBWPT"); return; }
        if (key === "2L") { setPage("DBNAV"); return; }
        if (key === "3L") { setPage("DBRWY"); return; }
        if (key === "1R") { setPage("PILOTWPT"); return; }
        if (key === "2R") { setPage("PILOTNAV"); return; }
      }
      return;
    }

    if (["POSMON", "IRSMON", "GPSMON", "CLOSESTAPT"].includes(state.page)) {
      if (key === "6L") { setPage("DATA"); return; }
      return;
    }

    if (state.page === "DBWPT") {
      if (key === "6L") { state.page = "DATA"; state.subPage = 1; render(); return; }
      if (key === "1L" && sp) {
        const w = NAVDB.waypoints[sp] || state.pilotWpts[sp];
        if (w) {
          state.dataQuery = sp;
          state.dataRes = w;
          state.scratchpad = "";
        } else {
          state.scratchpad = "NOT IN DATA BASE";
        }
        render(); return;
      }
    }

    if (state.page === "DBNAV") {
      if (key === "6L") { state.page = "DATA"; state.subPage = 1; render(); return; }
      if (key === "1L" && sp) {
        const n = state.pilotNavaids[sp] || NAVDB.waypoints[sp];
        if (n) {
          state.dataQuery = sp;
          state.dataRes = n;
          state.scratchpad = "";
        } else {
          state.scratchpad = "NOT IN DATA BASE";
        }
        render(); return;
      }
    }

    if (state.page === "DBRWY") {
      if (key === "6L") { state.page = "DATA"; state.subPage = 1; render(); return; }
      if (key === "1L" && sp) {
        const apt = NAVDB.airports[sp];
        if (apt) {
          state.dataQuery = sp;
          state.dataRes = apt;
          state.scratchpad = "";
        } else {
          state.scratchpad = "NOT IN DATA BASE";
        }
        render(); return;
      }
    }

    if (state.page === "PILOTWPT") {
      if (key === "6L") { state.page = "DATA"; state.subPage = 1; render(); return; }
      if (key === "1L" && sp) { state.pWptIdent = sp; state.scratchpad = ""; render(); return; }
      if (key === "2L" && sp) { state.pWptCoord = sp; state.scratchpad = ""; render(); return; }
      if (key === "6R" && state.pWptIdent && state.pWptCoord) {
        const parts = state.pWptCoord.split("/");
        const obj = { lat: parts[0] || state.pWptCoord, lon: parts[1] || "PILOT DEF" };
        state.pilotWpts[state.pWptIdent] = obj;
        NAVDB.waypoints[state.pWptIdent] = obj;
        state.pWptIdent = ""; state.pWptCoord = "";
        state.scratchpad = "WPT STORED";
        render(); return;
      }
    }

    if (state.page === "PILOTNAV") {
      if (key === "6L") { state.page = "DATA"; state.subPage = 1; render(); return; }
      if (key === "1L" && sp) { state.pNavIdent = sp; state.scratchpad = ""; render(); return; }
      if (key === "2L" && sp) { state.pNavFreq = sp; state.scratchpad = ""; render(); return; }
      if (key === "6R" && state.pNavIdent && state.pNavFreq) {
        const obj = { lat: "FREQ " + state.pNavFreq, lon: "PILOT NAV" };
        state.pilotNavaids[state.pNavIdent] = obj;
        NAVDB.waypoints[state.pNavIdent] = obj;
        state.pNavIdent = ""; state.pNavFreq = "";
        state.scratchpad = "NAVAID STORED";
        render(); return;
      }
    }

    origPressLSK(key);
  };

  const origRender = window.render;
  window.render = function() {
    const crt = document.getElementById("crtScreen");
    let title = "", rows = "";

    if (state.page === "DATA") {
      if (state.subPage === 0) {
        title = `<span class="w">DATA INDEX</span><span class="w">1/2 &rarr;</span>`;
        rows += rowHTML("", "", "&lt;POSITION MONITOR", "", "c", "w");
        rows += rowHTML("", "", "&lt;IRS MONITOR", "", "c", "w");
        rows += rowHTML("", "", "&lt;GPS MONITOR", "", "c", "w");
        rows += rowHTML("", "", "&lt;A/C STATUS", "", "c", "w");
        rows += rowHTML("", "", "&lt;CLOSEST AIRPORTS", "", "c", "w");
        rows += rowHTML("", "", "&lt;EQUITIME POINT", "", "dim", "w");
      } else {
        title = `<span class="w">DATA INDEX</span><span class="w">&larr; 2/2</span>`;
        rows += rowHTML("", "", "&lt;WAYPOINTS", "PILOTS WAYPOINTS&gt;", "c", "c");
        rows += rowHTML("", "", "&lt;NAVAIDS", "PILOTS NAVAIDS&gt;", "c", "c");
        rows += rowHTML("", "", "&lt;RUNWAYS", "PILOTS ROUTES&gt;", "c", "dim");
        rows += rowHTML("", "", "&lt;ROUTES", "", "dim", "w");
        rows += rowHTML("", "", "", "");
        rows += rowHTML("", "", "", "");
      }
      crt.innerHTML = `<div class="title-row">${title}</div>${rows}<div class="scratch-row"><span class="w">${state.scratchpad}</span><span></span></div>`;
      return;
    }

    if (state.page === "POSMON") {
      title = `<span class="w">POSITION MONITOR</span><span></span>`;
      rows += rowHTML("FMGC1", "", "1430.5N/12101.2E", "3IRS/GPS", "g", "g");
      rows += rowHTML("FMGC2", "", "1430.5N/12101.2E", "3IRS/GPS", "g", "g");
      rows += rowHTML("GPIRS", "", "1430.5N/12101.2E", "", "g", "w");
      rows += rowHTML("MIX IRS", "", "1430.4N/12101.1E", "", "g", "w");
      rows += rowHTML("BIAS", "RADIO", "0.1NM / 112&deg;", "VOR/DME", "g", "g");
      rows += rowHTML("", "", "&lt;RETURN", "FREEZE&gt;", "w", "c");
    } else if (state.page === "IRSMON") {
      title = `<span class="w">IRS MONITOR</span><span></span>`;
      rows += rowHTML("", "", "&lt;IRS1", "NAV", "c", "g");
      rows += rowHTML("DRIFT", "", "0.1NM/H", "", "g", "w");
      rows += rowHTML("", "", "&lt;IRS2", "NAV", "c", "g");
      rows += rowHTML("DRIFT", "", "0.2NM/H", "", "g", "w");
      rows += rowHTML("", "", "&lt;IRS3", "NAV", "c", "g");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "GPSMON") {
      title = `<span class="w">GPS MONITOR</span><span></span>`;
      rows += rowHTML("GPS1 POSITION", "MERIT", "1430.5N/12101.2E", "28M", "g", "g");
      rows += rowHTML("TRUE TRACK", "GS", "242.1", "0", "g", "g");
      rows += rowHTML("MODE/SAT", "UTC", "NAV / 11", "0212", "g", "g");
      rows += rowHTML("GPS2 POSITION", "MERIT", "1430.5N/12101.2E", "30M", "g", "g");
      rows += rowHTML("MODE/SAT", "", "NAV / 11", "", "g", "w");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "CLOSESTAPT") {
      title = `<span class="w">CLOSEST AIRPORTS</span><span></span>`;
      const keys = Object.keys(NAVDB.airports).slice(0, 4);
      for (let i = 0; i < 4; i++) {
        const k = keys[i];
        rows += k ? rowHTML("BRG / DIST", "UTC", `${k} &nbsp; 062&deg; / ${(i+1)*18}NM`, "0224", "g", "g") : rowHTML("", "", "", "");
      }
      rows += rowHTML("EFOB/WIND", "", "[   ]/[   ]", "", "c", "w");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "DBWPT") {
      title = `<span class="w">WAYPOINT</span><span></span>`;
      rows += rowHTML("IDENT", "", state.dataQuery || "[     ]", "", "c", "w");
      rows += rowHTML("LAT / LONG", "", state.dataRes ? `${state.dataRes.lat} / ${state.dataRes.lon}` : "---.- / ----.-", "", "g", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "DBNAV") {
      title = `<span class="w">NAVAID</span><span></span>`;
      rows += rowHTML("IDENT", "", state.dataQuery || "[    ]", "", "c", "w");
      rows += rowHTML("LAT / FREQ", "INFO", state.dataRes ? state.dataRes.lat : "---.-", state.dataRes ? state.dataRes.lon : "---", "g", "g");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "DBRWY") {
      title = `<span class="w">RUNWAY</span><span></span>`;
      rows += rowHTML("ICAO", "NAME", state.dataQuery || "[    ]", state.dataRes ? state.dataRes.name.slice(0,12) : "", "c", "g");
      const rKeys = state.dataRes ? Object.keys(state.dataRes.rwys || {}) : [];
      for (let i = 0; i < 4; i++) {
        const rk = rKeys[i];
        if (rk) {
          const rObj = state.dataRes.rwys[rk];
          rows += rowHTML("RWY / CRS", "ILS", `${rk} / ${rObj.crs}&deg;`, rObj.ils || "NONE", "g", "c");
        } else rows += rowHTML("", "", "", "");
      }
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "PILOTWPT") {
      title = `<span class="w">NEW WAYPOINT</span><span></span>`;
      rows += rowHTML("IDENT", "", state.pWptIdent || "[     ]", "", "c", "w");
      rows += rowHTML("LAT/LONG", "", state.pWptCoord || "[     ]/[      ]", "", "c", "w");
      rows += rowHTML("", "", "EX: 1410.0N/12115.0E", "", "dim", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "STORE*&gt;", "w", "a");
    } else if (state.page === "PILOTNAV") {
      title = `<span class="w">NEW NAVAID</span><span></span>`;
      rows += rowHTML("IDENT", "", state.pNavIdent || "[    ]", "", "c", "w");
      rows += rowHTML("FREQ", "", state.pNavFreq || "[   .__]", "", "c", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "STORE*&gt;", "w", "a");
    } else {
      origRender();
      return;
    }

    crt.innerHTML = `<div class="title-row">${title}</div>${rows}<div class="scratch-row"><span class="w">${state.scratchpad}</span><span></span></div>`;
  };

  render();
})();
