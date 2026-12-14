// India Regional Navigation Database (IN) for A320 MCDU Trainer
window.NAVDATA_REGIONS = window.NAVDATA_REGIONS || {};

window.NAVDATA_REGIONS["IN"] = {
  regionName: "India (VIDF/VABF/VECF/VOMF)",
  airports: {
    "VIDP": {
      name: "DELHI / INDIRA GANDHI INTL",
      elev: 777,
      rwys: {
        "28":  { ils: "110.30", crs: "281", sids: ["IGID1A", "BUTO1A"], stars: ["DPN1A", "GUDU1A"] },
        "29L": { ils: "110.90", crs: "291", sids: ["IGID2B", "BUTO2B"], stars: ["DPN2B", "GUDU2B"] },
        "29R": { ils: "111.70", crs: "291", sids: ["IGID2C", "BUTO2C"], stars: ["DPN2C", "GUDU2C"] },
        "10":  { ils: "109.50", crs: "101", sids: ["DPN1C"], stars: ["IGID1C"] },
        "11R": { ils: "110.50", crs: "111", sids: ["DPN1D"], stars: ["IGID1D"] },
        "11L": { ils: "111.30", crs: "111", sids: ["DPN1E"], stars: ["IGID1E"] }
      }
    },
    "VABB": {
      name: "MUMBAI / CHHATRAPATI SHIVAJI",
      elev: 39,
      rwys: {
        "27": { ils: "110.30", crs: "273", sids: ["POKA1A", "APAX1A"], stars: ["BBB1A", "DOTI1A"] },
        "09": { ils: "109.50", crs: "093", sids: ["BBB1B", "DOTI1B"], stars: ["POKA1B", "APAX1B"] },
        "14": { ils: "110.10", crs: "141", sids: ["POKA1C"], stars: ["BBB1C"] },
        "32": { ils: "109.90", crs: "321", sids: ["BBB1D"], stars: ["POKA1D"] }
      }
    },
    "VOBL": {
      name: "BENGALURU / KEMPEGOWDA INTL",
      elev: 3000,
      rwys: {
        "09L": { ils: "110.50", crs: "090", sids: ["BIA1A", "ANIP1A"], stars: ["VEMBO1A", "GUNIM1A"] },
        "27R": { ils: "111.10", crs: "270", sids: ["BIA2B", "ANIP2B"], stars: ["VEMBO2B", "GUNIM2B"] },
        "09R": { ils: "109.70", crs: "090", sids: ["BIA1C"], stars: ["VEMBO1C"] },
        "27L": { ils: "111.50", crs: "270", sids: ["BIA2D"], stars: ["VEMBO2D"] }
      }
    },
    "VOMM": {
      name: "CHENNAI INTL",
      elev: 52,
      rwys: {
        "07": { ils: "110.30", crs: "071", sids: ["MMV1A", "KAMGU1A"], stars: ["ELURU1A", "PEXEG1A"] },
        "25": { ils: "109.50", crs: "251", sids: ["MMV2B", "KAMGU2B"], stars: ["ELURU2B", "PEXEG2B"] },
        "12": { ils: "", crs: "123", sids: [], stars: [] },
        "30": { ils: "", crs: "303", sids: [], stars: [] }
      }
    },
    "VECC": {
      name: "KOLKATA / NETAJI SUBHAS",
      elev: 16,
      rwys: {
        "19L": { ils: "110.30", crs: "190", sids: ["CEA1A", "BUBKO1A"], stars: ["AVPOP1A", "DUMDU1A"] },
        "01R": { ils: "109.50", crs: "010", sids: ["CEA2B", "BUBKO2B"], stars: ["AVPOP2B", "DUMDU2B"] },
        "19R": { ils: "110.90", crs: "190", sids: [], stars: [] },
        "01L": { ils: "", crs: "010", sids: [], stars: [] }
      }
    },
    "VOHS": {
      name: "HYDERABAD / RAJIV GANDHI",
      elev: 2024,
      rwys: {
        "09R": { ils: "110.90", crs: "092", sids: ["HIA1A", "BODEL1A"], stars: ["VIKAR1A", "GULBA1A"] },
        "27L": { ils: "109.70", crs: "272", sids: ["HIA2B", "BODEL2B"], stars: ["VIKAR2B", "GULBA2B"] },
        "09L": { ils: "111.30", crs: "092", sids: [], stars: [] },
        "27R": { ils: "110.10", crs: "272", sids: [], stars: [] }
      }
    },
    "VOCI": {
      name: "KOCHI / COCHIN INTL",
      elev: 30,
      rwys: {
        "09": { ils: "109.70", crs: "092", sids: ["CIA1A"], stars: ["BIBOS1A"] },
        "27": { ils: "110.30", crs: "272", sids: ["CIA2B"], stars: ["BIBOS2B"] }
      }
    },
    "VAAH": {
      name: "AHMEDABAD / SARDAR VALLABHBHAI",
      elev: 189,
      rwys: {
        "23": { ils: "110.30", crs: "227", sids: ["AAE1A"], stars: ["TELEM1A"] },
        "05": { ils: "109.50", crs: "047", sids: ["AAE2B"], stars: ["TELEM2B"] }
      }
    },
    "VOGO": {
      name: "GOA / DABOLIM",
      elev: 184,
      rwys: {
        "26": { ils: "110.30", crs: "260", sids: ["GGO1A"], stars: ["DOTIP1A"] },
        "08": { ils: "", crs: "080", sids: ["GGO2B"], stars: ["DOTIP2B"] }
      }
    },
    "VOGA": {
      name: "GOA / MANOHAR INTL (MOPA)",
      elev: 525,
      rwys: {
        "10": { ils: "110.70", crs: "101", sids: ["MOP1A"], stars: ["MOPA1A"] },
        "28": { ils: "109.90", crs: "281", sids: ["MOP2B"], stars: ["MOPA2B"] }
      }
    },
    "VAPO": {
      name: "PUNE INTL",
      elev: 1942,
      rwys: {
        "28": { ils: "110.30", crs: "281", sids: ["PUN1A"], stars: ["BBZ1A"] },
        "10": { ils: "", crs: "101", sids: ["PUN2B"], stars: ["BBZ2B"] }
      }
    },
    "VIJP": {
      name: "JAIPUR INTL",
      elev: 1263,
      rwys: {
        "27": { ils: "110.30", crs: "268", sids: ["JJP1A"], stars: ["GUDU1J"] },
        "09": { ils: "109.50", crs: "088", sids: ["JJP2B"], stars: ["GUDU2J"] }
      }
    },
    "VILK": {
      name: "LUCKNOW / CHAUDHARY CHARAN SINGH",
      elev: 404,
      rwys: {
        "27": { ils: "110.30", crs: "269", sids: ["LKN1A"], stars: ["BUXAR1A"] },
        "09": { ils: "109.50", crs: "089", sids: ["LKN2B"], stars: ["BUXAR2B"] }
      }
    },
    "VOTV": {
      name: "THIRUVANANTHAPURAM INTL",
      elev: 15,
      rwys: {
        "32": { ils: "110.30", crs: "321", sids: ["TVM1A"], stars: ["KADAP1A"] },
        "14": { ils: "109.50", crs: "141", sids: ["TVM2B"], stars: ["KADAP2B"] }
      }
    },
    "VEGT": {
      name: "GUWAHATI / LOKPRIYA GOPINATH",
      elev: 162,
      rwys: {
        "02": { ils: "110.30", crs: "022", sids: ["GGT1A"], stars: ["TEZ1A"] },
        "20": { ils: "", crs: "202", sids: ["GGT2B"], stars: ["TEZ2B"] }
      }
    }
  },
  waypoints: {
    "DPN":   { lat: "2834.0N", lon: "07706.5E" },
    "BBB":   { lat: "1905.2N", lon: "07252.5E" },
    "BIA":   { lat: "1312.0N", lon: "07742.3E" },
    "MMV":   { lat: "1259.6N", lon: "08010.2E" },
    "CEA":   { lat: "2239.3N", lon: "08826.9E" },
    "HIA":   { lat: "1714.4N", lon: "07825.8E" },
    "CIA":   { lat: "1009.1N", lon: "07624.1E" },
    "AAE":   { lat: "2304.4N", lon: "07238.1E" },
    "GGO":   { lat: "1522.8N", lon: "07349.9E" },
    "IGID":  { lat: "2815.4N", lon: "07645.2E" },
    "BUTOP": { lat: "2712.8N", lon: "07610.5E" },
    "POKAR": { lat: "1945.0N", lon: "07320.4E" },
    "APAXO": { lat: "1815.6N", lon: "07345.1E" },
    "VEMBO": { lat: "1410.2N", lon: "07715.8E" },
    "GUNIM": { lat: "1245.3N", lon: "07830.6E" },
    "GUDUM": { lat: "2740.1N", lon: "07632.0E" },
    "BUBKO": { lat: "2150.4N", lon: "08740.2E" },
    "TELEM": { lat: "2210.5N", lon: "07255.0E" }
  }
};
