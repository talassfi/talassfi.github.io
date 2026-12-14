// Philippine Regional Navigation Database (RP) - Full Multi-Leg SID/STAR, VIAs & Airways
window.NAVDATA_REGIONS = window.NAVDATA_REGIONS || {};

window.NAVDATA_REGIONS["RP"] = {
  regionName: "Philippines (RPHI) - Full Procedures",
  airports: {
    "RPLL": {
      name: "MANILA / NINOY AQUINO",
      elev: 75,
      rwys: {
        "06": {
          ils: "109.10", crs: "062",
          sids: {
            "OLIV1A": [
              { id: "PL061", spd: "210", alt: "2500" },
              { id: "PL063", spd: "230", alt: "5000" },
              { id: "OLIVA", spd: "250", alt: "9500" }
            ],
            "LUB1A": [
              { id: "PL061", spd: "210", alt: "2500" },
              { id: "NAIA1", spd: "230", alt: "6000" },
              { id: "LUB",   spd: "250", alt: "FL120" }
            ],
            "CAB1A": [
              { id: "PL062", spd: "210", alt: "3000" },
              { id: "CAB",   spd: "250", alt: "FL110" }
            ]
          },
          stars: {
            "JOM1A": [
              { id: "JOM",   spd: "250", alt: "FL130" },
              { id: "LIP",   spd: "220", alt: "7000" },
              { id: "PL402", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "LIP": [
              { id: "PL405", spd: "190", alt: "3000" },
              { id: "FI06",  spd: "170", alt: "2100" }
            ]
          }
        },
        "24": {
          ils: "111.50", crs: "242",
          sids: {
            "OLIV2B": [
              { id: "PL241", spd: "210", alt: "2000" },
              { id: "CAVIT", spd: "230", alt: "5500" },
              { id: "OLIVA", spd: "250", alt: "9500" }
            ],
            "LUB2B": [
              { id: "PL241", spd: "210", alt: "2000" },
              { id: "CORRE", spd: "240", alt: "7000" },
              { id: "LUB",   spd: "250", alt: "FL120" }
            ],
            "CAB2B": [
              { id: "PL242", spd: "210", alt: "3000" },
              { id: "POLIL", spd: "240", alt: "8000" },
              { id: "CAB",   spd: "250", alt: "FL110" }
            ]
          },
          stars: {
            "JOM2B": [
              { id: "JOM",   spd: "250", alt: "FL140" },
              { id: "TANAY", spd: "220", alt: "8000" },
              { id: "PL504", spd: "200", alt: "4500" }
            ],
            "LUB2S": [
              { id: "LUB",   spd: "250", alt: "FL130" },
              { id: "TAGAY", spd: "220", alt: "7000" },
              { id: "PL506", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "TANAY": [
              { id: "PL508", spd: "190", alt: "3200" },
              { id: "FI24",  spd: "170", alt: "2000" }
            ],
            "TAGAY": [
              { id: "PL509", spd: "190", alt: "3000" },
              { id: "FI24",  spd: "170", alt: "2000" }
            ]
          }
        },
        "13": { ils: "", crs: "133", sids: { "LUB1C": [{ id: "LUB", spd: "250", alt: "FL110" }] }, stars: {}, vias: {} },
        "31": { ils: "110.30", crs: "313", sids: { "OLIV3D": [{ id: "OLIVA", spd: "250", alt: "9500" }] }, stars: {}, vias: {} }
      }
    },
    "RPVM": {
      name: "MACTAN-CEBU INTL",
      elev: 31,
      rwys: {
        "04": {
          ils: "110.90", crs: "042",
          sids: {
            "MCT1D": [
              { id: "VM041", spd: "210", alt: "2500" },
              { id: "MCT",   spd: "250", alt: "8000" }
            ]
          },
          stars: {
            "ROXA1A": [
              { id: "ROXAS", spd: "260", alt: "FL160" },
              { id: "BANTN", spd: "240", alt: "9000" },
              { id: "VM402", spd: "210", alt: "5000" }
            ],
            "MCT1A": [
              { id: "DUMAG", spd: "250", alt: "FL120" },
              { id: "BOHOL", spd: "220", alt: "6000" },
              { id: "VM404", spd: "200", alt: "3500" }
            ]
          },
          vias: {
            "BOHOL": [
              { id: "VM406", spd: "185", alt: "2500" },
              { id: "FI04",  spd: "165", alt: "1800" }
            ]
          }
        },
        "22": {
          ils: "109.50", crs: "222",
          sids: {
            "MCT2D": [
              { id: "VM221", spd: "210", alt: "2500" },
              { id: "MCT",   spd: "250", alt: "8000" }
            ]
          },
          stars: {
            "ROXA2B": [
              { id: "ROXAS", spd: "260", alt: "FL160" },
              { id: "DANAO", spd: "220", alt: "6500" },
              { id: "VM502", spd: "200", alt: "3800" }
            ]
          },
          vias: {
            "DANAO": [
              { id: "VM505", spd: "185", alt: "2600" },
              { id: "FI22",  spd: "165", alt: "1700" }
            ]
          }
        }
      }
    },
    "RPMD": {
      name: "DAVAO / FRANCISCO BANGOY",
      elev: 96,
      rwys: {
        "05": {
          ils: "109.90", crs: "052",
          sids: { "DVO1A": [{ id: "MD051", spd: "210", alt: "3000" }, { id: "DVO", spd: "250", alt: "9000" }] },
          stars: { "MCT1D": [{ id: "CGY", spd: "260", alt: "FL180" }, { id: "BUKID", spd: "230", alt: "9000" }, { id: "MD402", spd: "200", alt: "4500" }] },
          vias: { "BUKID": [{ id: "FI05", spd: "170", alt: "2200" }] }
        },
        "23": {
          ils: "110.70", crs: "232",
          sids: { "DVO2B": [{ id: "MD231", spd: "210", alt: "3000" }, { id: "DVO", spd: "250", alt: "9000" }] },
          stars: { "DVO2S": [{ id: "MATI", spd: "240", alt: "FL110" }, { id: "SAMAL", spd: "200", alt: "4000" }] },
          vias: { "SAMAL": [{ id: "FI23", spd: "170", alt: "2000" }] }
        }
      }
    },
    "RPLC": {
      name: "CLARK INTL",
      elev: 484,
      rwys: {
        "02R": {
          ils: "110.50", crs: "020",
          sids: { "CAB1C": [{ id: "CRK01", spd: "210", alt: "3500" }, { id: "CAB", spd: "250", alt: "9000" }] },
          stars: { "CAB1S": [{ id: "CAB", spd: "240", alt: "8000" }, { id: "ARAYA", spd: "200", alt: "4500" }] },
          vias: { "ARAYA": [{ id: "FI02R", spd: "170", alt: "2500" }] }
        },
        "20L": {
          ils: "109.70", crs: "200",
          sids: { "OLIV2C": [{ id: "CRK21", spd: "210", alt: "3500" }, { id: "OLIVA", spd: "250", alt: "10000" }] },
          stars: { "LAO2S": [{ id: "TARLC", spd: "240", alt: "8500" }, { id: "BAMBA", spd: "200", alt: "4500" }] },
          vias: { "BAMBA": [{ id: "FI20L", spd: "170", alt: "2400" }] }
        }
      }
    }
  },
  airways: {
    "W9":   ["OLIVA", "SANJ", "ROXAS", "MCT"],
    "B462": ["LUB", "SANJ", "MCT", "CGY", "DVO"],
    "W11":  ["CAB", "TARLC", "LAO"],
    "A583": ["JOM", "ALBAY", "TAC", "MCT"],
    "W16":  ["LUB", "PPS"]
  },
  waypoints: {
    "OLIVA": { lat: "1415.2N", lon: "12055.0E" },
    "LUB":   { lat: "1351.0N", lon: "12007.8E" },
    "CAB":   { lat: "1528.8N", lon: "12057.2E" },
    "JOM":   { lat: "1406.5N", lon: "12202.0E" },
    "SANJ":  { lat: "1221.4N", lon: "12102.8E" },
    "ROXAS": { lat: "1135.4N", lon: "12245.1E" },
    "MCT":   { lat: "1018.5N", lon: "12358.8E" },
    "CGY":   { lat: "0836.7N", lon: "12427.4E" },
    "DVO":   { lat: "0707.8N", lon: "12538.9E" },
    "PPS":   { lat: "0944.5N", lon: "11845.5E" },
    "LAO":   { lat: "1810.7N", lon: "12031.9E" },
    "TAC":   { lat: "1113.6N", lon: "12501.6E" },
    "ALBAY": { lat: "1309.5N", lon: "12343.8E" },
    "LIP":   { lat: "1357.3N", lon: "12107.5E" },
    "TANAY": { lat: "1432.1N", lon: "12121.4E" },
    "TAGAY": { lat: "1408.2N", lon: "12058.6E" },
    "BOHOL": { lat: "0956.4N", lon: "12348.2E" },
    "DANAO": { lat: "1032.1N", lon: "12402.5E" },
    "TARLC": { lat: "1529.1N", lon: "12035.4E" }
  }
};
