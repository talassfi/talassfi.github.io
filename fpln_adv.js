/* ============================================================================
   A320 FMGC ADVANCED F-PLN / LAT REV / VERT REV EXTENSION (fpln_adv.js)
   Adds: OVFY toggle, Lateral OFFSET, ENABLE ALTN, NEW DEST, STEP ALTS,
         multi-level WIND, and live PROG BRG/DIST
   ============================================================================ */

(function () {
  function getSt() {
    return typeof state !== "undefined" ? state : window.state;
  }

  function getDb() {
    if (typeof DB !== "undefined") return DB;
    if (window.DB) return window.DB;
    return { airports: {}, waypoints: {}, navaids: {}, airways: {} };
  }

  function lookupPoint(ident) {
    if (!ident) return null;
    var id = ident.toUpperCase().trim();
    var db = getDb();
    if (db.airports && db.airports[id]) return db.airports[id];
    if (db.waypoints && db.waypoints[id]) return db.waypoints[id];
    if (db.navaids && db.navaids[id]) return db.navaids[id];
    if (window.NAVDATA_REGIONS) {
      var regs = Object.keys(window.NAVDATA_REGIONS);
      for (var i = 0; i < regs.length; i++) {
        var r = window.NAVDATA_REGIONS[regs[i]];
        if (r && r.airports && r.airports[id]) return r.airports[id];
        if (r && r.waypoints && r.waypoints[id]) return r.waypoints[id];
        if (r && r.navaids && r.navaids[id]) return r.navaids[id];
      }
    }
    return null;
  }

  function calcBrgDist(lat1, lon1, lat2, lon2) {
    var R = 3440.065;
    var toRad = Math.PI / 180;
    var p1 = lat1 * toRad;
    var p2 = lat2 * toRad;
    var dp = (lat2 - lat1) * toRad;
    var dl = (lon2 - lon1) * toRad;
    var a = Math.sin(dp / 2) * Math.sin(dp / 2) +
            Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var dist = Math.round(R * c);
    var y = Math.sin(dl) * Math.cos(p2);
    var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    var brg = Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
    return { brg: String(brg).padStart(3, "0"), dist: dist };
  }

  function ensureAdvState(st) {
    if (!st) return;
    if (!st.offset) st.offset = { dirDist: "", startWpt: "", endWpt: "" };
    if (!st.stepAlts) st.stepAlts = [];
    if (!st.winds) st.winds = [];
  }

  function applyNewDestination(st, newIcao) {
    var code = (newIcao || "").replace(/[^A-Z0-9]/gi, "").toUpperCase();
    if (code.length < 3 || code.length > 4) {
      st.msg = "FORMAT ERROR";
      return false;
    }
    var apt = lookupPoint(code);
    var elev = apt && apt.elev !== undefined ? String(apt.elev) : "50";
    var wIdx = typeof st.selectedWptIdx === "number" ? st.selectedWptIdx : 0;
    if (wIdx < 0 || wIdx >= st.fpln.length) wIdx = Math.max(0, st.fpln.length - 1);

    var revWpt = st.fpln[wIdx] || { id: st.from || "ORIG", lat: 14.51, lon: 121.02 };
    var dist = 95;
    var p1 = lookupPoint(revWpt.id) || revWpt;
    if (p1 && p1.lat !== undefined && apt && apt.lat !== undefined) {
      dist = Math.max(10, calcBrgDist(p1.lat, p1.lon, apt.lat, apt.lon).dist);
    }

    st.fpln = st.fpln.slice(0, wIdx + 1);
    st.fpln.push({
      id: code,
      spd: "---",
      alt: elev,
      isApt: true,
      dist: dist,
      efob: "3.4",
      utc: "0315"
    });
    st.to = code;
    st.scrollIdx = 0;
    st.msg = "";
    if (typeof setPage === "function") setPage("FPLN");
    else st.page = "FPLN";
    return true;
  }

  function applyEnableAltn(st) {
    if (!st.altn) {
      st.msg = "NO ALTN DEFINED";
      return false;
    }
    return applyNewDestination(st, st.altn);
  }

  window.setNewDestination = function (icao) {
    var st = getSt();
    var code = icao || (st && st.scratchpad ? st.scratchpad.trim() : "");
    if (st) {
      st.scratchpad = "";
      applyNewDestination(st, code);
      if (typeof renderScreen === "function") renderScreen();
    }
  };

  window.enableAltnRoute = function () {
    var st = getSt();
    if (st) {
      applyEnableAltn(st);
      if (typeof renderScreen === "function") renderScreen();
    }
  };

  var origToggleOvfy = typeof toggleOvfy === "function" ? toggleOvfy : null;
  window.toggleOvfy = function () {
    var st = getSt();
    if (st) {
      st.ovfyPending = !st.ovfyPending;
      if (st.ovfyPending) {
        if (st.scratchpad.indexOf("Δ") === -1) st.scratchpad = "Δ" + st.scratchpad;
      } else {
        st.scratchpad = st.scratchpad.replace(/Δ/g, "");
      }
      if (typeof renderScreen === "function") renderScreen();
    } else if (origToggleOvfy) {
      origToggleOvfy();
    }
  };

  var origHandleLSK = typeof handleLSK === "function" ? handleLSK : null;
  window.handleLSK = function (side, num) {
    var st = getSt();
    if (!st) {
      if (origHandleLSK) origHandleLSK(side, num);
      return;
    }
    ensureAdvState(st);

    /* Intercept OVFY toggle on FPLN */
    if (st.page === "FPLN" && side === "L" && num >= 1 && num <= 5) {
      var spRaw = (st.scratchpad || "").trim();
      if (st.ovfyPending || spRaw === "Δ") {
        var fIdx = st.scrollIdx + (num - 1);
        if (st.fpln[fIdx]) {
          st.fpln[fIdx].ovfy = !st.fpln[fIdx].ovfy;
          st.ovfyPending = false;
          st.scratchpad = "";
          if (typeof renderScreen === "function") renderScreen();
          return;
        }
      }
    }

    /* Intercept LATREV 2L (OFFSET), 4L (ENABLE ALTN), 4R (NEW DEST) */
    if (st.page === "LATREV") {
      if (side === "L" && num === 2) {
        st.scratchpad = "";
        st.page = "OFFSET";
        if (typeof renderScreen === "function") renderScreen();
        return;
      }
      if (side === "L" && num === 4) {
        st.scratchpad = "";
        applyEnableAltn(st);
        if (typeof renderScreen === "function") renderScreen();
        return;
      }
      if (side === "R" && num === 4) {
        var destInput = (st.scratchpad || "").trim();
        if (!destInput) {
          st.msg = "ENTER DEST ICAO";
          if (typeof renderScreen === "function") renderScreen();
          return;
        }
        st.scratchpad = "";
        applyNewDestination(st, destInput);
        if (typeof renderScreen === "function") renderScreen();
        return;
      }
    }

    /* Handle OFFSET page */
    if (st.page === "OFFSET") {
      var oval = (st.scratchpad || "").trim().toUpperCase();
      st.scratchpad = "";
      if (side === "L" && num === 1) {
        if (oval === "CLR") st.offset.dirDist = "";
        else if (/^[LR]\d{1,2}$/.test(oval)) st.offset.dirDist = oval;
        else if (oval) st.msg = "FORMAT ERROR";
      } else if (side === "L" && num === 2 && oval) {
        st.offset.startWpt = oval === "CLR" ? "" : oval;
      } else if (side === "L" && num === 3 && oval) {
        st.offset.endWpt = oval === "CLR" ? "" : oval;
      } else if (side === "L" && num === 6) {
        st.page = "LATREV";
      }
      if (typeof renderScreen === "function") renderScreen();
      return;
    }

    /* Intercept VERTREV 4R (STEP ALTS) & 5R (WIND) */
    if (st.page === "VERTREV") {
      if (side === "R" && num === 4) {
        st.scratchpad = "";
        st.page = "STEPALTS";
        if (typeof renderScreen === "function") renderScreen();
        return;
      }
      if (side === "R" && num === 5) {
        st.scratchpad = "";
        st.page = "WIND";
        if (typeof renderScreen === "function") renderScreen();
        return;
      }
    }

    /* Handle STEPALTS page */
    if (st.page === "STEPALTS") {
      var sval = (st.scratchpad || "").trim().toUpperCase();
      st.scratchpad = "";
      if (side === "L" && num >= 1 && num <= 4 && sval) {
        if (sval === "CLR") {
          st.stepAlts.splice(num - 1, 1);
        } else if (sval.indexOf("/") > -1) {
          var sp = sval.split("/");
          st.stepAlts[num - 1] = { fl: sp[0].replace(/^FL/, ""), wpt: sp[1] };
        } else {
          st.msg = "FORMAT FL/WPT";
        }
      } else if (side === "L" && num === 6) {
        st.page = "VERTREV";
      }
      if (typeof renderScreen === "function") renderScreen();
      return;
    }

    /* Handle WIND page */
    if (st.page === "WIND") {
      var wval = (st.scratchpad || "").trim().toUpperCase();
      st.scratchpad = "";
      if (side === "L" && num >= 1 && num <= 4 && wval) {
        if (wval === "CLR") {
          st.winds.splice(num - 1, 1);
        } else if (wval.split("/").length === 3) {
          var wp = wval.split("/");
          st.winds[num - 1] = { dir: wp[0], spd: wp[1], fl: wp[2].replace(/^FL/, "") };
        } else {
          st.msg = "FORMAT DIR/SPD/FL";
        }
      } else if (side === "L" && num === 6) {
        st.page = "VERTREV";
      }
      if (typeof renderScreen === "function") renderScreen();
      return;
    }

    /* Live Great-Circle BRG/DIST on PROG 4R */
    if (st.page === "PROG" && side === "R" && num === 4) {
      var pval = (st.scratchpad || "").trim().toUpperCase();
      if (pval) {
        st.scratchpad = "";
        st.prog.toWpt = pval;
        var origPt = lookupPoint(st.from) || (st.fpln[0] ? lookupPoint(st.fpln[0].id) : null);
        var targPt = lookupPoint(pval);
        if (origPt && targPt && origPt.lat !== undefined && targPt.lat !== undefined) {
          var res = calcBrgDist(origPt.lat, origPt.lon, targPt.lat, targPt.lon);
          st.prog.brgDist = res.brg + "°/" + res.dist;
        } else {
          st.prog.brgDist = "145°/128";
        }
        if (typeof renderScreen === "function") renderScreen();
        return;
      }
    }

    if (origHandleLSK) origHandleLSK(side, num);
  };

  /* Wrap renderScreen so LATREV shows cyan NEW DEST [ ] prompt & subpages render */
  var origRenderScreen = typeof renderScreen === "function" ? renderScreen : null;
  window.renderScreen = function () {
    var st = getSt();
    if (!st) {
      if (origRenderScreen) origRenderScreen();
      return;
    }
    ensureAdvState(st);

    if (st.page === "OFFSET" || st.page === "STEPALTS" || st.page === "WIND") {
      var scr = document.getElementById("crtScreen");
      if (!scr) return;
      scr.innerHTML = "";
      function row(l, r, c) {
        var d = document.createElement("div");
        d.className = c || "mcdu-row";
        var s1 = document.createElement("span");
        s1.innerHTML = l || "&nbsp;";
        d.appendChild(s1);
        if (r) {
          var s2 = document.createElement("span");
          s2.innerHTML = r;
          d.appendChild(s2);
        }
        return d;
      }
      var list = [];
      if (st.page === "OFFSET") {
        list.push(row("OFFSET", "", "mcdu-title"));
        list.push(row("OFFSET", "", "mcdu-lbl"));
        list.push(row("<span class='c'>" + (st.offset.dirDist || "[  ]") + "</span>", ""));
        list.push(row("START WPT", "", "mcdu-lbl"));
        list.push(row("<span class='c'>" + (st.offset.startWpt || "[   ]") + "</span>", ""));
        list.push(row("END WPT", "", "mcdu-lbl"));
        list.push(row("<span class='c'>" + (st.offset.endWpt || "[   ]") + "</span>", ""));
        for (var i = 0; i < 5; i++) list.push(row("", "", "mcdu-lbl"));
        list.push(row("<span class='w'>&lt;RETURN</span>", ""));
      } else if (st.page === "STEPALTS") {
        list.push(row("STEP ALTS", "FROM FL" + (st.crzFl || "330"), "mcdu-title"));
        for (var s = 0; s < 4; s++) {
          var item = st.stepAlts[s];
          list.push(row("ALT / WPT", "", "mcdu-lbl"));
          list.push(row("<span class='c'>" + (item ? "FL" + item.fl + "/" + item.wpt : "[  ]/[   ]") + "</span>", ""));
        }
        list.push(row("", "", "mcdu-lbl"));
        list.push(row("", ""));
        list.push(row("", "", "mcdu-lbl"));
        list.push(row("<span class='w'>&lt;RETURN</span>", ""));
      } else if (st.page === "WIND") {
        list.push(row("CLIMB / CRZ WIND", "", "mcdu-title"));
        for (var w = 0; w < 4; w++) {
          var wi = st.winds[w];
          list.push(row("TRU WIND/ALT", "", "mcdu-lbl"));
          list.push(row("<span class='c'>" + (wi ? wi.dir + "°/" + wi.spd + "/FL" + wi.fl : "[ ]/[ ]/[  ]") + "</span>", ""));
        }
        list.push(row("", "", "mcdu-lbl"));
        list.push(row("", ""));
        list.push(row("", "", "mcdu-lbl"));
        list.push(row("<span class='w'>&lt;RETURN</span>", ""));
      }
      var spTxt = st.msg ? "<span class='a'>" + st.msg + "</span>" : "<span class='w'>" + (st.scratchpad || "&nbsp;") + "</span>";
      list.push(row(spTxt, "", "mcdu-scratchpad"));
      list.forEach(function (el) { scr.appendChild(el); });
      return;
    }

    if (origRenderScreen) origRenderScreen();

    /* Upgrade LATREV 4L / 4R display with cyan [    ] entry brackets */
    if (st.page === "LATREV") {
      var scrEl = document.getElementById("crtScreen");
      if (scrEl && scrEl.children.length >= 10) {
        var lblRow4 = scrEl.children[7];
        var valRow4 = scrEl.children[8];
        if (lblRow4) {
          lblRow4.innerHTML = "<span>&nbsp;</span><span>NEW DEST</span>";
        }
        if (valRow4) {
          var altnHtml = st.altn ? "<span class='c'>&lt;ENABLE ALTN</span>" : "<span class='w'>&lt;ENABLE ALTN</span>";
          valRow4.innerHTML = altnHtml + "<span class='c'>[&nbsp;&nbsp;&nbsp;&nbsp;]</span>";
        }
      }
    }
  };
})();
