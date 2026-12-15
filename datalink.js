// A320 Thales FMS2 Secondary F-PLN & Datalink (ATC COMM / ACARS / CFDS) Extension (datalink.js)
(function() {
  state.secScroll = 0;
  state.atcCenter = "RPHI";
  state.atcLoggedOn = false;
  state.atcReqType = "FL350";
  state.atcMsgs = [
    { dir: "UPLINK", txt: "LOGON ACCEPTED RPHI" }
  ];
  state.acarsMetarReq = "";
  state.acarsMetarRes = "";
  state.acarsLoadSent = false;

  const origSlew = window.slew;
  window.slew = function(dir) {
    if (state.page === "SECFPLNVIEW") {
      if (dir === "UP" && state.secScroll > 0) { state.secScroll--; render(); return; }
      if (dir === "DOWN" && state.secScroll < Math.max(0, state.secFpln.length - 4)) { state.secScroll++; render(); return; }
    }
    origSlew(dir);
  };

  const origPressLSK = window.pressLSK;
  window.pressLSK = function(key) {
    const sp = state.scratchpad.trim();

    // Enhanced SEC INDEX Page
    if (state.page === "SECFPLN") {
      if (key === "1L") {
        state.secFpln = JSON.parse(JSON.stringify(state.fpln));
        state.scratchpad = "SEC COPIED";
        render(); return;
      }
      if (key === "2L" && state.secFpln.length) {
        state.fpln = JSON.parse(JSON.stringify(state.secFpln));
        setPage("FPLN"); return;
      }
      if (key === "3L" && state.secFpln.length) {
        state.secFpln = [];
        state.scratchpad = "SEC DELETED";
        render(); return;
      }
      if (key === "4L" && state.secFpln.length) {
        const tmp = JSON.parse(JSON.stringify(state.fpln));
        state.fpln = JSON.parse(JSON.stringify(state.secFpln));
        state.secFpln = tmp;
        state.scratchpad = "ACTIVE SWAPPED";
        setPage("FPLN"); return;
      }
      if (key === "1R") {
        state.secScroll = 0;
        setPage("SECFPLNVIEW"); return;
      }
    }

    // SEC F-PLN Direct Waypoint Editing
    if (state.page === "SECFPLNVIEW") {
      if (key === "6L") { setPage("SECFPLN"); return; }
      const rowMap = { "1L":0, "2L":1, "3L":2, "4L":3, "5L":4 };
      if (rowMap[key] !== undefined) {
        const idx = state.secScroll + rowMap[key];
        if (idx < state.secFpln.length) {
          if (sp === "CLR") {
            if (!state.secFpln[idx].isApt) state.secFpln.splice(idx, 1);
            state.scratchpad = "";
          } else if (sp.length > 0) {
            state.secFpln.splice(idx, 0, { id: sp, spd: "250", alt: "FL220" });
            state.scratchpad = "";
          }
          render(); return;
        }
      }
    }

    // MCDU MENU Subsystems: ACARS (2L) & CFDS (4L)
    if (state.page === "MENU") {
      if (key === "2L") { setPage("ACARS"); return; }
      if (key === "4L") { setPage("CFDS"); return; }
    }

    // ACARS / AOC Menu
    if (state.page === "ACARS") {
      if (key === "6L") { setPage("MENU"); return; }
      if (key === "1L") { setPage("ACARSMETAR"); return; }
      if (key === "2L") { setPage("ACARSLOAD"); return; }
    }

    if (state.page === "ACARSMETAR") {
      if (key === "6L") { setPage("ACARS"); return; }
      if (key === "1L" && sp) {
        state.acarsMetarReq = sp;
        state.scratchpad = "";
        render(); return;
      }
      if (key === "6R" && state.acarsMetarReq) {
        const apt = state.acarsMetarReq;
        const rwy = Object.keys(NAVDB.airports[apt]?.rwys || {})[0] || "24";
        state.acarsMetarRes = `${apt} 0200Z 06008KT 9999 FEW025 29/22 Q1012 RWY${rwy}`;
        state.scratchpad = "METAR RECEIVED";
        render(); return;
      }
    }

    if (state.page === "ACARSLOAD") {
      if (key === "6L") { setPage("ACARS"); return; }
      if (key === "6R") {
        state.zfw = "59.1"; state.zfwcg = "28.2"; state.blockFuel = "7.2";
        state.acarsLoadSent = true;
        state.scratchpad = "LOADSHEET UPLINKED";
        render(); return;
      }
    }

    // CFDS Menu
    if (state.page === "CFDS") {
      if (key === "6L") { setPage("MENU"); return; }
      if (key === "1L") { setPage("CFDSREPORT"); return; }
    }

    if (state.page === "CFDSREPORT") {
      if (key === "6L") { setPage("CFDS"); return; }
    }

    // ATC COMM (CPDLC) Pages
    if (state.page === "ATCCOMM") {
      if (key === "1L") { setPage("ATCREQ"); return; }
      if (key === "2L") { setPage("ATCREP"); return; }
      if (key === "3L") { setPage("ATCMSG"); return; }
      if (key === "1R") { setPage("ATCLOGON"); return; }
    }

    if (state.page === "ATCLOGON") {
      if (key === "6L") { setPage("ATCCOMM"); return; }
      if (key === "1L" && sp) {
        state.atcCenter = sp;
        state.scratchpad = "";
        render(); return;
      }
      if (key === "6R") {
        state.atcLoggedOn = !state.atcLoggedOn;
        const statusTxt = state.atcLoggedOn ? `LOGON ACCEPTED ${state.atcCenter}` : `LOGOFF ${state.atcCenter}`;
        state.atcMsgs.unshift({ dir: "SYS", txt: statusTxt });
        state.scratchpad = state.atcLoggedOn ? "ATC LOGON ACTIVE" : "ATC LOGGED OFF";
        render(); return;
      }
    }

    if (state.page === "ATCREQ") {
      if (key === "6L") { setPage("ATCCOMM"); return; }
      if (key === "1L" && sp) { state.atcReqType = sp; state.scratchpad = ""; render(); return; }
      if (key === "2L") { state.atcReqType = "DIR TO " + (state.fpln[2]?.id || "NEXT"); render(); return; }
      if (key === "3L") { state.atcReqType = "SPD MACH .79"; render(); return; }
      if (key === "6R") {
        if (!state.atcLoggedOn) { state.scratchpad = "NO ATC LOGON"; render(); return; }
        state.atcMsgs.unshift({ dir: "DOWNLINK", txt: `REQ ${state.atcReqType}` });
        state.atcMsgs.unshift({ dir: "UPLINK", txt: `WILCO / ROGER ${state.atcReqType}` });
        state.scratchpad = "ATC REQ SENT";
        render(); return;
      }
    }

    if (state.page === "ATCREP") {
      if (key === "6L") { setPage("ATCCOMM"); return; }
      if (key === "6R") {
        if (!state.atcLoggedOn) { state.scratchpad = "NO ATC LOGON"; render(); return; }
        const pos = state.fpln[1]?.id || state.from || "POS";
        state.atcMsgs.unshift({ dir: "DOWNLINK", txt: `POS REPORT ${pos} FL${state.crzFl || "330"}` });
        state.scratchpad = "POS REPORT SENT";
        render(); return;
      }
    }

    if (state.page === "ATCMSG") {
      if (key === "6L") { setPage("ATCCOMM"); return; }
      if (key === "6R") { state.atcMsgs = []; render(); return; }
    }

    origPressLSK(key);
  };

  const origRender = window.render;
  window.render = function() {
    const crt = document.getElementById("crtScreen");
    let title = "", rows = "";

    if (state.page === "SECFPLN") {
      title = `<span class="w">SEC INDEX</span><span></span>`;
      rows += rowHTML("", "", "&lt;COPY ACTIVE", "SEC F-PLN&gt;", "c", "c");
      rows += rowHTML("", "", state.secFpln.length ? "&lt;ACTIVATE SEC" : "", "PERF&gt;", "a", "w");
      rows += rowHTML("", "", state.secFpln.length ? "&lt;DELETE SEC" : "", "INIT&gt;", "w", "w");
      rows += rowHTML("", "", state.secFpln.length ? "&lt;SWAP ACTIVE" : "", "", "c", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "", "");
    } else if (state.page === "SECFPLNVIEW") {
      title = `<span class="w">SEC F-PLN</span><span class="w">${state.fltNbr || "A320"}</span>`;
      for (let i = 0; i < 5; i++) {
        const w = state.secFpln[state.secScroll + i];
        if (!w) rows += rowHTML("", "", "", "");
        else if (w.isDisc) rows += rowHTML("", "", w.id, "", "w", "w");
        else rows += rowHTML(i === 0 ? "FROM" : (w.proc || ""), "SPD/ALT", w.id, `${w.spd}/${w.alt}`, "w", "c");
      }
      rows += rowHTML("", "", "&lt;SEC INDEX", "", "w", "w");
    } else if (state.page === "MENU") {
      title = `<span class="w">MCDU MENU</span><span></span>`;
      rows += rowHTML("", "", "&lt;FMGC (REQ)", "SELECT&gt;", "g", "w");
      rows += rowHTML("", "", "&lt;ACARS", "", "c", "w");
      rows += rowHTML("", "", "&lt;AIDS", "", "dim", "w");
      rows += rowHTML("", "", "&lt;CFDS", "", "c", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "", "RETURN&gt;", "w", "w");
    } else if (state.page === "ACARS") {
      title = `<span class="w">AOC MENU</span><span class="g">VHF3 DATA</span>`;
      rows += rowHTML("", "", "&lt;WEATHER REQ", "", "c", "w");
      rows += rowHTML("", "", "&lt;LOADSHEET", "", "c", "w");
      rows += rowHTML("", "", "&lt;OOOI TIMES", "", "dim", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "ACARSMETAR") {
      title = `<span class="w">AOC WEATHER</span><span></span>`;
      rows += rowHTML("AIRPORT", "", state.acarsMetarReq || "[    ]", "", "c", "w");
      rows += rowHTML("REPORT", "", state.acarsMetarRes ? state.acarsMetarRes.slice(0, 24) : "NO DATA", "", "g", "w");
      rows += rowHTML("", "", state.acarsMetarRes ? state.acarsMetarRes.slice(24) : "", "", "g", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "SEND REQ*&gt;", "w", "a");
    } else if (state.page === "ACARSLOAD") {
      title = `<span class="w">AOC LOADSHEET</span><span class="g">${state.acarsLoadSent ? "RCVD" : "STBY"}</span>`;
      rows += rowHTML("ZFW / ZFWCG", "", `${state.zfw || "59.1"} / ${state.zfwcg || "28.2"}`, "", "g", "w");
      rows += rowHTML("BLOCK FUEL", "", `${state.blockFuel || "7.2"} T`, "", "g", "w");
      rows += rowHTML("", "", "PRESS ACCEPT TO", "", "dim", "w");
      rows += rowHTML("", "", "LOAD INTO INIT B", "", "dim", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "ACCEPT*&gt;", "w", "a");
    } else if (state.page === "CFDS") {
      title = `<span class="w">CFDS</span><span class="g">NORMAL</span>`;
      rows += rowHTML("", "", "&lt;LAST LEG REPORT", "", "c", "w");
      rows += rowHTML("", "", "&lt;PREVIOUS LEGS", "", "dim", "w");
      rows += rowHTML("", "", "&lt;AVIONICS STATUS", "", "dim", "w");
      rows += rowHTML("", "", "&lt;SYSTEM REPORT/TEST", "", "dim", "w");
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "CFDSREPORT") {
      title = `<span class="w">LAST LEG REPORT</span><span></span>`;
      rows += rowHTML("DATE", "UTC", "15DEC", "0214", "g", "g");
      rows += rowHTML("", "", "NO FAULT MESSAGES", "", "g", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "", "w", "w");
    } else if (state.page === "ATCCOMM") {
      title = `<span class="w">ATC MENU</span><span class="${state.atcLoggedOn ? "g" : "a"}">${state.atcLoggedOn ? state.atcCenter : "NO LOGON"}</span>`;
      rows += rowHTML("", "", "&lt;REQUEST", "LOGON/STATUS&gt;", "c", "c");
      rows += rowHTML("", "", "&lt;POS REPORT", "EMERGENCY&gt;", "c", "a");
      rows += rowHTML("", "", "&lt;MSG RECORD", "", "c", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
    } else if (state.page === "ATCLOGON") {
      title = `<span class="w">ATC LOGON/STATUS</span><span></span>`;
      rows += rowHTML("ATC CENTER", "STATUS", state.atcCenter, state.atcLoggedOn ? "ACTIVE" : "IDLE", "c", state.atcLoggedOn ? "g" : "a");
      rows += rowHTML("FLT ID", "", state.fltNbr || "PAL1845", "", "g", "w");
      rows += rowHTML("ADS-C", "", "ARMED", "", "g", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", state.atcLoggedOn ? "LOGOFF*&gt;" : "LOGON*&gt;", "w", "a");
    } else if (state.page === "ATCREQ") {
      title = `<span class="w">ATC REQUEST</span><span></span>`;
      rows += rowHTML("ALT / LEVEL", "", state.atcReqType, "", "c", "w");
      rows += rowHTML("", "", "&lt;DIR TO NEXT", "", "c", "w");
      rows += rowHTML("", "", "&lt;SPEED MACH .79", "", "c", "w");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "XMIT*&gt;", "w", "a");
    } else if (state.page === "ATCREP") {
      title = `<span class="w">ATC POS REPORT</span><span></span>`;
      rows += rowHTML("OVHD", "UTC", state.fpln[1]?.id || state.from || "----", "0214", "g", "g");
      rows += rowHTML("ALT", "NEXT", `FL${state.crzFl || "330"}`, state.fpln[2]?.id || "----", "g", "g");
      rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", ""); rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "XMIT*&gt;", "w", "a");
    } else if (state.page === "ATCMSG") {
      title = `<span class="w">ATC MSG RECORD</span><span></span>`;
      for (let i = 0; i < 4; i++) {
        const m = state.atcMsgs[i];
        rows += m ? rowHTML(m.dir, "", m.txt.slice(0, 24), "", m.dir === "UPLINK" ? "g" : "c", "w") : rowHTML("", "", "", "");
      }
      rows += rowHTML("", "", "", "");
      rows += rowHTML("", "", "&lt;RETURN", "ERASE ALL&gt;", "w", "a");
    } else {
      origRender();
      return;
    }

    crt.innerHTML = `<div class="title-row">${title}</div>${rows}<div class="scratch-row"><span class="w">${state.scratchpad}</span><span></span></div>`;
  };

  render();
})();
