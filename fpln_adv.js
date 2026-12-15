// A320 Thales FMS2 Advanced F-PLN, LAT/VERT REV & PROG Extension (fpln_adv.js)
(function() {
  state.offsetDist = "";
  state.offsetStart = "";
  state.offsetEnd = "";
  state.stepAlts = [];
  state.winds = { clb: [], crz: [], des: [] };
  state.windPhase = "CLB";
  state.progBrgWpt = "";
  state.progBrg = "---";
  state.progDist = "---";

  function parseCoord(str) {
    if (!str) return null;
    const m = str.match(/^(\d{2})(\d{2}\.\d)([NS])$/);
    if (m) {
      let val = parseInt(m[1], 10) + parseFloat(m[2]) / 60;
      return m[3] === "S" ? -val : val;
    }
    const m2 = str.match(/^(\d{3})(\d{2}\.\d)([EW])$/);
    if (m2) {
      let val = parseInt(m2[1], 10) + parseFloat(m2[2]) / 60;
      return m2[3] === "W" ? -val : val;
    }
    return null;
  }

  function getPointCoords(ident) {
    if (!ident) return null;
    const clean = ident.replace(/\u0394/g, "").replace(/[0-9]{2}[LRC]?$/, "");
    const w = NAVDB.waypoints[ident] || NAVDB.waypoints[clean];
    if (w && w.lat && w.lon) {
      const lat = parseCoord(w.lat);
      const lon = parseCoord(w.lon);
      if (lat !== null && lon !== null) return { lat, lon };
    }
    if (ident.startsWith("RPLL") || clean === "RPLL") return { lat: 14.5086, lon: 121.0194 };
    if (ident.startsWith("RPVM") || clean === "RPVM") return { lat: 10.3075, lon: 123.9794 };
    if (ident.startsWith("RPMD") || clean === "RPMD") return { lat: 7.1255, lon: 125.6458 };
    if (ident.startsWith("VIDP") || clean === "VIDP") return { lat: 28.5562, lon: 77.1000 };
    if (ident.startsWith("VABB") || clean === "VABB") return { lat: 19.0896, lon: 72.8656 };
    return null;
  }

  function calcBrgDist(c1, c2) {
    const toRad = d => d * Math.PI / 180;
    const toDeg = r => r * 180 / Math.PI;
    const dLat = toRad(c2.lat - c1.lat);
    const dLon = toRad(c2.lon - c1.lon);
    const lat1 = toRad(c1.lat);
    const lat2 = toRad(c2.lat);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    const nm = Math.round(3440.065 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    const y = Math.sin(dLon) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
    const brg = String((Math.round(toDeg(Math.atan2(y, x))) + 360) % 360).padStart(3, "0");
    return { brg, nm };
  }

  function getRefOriginCoords() {
    if (state.from) {
      const c = getPointCoords(state.from);
      if (c) return c;
    }
    if (state.fpln.length > 0) {
      const c = getPointCoords(state.fpln[0].id);
      if (c) return c;
    }
    return { lat: 14.5086, lon: 121.0194 };
  }

  const origPressLSK = window.pressLSK;
  window.pressLSK = function(key) {
    const sp = state.scratchpad.trim();

    // OVFY Triangle Toggle on F-PLN Left LSKs
    if (state.page === "FPLN" && sp === "\u0394") {
      const rowMap = { "1L":0, "2L":1, "3L":2, "4L":3, "5L":4 };
      if (rowMap[key] !== undefined) {
        const idx = state.scrollIdx + rowMap[key];
        const w = state.fpln[idx];
        if (w && !w.isDisc) {
          w.ovfy = !w.ovfy;
          if (w.ovfy && !w.id.endsWith("\u0394")) w.id += "\u0394";
          else if (!w.ovfy) w.id = w.id.replace(/\u0394/g, "");
          state.scratchpad = "";
          render();
          return;
        }
      }
    }

    // PROG 4R Live Bearing/Distance Lookup
    if (state.page === "PROG" && key === "4R" && sp) {
      const target = getPointCoords(sp);
      if (target) {
        const ref = getRefOriginCoords();
        const bd = calcBrgDist(ref, target);
        state.progBrgWpt = sp;
        state.progBrg = bd.brg;
        state.progDist = String(bd.nm);
        state.scratchpad = "";
      } else {
        state.scratchpad = "NOT IN DATA BASE";
      }
      render();
      return;
    }

    // Extended LAT REV Actions: OFFSET (2L), ENABLE ALTN (4L), NEW DEST (4R)
    if (state.page === "LATREV") {
      const wpt = state.fpln[state.revIdx];
      if (key === "2L" && wpt && !wpt.isDisc) {
        state.offsetStart = wpt.id;
        state.page = "OFFSET";
        render();
        return;
      }
      if (key === "4L" && wpt && !wpt.isDisc) {
        if (!state.altn) {
          state.scratchpad = "NO ALTN DEFINED";
          render();
          return;
        }
        state.fpln.splice(state.revIdx + 1);
        const aElev = NAVDB.airports[state.altn]?.elev || 50;
        state.fpln.push({ id: "---ALTN F-PLN---", isDisc: true });
        state.fpln.push({ id: state.altn, spd: "---", alt: String(aElev), isApt: true });
        state.to = state.altn;
        state.scratchpad = "ALTN ENABLED";
        setPage("FPLN");
        return;
      }
      if (key === "4R" && sp && wpt && !wpt.isDisc) {
        if (sp.length === 4) {
          state.fpln.splice(state.revIdx + 1);
          const dElev = NAVDB.airports[sp]?.elev || 50;
          state.fpln.push({ id: "---F-PLN DISCONTINUITY---", isDisc: true });
          state.fpln.push({ id: sp, spd: "---", alt: String(dElev), isApt: true });
          state.to = sp;
          state.scratchpad = "";
          setPage("FPLN");
        } else {
          state.scratchpad = "FORMAT ERROR";
          render();
        }
        return;
      }
    }

    // OFFSET Page
    if (state.page === "OFFSET") {
      if (key === "6L") { state.page = "LATREV"; render(); return; }
      if (key === "1L") {
        if (sp === "CLR") {
          state.offsetDist = "";
          state.scratchpad = "";
        } else if (/^[LR]\d{1,2}$/.test(sp)) {
          state.offsetDist = sp;
          state.scratchpad = "";
        } else if (sp) {
          state.scratchpad = "FORMAT ERROR";
        }
        render();
        return;
      }
      if (key === "2L" && sp) { state.offsetStart = sp; state.scratchpad = ""; render(); return; }
      if (key === "3L" && sp) { state.offsetEnd = sp; state.scratchpad = ""; render(); return; }
      if (key === "6R") { setPage("FPLN"); return; }
    }

    // Extended VERT REV Actions: STEP ALTS (4R), WIND (5R)
    if (state.page === "VERTREV") {
      if (key === "4R") { state.page = "STEPALTS"; render(); return; }
      if (key === "5R") { state.windPhase = "CLB"; state.page = "WIND"; render(); return; }
    }

    // STEP ALTS Page
    if (state.page === "STEPALTS") {
      if (key === "6L") { state.page = "VERTREV"; render(); return; }
      if (["1L", "2L", "3L"].includes(key) && sp) {
        const idx = parseInt(key[0], 10) - 1;
        if (sp === "CLR") {
          state.stepAlts.splice(idx, 1);
          state.scratchpad = "";
        } else if (sp.includes("/")) {
          const [fl, wpt] = sp.split("/");
          state.stepAlts[idx] = { fl: fl.replace("FL", ""), wpt };
          state.scratchpad = "";
        } else {
          state.scratchpad = "FORMAT ERROR";
        }
        render();
        return;
      }
    }

    // WIND Page (CLB / CRZ / DES)
    if (state.page === "WIND") {
      if (key === "6L") { state.page = "VERTREV"; render(); return; }
      if (key === "6R") {
        state.windPhase = state.windPhase === "CLB" ? "CRZ" : (state.windPhase === "CRZ" ? "DES" : "CLB");
        render();
        return;
      }
      const pKey = state.windPhase.toLowerCase();
      if (["1L", "2L", "3L", "4L"].includes(key) && sp) {
        const idx = parseInt(key[0], 10) - 1;
        if (sp === "CLR") {
          state.winds[pKey].splice(idx, 1);
          state.scratchpad = "";
        } else if (sp.includes("/")) {
          const parts = sp.split("/");
          if (parts.length === 3) {
            state.winds[pKey][idx] = { dir: parts[0], spd: parts[1], fl: parts[2].replace("FL", "") };
            state.scratchpad = "";
          } else {
            state.scratchpad = "FORMAT ERROR";
          }
        } else {
          state.scratchpad = "FORMAT ERROR";
        }
        render();
        return;
      }
    }

    origPressLSK(key);
  };

  const origRender = window.render;
  window.render = function() {
    const crt = document.getElementById("crtScreen");
    let title = "", rows = "";

    if (state.page === "FPLN") {
      const offTag = state.offsetDist ? ` OFST ${state.offsetDist}` : "";
      title = `<span class="w">F-PLN${offTag}</span><span class="w">${state.fltNbr || "A320"}</span>`;
      for (let i = 0; i < 5; i++) {
        const w = state.fpln[state.scrollIdx + i];
        if (!w) rows += rowHTML("", "", "", "");
        else if (w.isDisc) rows += rowHTML("", "", w.id, "", "w", "w");
        else rows += rowHTML(i === 0 ? "FROM" : (w.proc || w.airway || ""), "SPD/ALT", w.id, `${w.spd}/${w.alt}`, i === 0 ? "w" : "g", "m");
      }
      rows += rowHTML("DEST", "DIST/EFOB", state.to || "----", "298 / 4.2", "w", "g");
      crt.innerHTML = `<div class="title-row">${title}</div>${rows}<div class="scratch-row"><span class="w">${state.scratchpad}</span><span></span></div>`;
      return;
    }

    if (state.page === "VERTREV") {
      const w = state.fpln[state.revIdx] || { id: "WPT", spd: "---", alt: "---" };
      title = `<span class="w">VERT REV AT</span><span class="g">${w.id}</span>`;
      rows += rowHTML("EFOB", "EXTRA", "5.4", "1.8", "g", "g");
      rows += rowHTML("CLB SPD LIM", "", "250/10000", "", "m", "w");
      rows += rowHTML("SPD CSTR", "ALT CSTR", w.spd, w.alt, "m", "m");
      rows += rowHTML("MACH/START WPT", "", ".78/---", "STEP ALTS&gt;", "c", "c");
      rows += rowHTML("", "", "", "WIND&gt;", "w", "c");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "OFFSET") {
      title = `<span class="w">OFFSET</span><span class="g">${state.offsetDist || "NONE"}</span>`;
      rows += rowHTML("OFFSET", "", state.offsetDist || "[   ]", "", "c", "w");
      rows += rowHTML("START WPT", "", state.offsetStart || "[     ]", "", "c", "w");
      rows += rowHTML("END WPT", "", state.offsetEnd || "[     ]", "", "c", "w");
      rows += rowHTML("", "", "EX: L05 OR R10", "", "dim", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "F-PLN&gt;", "w", "a");
    } else if (state.page === "STEPALTS") {
      title = `<span class="w">STEP ALTS</span><span class="g">CRZ FL${state.crzFl || "330"}</span>`;
      for (let i = 0; i < 3; i++) {
        const s = state.stepAlts[i];
        rows += rowHTML("ALT / WPT", "DIST / UTC", s ? `FL${s.fl} / ${s.wpt}` : "[   ]/[     ]", s ? "142NM / 0138" : "--- / ----", "c", "g");
      }
      rows += rowHTML("OPT STEP", "", "FL350 AT ROXAS", "", "g", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "WIND") {
      const pKey = state.windPhase.toLowerCase();
      const list = state.winds[pKey];
      title = `<span class="w">${state.windPhase} WIND</span><span class="g">HISTORY</span>`;
      for (let i = 0; i < 4; i++) {
        const w = list[i];
        rows += rowHTML("TRU WIND/ALT", "", w ? `${w.dir}&deg;/${w.spd} / FL${w.fl}` : "[  ]&deg;/[  ]/[   ]", "", "c", "w");
      }
      rows += rowHTML("", "", "EX: 270/45/310", "", "dim", "w");
      rows += rowHTML("", "NEXT", "&lt;RETURN", "PHASE&gt;", "w", "c");
    } else if (state.page === "PROG") {
      const pc = typeof getPerfCalc === "function" ? getPerfCalc() : { optFl: 370, maxFl: 390 };
      const bdStr = state.progBrgWpt ? `${state.progBrg}&deg; / ${state.progDist}` : "142&deg; / 298";
      const toStr = state.progBrgWpt || state.to || "----";
      title = `<span class="w">PROG</span><span class="g">${state.fltNbr || "A320"}</span>`;
      rows += rowHTML("CRZ", "OPT / REC MAX", `FL${state.crzFl || "330"}`, `FL${pc.optFl} / FL${pc.maxFl}`, "c", "g");
      rows += rowHTML("REPORT", "", "", "POSITION&gt;", "w", "w");
      rows += rowHTML("UPDATE AT", "", "[    ]", "", "c", "w");
      rows += rowHTML("BRG / DIST", "TO", bdStr, toStr, "g", "c");
      rows += rowHTML("PREDICTIVE", "GPS", "GPS PRIMARY", "HIGH", "g", "g");
      rows += rowHTML("REQUIRED", "ESTIMATED", "0.30NM", "0.04NM", "c", "g");
    } else {
      origRender();
      return;
    }

    crt.innerHTML = `<div class="title-row">${title}</div>${rows}<div class="scratch-row"><span class="w">${state.scratchpad}</span><span></span></div>`;
  };

  render();
})();
