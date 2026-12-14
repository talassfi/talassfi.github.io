// Philippine Regional Navigation Database (RP) for A320 MCDU Trainer
window.NAVDATA_REGIONS = window.NAVDATA_REGIONS || {};

window.NAVDATA_REGIONS["RP"] = {
  regionName: "Philippines (RPHI)",
  airports: {
    "RPLL": {
      name: "MANILA / NINOY AQUINO",
      elev: 75,
      rwys: {
        "06": { ils: "109.10", crs: "062", sids: ["OLIV1A", "LUB1A", "CAB1A"] },
        "24": { ils: "111.50", crs: "242", sids: ["OLIV2B", "LUB2B", "CAB2B"] },
        "13": { ils: "", crs: "133", sids: ["LUB1C", "CAB1C"] },
        "31": { ils: "110.30", crs: "313", sids: ["OLIV3D", "LUB3D"] }
      }
    },
    "RPLC": {
      name: "CLARK INTL",
      elev: 484,
      rwys: {
        "02R": { ils: "110.50", crs: "020", sids: ["CLK1A", "CAB1C"] },
        "20L": { ils: "109.70", crs: "200", sids: ["CLK2B", "OLIV2C"] },
        "02L": { ils: "", crs: "020", sids: [] },
        "20R": { ils: "", crs: "200", sids: [] }
      }
    },
    "RPVM": {
      name: "MACTAN-CEBU INTL",
      elev: 31,
      rwys: {
        "04": { ils: "110.90", crs: "042", stars: ["MCT1A", "ROXA1A"] },
        "22": { ils: "109.50", crs: "222", stars: ["MCT2B", "ROXA2B"] }
      }
    },
    "RPMD": {
      name: "DAVAO / FRANCISCO BANGOY",
      elev: 96,
      rwys: {
        "05": { ils: "109.90", crs: "052", stars: ["DVO1A", "MCT1D"] },
        "23": { ils: "110.70", crs: "232", stars: ["DVO2B", "MCT2D"] }
      }
    },
    "RPVI": {
      name: "ILOILO INTL",
      elev: 162,
      rwys: {
        "02": { ils: "111.10", crs: "021", stars: ["ILO1A", "ROXA1I"] },
        "20": { ils: "", crs: "201", stars: ["ILO2B"] }
      }
    },
    "RPVB": {
      name: "BACOLOD-SILAY",
      elev: 81,
      rwys: {
        "03": { ils: "110.10", crs: "031", stars: ["BCD1A"] },
        "21": { ils: "", crs: "211", stars: ["BCD2B"] }
      }
    },
    "RPVP": {
      name: "PUERTO PRINCESA",
      elev: 71,
      rwys: {
        "09": { ils: "109.30", crs: "092", stars: ["PPS1A"] },
        "27": { ils: "", crs: "272", stars: ["PPS2B"] }
      }
    },
    "RPVK": {
      name: "KALIBO INTL",
      elev: 14,
      rwys: {
        "05": { ils: "111.30", crs: "051", stars: ["KLO1A"] },
        "23": { ils: "", crs: "231", stars: ["KLO2B"] }
      }
    },
    "RPVE": {
      name: "CATICLAN / GODFREY P RAMOS",
      elev: 16,
      rwys: {
        "06": { ils: "", crs: "061", stars: ["MPH1A"] },
        "24": { ils: "", crs: "241", stars: ["MPH2B"] }
      }
    },
    "RPUB": {
      name: "BAGUIO / LOAKAN",
      elev: 4251,
      rwys: {
        "09": { ils: "", crs: "090", stars: [] },
        "27": { ils: "", crs: "270", stars: [] }
      }
    },
    "RPLI": {
      name: "LAOAG INTL",
      elev: 25,
      rwys: {
        "01": { ils: "110.30", crs: "011", stars: ["LAO1A"] },
        "19": { ils: "", crs: "191", stars: ["LAO2B"] }
      }
    },
    "RPMZ": {
      name: "ZAMBOANGA INTL",
      elev: 33,
      rwys: {
        "09": { ils: "109.50", crs: "092", stars: ["ZAM1A"] },
        "27": { ils: "", crs: "272", stars: ["ZAM2B"] }
      }
    },
    "RPMY": {
      name: "LAGUINDINGAN (CDO)",
      elev: 190,
      rwys: {
        "09": { ils: "110.50", crs: "091", stars: ["CGY1A"] },
        "27": { ils: "", crs: "271", stars: ["CGY2B"] }
      }
    },
    "RPVA": {
      name: "TACLOBAN / D Z ROMUALDEZ",
      elev: 10,
      rwys: {
        "18": { ils: "109.70", crs: "180", stars: ["TAC1A"] },
        "36": { ils: "", crs: "360", stars: ["TAC2B"] }
      }
    },
    "RPLP": {
      name: "BICOL INTL (DARAGA)",
      elev: 201,
      rwys: {
        "05": { ils: "110.90", crs: "051", stars: ["DRP1A"] },
        "23": { ils: "", crs: "231", stars: ["DRP2B"] }
      }
    }
  },
  waypoints: {
    "OLIVA": { lat: "1415.2N", lon: "12055.0E" },
    "LUB":   { lat: "1351.0N", lon: "12007.8E" },
    "CAB":   { lat: "1528.8N", lon: "12057.2E" },
    "JOM":   { lat: "1406.5N", lon: "12202.0E" },
    "ROXAS": { lat: "1135.4N", lon: "12245.1E" },
    "MCT":   { lat: "1018.5N", lon: "12358.8E" },
    "DVO":   { lat: "0707.8N", lon: "12538.9E" },
    "ILO":   { lat: "1049.8N", lon: "12229.6E" },
    "PPS":   { lat: "0944.5N", lon: "11845.5E" },
    "LAO":   { lat: "1810.7N", lon: "12031.9E" },
    "ZAM":   { lat: "0655.3N", lon: "12203.6E" },
    "CGY":   { lat: "0836.7N", lon: "12427.4E" },
    "TAC":   { lat: "1113.6N", lon: "12501.6E" },
    "ALBAY": { lat: "1309.5N", lon: "12343.8E" },
    "LIP":   { lat: "1357.3N", lon: "12107.5E" },
    "SANJ":  { lat: "1221.4N", lon: "12102.8E" }
  }
};
