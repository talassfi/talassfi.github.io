/* ============================================================================
   A320 FMGC CORE ENGINE (fmgc.js)
   Full 4-Phase Interactive PERF, F-PLN, INIT A/B, RAD NAV, PROG, DIR TO,
   AIRWAYS, FIX INFO, HOLD & Demo Route (TAL888)
   ============================================================================ */

var state = {
  page: "FPLN",
  subPage: 0,
  scratchpad: "",
  msg: "",
  ovfyPending: false,
  brtLevel: 1.0,
  from: "",
  to: "",
  altn: "",
  coRte: "",
  fltNbr: "",
  crzFl: "",
  crzTemp: "-54",
  tropo: "36090",
  ci: "",
  zfw: "",
  zfwcg: "",
  blockFuel: "",
  tow: "",
  lw: "",
  fpln: [],
  scrollIdx: 0,
  selectedWptIdx: 0,
  perf: {
    v1: "",
    vr: "",
    v2: "",
    transAlt: "11000",
    thrRedAcc: "1575/3075",
    engOutAcc: "1575",
    flapsThs: "",
    flexTemp: "",
    clbMode: "ECON",
    clbSelSpd: "",
    clbPredTo: "FL330",
    crzMode: "ECON",
    crzSelSpd: "",
    apprQnh: "1013",
    apprTemp: "28",
    apprWind: "000/00",
    apprTransAlt: "11000",
    ldgConf: "FULL",
    mda: "",
    dh: ""
  },
  radnav: {
    vor1: "",
    crs1: "",
    ils: "",
    ilsCrs: "",
    adf1: "",
    vor2: "",
    crs2: "",
    adf2: ""
  },
  prog: {
    optFl: "FL370",
    recMax: "FL398",
    toWpt: "",
    brgDist: "---/----"
  },
  fixInfo: {
    refFix: "",
    rad1: "",
    rad2: "",
    abm: false
  },
  hold: {
    wpt: "",
    inbCrs: "240",
    turn: "R",
    timeDist: "1.0/---"
  }
};

function loadDemoRoute() {
  state.from = "RPLL";
  state.to = "RPVM";
  state.altn = "RPMD";
  state.coRte = "RPLLRPVM01";
  state.fltNbr = "TAL888";
  state.crzFl = "330";
  state.crzTemp = "-52";
  state.ci = "25";
  state.zfw = "58.4";
  state.zfwcg = "27.5";
  state.blockFuel = "6.8";
  state.tow = "65.0";
  state.lw = "62.1";

  state.perf.v1 = "142";
  state.perf.vr = "145";
  state.perf.v2 = "148";
  state.perf.flapsThs = "1/UP0.4";
  state.perf.flexTemp = "62";
  state.perf.clbPredTo = "FL330";
  state.perf.apprQnh = "1011";
  state.perf.apprTemp = "29";
  state.perf.apprWind = "060/10";
  state.perf.mda = "230";

  state.radnav.vor1 = "MIA";
  state.radnav.crs1 = "242";
  state.radnav.ils = "IML";
  state.radnav.ilsCrs = "242";
  state.radnav.vor2 = "MCT";
  state.radnav.crs2 = "042";

  state.fpln = [
    { id: "RPLL", spd: "---", alt: "75", isApt: true, dist: 0, efob: "6.6", utc: "0215" },
    { id: "OLIVA", spd: "250", alt: "FL120", dist: 42, efob: "6.1", utc: "0224" },
    { id: "LUBAN", spd: "290", alt: "FL330", dist: 58, efob: "5.6", utc: "0233" },
    { id: "ROXAS", spd: "290", alt: "FL330", dist: 118, efob: "4.7", utc: "0250" },
    { id: "MCT", spd: "250", alt: "9000", dist: 94, efob: "4.1", utc: "0306" },
    { id: "RPVM", spd: "---", alt: "31", isApt: true, dist: 16, efob: "3.9", utc: "0311" }
  ];

  state.scrollIdx = 0;
  state.subPage = 0;
  state.msg = "";
  setPage("FPLN");
}

function appendChar(ch) {
  if (state.msg) {
    state.msg = "";
  }
  if (state.scratchpad.length < 22) {
    state.scratchpad += ch;
  }
  renderScreen();
}

function handleClear() {
  if (state.msg) {
    state.msg = "";
    renderScreen();
    return;
  }
  if (state.scratchpad.length > 0) {
    state.scratchpad = state.scratchpad.slice(0, -1);
  } else {
    state.scratchpad = "CLR";
  }
  renderScreen();
}

function consumeScratchpad() {
  var val = state.scratchpad.trim();
  state.scratchpad = "";
  return val;
}

function setMsg(text) {
  state.msg = text;
}

function toggleOvfy() {
  if (state.scratchpad.indexOf("\u0394") === -1) {
    state.scratchpad = "\u0394" + state.scratchpad;
  } else {
    state.scratchpad = state.scratchpad.replace("\u0394", "");
  }
  renderScreen();
}

function adjustBrt(delta) {
  state.brtLevel = Math.max(0.35, Math.min(1.0, state.brtLevel + delta));
  var scr = document.getElementById("crtScreen");
  if (scr) {
    scr.style.filter = "brightness(" + state.brtLevel.toFixed(2) + ")";
  }
}

function setPage(pageName) {
  state.page = pageName;
  state.subPage = 0;
  state.scrollIdx = 0;
  renderScreen();
}

function handleSlew(dir) {
  if (dir === "LEFT" || dir === "RIGHT") {
    var step = dir === "RIGHT" ? 1 : -1;
    if (state.page === "PERF") {
      state.subPage = (state.subPage + step + 4) % 4;
    } else if (state.page === "INIT") {
      state.subPage = (state.subPage + step + 2) % 2;
    } else if (state.page === "DATA") {
      state.subPage = (state.subPage + step + 2) % 2;
    }
  } else if (dir === "UP" || dir === "DOWN") {
    if (state.page === "FPLN" && state.fpln.length > 5) {
      if (dir === "DOWN" && state.scrollIdx < state.fpln.length - 5) {
        state.scrollIdx++;
      } else if (dir === "UP" && state.scrollIdx > 0) {
        state.scrollIdx--;
      }
    }
  }
  renderScreen();
}

function calcRetractionSpeeds() {
  var tow = parseFloat(state.tow) || 64.0;
  var fSpd = Math.round(138 + (tow - 60) * 1.1);
  var sSpd = Math.round(178 + (tow - 60) * 1.4);
  var gdSpd = Math.round(202 + (tow - 60) * 1.5);
  return { f: fSpd, s: sSpd, gd: gdSpd };
}

function calcApproachSpeeds() {
  var lw = parseFloat(state.lw) || 61.0;
  var baseVls = state.perf.ldgConf === "FULL" ? 127 : 133;
  var vls = Math.round(baseVls + (lw - 60) * 1.15);
  var windParts = (state.perf.apprWind || "000/00").split("/");
  var windSpd = parseInt(windParts[1], 10) || 0;
  var windCorr = Math.max(5, Math.min(15, Math.round(windSpd / 3)));
  var vapp = vls + windCorr;
  return { vls: vls, vapp: vapp };
}

function handleLSK(side, num) {
  var val = consumeScratchpad();

  if (state.page === "INIT") {
    handleInitLSK(side, num, val);
  } else if (state.page === "FPLN") {
    handleFplnLSK(side, num, val);
  } else if (state.page === "PERF") {
    handlePerfLSK(side, num, val);
  } else if (state.page === "RADNAV") {
    handleRadNavLSK(side, num, val);
  } else if (state.page === "PROG") {
    handleProgLSK(side, num, val);
  } else if (state.page === "DIR") {
    handleDirLSK(side, num, val);
  } else if (state.page === "DATA") {
    handleDataLSK(side, num, val);
  } else if (state.page === "ACSTATUS") {
    if (side === "L" && num === 6) setPage("DATA");
  } else if (state.page === "LATREV") {
    handleLatRevLSK(side, num, val);
  } else if (state.page === "VERTREV") {
    handleVertRevLSK(side, num, val);
  } else if (state.page === "FIXINFO") {
    handleFixInfoLSK(side, num, val);
  } else if (state.page === "HOLD") {
    handleHoldLSK(side, num, val);
  }

  renderScreen();
}

function handleInitLSK(side, num, val) {
  if (state.subPage === 0) {
    if (side === "L" && num === 1 && val) {
      state.coRte = val;
    } else if (side === "R" && num === 1 && val && val.indexOf("/") > -1) {
      var pts = val.split("/");
      state.from = pts[0].toUpperCase();
      state.to = pts[1].toUpperCase();
      state.fpln = [
        { id: state.from, spd: "---", alt: "75", isApt: true, dist: 0, efob: "6.5", utc: "0200" },
        { id: state.to, spd: "---", alt: "31", isApt: true, dist: 310, efob: "4.1", utc: "0305" }
      ];
    } else if (side === "L" && num === 2 && val) {
      state.altn = val.toUpperCase();
    } else if (side === "L" && num === 3 && val) {
      state.fltNbr = val.toUpperCase();
    } else if (side === "R" && num === 3) {
      setMsg("IRS ALIGNED");
    } else if (side === "L" && num === 5 && val) {
      state.ci = val;
    } else if (side === "L" && num === 6 && val) {
      var fl = val.replace(/^FL/i, "");
      state.crzFl = fl;
      state.perf.clbPredTo = "FL" + fl;
    }
  } else {
    if (side === "R" && num === 1 && val && val.indexOf("/") > -1) {
      var z = val.split("/");
      state.zfw = z[0];
      state.zfwcg = z[1];
    } else if (side === "R" && num === 2 && val) {
      state.blockFuel = val;
      var zfwNum = parseFloat(state.zfw) || 58.0;
      var blkNum = parseFloat(val) || 6.5;
      state.tow = (zfwNum + blkNum - 0.2).toFixed(1);
      state.lw = (parseFloat(state.tow) - 2.6).toFixed(1);
    }
  }
}

function handleFplnLSK(side, num, val) {
  if (num === 6) {
    if (side === "L") setPage("INIT");
    if (side === "R") setPage("PERF");
    return;
  }
  var idx = state.scrollIdx + (num - 1);
  if (idx >= state.fpln.length) return;

  if (side === "L") {
    if (val === "CLR") {
      if (!state.fpln[idx].isApt) {
        state.fpln.splice(idx, 1);
      }
      return;
    }
    if (val) {
      var newId = val.replace("\u0394", "").toUpperCase();
      var hasOvfy = val.indexOf("\u0394") > -1;
      state.fpln.splice(idx + 1, 0, {
        id: newId,
        spd: "280",
        alt: "FL" + (state.crzFl || "310"),
        ovfy: hasOvfy,
        dist: 45,
        efob: "5.2",
        utc: "0240"
      });
    } else {
      state.selectedWptIdx = idx;
      setPage("LATREV");
    }
  } else if (side === "R") {
    if (val && val.indexOf("/") > -1) {
      var sa = val.split("/");
      if (sa[0]) state.fpln[idx].spd = sa[0];
      if (sa[1]) state.fpln[idx].alt = sa[1].toUpperCase();
    } else if (val) {
      if (val.indexOf("FL") === 0 || parseInt(val, 10) > 400) {
        state.fpln[idx].alt = val.toUpperCase();
      } else {
        state.fpln[idx].spd = val;
      }
    } else {
      state.selectedWptIdx = idx;
      setPage("VERTREV");
    }
  }
}

function handlePerfLSK(side, num, val) {
  if (num === 6) {
    if (side === "L" && state.subPage > 0) {
      state.subPage--;
    } else if (side === "R") {
      state.subPage = (state.subPage + 1) % 4;
    }
    return;
  }

  if (state.subPage === 0) {
    if (side === "L" && num === 1 && val) state.perf.v1 = val;
    if (side === "L" && num === 2 && val) state.perf.vr = val;
    if (side === "L" && num === 3 && val) state.perf.v2 = val;
    if (side === "L" && num === 4 && val) state.perf.transAlt = val;
    if (side === "L" && num === 5 && val) state.perf.thrRedAcc = val;
    if (side === "R" && num === 3 && val) state.perf.flapsThs = val.toUpperCase();
    if (side === "R" && num === 4 && val) state.perf.flexTemp = val;
    if (side === "R" && num === 5 && val) state.perf.engOutAcc = val;
  } else if (state.subPage === 1) {
    if (side === "L" && num === 2) {
      if (val === "CLR") {
        state.perf.clbSelSpd = "";
        state.perf.clbMode = "ECON";
      } else if (val) {
        state.perf.clbSelSpd = val;
        state.perf.clbMode = "SELECTED";
      }
    }
    if (side === "R" && num === 3 && val) {
      state.perf.clbPredTo = val.indexOf("FL") === 0 ? val : "FL" + val;
    }
  } else if (state.subPage === 2) {
    if (side === "L" && num === 2) {
      if (val === "CLR") {
        state.perf.crzSelSpd = "";
        state.perf.crzMode = "ECON";
      } else if (val) {
        state.perf.crzSelSpd = val;
        state.perf.crzMode = "SELECTED";
      }
    }
  } else if (state.subPage === 3) {
    if (side === "L" && num === 1 && val) state.perf.apprQnh = val;
    if (side === "L" && num === 2 && val) state.perf.apprTemp = val;
    if (side === "L" && num === 3 && val) state.perf.apprWind = val;
    if (side === "L" && num === 4 && val) state.perf.apprTransAlt = val;
    if (side === "L" && num === 5) {
      state.perf.ldgConf = state.perf.ldgConf === "FULL" ? "CONF 3" : "FULL";
    }
    if (side === "R" && num === 2 && val) state.perf.mda = val;
    if (side === "R" && num === 3 && val) state.perf.dh = val;
  }
}

function handleRadNavLSK(side, num, val) {
  if (side === "L" && num === 1 && val) state.radnav.vor1 = val.toUpperCase();
  if (side === "L" && num === 2 && val) state.radnav.crs1 = val;
  if (side === "L" && num === 3 && val) state.radnav.ils = val.toUpperCase();
  if (side === "L" && num === 4 && val) state.radnav.ilsCrs = val;
  if (side === "R" && num === 1 && val) state.radnav.vor2 = val.toUpperCase();
  if (side === "R" && num === 2 && val) state.radnav.crs2 = val;
}

function handleProgLSK(side, num, val) {
  if (side === "L" && num === 1 && val) {
    state.crzFl = val.replace(/^FL/i, "");
  }
  if (side === "R" && num === 4 && val) {
    state.prog.toWpt = val.toUpperCase();
    state.prog.brgDist = "148\u00B0/142";
  }
}

function handleDirLSK(side, num, val) {
  if (side === "L" && num === 1 && val) {
    var target = val.toUpperCase();
    var found = state.fpln.findIndex(function (w) { return w.id === target; });
    if (found > 0) {
      state.fpln.splice(1, found - 1);
      setPage("FPLN");
    } else {
      state.fpln.splice(1, 0, { id: target, spd: "280", alt: "FL" + (state.crzFl || "310"), dist: 50, efob: "5.0", utc: "0235" });
      setPage("FPLN");
    }
  } else if (side === "L" && num >= 2 && num <= 5) {
    var wIdx = num - 1;
    if (state.fpln[wIdx]) {
      state.fpln.splice(1, wIdx - 1);
      setPage("FPLN");
    }
  }
}

function handleDataLSK(side, num, val) {
  if (state.subPage === 0 && side === "L" && num === 4) {
    setPage("ACSTATUS");
  }
}

function handleLatRevLSK(side, num, val) {
  if (side === "L" && num === 6) setPage("FPLN");
  if (side === "L" && num === 3) setPage("HOLD");
  if (side === "R" && num === 1) setPage("FIXINFO");
}

function handleVertRevLSK(side, num, val) {
  if (side === "L" && num === 6) setPage("FPLN");
}

function handleFixInfoLSK(side, num, val) {
  if (side === "L" && num === 1 && val) state.fixInfo.refFix = val.toUpperCase();
  if (side === "L" && num === 2 && val) state.fixInfo.rad1 = val;
  if (side === "L" && num === 3 && val) state.fixInfo.rad2 = val;
  if (side === "L" && num === 6) setPage("FPLN");
}

function handleHoldLSK(side, num, val) {
  if (side === "L" && num === 1 && val) state.hold.inbCrs = val;
  if (side === "L" && num === 2) state.hold.turn = state.hold.turn === "R" ? "L" : "R";
  if (side === "L" && num === 6) setPage("FPLN");
}

function makeRow(leftText, rightText, cls) {
  var div = document.createElement("div");
  div.className = cls || "mcdu-row";
  var spL = document.createElement("span");
  spL.innerHTML = leftText || "&nbsp;";
  div.appendChild(spL);
  if (rightText !== undefined && rightText !== null && rightText !== "") {
    var spR = document.createElement("span");
    spR.innerHTML = rightText;
    div.appendChild(spR);
  }
  return div;
}

function renderScreen() {
  var scr = document.getElementById("crtScreen");
  if (!scr) return;
  scr.innerHTML = "";

  var lines = [];

  if (state.page === "INIT") {
    if (state.subPage === 0) {
      lines.push(makeRow("INIT", "1/2", "mcdu-title"));
      lines.push(makeRow("CO RTE", "FROM/TO", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.coRte || "**********") + "</span>", "<span class='c'>" + (state.from && state.to ? state.from + "/" + state.to : "****/****") + "</span>"));
      lines.push(makeRow("ALTN/CO RTE", "INIT", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.altn || "----") + "</span>", "<span class='a'>REQUEST*</span>"));
      lines.push(makeRow("FLT NBR", "", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.fltNbr || "********") + "</span>", "<span class='a'>ALIGN IRS&gt;</span>"));
      lines.push(makeRow("LAT", "LONG", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>1430.5N</span>", "<span class='g'>12101.2E</span>"));
      lines.push(makeRow("COST INDEX", "WIND", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.ci || "***") + "</span>", "<span class='w'>WIND&gt;</span>"));
      lines.push(makeRow("CRZ FL/TEMP", "TROPO", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.crzFl ? "FL" + state.crzFl + "/" + state.crzTemp + "\u00B0" : "*****/***\u00B0") + "</span>", "<span class='c'>" + state.tropo + "</span>"));
    } else {
      lines.push(makeRow("INIT", "2/2", "mcdu-title"));
      lines.push(makeRow("TAXI", "ZFW/ZFWCG", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>0.2</span>", "<span class='a'>" + (state.zfw ? state.zfw + "/" + state.zfwcg : "***.*/**._") + "</span>"));
      lines.push(makeRow("TRIP /TIME", "BLOCK", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>2.6 /0108</span>", "<span class='a'>" + (state.blockFuel || "**.*") + "</span>"));
      lines.push(makeRow("RTE RSV/%", "FUEL PLANNING", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>0.2/ 5.0</span>", "<span class='a'>BLOCK CONFIRM*</span>"));
      lines.push(makeRow("ALTN /TIME", "TOW/ LW", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>1.1 /0034</span>", "<span class='g'>" + (state.tow || "---.-") + "/" + (state.lw || "---.-") + "</span>"));
      lines.push(makeRow("FINAL/TIME", "TRIP WIND", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>1.1 /0030</span>", "<span class='c'>HD000</span>"));
      lines.push(makeRow("MIN DEST FOB", "EXTRA/TIME", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>2.2</span>", "<span class='g'>1.6 /0042</span>"));
    }
  } else if (state.page === "FPLN") {
    var titleFlt = state.fltNbr || "--------";
    lines.push(makeRow("FROM", "<span class='w'>" + titleFlt + "</span>", "mcdu-title"));
    lines.push(makeRow("TIME", "SPD/ALT", "mcdu-lbl"));
    for (var i = 0; i < 4; i++) {
      var wIdx = state.scrollIdx + i;
      var w = state.fpln[wIdx];
      if (w) {
        var colCls = wIdx === 1 ? "w" : "g";
        var ovfyTag = w.ovfy ? "\u0394" : "";
        lines.push(makeRow(
          "<span class='" + colCls + "'>" + w.id + ovfyTag + "</span>",
          "<span class='" + colCls + "'>" + w.spd + "/" + w.alt + "</span>"
        ));
        if (i < 3) {
          var nextW = state.fpln[wIdx + 1];
          var distStr = nextW && nextW.dist ? nextW.dist + "NM" : "";
          lines.push(makeRow("&nbsp;&nbsp;<span class='" + colCls + "'>" + (w.utc || "----") + "</span>", "<span class='w'>" + distStr + "</span>", "mcdu-lbl"));
        }
      } else {
        lines.push(makeRow("<span class='w'>---F-PLN DISCONTINUITY---</span>", ""));
        if (i < 3) lines.push(makeRow("", "", "mcdu-lbl"));
      }
    }
    lines.push(makeRow("DEST   TIME", "DIST   EFOB", "mcdu-lbl"));
    var destW = state.fpln[state.fpln.length - 1];
    lines.push(makeRow(
      "<span class='w'>" + (state.to || "----") + "   " + (destW ? destW.utc : "----") + "</span>",
      "<span class='g'>" + (destW ? destW.efob : "--.-") + "</span>"
    ));
  } else if (state.page === "PERF") {
    var spds = calcRetractionSpeeds();
    var apprSpds = calcApproachSpeeds();
    if (state.subPage === 0) {
      lines.push(makeRow("TAKE OFF", "1/4", "mcdu-title"));
      lines.push(makeRow("V1", "FLP RETR", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.perf.v1 || "***") + "</span>", "<span class='g'>F=" + spds.f + "</span>"));
      lines.push(makeRow("VR", "SLT RETR", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.perf.vr || "***") + "</span>", "<span class='g'>S=" + spds.s + "</span>"));
      lines.push(makeRow("V2", "CLEAN", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.perf.v2 || "***") + "</span>", "<span class='g'>O=" + spds.gd + "</span>"));
      lines.push(makeRow("TRANS ALT", "FLAPS/THS", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + state.perf.transAlt + "</span>", "<span class='c'>" + (state.perf.flapsThs || "*/****") + "</span>"));
      lines.push(makeRow("THR RED/ACC", "FLEX TO TEMP", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + state.perf.thrRedAcc + "</span>", "<span class='c'>" + (state.perf.flexTemp ? state.perf.flexTemp + "\u00B0" : "**\u00B0") + "</span>"));
      lines.push(makeRow("ENG OUT ACC", "NEXT", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + state.perf.engOutAcc + "</span>", "<span class='w'>PHASE&gt;</span>"));
    } else if (state.subPage === 1) {
      lines.push(makeRow("CLB", "2/4", "mcdu-title"));
      lines.push(makeRow("ACT MODE", "CI", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>" + state.perf.clbMode + "</span>", "<span class='c'>" + (state.ci || "25") + "</span>"));
      lines.push(makeRow("MANAGED", "PRED TO", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>250/290/.78</span>", "<span class='c'>" + state.perf.clbPredTo + "</span>"));
      lines.push(makeRow("SELECTED", "UTC   DIST", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.perf.clbSelSpd || "---") + "</span>", "<span class='g'>0233   100</span>"));
      lines.push(makeRow("EXPEDITE", "", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>GD " + spds.gd + "</span>", ""));
      lines.push(makeRow("", "", "mcdu-lbl"));
      lines.push(makeRow("", "", ""));
      lines.push(makeRow("PREV", "NEXT", "mcdu-lbl"));
      lines.push(makeRow("<span class='w'>&lt;PHASE</span>", "<span class='w'>PHASE&gt;</span>"));
    } else if (state.subPage === 2) {
      lines.push(makeRow("CRZ", "3/4", "mcdu-title"));
      lines.push(makeRow("ACT MODE", "CI", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>" + state.perf.crzMode + "</span>", "<span class='c'>" + (state.ci || "25") + "</span>"));
      lines.push(makeRow("MANAGED", "OPT FL", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>.78</span>", "<span class='g'>" + state.prog.optFl + "</span>"));
      lines.push(makeRow("SELECTED", "REC MAX", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (state.perf.crzSelSpd || "---") + "</span>", "<span class='m'>" + state.prog.recMax + "</span>"));
      lines.push(makeRow("", "", "mcdu-lbl"));
      lines.push(makeRow("", "", ""));
      lines.push(makeRow("", "", "mcdu-lbl"));
      lines.push(makeRow("", "", ""));
      lines.push(makeRow("PREV", "NEXT", "mcdu-lbl"));
      lines.push(makeRow("<span class='w'>&lt;PHASE</span>", "<span class='w'>PHASE&gt;</span>"));
    } else {
      lines.push(makeRow("APPR", "4/4", "mcdu-title"));
      lines.push(makeRow("QNH", "FINAL", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + state.perf.apprQnh + "</span>", "<span class='g'>ILS24</span>"));
      lines.push(makeRow("TEMP", "MDA", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + state.perf.apprTemp + "\u00B0</span>", "<span class='c'>" + (state.perf.mda || "***") + "</span>"));
      lines.push(makeRow("MAG WIND", "DH", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + state.perf.apprWind + "</span>", "<span class='c'>" + (state.perf.dh || "***") + "</span>"));
      lines.push(makeRow("TRANS ALT", "LDG CONF", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + state.perf.apprTransAlt + "</span>", "<span class='c'>" + state.perf.ldgConf + "*</span>"));
      lines.push(makeRow("VAPP", "VLS", "mcdu-lbl"));
      lines.push(makeRow("<span class='g'>" + apprSpds.vapp + "</span>", "<span class='g'>" + apprSpds.vls + "</span>"));
      lines.push(makeRow("PREV", "NEXT", "mcdu-lbl"));
      lines.push(makeRow("<span class='w'>&lt;PHASE</span>", "<span class='w'>PHASE&gt;</span>"));
    }
  } else if (state.page === "RADNAV") {
    lines.push(makeRow("RAD NAV", "", "mcdu-title"));
    lines.push(makeRow("VOR1/FREQ", "FREQ/VOR2", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.radnav.vor1 || "---") + "/113.80</span>", "<span class='c'>114.30/" + (state.radnav.vor2 || "---") + "</span>"));
    lines.push(makeRow("CRS", "CRS", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.radnav.crs1 || "---") + "</span>", "<span class='c'>" + (state.radnav.crs2 || "---") + "</span>"));
    lines.push(makeRow("ILS /FREQ", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.radnav.ils || "---") + "/109.10</span>", ""));
    lines.push(makeRow("CRS", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.radnav.ilsCrs || "---") + "</span>", ""));
    lines.push(makeRow("ADF1/FREQ", "FREQ/ADF2", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>---/----.-</span>", "<span class='c'>----.-/---</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("", "", ""));
  } else if (state.page === "PROG") {
    var phaseNames = ["TAKE OFF", "CLB", "CRZ", "APPR"];
    var actPhase = phaseNames[state.subPage] || "CRZ";
    var destWpt = state.fpln[state.fpln.length - 1];
    var remDist = 0;
    for (var k = 1; k < state.fpln.length; k++) {
      remDist += state.fpln[k].dist || 0;
    }
    lines.push(makeRow("<span class='g'>" + actPhase + "</span>", "<span class='w'>" + (state.fltNbr || "TAL888") + "</span>", "mcdu-title"));
    lines.push(makeRow("CRZ", "OPT      REC MAX", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.crzFl ? "FL" + state.crzFl : "-----") + "</span>", "<span class='g'>" + state.prog.optFl + "</span>    <span class='m'>" + state.prog.recMax + "</span>"));
    lines.push(makeRow("REPORT", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;REPORT</span>", ""));
    lines.push(makeRow("UPDATE AT", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>*----------------</span>", ""));
    lines.push(makeRow("BRG /DIST", "TO", "mcdu-lbl"));
    lines.push(makeRow("<span class='g'>" + state.prog.brgDist + "</span>", "<span class='c'>" + (state.prog.toWpt || (state.fpln[1] ? state.fpln[1].id : "-----")) + "</span>"));
    lines.push(makeRow("PREDICTIVE", "DEST DIST", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;GPS</span>", "<span class='g'>" + (destWpt ? remDist + " NM" : "----") + "</span>"));
    lines.push(makeRow("REQUIRED", "ESTIMATED", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>0.30NM</span>", "<span class='g'>0.08NM   HIGH</span>"));
  } else if (state.page === "DIR") {
    lines.push(makeRow("DIR TO", "", "mcdu-title"));
    lines.push(makeRow("WAYPOINT", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='a'>*-------</span>", ""));
    for (var d = 1; d <= 4; d++) {
      var dw = state.fpln[d];
      lines.push(makeRow("", "", "mcdu-lbl"));
      lines.push(makeRow("<span class='c'>" + (dw ? "*" + dw.id : "") + "</span>", ""));
    }
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("", "", ""));
  } else if (state.page === "DATA") {
    lines.push(makeRow("DATA INDEX", "1/2", "mcdu-title"));
    lines.push(makeRow("POSITION", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;MONITOR</span>", ""));
    lines.push(makeRow("IRS", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;MONITOR</span>", ""));
    lines.push(makeRow("GPS", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;MONITOR</span>", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;A/C STATUS</span>", ""));
    lines.push(makeRow("CLOSEST", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;AIRPORTS</span>", ""));
    lines.push(makeRow("EQUITIME", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;POINT</span>", ""));
  } else if (state.page === "ACSTATUS") {
    lines.push(makeRow("A320-200", "", "mcdu-title"));
    lines.push(makeRow("ENG", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='g'>LEAP-1A26</span>", ""));
    lines.push(makeRow("ACTIVE NAV DATA BASE", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>11DEC-08JAN   AIRAC2613</span>", ""));
    lines.push(makeRow("SECOND NAV DATA BASE", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>&lt;13NOV-10DEC</span>", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("", "", ""));
    lines.push(makeRow("CHG CODE", "", "mcdu-lbl"));
    lines.push(makeRow("", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;RETURN</span>", "<span class='w'>SOFTWARE STATUS&gt;</span>"));
  } else if (state.page === "LATREV") {
    var lwpt = state.fpln[state.selectedWptIdx] || { id: "WPT" };
    lines.push(makeRow("LAT REV FROM", "<span class='g'>" + lwpt.id + "</span>", "mcdu-title"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;DEPARTURE</span>", "<span class='w'>FIX INFO&gt;</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;OFFSET</span>", "<span class='w'>LL XING/INCR/NO&gt;</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;HOLD</span>", "<span class='w'>NEXT WPT&gt;</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;ENABLE ALTN</span>", "<span class='w'>NEW DEST&gt;</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("", "<span class='w'>AIRWAYS&gt;</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;RETURN</span>", ""));
  } else if (state.page === "VERTREV") {
    var vwpt = state.fpln[state.selectedWptIdx] || { id: "WPT", spd: "280", alt: "FL310" };
    lines.push(makeRow("VERT REV AT", "<span class='g'>" + vwpt.id + "</span>", "mcdu-title"));
    lines.push(makeRow("EFOB=5.4", "EXTRA=1.6", "mcdu-lbl"));
    lines.push(makeRow("", "", ""));
    lines.push(makeRow("CLB SPD LIM", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='m'>250/FL100</span>", ""));
    lines.push(makeRow("SPD CSTR", "ALT CSTR", "mcdu-lbl"));
    lines.push(makeRow("<span class='m'>" + vwpt.spd + "</span>", "<span class='m'>" + vwpt.alt + "</span>"));
    lines.push(makeRow("MACH/START WPT", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>.78/----</span>", "<span class='w'>STEP ALTS&gt;</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("", "<span class='w'>WIND&gt;</span>"));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;RETURN</span>", ""));
  } else if (state.page === "FIXINFO") {
    lines.push(makeRow("FIX INFO", "", "mcdu-title"));
    lines.push(makeRow("REF FIX 1", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.fixInfo.refFix || "*****") + "</span>", ""));
    lines.push(makeRow("RADIAL", "TIME   DTG   ALT", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.fixInfo.rad1 || "***\u00B0") + "</span>", ""));
    lines.push(makeRow("RADIAL", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + (state.fixInfo.rad2 || "**_\u00B0") + "</span>", ""));
    lines.push(makeRow("RADIUS", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>___NM</span>", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;ABEAM</span>", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;RETURN</span>", ""));
  } else if (state.page === "HOLD") {
    var hwpt = state.fpln[state.selectedWptIdx] || { id: "WPT" };
    lines.push(makeRow("COMPUTED HOLD AT", "<span class='g'>" + hwpt.id + "</span>", "mcdu-title"));
    lines.push(makeRow("INB CRS", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + state.hold.inbCrs + "\u00B0</span>", ""));
    lines.push(makeRow("TURN", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + state.hold.turn + "*</span>", ""));
    lines.push(makeRow("TIME/DIST", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='c'>" + state.hold.timeDist + "</span>", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("", "", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("", "", ""));
    lines.push(makeRow("", "", "mcdu-lbl"));
    lines.push(makeRow("<span class='w'>&lt;RETURN</span>", ""));
  } else {
    lines.push(makeRow("<span class='w'>" + state.page + "</span>", "", "mcdu-title"));
    for (var p = 0; p < 12; p++) {
      lines.push(makeRow("", "", "mcdu-lbl"));
    }
  }

  var spDisplay = state.msg
    ? "<span class='a'>" + state.msg + "</span>"
    : "<span class='w'>" + (state.scratchpad || "&nbsp;") + "</span>";
  lines.push(makeRow(spDisplay, "", "mcdu-scratchpad"));

  lines.forEach(function (el) {
    scr.appendChild(el);
  });
}
