/* ============================================================================
   A320 ADVANCED F-PLN, LAT REV, VERT REV & PROG EXTENSION (fpln_adv.js)
   - Cyan [    ] NEW DEST (4R) & <ENABLE ALTN (4L) on LAT REV
   - Lateral Offset (OFFSET via 2L on LAT REV)
   - Step Climbs/Descents (STEP ALTS via 4R on VERT REV) & Winds (5R)
   - Live Great-Circle Bearing & Distance on PROG (4R TO)
   - Dynamic F-PLN Total Distance & Destination EFOB Sync
   ============================================================================ */

(function () {
  var advState = {
    offsetDir: "",
    offsetDist: "",
    offsetStart: "",
    offsetEnd: "",
    stepFl: "",
    stepWpt: "",
    climbWind: "260/35/FL250",
    cruiseWind: "275/48/FL330",
    descentWind: "080/18/FL100"
  };

  function getCoreState() {
    if (typeof state !== "undefined") return state;
    if (typeof window !== "undefined" && window.state) return window.state;
    return null;
  }

  function findCoord(ident) {
    if (!ident) return null;
    var key = ident.toUpperCase().trim();
    var db = (typeof DB !== "undefined" ? DB : window.DB) || {};
    if (db.airports && db.airports[key]) return db.airports[key];
    if (db.waypoints && db.waypoints[key]) return db.waypoints[key];
    if (db.navaids && db.navaids[key]) return db.navaids[key];
    if (typeof NAVDATA_REGIONS !== "undefined") {
      for (var r in NAVDATA_REGIONS) {
        var reg = NAVDATA_REGIONS[r];
        if (reg && reg.airports && reg.airports[key]) return reg.airports[key];
        if (reg && reg.waypoints && reg.waypoints[key]) return reg.waypoints[key];
        if (reg && reg.navaids && reg.navaids[key]) return reg.navaids[key];
      }
    }
    return null;
  }

  function calcGreatCircle(lat1, lon1, lat2, lon2) {
    var R = 3440.065;
    var toRad = Math.PI / 180;
    var dLat = (lat2 - lat1) * toRad;
    var dLon = (lon2 - lon1) * toRad;
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var dist = Math.round(R * c);

    var y = Math.sin(dLon) * Math.cos(lat2 * toRad);
    var x =
      Math.cos(lat1 * toRad) * Math.sin(lat2 * toRad) -
      Math.sin(lat1 * toRad) * Math.cos(lat2 * toRad) * Math.cos(dLon);
    var brg = Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);
    return { brg: String(brg).padStart(3, "0"), dist: dist };
  }

  function recomputeRouteTotals(st) {
    if (!st || !st.fpln || st.fpln.length === 0) return;
    var blk = parseFloat(st.blockFuel) || 6.6;
    var remFuel = Math.max(0.5, blk - 0.2);
    var baseMins = 135;

    for (var i = 0; i < st.fpln.length; i++) {
      var w = st.fpln[i];
      if (i === 0) {
        w.dist = 0;
        w.efob = remFuel.toFixed(1);
        w.utc = "0215";
      } else {
        var prev = st.fpln[i - 1];
        var c1 = findCoord(prev.id);
        var c2 = findCoord(w.id);
        if (c1 && c2 && c1.lat !== undefined && c2.lat !== undefined) {
          w.dist = Math.max(8, calcGreatCircle(c1.lat, c1.lon, c2.lat, c2.lon).dist);
        } else if (!w.dist || w.dist <= 0) {
          w.dist = 48;
        }
        var legMin = Math.max(2, Math.round((w.dist / 420) * 60));
        baseMins += legMin;
        remFuel = Math.max(0.4, remFuel - (w.dist / 420) * 2.45);
        w.efob = remFuel.toFixed(1);
        var hh = String(Math.floor(baseMins / 60) % 24).padStart(2, "0");
        var mm = String(baseMins % 60).padStart(2, "0");
        w.utc = hh + mm;
      }
    }
  }

  function installAdvHooks() {
    var st = getCoreState();
    if (!st || typeof window.handleLSK !== "function" || typeof window.renderScreen !== "function") {
      setTimeout(installAdvHooks, 150);
      return;
    }

    var origHandleLSK = window.handleLSK;
    var origRenderScreen = window.renderScreen;

    window.handleLSK = function (side, num) {
      var s = getCoreState();
      if (!s) return origHandleLSK.apply(this, arguments);

      var rawSp = (s.scratchpad || "").trim();

      /* 1. LAT REV: NEW DEST (4R), ENABLE ALTN (4L), OFFSET (2L) */
      if (s.page === "LATREV") {
        if (side === "R" && num === 4) {
          if (!rawSp || rawSp === "CLR") {
            s.msg = "FORMAT ERROR";
            s.scratchpad = "";
            window.renderScreen();
            return;
          }
          var newDest = rawSp.replace("Δ", "").toUpperCase();
          if (newDest.length !== 4) {
            s.msg = "NOT IN DATA BASE";
            s.scratchpad = "";
            window.renderScreen();
            return;
          }
          var cutIdx = Math.max(0, Math.min(s.selectedWptIdx || 0, s.fpln.length - 1));
          s.fpln = s.fpln.slice(0, cutIdx + 1);
          var aptObj = findCoord(newDest);
          var elev = aptObj && aptObj.elev ? String(aptObj.elev) : "50";
          s.fpln.push({
            id: newDest,
            spd: "---",
            alt: elev,
            isApt: true,
            dist: 65,
            efob: "4.5",
            utc: "0255"
          });
          s.to = newDest;
          s.scratchpad = "";
          s.msg = "";
          s.scrollIdx = 0;
          recomputeRouteTotals(s);
          window.setPage("FPLN");
          return;
        }

        if (side === "L" && num === 4) {
          if (!s.altn) {
            s.msg = "NO ALTN DEFINED";
            window.renderScreen();
            return;
          }
          var altnCode = s.altn.toUpperCase();
          var altnObj = findCoord(altnCode);
          s.fpln.push({
            id: altnCode,
            spd: "---",
            alt: altnObj && altnObj.elev ? String(altnObj.elev) : "120",
            isApt: true,
            dist: 85,
            efob: "2.4",
            utc: "0335"
          });
          s.to = altnCode;
          s.scratchpad = "";
          recomputeRouteTotals(s);
          window.setPage("FPLN");
          return;
        }

        if (side === "L" && num === 2) {
          s.scratchpad = "";
          s.page = "OFFSET";
          window.renderScreen();
          return;
        }
      }

      /* 2. OFFSET SUBPAGE */
      if (s.page === "OFFSET") {
        if (side === "L" && num === 6) {
          s.scratchpad = "";
          s.page = "LATREV";
          window.renderScreen();
          return;
        }
        if (side === "L" && num === 1) {
          s.scratchpad = "";
          if (rawSp === "CLR") {
            advState.offsetDir = "";
            advState.offsetDist = "";
          } else if (/^[LR]\d{1,2}$/i.test(rawSp)) {
            advState.offsetDir = rawSp.charAt(0).toUpperCase();
            advState.offsetDist = rawSp.slice(1).padStart(2, "0");
          } else if (rawSp) {
            s.msg = "FORMAT ERROR";
          }
          window.renderScreen();
          return;
        }
        if (side === "L" && num === 2 && rawSp) {
          s.scratchpad = "";
          advState.offsetStart = rawSp.toUpperCase();
          window.renderScreen();
          return;
        }
        if (side === "L" && num === 3 && rawSp) {
          s.scratchpad = "";
          advState.offsetEnd = rawSp.toUpperCase();
          window.renderScreen();
          return;
        }
      }

      /* 3. VERT REV: STEP ALTS (4R) & WIND (5R) */
      if (s.page === "VERTREV") {
        if (side === "R" && num === 4) {
          s.scratchpad = "";
          s.page = "STEPALTS";
          window.renderScreen();
          return;
        }
        if (side === "R" && num === 5) {
          s.scratchpad = "";
          s.page = "WINDPAGE";
          window.renderScreen();
          return;
        }
      }

      /* 4. STEP ALTS SUBPAGE */
      if (s.page === "STEPALTS") {
        if (side === "L" && num === 6) {
          s.scratchpad = "";
          s.page = "VERTREV";
          window.renderScreen();
          return;
        }
        if (side === "L" && num === 1 && rawSp) {
          s.scratchpad = "";
          if (rawSp === "CLR") {
            advState.stepFl = "";
            advState.stepWpt = "";
          } else if (rawSp.indexOf("/") > -1) {
            var parts = rawSp.split("/");
            advState.stepFl = parts[0].replace(/^FL/i, "").toUpperCase();
            advState.stepWpt = parts[1].toUpperCase();
            s.crzFl = advState.stepFl;
          } else {
            s.msg = "FORMAT ERROR";
          }
          window.renderScreen();
          return;
        }
      }

      /* 5. WIND SUBPAGE */
      if (s.page === "WINDPAGE") {
        if (side === "L" && num === 6) {
          s.scratchpad = "";
          s.page = "VERTREV";
          window.renderScreen();
          return;
        }
        if (side === "L" && num === 1 && rawSp) {
          s.scratchpad = "";
          advState.climbWind = rawSp.toUpperCase();
          window.renderScreen();
          return;
        }
        if (side === "L" && num === 2 && rawSp) {
          s.scratchpad = "";
          advState.cruiseWind = rawSp.toUpperCase();
          window.renderScreen();
          return;
        }
        if (side === "L" && num === 3 && rawSp) {
          s.scratchpad = "";
          advState.descentWind = rawSp.toUpperCase();
          window.renderScreen();
          return;
        }
      }

      /* 6. PROG: LIVE BEARING / DISTANCE ON 4R */
      if (s.page === "PROG" && side === "R" && num === 4 && rawSp) {
        s.scratchpad = "";
        var targetId = rawSp.toUpperCase();
        var origApt = findCoord(s.from || "RPLL");
        var destFix = findCoord(targetId);
        s.prog.toWpt = targetId;
        if (origApt && destFix && origApt.lat !== undefined && destFix.lat !== undefined) {
          var gc = calcGreatCircle(origApt.lat, origApt.lon, destFix.lat, destFix.lon);
          s.prog.brgDist = gc.brg + "°/" + gc.dist;
        } else {
          s.prog.brgDist = "145°/128";
        }
        window.renderScreen();
        return;
      }

      return origHandleLSK.apply(this, arguments);
    };

    window.renderScreen = function () {
      var s = getCoreState();
      var scr = document.getElementById("crtScreen");

      if (s && s.page === "OFFSET" && scr) {
        scr.innerHTML = "";
        var offVal = advState.offsetDir ? advState.offsetDir + advState.offsetDist : "[   ]";
        var rows = [
          ["<span class='w'>OFFSET</span>", "", "mcdu-title"],
          ["<span class='lbl'>OFFSET</span>", "", "mcdu-lbl"],
          ["<span class='c'>" + offVal + "</span>", ""],
          ["<span class='lbl'>START WPT</span>", "", "mcdu-lbl"],
          ["<span class='c'>" + (advState.offsetStart || "[     ]") + "</span>", ""],
          ["<span class='lbl'>END WPT</span>", "", "mcdu-lbl"],
          ["<span class='c'>" + (advState.offsetEnd || "[     ]") + "</span>", ""],
          ["", "", "mcdu-lbl"],
          ["", ""],
          ["", "", "mcdu-lbl"],
          ["", ""],
          ["", "", "mcdu-lbl"],
          ["<span class='w'><RETURN</span>", ""],
          [s.msg ? "<span class='a'>" + s.msg + "</span>" : "<span class='w'>" + (s.scratchpad || "&nbsp;") + "</span>", "", "mcdu-scratchpad"]
        ];
        rows.forEach(function (r) {
          var d = document.createElement("div");
          d.className = r[2] || "mcdu-row";
          d.innerHTML = "<span>" + (r[0] || "&nbsp;") + "</span>" + (r[1] ? "<span>" + r[1] + "</span>" : "");
          scr.appendChild(d);
        });
        return;
      }

      if (s && s.page === "STEPALTS" && scr) {
        scr.innerHTML = "";
        var stepStr = advState.stepFl ? "FL" + advState.stepFl + "/" + advState.stepWpt : "[   ]/[     ]";
        var sRows = [
          ["<span class='w'>STEP ALTS</span>", "<span class='g'>CRZ FL" + (s.crzFl || "330") + "</span>", "mcdu-title"],
          ["<span class='lbl'>ALT/WPT</span>", "<span class='lbl'>DIST/TIME</span>", "mcdu-lbl"],
          ["<span class='c'>" + stepStr + "</span>", "<span class='g'>" + (advState.stepFl ? "142/0242" : "----/----") + "</span>"],
          ["<span class='lbl'>STEP SAVING</span>", "", "mcdu-lbl"],
          ["<span class='g'>" + (advState.stepFl ? "+0.2T" : "---") + "</span>", ""],
          ["", "", "mcdu-lbl"],
          ["", ""],
          ["", "", "mcdu-lbl"],
          ["", ""],
          ["", "", "mcdu-lbl"],
          ["", ""],
          ["", "", "mcdu-lbl"],
          ["<span class='w'><RETURN</span>", ""],
          [s.msg ? "<span class='a'>" + s.msg + "</span>" : "<span class='w'>" + (s.scratchpad || "&nbsp;") + "</span>", "", "mcdu-scratchpad"]
        ];
        sRows.forEach(function (r) {
          var d = document.createElement("div");
          d.className = r[2] || "mcdu-row";
          d.innerHTML = "<span>" + (r[0] || "&nbsp;") + "</span>" + (r[1] ? "<span>" + r[1] + "</span>" : "");
          scr.appendChild(d);
        });
        return;
      }

      if (s && s.page === "WINDPAGE" && scr) {
        scr.innerHTML = "";
        var wRows = [
          ["<span class='w'>WIND</span>", "", "mcdu-title"],
          ["<span class='lbl'>CLB WIND</span>", "", "mcdu-lbl"],
          ["<span class='c'>" + advState.climbWind + "</span>", ""],
          ["<span class='lbl'>CRZ WIND</span>", "", "mcdu-lbl"],
          ["<span class='c'>" + advState.cruiseWind + "</span>", ""],
          ["<span class='lbl'>DES WIND</span>", "", "mcdu-lbl"],
          ["<span class='c'>" + advState.descentWind + "</span>", ""],
          ["", "", "mcdu-lbl"],
          ["", ""],
          ["", "", "mcdu-lbl"],
          ["", ""],
          ["", "", "mcdu-lbl"],
          ["<span class='w'><RETURN</span>", ""],
          [s.msg ? "<span class='a'>" + s.msg + "</span>" : "<span class='w'>" + (s.scratchpad || "&nbsp;") + "</span>", "", "mcdu-scratchpad"]
        ];
        wRows.forEach(function (r) {
          var d = document.createElement("div");
          d.className = r[2] || "mcdu-row";
          d.innerHTML = "<span>" + (r[0] || "&nbsp;") + "</span>" + (r[1] ? "<span>" + r[1] + "</span>" : "");
          scr.appendChild(d);
        });
        return;
      }

      origRenderScreen.apply(this, arguments);

      /* Post-process LAT REV screen so NEW DEST displays cyan [    ] */
      if (s && s.page === "LATREV" && scr) {
        var rowDivs = scr.querySelectorAll("div");
        for (var i = 0; i < rowDivs.length; i++) {
          var txt = rowDivs[i].textContent || "";
          if (txt.indexOf("NEW DEST") > -1) {
            if (i > 0) {
              rowDivs[i - 1].innerHTML =
                "<span>" + (s.altn ? "&nbsp;" : "&nbsp;") + "</span>" +
                "<span class='lbl'>NEW DEST</span>";
            }
            var leftHtml = s.altn
              ? "<span class='c'><ENABLE ALTN</span>"
              : "<span class='w'><ENABLE ALTN</span>";
            rowDivs[i].innerHTML =
              leftHtml + "<span class='c'>[ &nbsp;&nbsp;&nbsp;&nbsp; ]</span>";
          }
          if (txt.indexOf("OFFSET") > -1) {
            rowDivs[i].innerHTML =
              "<span class='c'><OFFSET</span><span class='w'>LL XING/INCR/NO></span>";
          }
        }
      }

      /* Post-process FPLN bottom DEST line with total distance */
      if (s && s.page === "FPLN" && scr && s.fpln && s.fpln.length > 0) {
        var totalDist = 0;
        for (var k = 1; k < s.fpln.length; k++) {
          totalDist += s.fpln[k].dist || 0;
        }
        var fRows = scr.querySelectorAll("div");
        if (fRows.length >= 2) {
          var destRow = fRows[fRows.length - 2];
          var destW = s.fpln[s.fpln.length - 1];
          if (destRow && destW) {
            destRow.innerHTML =
              "<span class='w'>" + (s.to || destW.id) + " &nbsp;&nbsp;" + (destW.utc || "----") + "</span>" +
              "<span class='g'>" + totalDist + " &nbsp;" + (destW.efob || "--.-") + "</span>";
          }
        }
      }
    };

    window.renderScreen();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installAdvHooks);
  } else {
    installAdvHooks();
  }
})();
