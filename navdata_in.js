// India Regional Navigation Database (IN) - Full Multi-Leg SID/STAR, VIAs & Airways
window.NAVDATA_REGIONS = window.NAVDATA_REGIONS || {};

window.NAVDATA_REGIONS["IN"] = {
  regionName: "India (VIDF/VABF/VECF/VOMF) - Full Procedures",
  airports: {
    "VIDP": {
      name: "DELHI / INDIRA GANDHI INTL",
      elev: 777,
      rwys: {
        "28": {
          ils: "110.30", crs: "281",
          sids: {
            "IGID1A": [
              { id: "DP281", spd: "210", alt: "3000" },
              { id: "SAMPL", spd: "240", alt: "7000" },
              { id: "IGID",  spd: "250", alt: "FL110" }
            ],
            "BUTO1A": [
              { id: "DP282", spd: "210", alt: "3500" },
              { id: "REWAR", spd: "240", alt: "8000" },
              { id: "BUTOP", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "DPN1A": [
              { id: "GUDUM", spd: "260", alt: "FL160" },
              { id: "NOIDA", spd: "230", alt: "8000" },
              { id: "DP402", spd: "200", alt: "4500" }
            ]
          },
          vias: {
            "NOIDA": [
              { id: "DP405", spd: "185", alt: "3200" },
              { id: "FI28",  spd: "170", alt: "2400" }
            ]
          }
        },
        "29L": {
          ils: "110.90", crs: "291",
          sids: {
            "IGID2B": [
              { id: "DP291", spd: "210", alt: "3000" },
              { id: "PALAM", spd: "240", alt: "7500" },
              { id: "IGID",  spd: "250", alt: "FL120" }
            ],
            "BUTO2B": [
              { id: "DP292", spd: "210", alt: "3500" },
              { id: "GURGA", spd: "240", alt: "8500" },
              { id: "BUTOP", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "GUDU2B": [
              { id: "GUDUM", spd: "260", alt: "FL160" },
              { id: "FARID", spd: "230", alt: "8000" },
              { id: "DP504", spd: "200", alt: "4500" }
            ]
          },
          vias: {
            "FARID": [
              { id: "DP508", spd: "185", alt: "3200" },
              { id: "FI29L", spd: "170", alt: "2400" }
            ]
          }
        },
        "10": { ils: "109.50", crs: "101", sids: { "DPN1C": [{ id: "DPN", spd: "250", alt: "FL110" }] }, stars: {}, vias: {} },
        "11R": { ils: "110.50", crs: "111", sids: { "DPN1D": [{ id: "DPN", spd: "250", alt: "FL110" }] }, stars: {}, vias: {} }
      }
    },
    "VABB": {
      name: "MUMBAI / CHHATRAPATI SHIVAJI",
      elev: 39,
      rwys: {
        "27": {
          ils: "110.30", crs: "273",
          sids: {
            "POKA1A": [
              { id: "BB271", spd: "210", alt: "2500" },
              { id: "THANE", spd: "240", alt: "6500" },
              { id: "POKAR", spd: "250", alt: "FL120" }
            ],
            "APAX1A": [
              { id: "BB272", spd: "210", alt: "3000" },
              { id: "PANVL", spd: "240", alt: "7000" },
              { id: "APAXO", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "BBB1A": [
              { id: "DOTIP", spd: "260", alt: "FL150" },
              { id: "KALYA", spd: "220", alt: "7500" },
              { id: "BB402", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "KALYA": [
              { id: "BB406", spd: "185", alt: "2900" },
              { id: "FI27",  spd: "170", alt: "1900" }
            ]
          }
        },
        "09": {
          ils: "109.50", crs: "093",
          sids: {
            "BBB1B": [
              { id: "BB091", spd: "210", alt: "2500" },
              { id: "BBB",   spd: "250", alt: "9000" }
            ]
          },
          stars: {
            "POKA1B": [
              { id: "POKAR", spd: "250", alt: "FL140" },
              { id: "VASAI", spd: "220", alt: "6500" },
              { id: "BB502", spd: "200", alt: "3800" }
            ]
          },
          vias: {
            "VASAI": [
              { id: "BB505", spd: "185", alt: "2800" },
              { id: "FI09",  spd: "170", alt: "1800" }
            ]
          }
        },
        "14": { ils: "110.10", crs: "141", sids: { "POKA1C": [{ id: "POKAR", spd: "250", alt: "FL110" }] }, stars: {}, vias: {} },
        "32": { ils: "109.90", crs: "321", sids: { "BBB1D": [{ id: "BBB", spd: "250", alt: "9000" }] }, stars: {}, vias: {} }
      }
    },
    "VOBL": {
      name: "BENGALURU / KEMPEGOWDA INTL",
      elev: 3000,
      rwys: {
        "09L": {
          ils: "110.50", crs: "090",
          sids: {
            "BIA1A": [
              { id: "BL091", spd: "210", alt: "5500" },
              { id: "DEVAN", spd: "240", alt: "9000" },
              { id: "BIA",   spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "VEMBO1A": [
              { id: "VEMBO", spd: "260", alt: "FL170" },
              { id: "YELAH", spd: "220", alt: "9500" },
              { id: "BL402", spd: "200", alt: "6500" }
            ]
          },
          vias: {
            "YELAH": [
              { id: "BL405", spd: "185", alt: "5500" },
              { id: "FI09L", spd: "170", alt: "4700" }
            ]
          }
        },
        "27R": {
          ils: "111.10", crs: "270",
          sids: {
            "ANIP2B": [
              { id: "BL271", spd: "210", alt: "5500" },
              { id: "ANIPU", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "GUNIM2B": [
              { id: "GUNIM", spd: "260", alt: "FL170" },
              { id: "HOSUR", spd: "220", alt: "9500" },
              { id: "BL502", spd: "200", alt: "6500" }
            ]
          },
          vias: {
            "HOSUR": [
              { id: "BL505", spd: "185", alt: "5500" },
              { id: "FI27R", spd: "170", alt: "4700" }
            ]
          }
        }
      }
    },
    "VOMM": {
      name: "CHENNAI INTL",
      elev: 52,
      rwys: {
        "07": {
          ils: "110.30", crs: "071",
          sids: { "MMV1A": [{ id: "MM071", spd: "210", alt: "2500" }, { id: "MMV", spd: "250", alt: "9000" }] },
          stars: { "ELURU1A": [{ id: "ELURU", spd: "250", alt: "FL140" }, { id: "AVADI", spd: "210", alt: "5000" }] },
          vias: { "AVADI": [{ id: "FI07", spd: "170", alt: "2000" }] }
        },
        "25": {
          ils: "109.50", crs: "251",
          sids: { "KAMGU2B": [{ id: "MM251", spd: "210", alt: "2500" }, { id: "KAMGU", spd: "250", alt: "10000" }] },
          stars: { "PEXEG2B": [{ id: "PEXEG", spd: "250", alt: "FL140" }, { id: "TAMBA", spd: "210", alt: "5000" }] },
          vias: { "TAMBA": [{ id: "FI25", spd: "170", alt: "2000" }] }
        }
      }
    },
    "VECC": {
      name: "KOLKATA / NETAJI SUBHAS",
      elev: 16,
      rwys: {
        "19L": {
          ils: "110.30", crs: "190",
          sids: { "BUBKO1A": [{ id: "CC191", spd: "210", alt: "2500" }, { id: "BUBKO", spd: "250", alt: "10000" }] },
          stars: { "AVPOP1A": [{ id: "AVPOP", spd: "250", alt: "FL140" }, { id: "BARAS", spd: "210", alt: "5000" }] },
          vias: { "BARAS": [{ id: "FI19L", spd: "170", alt: "1900" }] }
        },
        "01R": {
          ils: "109.50", crs: "010",
          sids: { "CEA2B": [{ id: "CC011", spd: "210", alt: "2500" }, { id: "CEA", spd: "250", alt: "9000" }] },
          stars: { "DUMDU2B": [{ id: "DUMDU", spd: "250", alt: "FL140" }, { id: "FALTA", spd: "210", alt: "5000" }] },
          vias: { "FALTA": [{ id: "FI01R", spd: "170", alt: "1900" }] }
        }
      }
    },
    "VOHS": {
      name: "HYDERABAD / RAJIV GANDHI",
      elev: 2024,
      rwys: {
        "09R": {
          ils: "110.90", crs: "092",
          sids: { "HIA1A": [{ id: "HS091", spd: "210", alt: "4500" }, { id: "HIA", spd: "250", alt: "11000" }] },
          stars: { "VIKAR1A": [{ id: "VIKAR", spd: "250", alt: "FL150" }, { id: "SHAMS", spd: "210", alt: "6500" }] },
          vias: { "SHAMS": [{ id: "FI09R", spd: "170", alt: "3800" }] }
        },
        "27L": {
          ils: "109.70", crs: "272",
          sids: { "BODEL2B": [{ id: "HS271", spd: "210", alt: "4500" }, { id: "BODEL", spd: "250", alt: "11000" }] },
          stars: { "GULBA2B": [{ id: "GULBA", spd: "250", alt: "FL150" }, { id: "HAYAT", spd: "210", alt: "6500" }] },
          vias: { "HAYAT": [{ id: "FI27L", spd: "170", alt: "3800" }] }
        }
      }
    }
  },
  airways: {
    "W10":  ["IGID", "BUTOP", "TELEM", "POKAR"],
    "A474": ["BBB", "APAXO", "DOTIP", "VEMBO", "BIA"],
    "W45":  ["BIA", "GUNIM", "KAMGU", "MMV"],
    "A791": ["DPN", "GUDUM", "CEA", "BUBKO"],
    "W20":  ["HIA", "BODEL", "VIKAR", "VEMBO"]
  },
  waypoints: {
    "DPN":   { lat: "2834.0N", lon: "07706.5E" },
    "BBB":   { lat: "1905.2N", lon: "07252.5E" },
    "BIA":   { lat: "1312.0N", lon: "07742.3E" },
    "MMV":   { lat: "1259.6N", lon: "08010.2E" },
    "CEA":   { lat: "2239.3N", lon: "08826.9E" },
    "HIA":   { lat: "1714.4N", lon: "07825.8E" },
    "IGID":  { lat: "2815.4N", lon: "07645.2E" },
    "BUTOP": { lat: "2712.8N", lon: "07610.5E" },
    "TELEM": { lat: "2210.5N", lon: "07255.0E" },
    "POKAR": { lat: "1945.0N", lon: "07320.4E" },
    "APAXO": { lat: "1815.6N", lon: "07345.1E" },
    "DOTIP": { lat: "1522.8N", lon: "07349.9E" },
    "VEMBO": { lat: "1410.2N", lon: "07715.8E" },
    "GUNIM": { lat: "1245.3N", lon: "07830.6E" },
    "KAMGU": { lat: "1301.2N", lon: "07945.0E" },
    "GUDUM": { lat: "2740.1N", lon: "07632.0E" },
    "BUBKO": { lat: "2150.4N", lon: "08740.2E" },
    "BODEL": { lat: "1630.2N", lon: "07805.4E" },
    "VIKAR": { lat: "1720.1N", lon: "07754.2E" }
  }
};
