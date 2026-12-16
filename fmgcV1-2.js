// A320 Thales FMS2 Release 1A Engine (fmgc.js) - Full Interactive PERF
const BASE_NAVDATA = {
  airports: {
    "RPLL": {
      name: "MANILA", elev: 75,
      rwys: {
        "06": { ils: "109.10", crs: "062", sids: { "OLIV1A": [{ id: "PL061", spd: "210", alt: "2500" }, { id: "OLIVA", spd: "250", alt: "9500" }] }, stars: {}, vias: {} },
        "24": { ils: "111.50", crs: "242", sids: { "OLIV2B": [{ id: "PL241", spd: "210", alt: "2000" }, { id: "CAVIT", spd: "230", alt: "5500" }, { id: "OLIVA", spd: "250", alt: "9500" }] }, stars: {}, vias: {} }
      }
    },
    "RPVM": {
      name: "MACTAN-CEBU", elev: 31,
      rwys: {
        "04": { ils: "110.90", crs: "042", sids: {}, stars: { "ROXA1A": [{ id: "ROXAS", spd: "260", alt: "FL160" }, { id: "BANTN", spd: "240", alt: "9000" }, { id: "VM402", spd: "210", alt: "5000" }] }, vias: {} },
        "22": { ils: "109.50", crs: "222", sids: {}, stars: {}, vias: {} }
      }
    }
  },
  airways: { "W9": ["OLIVA", "SANJ", "ROXAS", "MCT"] },
  waypoints: {
    "OLIVA": { lat: "1415.2N", lon: "12055.0E" },
    "ROXAS": { lat: "1135.4N", lon: "12245.1E" },
    "MCT":   { lat: "1018.5N", lon: "12358.8E" }
  }
};

let NAVDB = { airports: {}, airways: {}, waypoints: {} };

function rebuildNavDB() {
  NAVDB = {
    airports: JSON.parse(JSON.stringify(BASE_NAVDATA.airports)),
    airways: JSON.parse(JSON.stringify(BASE_NAVDATA.airways)),
    waypoints: JSON.parse(JSON.stringify(BASE_NAVDATA.waypoints))
  };
  if (window.NAVDATA_REGIONS) {
    Object.values(window.NAVDATA_REGIONS).forEach(reg => {
      if (reg.airports) Object.assign(NAVDB.airports, reg.airports);
      if (reg.airways) Object.assign(NAVDB.airways, reg.airways);
      if (reg.waypoints) Object.assign(NAVDB.waypoints, reg.waypoints);
    });
  }
  try {
    const saved = localStorage.getItem("mcdu_custom_navdata");
    if (saved) {
      const p = JSON.parse(saved);
      if (p.airports) Object.assign(NAVDB.airports, p.airports);
      if (p.airways) Object.assign(NAVDB.airways, p.airways);
      if (p.waypoints) Object.assign(NAVDB.waypoints, p.waypoints);
    }
  } catch (e) {}
}

let state = {
  page: "ACSTATUS", subPage: 0, scratchpad: "", brightness: 1.0, activeDb: 0,
  from: "", to: "", altn: "", fltNbr: "", costIndex: "", crzFl: "", crzTemp: "",
  zfw: "", zfwcg: "", blockFuel: "",
  v1: "", vr: "", v2: "", flaps: "", ths: "", flexTemp: "",
  toTransAlt: "11000", thrRed: "1575", accAlt: "3075", eoAcc: "1575",
  clbSelSpd: "", crzSelSpd: "", predAlt: "",
  apprQnh: "1013", apprTemp: "28", apprWind: "040/08", apprTransAlt: "11000",
  apprMda: "230", apprDh: "", ldgConf: "FULL",
  depRwy: "", depSid: "", arrRwy: "", arrStar: "", arrVia: "",
  ilsFreq: "", ilsCrs: "", vor1: "", vor2: "",
  fpln: [], secFpln: [], scrollIdx: 0, revIdx: null, rwyMode: "DEP",
  awyVia: "", awyTo: "",
  fixInfo: [{ ref: "", rad: "", dist: "" }, { ref: "", rad: "", dist: "" }],
  holdData: { wpt: "", crs: "242", turn: "R", time: "1.0" }
};

function setPage(p) { state.page = p; state.subPage = 0; state.scrollIdx = 0; render(); }

function adjustBrt(d) {
  state.brightness = Math.min(1.0, Math.max(0.35, state.brightness + d));
  document.getElementById("crtScreen").style.opacity = state.brightness;
}

function typeChar(ch) {
  const msgs = ["CLR", "NOT IN DATA BASE", "FORMAT ERROR", "IRS ALIGNED", "NAVDATA LOADED", "REGION DB LOADED", "LOAD ERROR", "SEC COPIED", "HOLD INSERTED"];
  if (msgs.includes(state.scratchpad) || state.scratchpad.startsWith("DB:")) state.scratchpad = "";
  if (state.scratchpad.length < 22) state.scratchpad += ch;
  render();
}

function toggleSign() {
  if (state.scratchpad === "CLR") state.scratchpad = "";
  state.scratchpad = state.scratchpad.startsWith("-") ? "+" + state.scratchpad.slice(1) : (state.scratchpad.startsWith("+") ? "-" + state.scratchpad.slice(1) : "-" + state.scratchpad);
  render();
}

function pressCLR() {
  if (state.scratchpad.length > 0 && state.scratchpad !== "CLR") {
    if (state.scratchpad.includes("ERROR") || state.scratchpad.includes("DATA BASE")) state.scratchpad = "";
    else state.scratchpad = state.scratchpad.slice(0, -1);
  } else if (state.scratchpad === "CLR") state.scratchpad = "";
  else state.scratchpad = "CLR";
  render();
}

function slew(dir) {
  if (dir === "LEFT" || dir === "RIGHT") {
    if (state.page === "INIT" || state.page === "FIXINFO") { state.subPage = state.subPage === 0 ? 1 : 0; render(); }
    else if (state.page === "PERF") { state.subPage = (state.subPage + 1) % 4; render(); }
  } else if (dir === "UP" && state.page === "FPLN" && state.scrollIdx > 0) {
    state.scrollIdx--; render();
  } else if (dir === "DOWN" && state.page === "FPLN" && state.scrollIdx < Math.max(0, state.fpln.length - 4)) {
    state.scrollIdx++; render();
  }
}

function jumpAirport() {
  if (state.page === "FPLN" && state.fpln.length > 0) {
    state.scrollIdx = state.scrollIdx === 0 ? Math.max(0, state.fpln.length - 4) : 0;
    render();
  }
}

function buildFlightPlan(orig, dest) {
  state.from = orig; state.to = dest;
  state.depRwy = ""; state.depSid = ""; state.arrRwy = ""; state.arrStar = ""; state.arrVia = "";
  const oElev = NAVDB.airports[orig]?.elev || 50;
  const dElev = NAVDB.airports[dest]?.elev || 50;
  state.thrRed = String(oElev + 1500);
  state.accAlt = String(oElev + 3000);
  state.eoAcc = String(oElev + 1500);
  state.apprMda = String(dElev + 200);
  state.fpln = [
    { id: orig, spd: "---", alt: String(oElev), isApt: true },
    { id: "---F-PLN DISCONTINUITY---", isDisc: true },
    { id: dest, spd: "---", alt: String(dElev), isApt: true }
  ];
  const rwys = Object.keys(NAVDB.airports[dest]?.rwys || {});
  if (rwys.length && NAVDB.airports[dest].rwys[rwys[0]].ils) {
    state.ilsFreq = NAVDB.airports[dest].rwys[rwys[0]].ils;
    state.ilsCrs = NAVDB.airports[dest].rwys[rwys[0]].crs;
  }
}

function loadDemoRoute() {
  buildFlightPlan("RPLL", "RPVM");
  state.fltNbr = "PAL1845"; state.costIndex = "25"; state.crzFl = "330"; state.crzTemp = "-41";
  state.zfw = "58.4"; state.zfwcg = "27.5"; state.blockFuel = "6.8";
  state.v1 = "138"; state.vr = "142"; state.v2 = "146"; state.flaps = "1"; state.ths = "UP0.4"; state.flexTemp = "62";
  state.depRwy = "24"; state.depSid = "OLIV2B"; state.arrRwy = "04"; state.arrStar = "ROXA1A";
  state.fpln = [
    { id: "RPLL24", spd: "146", alt: "75", isApt: true },
    { id: "PL241", spd: "210", alt: "2000", proc: "OLIV2B" },
    { id: "CAVIT", spd: "230", alt: "5500", proc: "OLIV2B" },
    { id: "OLIVA", spd: "250", alt: "9500", proc: "OLIV2B" },
    { id: "SANJ", spd: "290", alt: "FL330", airway: "W9" },
    { id: "ROXAS", spd: "260", alt: "FL160", proc: "ROXA1A" },
    { id: "BANTN", spd: "240", alt: "9000", proc: "ROXA1A" },
    { id: "VM402", spd: "210", alt: "5000", proc: "ROXA1A" },
    { id: "RPVM04", spd: "136", alt: "31", isApt: true }
  ];
  state.page = "FPLN"; state.scratchpad = ""; render();
}

function expandAirway(fromWpt, awyId, toWpt) {
  const chain = NAVDB.airways[awyId];
  if (!chain) return null;
  const i1 = chain.indexOf(fromWpt);
  const i2 = chain.indexOf(toWpt);
  if (i1 === -1 || i2 === -1 || i1 === i2) return null;
  const step = i1 < i2 ? 1 : -1;
  const res = [];
  for (let i = i1 + step; i !== i2 + step; i += step) {
    res.push({ id: chain[i], spd: "290", alt: state.crzFl ? "FL" + state.crzFl : "FL310", airway: awyId });
  }
  return res;
}

function getTow() {
  const z = parseFloat(state.zfw), f = parseFloat(state.blockFuel);
  return (!isNaN(z) && !isNaN(f)) ? (z + f - 0.2).toFixed(1) : "---.-";
}

function getPerfCalc() {
  const tow = parseFloat(getTow());
  const w = !isNaN(tow) ? tow : 64.0;
  const lw = Math.max(45.0, w - 2.4);
  const fRetr = Math.round(140 + (w - 55) * 0.8);
  const sRetr = Math.round(182 + (w - 55) * 0.9);
  const gDot = Math.round(202 + (w - 55) * 1.1);
  const optFl = Math.min(390, Math.round((390 - (w - 50) * 2.2) / 10) * 10);
  const maxFl = Math.min(398, optFl + 24);
  const vlsBase = Math.round(122 + (lw - 50) * 0.85 + (state.ldgConf === "CONF 3" ? 4 : 0));
  let windAdd = 5;
  if (state.apprWind && state.apprWind.includes("/")) {
    const spd = parseInt(state.apprWind.split("/")[1], 10);
    if (!isNaN(spd)) windAdd = Math.min(15, Math.max(5, Math.round(spd / 3)));
  }
  const vapp = vlsBase + windAdd;
  return { fRetr, sRetr, gDot, optFl, maxFl, vls: vlsBase, vapp };
}

function pressLSK(key) {
  const sp = state.scratchpad.trim();

  if (state.page === "ACSTATUS") {
    if (key === "3L") { state.activeDb = state.activeDb === 0 ? 1 : 0; render(); }
    return;
  }
  if (state.page === "MENU") { if (key === "1L") setPage("INIT"); return; }
  if (state.page === "DATA") { if (key === "4L") setPage("ACSTATUS"); return; }

  if (state.page === "INIT") {
    if (state.subPage === 0) {
      if (key === "1R" && sp.includes("/")) {
        const [o, d] = sp.split("/");
        if (o.length === 4 && d.length === 4) { buildFlightPlan(o, d); state.scratchpad = ""; }
        else state.scratchpad = "FORMAT ERROR";
      } else if (key === "2L" && sp) { state.altn = sp; state.scratchpad = ""; }
      else if (key === "3L" && sp) { state.fltNbr = sp; state.scratchpad = ""; }
      else if (key === "5L" && sp) { state.costIndex = sp; state.scratchpad = ""; }
      else if (key === "6L" && sp) { state.crzFl = sp.replace("FL", ""); state.scratchpad = ""; }
      else if (key === "3R") { state.scratchpad = "IRS ALIGNED"; }
      else if (key === "6R" && sp) { state.crzTemp = sp; state.scratchpad = ""; }
    } else {
      if (key === "1R" && sp.includes("/")) {
        const [z, cg] = sp.split("/"); state.zfw = z; state.zfwcg = cg; state.scratchpad = "";
      } else if (key === "2R" && sp) { state.blockFuel = sp; state.scratchpad = ""; }
    }
    render(); return;
  }

  if (state.page === "PERF") {
    if (key === "6R") { state.subPage = (state.subPage + 1) % 4; render(); return; }
    if (key === "6L" && state.subPage > 0) { state.subPage--; render(); return; }

    if (state.subPage === 0) {
      if (key === "1L" && sp) { state.v1 = sp; state.scratchpad = ""; }
      else if (key === "2L" && sp) { state.vr = sp; state.scratchpad = ""; }
      else if (key === "3L" && sp) { state.v2 = sp; state.scratchpad = ""; }
      else if (key === "4L" && sp) { state.toTransAlt = sp; state.scratchpad = ""; }
      else if (key === "5L" && sp.includes("/")) {
        const [r, a] = sp.split("/"); state.thrRed = r; state.accAlt = a; state.scratchpad = "";
      } else if (key === "3R" && sp.includes("/")) {
        const [f, t] = sp.split("/"); state.flaps = f; state.ths = t; state.scratchpad = "";
      } else if (key === "4R" && sp) { state.flexTemp = sp; state.scratchpad = ""; }
      else if (key === "5R" && sp) { state.eoAcc = sp; state.scratchpad = ""; }
    } else if (state.subPage === 1) {
      if (key === "2L") {
        if (sp === "CLR") { state.clbSelSpd = ""; state.scratchpad = ""; }
        else if (sp) { state.clbSelSpd = sp; state.scratchpad = ""; }
      } else if (key === "3R" && sp) { state.predAlt = sp.replace("FL", ""); state.scratchpad = ""; }
    } else if (state.subPage === 2) {
      if (key === "2L") {
        if (sp === "CLR") { state.crzSelSpd = ""; state.scratchpad = ""; }
        else if (sp) { state.crzSelSpd = sp; state.scratchpad = ""; }
      }
    } else if (state.subPage === 3) {
      if (key === "1L" && sp) { state.apprQnh = sp; state.scratchpad = ""; }
      else if (key === "2L" && sp) { state.apprTemp = sp; state.scratchpad = ""; }
      else if (key === "3L" && sp) { state.apprWind = sp; state.scratchpad = ""; }
      else if (key === "4L" && sp) { state.apprTransAlt = sp; state.scratchpad = ""; }
      else if (key === "5L") { state.ldgConf = state.ldgConf === "FULL" ? "CONF 3" : "FULL"; }
      else if (key === "2R") {
        if (sp === "CLR") { state.apprMda = ""; state.scratchpad = ""; }
        else if (sp) { state.apprMda = sp; state.apprDh = ""; state.scratchpad = ""; }
      } else if (key === "3R") {
        if (sp === "CLR") { state.apprDh = ""; state.scratchpad = ""; }
        else if (sp) { state.apprDh = sp; state.apprMda = ""; state.scratchpad = ""; }
      }
    }
    render(); return;
  }

  if (state.page === "RADNAV") {
    if (key === "1L" && sp) { state.vor1 = sp; state.scratchpad = ""; }
    else if (key === "1R" && sp) { state.vor2 = sp; state.scratchpad = ""; }
    else if (key === "3L" && sp) { state.ilsFreq = sp; state.scratchpad = ""; }
    else if (key === "4L" && sp) { state.ilsCrs = sp; state.scratchpad = ""; }
    render(); return;
  }

  if (state.page === "DIR") {
    const map = { "1L":0, "2L":1, "3L":2, "4L":3, "5L":4 };
    if (key === "1L" && sp) {
      const idx = state.fpln.findIndex(w => w.id === sp);
      if (idx > 0) { state.fpln.splice(1, idx - 1); state.scratchpad = ""; setPage("FPLN"); }
      else state.scratchpad = "NOT IN DATA BASE";
    } else if (map[key] !== undefined && !sp) {
      const w = state.fpln[map[key] + 1];
      if (w && !w.isDisc && !w.isApt) { state.fpln.splice(1, map[key]); setPage("FPLN"); }
    }
    render(); return;
  }

  if (state.page === "SECFPLN") {
    if (key === "1L") { state.secFpln = JSON.parse(JSON.stringify(state.fpln)); state.scratchpad = "SEC COPIED"; }
    else if (key === "2L" && state.secFpln.length) { state.fpln = JSON.parse(JSON.stringify(state.secFpln)); setPage("FPLN"); }
    render(); return;
  }

  if (state.page === "FPLN") {
    const rowMap = { "1L":0, "2L":1, "3L":2, "4L":3, "5L":4, "1R":0, "2R":1, "3R":2, "4R":3, "5R":4 };
    if (rowMap[key] !== undefined) {
      const idx = state.scrollIdx + rowMap[key];
      if (idx < state.fpln.length) {
        if (key.endsWith("L")) {
          if (sp === "CLR") {
            if (!state.fpln[idx].isApt) state.fpln.splice(idx, 1);
            state.scratchpad = "";
          } else if (sp.length > 0) {
            state.fpln.splice(idx, 0, { id: sp, spd: "250", alt: "FL180" });
            state.scratchpad = "";
          } else {
            state.revIdx = idx; state.page = "LATREV";
          }
        } else if (key.endsWith("R") && !state.fpln[idx].isDisc) {
          state.revIdx = idx; state.page = "VERTREV";
        }
      }
    }
    render(); return;
  }

  if (state.page === "LATREV") {
    const wpt = state.fpln[state.revIdx];
    if (key === "6L") { setPage("FPLN"); return; }
    if (key === "1L" && wpt && wpt.id.startsWith(state.from)) { state.rwyMode = "DEP"; state.page = "RWYSEL"; }
    else if (key === "1R" && wpt && wpt.id.startsWith(state.to)) { state.rwyMode = "ARR"; state.page = "RWYSEL"; }
    else if (key === "2R") { state.subPage = 0; state.page = "FIXINFO"; }
    else if (key === "3L" && wpt && !wpt.isApt && !wpt.isDisc) {
      state.holdData.wpt = wpt.id; state.page = "HOLD";
    }
    else if (key === "3R" && sp) {
      state.fpln.splice(state.revIdx + 1, 0, { id: sp, spd: "280", alt: "FL250" });
      state.scratchpad = ""; setPage("FPLN");
    }
    else if (key === "5R" && wpt && !wpt.isDisc) {
      state.awyVia = ""; state.awyTo = ""; state.page = "AIRWAYS";
    }
    render(); return;
  }

  if (state.page === "AIRWAYS") {
    if (key === "6L") { state.page = "LATREV"; render(); return; }
    if (key === "6R") { setPage("FPLN"); return; }
    const startWpt = state.fpln[state.revIdx]?.id;
    if (key === "2L" && sp) {
      if (NAVDB.airways[sp]) { state.awyVia = sp; state.scratchpad = ""; }
      else state.scratchpad = "NOT IN DATA BASE";
    } else if (key === "2R" && sp && state.awyVia) {
      const legs = expandAirway(startWpt, state.awyVia, sp);
      if (legs && legs.length) {
        state.fpln.splice(state.revIdx + 1, 0, ...legs);
        state.revIdx += legs.length;
        state.awyVia = ""; state.awyTo = ""; state.scratchpad = "";
      } else {
        state.scratchpad = "NOT IN DATA BASE";
      }
    }
    render(); return;
  }

  if (state.page === "FIXINFO") {
    if (key === "6L") { setPage("FPLN"); return; }
    const f = state.fixInfo[state.subPage];
    if (key === "1L" && sp) { f.ref = sp; state.scratchpad = ""; }
    else if (key === "2L" && sp) { f.rad = sp.replace("/", ""); state.scratchpad = ""; }
    else if (key === "3L" && sp) { f.dist = sp.replace("/", ""); state.scratchpad = ""; }
    render(); return;
  }

  if (state.page === "HOLD") {
    if (key === "6L") { state.page = "LATREV"; render(); return; }
    if (key === "1L" && sp) { state.holdData.crs = sp; state.scratchpad = ""; }
    else if (key === "2L" && sp) { state.holdData.turn = sp.startsWith("L") ? "L" : "R"; state.scratchpad = ""; }
    else if (key === "3L" && sp) { state.holdData.time = sp; state.scratchpad = ""; }
    else if (key === "6R") {
      state.fpln.splice(state.revIdx + 1, 0, {
        id: "HOLD " + state.holdData.turn,
        spd: "230",
        alt: state.fpln[state.revIdx]?.alt || "FL140",
        proc: state.holdData.crs + "°/" + state.holdData.time + "M"
      });
      setPage("FPLN");
    }
    render(); return;
  }

  if (state.page === "RWYSEL") {
    if (key === "6L") { state.page = "LATREV"; render(); return; }
    const aptCode = state.rwyMode === "DEP" ? state.from : state.to;
    const apt = NAVDB.airports[aptCode];
    const rwyKeys = Object.keys(apt?.rwys || {});
    const map = { "1L":0, "2L":1, "3L":2, "4L":3, "5L":4 };
    if (map[key] !== undefined && rwyKeys[map[key]]) {
      const r = rwyKeys[map[key]];
      if (state.rwyMode === "DEP") {
        state.depRwy = r; state.depSid = ""; state.fpln[0].id = state.from + r;
      } else {
        state.arrRwy = r; state.arrStar = ""; state.arrVia = "";
        state.fpln[state.fpln.length - 1].id = state.to + r;
        if (apt.rwys[r].ils) { state.ilsFreq = apt.rwys[r].ils; state.ilsCrs = apt.rwys[r].crs; }
      }
      state.page = "PROCSEL";
    }
    render(); return;
  }

  if (state.page === "PROCSEL") {
    if (key === "6L") { state.page = "RWYSEL"; render(); return; }
    if (key === "6R") { setPage("FPLN"); return; }
    const aptCode = state.rwyMode === "DEP" ? state.from : state.to;
    const rwy = state.rwyMode === "DEP" ? state.depRwy : state.arrRwy;
    const rwyObj = NAVDB.airports[aptCode]?.rwys?.[rwy];
    const procDict = state.rwyMode === "DEP" ? (rwyObj?.sids || {}) : (rwyObj?.stars || {});
    const procNames = Object.keys(procDict);
    const map = { "1L":0, "2L":1, "3L":2, "4L":3, "5L":4 };
    if (map[key] !== undefined && procNames[map[key]]) {
      const pName = procNames[map[key]];
      const rawLegs = procDict[pName];
      const legs = Array.isArray(rawLegs) ? rawLegs.map(l => ({ ...l, proc: pName })) : [{ id: pName.slice(0, 4), spd: "240", alt: "9000", proc: pName }];
      if (state.rwyMode === "DEP") {
        state.depSid = pName;
        state.fpln = state.fpln.filter(w => w.proc !== pName);
        state.fpln.splice(1, 0, ...legs);
        setPage("FPLN");
      } else {
        state.arrStar = pName;
        state.fpln.splice(state.fpln.length - 1, 0, ...legs);
        const vias = Object.keys(rwyObj?.vias || {});
        if (vias.length > 0) state.page = "VIASEL";
        else setPage("FPLN");
      }
    }
    render(); return;
  }

  if (state.page === "VIASEL") {
    if (key === "6L") { state.page = "PROCSEL"; render(); return; }
    if (key === "6R") { setPage("FPLN"); return; }
    const rwyObj = NAVDB.airports[state.to]?.rwys?.[state.arrRwy];
    const viaDict = rwyObj?.vias || {};
    const viaNames = Object.keys(viaDict);
    const map = { "1L":0, "2L":1, "3L":2, "4L":3, "5L":4 };
    if (map[key] !== undefined && viaNames[map[key]]) {
      const vName = viaNames[map[key]];
      state.arrVia = vName;
      const vLegs = viaDict[vName].map(l => ({ ...l, proc: "VIA " + vName }));
      state.fpln.splice(state.fpln.length - 1, 0, ...vLegs);
      setPage("FPLN");
    }
    render(); return;
  }

  if (state.page === "VERTREV") {
    const w = state.fpln[state.revIdx];
    if (key === "6L") { setPage("FPLN"); return; }
    if (key === "3L" && sp && w) { w.spd = sp; state.scratchpad = ""; }
    else if (key === "3R" && sp && w) { w.alt = sp; state.scratchpad = ""; }
    render(); return;
  }
}

function rowHTML(lLbl, rLbl, lVal, rVal, lCol="g", rCol="g") {
  return `<div class="row-pair"><div class="lbl-row"><span class="w">${lLbl}</span><span class="w">${rLbl}</span></div><div class="val-row"><span class="${lCol}">${lVal}</span><span class="${rCol}">${rVal}</span></div></div>`;
}

function render() {
  const crt = document.getElementById("crtScreen");
  let title = "", rows = "";
  const pc = getPerfCalc();

  if (state.page === "ACSTATUS") {
    title = `<span style="flex:1;text-align:center" class="w">A320-200</span>`;
    const db1 = state.activeDb === 0 ? `<span class="c">08SEP-05OCT</span>` : `<span class="dim">&larr;08SEP-05OCT</span>`;
    const db2 = state.activeDb === 1 ? `<span class="c">11AUG-07SEP</span>` : `<span class="dim">&larr;11AUG-07SEP</span>`;
    rows += rowHTML("&nbsp;ENG", "", "LEAP-1A26", "", "g", "g");
    rows += rowHTML("&nbsp;ACTIVE NAV DATA BASE", "", db1, state.activeDb === 0 ? "AIRAC" : "", "c", "g");
    rows += rowHTML("&nbsp;SECOND NAV DATA BASE", "", db2, state.activeDb === 1 ? "AIRAC" : "", "dim", "g");
    rows += rowHTML("", "", "", "", "w", "w");
    rows += rowHTML("CHG CODE", "IDLE/PERF", "[&nbsp;&nbsp;]", "+0.0/+0.0", "w", "g");
    rows += rowHTML("&nbsp;SOFTWARE", "", "", "STATUS/XLOAD&gt;", "dim", "dim");
  } else if (state.page === "MENU") {
    title = `<span class="w">MCDU MENU</span><span></span>`;
    rows += rowHTML("", "", "&lt;FMGC (REQ)", "SELECT&gt;", "g", "w");
    rows += rowHTML("", "", "&lt;ACARS", ""); rows += rowHTML("", "", "&lt;AIDS", ""); rows += rowHTML("", "", "&lt;CFDS", "");
    rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "RETURN&gt;", "w", "w");
  } else if (state.page === "DATA") {
    title = `<span class="w">DATA INDEX</span><span class="w">1/2</span>`;
    rows += rowHTML("", "", "&lt;POSITION MONITOR", ""); rows += rowHTML("", "", "&lt;IRS MONITOR", "");
    rows += rowHTML("", "", "&lt;GPS MONITOR", ""); rows += rowHTML("", "", "&lt;A/C STATUS", "", "c", "w");
    rows += rowHTML("", "", "&lt;CLOSEST AIRPORTS", ""); rows += rowHTML("", "", "&lt;EQUITIME POINT", "");
  } else if (state.page === "INIT") {
    if (state.subPage === 0) {
      title = `<span class="w">INIT</span><span class="w">1/2 &rarr;</span>`;
      const ft = (state.from && state.to) ? `${state.from}/${state.to}` : "____/____";
      rows += rowHTML("CO RTE", "FROM/TO", "----------", ft, "c", state.from ? "c" : "a");
      rows += rowHTML("ALTN/CO RTE", "INIT", state.altn || "----", "REQUEST*", "c", "a");
      rows += rowHTML("FLT NBR", "", state.fltNbr || "________", "ALIGN IRS&gt;", "c", "a");
      rows += rowHTML("LAT", "LONG", "1430.5N", "12101.2E", "g", "g");
      rows += rowHTML("COST INDEX", "WIND", state.costIndex || "___", "TRIP WIND&gt;", "c", "w");
      rows += rowHTML("CRZ FL/TEMP", "TROPO", `${state.crzFl ? "FL"+state.crzFl : "_____"} / ${state.crzTemp || "---"}`, "36090", "c", "c");
    } else {
      title = `<span class="w">INIT</span><span class="w">&larr; 2/2</span>`;
      const tow = getTow(), lw = tow !== "---.-" ? (parseFloat(tow) - 2.4).toFixed(1) : "---.-";
      rows += rowHTML("TAXI", "ZFW/ZFWCG", "0.2", `${state.zfw || "___._"}/${state.zfwcg || "__._"}`, "c", state.zfw ? "c" : "a");
      rows += rowHTML("TRIP/TIME", "BLOCK", "2.4/0058", state.blockFuel || "__._", "g", state.blockFuel ? "c" : "a");
      rows += rowHTML("RTE RSV/%", "FUEL PLANNING", "0.2/5.0", "LOAD*", "c", "a");
      rows += rowHTML("ALTN/TIME", "TOW/LW", "1.1/0028", `${tow}/${lw}`, "g", "g");
      rows += rowHTML("FINAL/TIME", "EXTRA/TIME", "1.0/0030", "1.9/0045", "c", "g");
      rows += rowHTML("MIN DEST FOB", "", "2.1", "");
    }
  } else if (state.page === "FPLN") {
    title = `<span class="w">F-PLN</span><span class="w">${state.fltNbr || "A320"}</span>`;
    for (let i = 0; i < 5; i++) {
      const w = state.fpln[state.scrollIdx + i];
      if (!w) rows += rowHTML("", "", "", "");
      else if (w.isDisc) rows += rowHTML("", "", w.id, "", "w", "w");
      else rows += rowHTML(i === 0 ? "FROM" : (w.proc || w.airway || ""), "SPD/ALT", w.id, `${w.spd}/${w.alt}`, i === 0 ? "w" : "g", "m");
    }
    rows += rowHTML("DEST", "DIST/EFOB", state.to || "----", "298 / 4.2", "w", "g");
  } else if (state.page === "LATREV") {
    const w = state.fpln[state.revIdx] || { id: "WPT" };
    title = `<span class="w">LAT REV FROM</span><span class="g">${w.id}</span>`;
    rows += rowHTML("", "", w.id.startsWith(state.from) ? "&lt;DEPARTURE" : "", w.id.startsWith(state.to) ? "ARRIVAL&gt;" : "", "c", "c");
    rows += rowHTML("", "", "&lt;OFFSET", "FIX INFO&gt;", "w", "c");
    rows += rowHTML("", "NEXT WPT", !w.isApt && !w.isDisc ? "&lt;HOLD" : "", "[    ]", "c", "c");
    rows += rowHTML("", "", "&lt;ENABLE ALTN", "NEW DEST", "w", "w");
    rows += rowHTML("", "", "", "AIRWAYS&gt;", "w", "c");
    rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
  } else if (state.page === "AIRWAYS") {
    const w = state.fpln[state.revIdx] || { id: "WPT" };
    title = `<span class="w">AIRWAYS</span><span class="g">FROM ${w.id}</span>`;
    rows += rowHTML("VIA", "TO", state.awyVia || "[   ]", "[     ]", "c", "c");
    rows += rowHTML("", "", state.awyVia ? "ENTER TO WPT" : "ENTER AIRWAY", "", "g", "w");
    rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
    rows += rowHTML("", "", "&lt;RETURN", "F-PLN&gt;", "w", "a");
  } else if (state.page === "FIXINFO") {
    const f = state.fixInfo[state.subPage];
    title = `<span class="w">FIX INFO</span><span class="w">${state.subPage + 1}/2 &rarr;</span>`;
    rows += rowHTML("REF FIX", "", f.ref || "[     ]", "", "c", "w");
    rows += rowHTML("RADIAL", "TIME / DTGO", f.rad ? f.rad + "&deg;" : "[  ]&deg;", "--- / ---", "c", "g");
    rows += rowHTML("RADIUS", "", f.dist ? f.dist + "NM" : "[  ]NM", "", "c", "w");
    rows += rowHTML("", "", "&lt;ABEAM", "", "w", "w");
    rows += rowHTML("", "", "", "");
    rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
  } else if (state.page === "HOLD") {
    title = `<span class="w">HOLD AT</span><span class="g">${state.holdData.wpt}</span>`;
    rows += rowHTML("INB CRS", "", state.holdData.crs + "&deg;", "", "c", "w");
    rows += rowHTML("TURN", "", state.holdData.turn === "R" ? "RIGHT" : "LEFT", "", "c", "w");
    rows += rowHTML("TIME/DIST", "", state.holdData.time + " MIN", "", "c", "w");
    rows += rowHTML("LAST EXIT", "UTC/FUEL", "0210", "4.4", "g", "g");
    rows += rowHTML("", "", "", "");
    rows += rowHTML("", "", "&lt;RETURN", "INSERT*&gt;", "w", "a");
  } else if (state.page === "RWYSEL") {
    const aptCode = state.rwyMode === "DEP" ? state.from : state.to;
    const apt = NAVDB.airports[aptCode];
    title = `<span class="w">${aptCode} ${state.rwyMode} RWYS</span><span class="g">${apt ? apt.name.slice(0,11) : ""}</span>`;
    const rwys = Object.keys(apt?.rwys || {});
    for (let i = 0; i < 5; i++) {
      if (rwys[i]) {
        const r = rwys[i];
        rows += rowHTML("", "", `&lt;RWY ${r}`, apt.rwys[r].ils ? `ILS ${apt.rwys[r].ils}` : `CRS ${apt.rwys[r].crs}`, "c", "g");
      } else rows += rowHTML("", "", "", "");
    }
    rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
  } else if (state.page === "PROCSEL") {
    const aptCode = state.rwyMode === "DEP" ? state.from : state.to;
    const rwy = state.rwyMode === "DEP" ? state.depRwy : state.arrRwy;
    const rwyObj = NAVDB.airports[aptCode]?.rwys?.[rwy];
    const procs = Object.keys(state.rwyMode === "DEP" ? (rwyObj?.sids || {}) : (rwyObj?.stars || {}));
    title = `<span class="w">${aptCode}${rwy} ${state.rwyMode === "DEP" ? "SIDS" : "STARS"}</span><span class="g">AVAIL</span>`;
    for (let i = 0; i < 5; i++) {
      if (procs[i]) rows += rowHTML("", "", `&lt;${procs[i]}`, "MULTI-LEG", "c", "g");
      else if (i === 0) rows += rowHTML("", "", "NO PROC IN DB", "", "dim", "w");
      else rows += rowHTML("", "", "", "");
    }
    rows += rowHTML("", "", "&lt;RETURN", "F-PLN&gt;", "w", "a");
  } else if (state.page === "VIASEL") {
    const rwyObj = NAVDB.airports[state.to]?.rwys?.[state.arrRwy];
    const vias = Object.keys(rwyObj?.vias || {});
    title = `<span class="w">${state.to}${state.arrRwy} VIAS</span><span class="g">${state.arrStar}</span>`;
    for (let i = 0; i < 5; i++) {
      if (vias[i]) rows += rowHTML("", "", `&lt;${vias[i]}`, "APPR VIA", "c", "g");
      else rows += rowHTML("", "", "", "");
    }
    rows += rowHTML("", "", "&lt;RETURN", "NO VIA&gt;", "w", "a");
  } else if (state.page === "VERTREV") {
    const w = state.fpln[state.revIdx] || { id: "WPT", spd: "---", alt: "---" };
    title = `<span class="w">VERT REV AT</span><span class="g">${w.id}</span>`;
    rows += rowHTML("EFOB", "EXTRA", "5.4", "1.8", "g", "g");
    rows += rowHTML("CLB SPD LIM", "", "250/10000", "", "m", "w");
    rows += rowHTML("SPD CSTR", "ALT CSTR", w.spd, w.alt, "m", "m");
    rows += rowHTML("MACH/START WPT", "", ".78/---", "", "c", "w");
    rows += rowHTML("", "", "", "WIND&gt;", "w", "w");
    rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
  } else if (state.page === "PERF") {
    if (state.subPage === 0) {
      title = `<span class="w">TAKE OFF</span><span class="g">RWY ${state.depRwy || "--"}</span>`;
      rows += rowHTML("V1", "FLP RETR", state.v1 || "___", `F=${pc.fRetr}`, state.v1 ? "c" : "a", "g");
      rows += rowHTML("VR", "SLT RETR", state.vr || "___", `S=${pc.sRetr}`, state.vr ? "c" : "a", "g");
      rows += rowHTML("V2", "FLAPS/THS", state.v2 || "___", `${state.flaps || "_"}/${state.ths || "____"}`, state.v2 ? "c" : "a", "c");
      rows += rowHTML("TRANS ALT", "FLEX TO TEMP", state.toTransAlt, state.flexTemp ? `[${state.flexTemp}&deg;]` : "[  ]", "c", "c");
      rows += rowHTML("THR RED/ACC", "ENG OUT ACC", `${state.thrRed}/${state.accAlt}`, state.eoAcc, "c", "c");
      rows += rowHTML("", "NEXT", "", "PHASE&gt;", "w", "w");
    } else if (state.subPage === 1) {
      const pAlt = state.predAlt || state.crzFl || "330";
      title = `<span class="w">CLB</span><span class="g">${state.clbSelSpd ? "SELECTED" : "MANAGED"}</span>`;
      rows += rowHTML("ACT MODE", "CI", state.clbSelSpd ? "SELECTED" : "ECON", state.costIndex || "25", "g", "c");
      rows += rowHTML("MANAGED", "EXPEDITE", state.clbSelSpd ? `*${state.clbSelSpd}` : "290 / .78", "250 / .76", state.clbSelSpd ? "c" : "m", "g");
      rows += rowHTML("PRED TO", "UTC / DIST", `FL${pAlt}`, "0142 / 94", "c", "g");
      rows += rowHTML("GREEN DOT", "", `${pc.gDot}`, "", "g", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("PREV", "NEXT", "&lt;PHASE", "PHASE&gt;", "w", "w");
    } else if (state.subPage === 2) {
      title = `<span class="w">CRZ</span><span class="g">${state.crzSelSpd ? "SELECTED" : "MANAGED"}</span>`;
      rows += rowHTML("ACT MODE", "CI", state.crzSelSpd ? "SELECTED" : "ECON", state.costIndex || "25", "g", "c");
      rows += rowHTML("MANAGED", "DES CABIN RATE", state.crzSelSpd ? `*${state.crzSelSpd}` : ".78", "-350", state.crzSelSpd ? "c" : "m", "g");
      rows += rowHTML("OPT FL", "REC MAX", `FL${pc.optFl}`, `FL${pc.maxFl}`, "g", "g");
      rows += rowHTML("STEP ALTS", "", "NONE", "", "w", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("PREV", "NEXT", "&lt;PHASE", "PHASE&gt;", "w", "w");
    } else {
      title = `<span class="w">APPR</span><span class="g">ILS ${state.arrRwy || "--"}</span>`;
      rows += rowHTML("QNH", "FINAL", state.apprQnh, `ILS${state.arrRwy || "--"}`, "c", "g");
      rows += rowHTML("TEMP", "MDA", `${state.apprTemp}&deg;`, state.apprMda || "[   ]", "c", "c");
      rows += rowHTML("MAG WIND", "DH", state.apprWind, state.apprDh || "[   ]", "c", "c");
      rows += rowHTML("TRANS ALT", "VAPP / VLS", state.apprTransAlt, `${pc.vapp} / ${pc.vls}`, "c", "g");
      rows += rowHTML("LDG CONF", "", state.ldgConf, "", "c", "w");
      rows += rowHTML("PREV", "", "&lt;PHASE", "", "w", "w");
    }
  } else if (state.page === "RADNAV") {
    title = `<span class="w">RAD NAV</span><span></span>`;
    rows += rowHTML("VOR1/FREQ", "FREQ/VOR2", state.vor1 || "MNL/113.80", state.vor2 || "114.30/MCT", "c", "c");
    rows += rowHTML("CRS", "CRS", "242", "042", "c", "c");
    rows += rowHTML("ILS /FREQ", "", state.ilsFreq ? `ICBA/${state.ilsFreq}` : "____/___.__", "", "c", "w");
    rows += rowHTML("CRS", "", state.ilsCrs || "___", "", "c", "w");
    rows += rowHTML("ADF1/FREQ", "FREQ/ADF2", "[  ]/[   .]", "[   .]/[  ]", "c", "c");
    rows += rowHTML("", "", "", "");
  } else if (state.page === "PROG") {
    title = `<span class="w">PROG</span><span class="g">${state.fltNbr || "A320"}</span>`;
    rows += rowHTML("CRZ", "OPT / REC MAX", `FL${state.crzFl || "330"}`, `FL${pc.optFl} / FL${pc.maxFl}`, "c", "g");
    rows += rowHTML("REPORT", "", "", "POSITION&gt;", "w", "w");
    rows += rowHTML("UPDATE AT", "", "[    ]", "", "c", "w");
    rows += rowHTML("BRG / DIST", "TO", "142&deg; / 298", state.to || "----", "g", "g");
    rows += rowHTML("PREDICTIVE", "GPS", "GPS PRIMARY", "HIGH", "g", "g");
    rows += rowHTML("REQUIRED", "ESTIMATED", "0.30NM", "0.04NM", "c", "g");
  } else if (state.page === "DIR") {
    title = `<span class="w">DIR TO</span><span></span>`;
    rows += rowHTML("WAYPOINT", "", "[     ]", "", "a", "w");
    for (let i = 1; i <= 4; i++) {
      const w = state.fpln[i];
      rows += rowHTML("", "", w && !w.isDisc ? `&lt;${w.id}` : "", "", "c", "w");
    }
    rows += rowHTML("", "", "DIR TO", "WITH ABEAM&gt;", "w", "w");
  } else if (state.page === "FUEL") {
    const tow = getTow();
    title = `<span class="w">FUEL PRED</span><span class="g">${state.fltNbr || "A320"}</span>`;
    rows += rowHTML("AT", "EFOB / UTC", state.to || "DEST", "4.2 / 0215", "g", "g");
    rows += rowHTML("ALTN", "EFOB / UTC", state.altn || "----", "3.1 / 0245", "c", "g");
    rows += rowHTML("GW / CG", "FOB", `${tow} / 27.5`, state.blockFuel || "6.8", "g", "c");
    rows += rowHTML("RTE RSV/%", "CRZ TEMP", "0.2 / 5.0", `${state.crzTemp || "-41"}&deg;`, "c", "c");
    rows += rowHTML("FINAL/TIME", "EXTRA/TIME", "1.0 / 0030", "1.9 / 0045", "c", "g");
    rows += rowHTML("", "", "", "");
  } else if (state.page === "SECFPLN") {
    title = `<span class="w">SEC INDEX</span><span></span>`;
    rows += rowHTML("", "", "&lt;COPY ACTIVE", "SEC F-PLN&gt;", "c", "w");
    rows += rowHTML("", "", state.secFpln.length ? "&lt;ACTIVATE SEC" : "", "PERF&gt;", "a", "w");
    rows += rowHTML("", "", "&lt;DELETE SEC", "INIT&gt;", "w", "w");
    rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
  } else {
    title = `<span class="w">${state.page}</span><span></span>`;
    rows += rowHTML("", "", "SYSTEM READY", "", "g", "w");
    rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
  }

  crt.innerHTML = `<div class="title-row">${title}</div>${rows}<div class="scratch-row"><span class="w">${state.scratchpad}</span><span></span></div>`;
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    const txt = evt.target.result;
    try {
      if (file.name.endsWith(".json")) {
        localStorage.setItem("mcdu_custom_navdata", txt);
        rebuildNavDB(); state.scratchpad = "NAVDATA LOADED";
      } else {
        const s = document.createElement("script"); s.textContent = txt; document.body.appendChild(s);
        rebuildNavDB(); state.scratchpad = "REGION DB LOADED";
      }
    } catch (err) { state.scratchpad = "LOAD ERROR"; }
    render();
  };
  reader.readAsText(file);
}

function showDbInfo() {
  state.scratchpad = `DB: ${Object.keys(NAVDB.airports).length} APTS / ${Object.keys(NAVDB.airways).length} AWYS`;
  render();
}

rebuildNavDB();
render();
