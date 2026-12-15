// India Regional Navigation Database (navdata_in.js) - Expanded VOMM Chennai eAIP RNAV SIDs/STARs
window.NAVDATA_REGIONS = window.NAVDATA_REGIONS || {};
window.NAVDATA_REGIONS.IN = {
  airports: {
    "VIDP": {
      name: "DELHI / INDIRA GANDHI",
      elev: 777,
      rwys: {
        "28": {
          crs: "283",
          ils: "110.30",
          sids: {
            "IGID1A": [
              { id: "DP281", spd: "210", alt: "2500" },
              { id: "SAMPL", spd: "240", alt: "7000" },
              { id: "IGID", spd: "250", alt: "FL140" }
            ],
            "BUTO2B": [
              { id: "DP282", spd: "210", alt: "2500" },
              { id: "ALWAR", spd: "240", alt: "7000" },
              { id: "BUTOP", spd: "250", alt: "FL150" }
            ]
          },
          stars: {
            "KARK1A": [
              { id: "KARKI", spd: "250", alt: "FL130" },
              { id: "PALAM", spd: "220", alt: "7000" },
              { id: "NOIDA", spd: "200", alt: "4500" }
            ]
          },
          vias: {
            "NOIDA": [
              { id: "NOIDA", spd: "200", alt: "4500" },
              { id: "FI28", spd: "180", alt: "2800" }
            ]
          }
        },
        "10": {
          crs: "103",
          ils: "109.50",
          sids: {
            "NOID1A": [
              { id: "DP101", spd: "210", alt: "2500" },
              { id: "GHAZI", spd: "240", alt: "6500" },
              { id: "NOIDA", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "SAMPL1B": [
              { id: "SAMPL", spd: "250", alt: "FL130" },
              { id: "ROHTA", spd: "220", alt: "7000" },
              { id: "FARID", spd: "200", alt: "4500" }
            ]
          },
          vias: {
            "FARID": [
              { id: "FARID", spd: "200", alt: "4500" },
              { id: "FI10", spd: "180", alt: "2800" }
            ]
          }
        }
      }
    },
    "VABB": {
      name: "MUMBAI / CHHATRAPATI",
      elev: 39,
      rwys: {
        "27": {
          crs: "268",
          ils: "110.10",
          sids: {
            "POKA1A": [
              { id: "BB271", spd: "210", alt: "2000" },
              { id: "THANE", spd: "240", alt: "6500" },
              { id: "POKAR", spd: "250", alt: "FL140" }
            ],
            "MOLO2A": [
              { id: "BB272", spd: "210", alt: "2000" },
              { id: "PANVE", spd: "240", alt: "6500" },
              { id: "MOLOX", spd: "250", alt: "FL150" }
            ]
          },
          stars: {
            "BOIS1A": [
              { id: "BOISA", spd: "250", alt: "FL130" },
              { id: "VIRAR", spd: "220", alt: "7000" },
              { id: "KALYA", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "KALYA": [
              { id: "KALYA", spd: "200", alt: "4000" },
              { id: "FI27", spd: "180", alt: "2500" }
            ]
          }
        },
        "09": {
          crs: "088",
          ils: "109.90",
          sids: {
            "KALY1A": [
              { id: "BB091", spd: "210", alt: "2000" },
              { id: "LONAV", spd: "240", alt: "6500" },
              { id: "KALYA", spd: "250", alt: "FL140" }
            ]
          },
          stars: {
            "POKA1B": [
              { id: "POKAR", spd: "250", alt: "FL130" },
              { id: "ALIBA", spd: "220", alt: "7000" },
              { id: "VASAI", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "VASAI": [
              { id: "VASAI", spd: "200", alt: "4000" },
              { id: "FI09", spd: "180", alt: "2500" }
            ]
          }
        }
      }
    },
    "VOBL": {
      name: "BENGALURU / KEMPEGOWDA",
      elev: 3000,
      rwys: {
        "27L": {
          crs: "272",
          ils: "110.50",
          sids: {
            "ANIP1A": [
              { id: "BL271", spd: "210", alt: "5000" },
              { id: "TUMKU", spd: "240", alt: "9000" },
              { id: "ANIPU", spd: "250", alt: "FL150" }
            ]
          },
          stars: {
            "GUNIM1A": [
              { id: "GUNIM", spd: "250", alt: "FL140" },
              { id: "DEVAN", spd: "220", alt: "9000" },
              { id: "YELAH", spd: "200", alt: "6500" }
            ]
          },
          vias: {
            "YELAH": [
              { id: "YELAH", spd: "200", alt: "6500" },
              { id: "FI27L", spd: "180", alt: "5000" }
            ]
          }
        },
        "09R": {
          crs: "092",
          ils: "109.70",
          sids: {
            "VEMBO1A": [
              { id: "BL091", spd: "210", alt: "5000" },
              { id: "KOLAR", spd: "240", alt: "9000" },
              { id: "VEMBO", spd: "250", alt: "FL150" }
            ]
          },
          stars: {
            "ANIP1B": [
              { id: "ANIPU", spd: "250", alt: "FL140" },
              { id: "DODDA", spd: "220", alt: "9000" },
              { id: "HOSUR", spd: "200", alt: "6500" }
            ]
          },
          vias: {
            "HOSUR": [
              { id: "HOSUR", spd: "200", alt: "6500" },
              { id: "FI09R", spd: "180", alt: "5000" }
            ]
          }
        }
      }
    },
    "VOMM": {
      name: "CHENNAI INTL",
      elev: 54,
      rwys: {
        "07": {
          crs: "069",
          ils: "109.30",
          sids: {
            "DOKET2A": [
              { id: "MM071", spd: "210", alt: "2000" },
              { id: "GIRNA", spd: "240", alt: "6500" },
              { id: "DOKET", spd: "250", alt: "FL140" }
            ],
            "VATMO2A": [
              { id: "MM071", spd: "210", alt: "2000" },
              { id: "AVNOS", spd: "240", alt: "6500" },
              { id: "VATMO", spd: "250", alt: "FL140" }
            ],
            "AVMOR2A": [
              { id: "MM072", spd: "210", alt: "2500" },
              { id: "NUVTI", spd: "240", alt: "6500" },
              { id: "AVMOR", spd: "250", alt: "FL140" }
            ],
            "IDASO2A": [
              { id: "MM072", spd: "210", alt: "2500" },
              { id: "SAGOR", spd: "240", alt: "6500" },
              { id: "IDASO", spd: "250", alt: "FL140" }
            ],
            "AKMIL2A": [
              { id: "MM073", spd: "210", alt: "2000" },
              { id: "GULAM", spd: "240", alt: "6500" },
              { id: "AKMIL", spd: "250", alt: "FL140" }
            ],
            "DOLKI2A": [
              { id: "MM073", spd: "210", alt: "2000" },
              { id: "KAMGU", spd: "240", alt: "6500" },
              { id: "DOLKI", spd: "250", alt: "FL140" }
            ]
          },
          stars: {
            "TULNA2E": [
              { id: "TULNA", spd: "250", alt: "FL130" },
              { id: "BUTLA", spd: "220", alt: "9000" },
              { id: "MM513", spd: "200", alt: "4000" }
            ],
            "ADKAL2E": [
              { id: "ADKAL", spd: "250", alt: "FL130" },
              { id: "BUTLA", spd: "220", alt: "9000" },
              { id: "MM513", spd: "200", alt: "4000" }
            ],
            "TEGUT2E": [
              { id: "TEGUT", spd: "250", alt: "FL130" },
              { id: "BUTLA", spd: "220", alt: "9000" },
              { id: "MM513", spd: "200", alt: "4000" }
            ],
            "AVMOR2E": [
              { id: "AVMOR", spd: "250", alt: "FL130" },
              { id: "OPAMO", spd: "220", alt: "7000" },
              { id: "MM513", spd: "200", alt: "4000" }
            ],
            "DOKET2E": [
              { id: "DOKET", spd: "250", alt: "FL130" },
              { id: "GUNRI", spd: "220", alt: "7000" },
              { id: "MM513", spd: "200", alt: "4000" }
            ],
            "BOPRI2E": [
              { id: "BOPRI", spd: "250", alt: "FL130" },
              { id: "RINTO", spd: "220", alt: "7000" },
              { id: "MM513", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "MM513": [
              { id: "MM513", spd: "200", alt: "4000" },
              { id: "FI07", spd: "180", alt: "2500" }
            ]
          }
        },
        "25": {
          crs: "249",
          ils: "110.90",
          sids: {
            "DOKET2B": [
              { id: "MM251", spd: "210", alt: "2000" },
              { id: "GIRNA", spd: "240", alt: "6500" },
              { id: "DOKET", spd: "250", alt: "FL140" }
            ],
            "VATMO2B": [
              { id: "MM251", spd: "210", alt: "2000" },
              { id: "AVNOS", spd: "240", alt: "6500" },
              { id: "VATMO", spd: "250", alt: "FL140" }
            ],
            "AVMOR2B": [
              { id: "MM252", spd: "210", alt: "2500" },
              { id: "NUVTI", spd: "240", alt: "6500" },
              { id: "AVMOR", spd: "250", alt: "FL140" }
            ],
            "IDASO2B": [
              { id: "MM252", spd: "210", alt: "2500" },
              { id: "SAGOR", spd: "240", alt: "6500" },
              { id: "IDASO", spd: "250", alt: "FL140" }
            ],
            "TEGUT2B": [
              { id: "MM253", spd: "210", alt: "2000" },
              { id: "KKP", spd: "240", alt: "6500" },
              { id: "TEGUT", spd: "250", alt: "FL140" }
            ],
            "DOLKI2B": [
              { id: "MM253", spd: "210", alt: "2000" },
              { id: "DORAM", spd: "240", alt: "6500" },
              { id: "DOLKI", spd: "250", alt: "FL140" }
            ]
          },
          stars: {
            "TULNA2F": [
              { id: "TULNA", spd: "250", alt: "FL130" },
              { id: "NOPES", spd: "220", alt: "7000" },
              { id: "MM523", spd: "200", alt: "4000" }
            ],
            "ADKAL2F": [
              { id: "ADKAL", spd: "250", alt: "FL130" },
              { id: "NOPES", spd: "220", alt: "7000" },
              { id: "MM523", spd: "200", alt: "4000" }
            ],
            "TEGUT2F": [
              { id: "TEGUT", spd: "250", alt: "FL130" },
              { id: "NOPES", spd: "220", alt: "7000" },
              { id: "MM523", spd: "200", alt: "4000" }
            ],
            "AKMIL2F": [
              { id: "AKMIL", spd: "250", alt: "FL130" },
              { id: "ANIRO", spd: "220", alt: "7000" },
              { id: "MM523", spd: "200", alt: "4000" }
            ],
            "AVMOR2F": [
              { id: "AVMOR", spd: "250", alt: "FL130" },
              { id: "OPAMO", spd: "220", alt: "7000" },
              { id: "MM523", spd: "200", alt: "4000" }
            ],
            "DOKET2F": [
              { id: "DOKET", spd: "250", alt: "FL130" },
              { id: "GURAS", spd: "220", alt: "7000" },
              { id: "MM523", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "MM523": [
              { id: "MM523", spd: "200", alt: "4000" },
              { id: "FI25", spd: "180", alt: "2500" }
            ]
          }
        },
        "12": {
          crs: "117",
          ils: null,
          sids: {
            "DOKET2C": [
              { id: "MM121", spd: "200", alt: "2000" },
              { id: "GIRNA", spd: "230", alt: "6000" },
              { id: "DOKET", spd: "250", alt: "FL130" }
            ],
            "AVMOR2C": [
              { id: "MM121", spd: "200", alt: "2000" },
              { id: "NUVTI", spd: "230", alt: "6000" },
              { id: "AVMOR", spd: "250", alt: "FL130" }
            ],
            "AKMIL2C": [
              { id: "MM122", spd: "200", alt: "2000" },
              { id: "XIVIL", spd: "230", alt: "6000" },
              { id: "AKMIL", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "DOKET2G": [
              { id: "DOKET", spd: "240", alt: "FL120" },
              { id: "GUNRI", spd: "210", alt: "6000" },
              { id: "MM531", spd: "190", alt: "3500" }
            ],
            "TULNA2G": [
              { id: "TULNA", spd: "240", alt: "FL120" },
              { id: "NOPES", spd: "210", alt: "6000" },
              { id: "MM531", spd: "190", alt: "3500" }
            ]
          },
          vias: {
            "MM531": [
              { id: "MM531", spd: "190", alt: "3500" },
              { id: "FD12", spd: "175", alt: "2200" }
            ]
          }
        },
        "30": {
          crs: "297",
          ils: null,
          sids: {
            "DOKET2D": [
              { id: "MM301", spd: "200", alt: "2000" },
              { id: "GIRNA", spd: "230", alt: "6000" },
              { id: "DOKET", spd: "250", alt: "FL130" }
            ],
            "TEGUT2D": [
              { id: "MM301", spd: "200", alt: "2000" },
              { id: "KKP", spd: "230", alt: "6000" },
              { id: "TEGUT", spd: "250", alt: "FL130" }
            ],
            "DOLKI2D": [
              { id: "MM302", spd: "200", alt: "2000" },
              { id: "KAMGU", spd: "230", alt: "6000" },
              { id: "DOLKI", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "AVMOR2H": [
              { id: "AVMOR", spd: "240", alt: "FL120" },
              { id: "OPAMO", spd: "210", alt: "6000" },
              { id: "MM541", spd: "190", alt: "3500" }
            ],
            "BOPRI2H": [
              { id: "BOPRI", spd: "240", alt: "FL120" },
              { id: "RINTO", spd: "210", alt: "6000" },
              { id: "MM541", spd: "190", alt: "3500" }
            ]
          },
          vias: {
            "MM541": [
              { id: "MM541", spd: "190", alt: "3500" },
              { id: "FD30", spd: "175", alt: "2200" }
            ]
          }
        }
      }
    },
    "VECC": {
      name: "KOLKATA / NETAJI SUBHAS",
      elev: 16,
      rwys: {
        "19L": {
          crs: "189",
          ils: "110.30",
          sids: {
            "LAMA1A": [
              { id: "CC191", spd: "210", alt: "2000" },
              { id: "DIAMN", spd: "240", alt: "6500" },
              { id: "LAMAR", spd: "250", alt: "FL140" }
            ]
          },
          stars: {
            "AVNO1A": [
              { id: "AVNOS", spd: "250", alt: "FL130" },
              { id: "KRISH", spd: "220", alt: "7000" },
              { id: "BARAS", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "BARAS": [
              { id: "BARAS", spd: "200", alt: "4000" },
              { id: "FI19L", spd: "180", alt: "2500" }
            ]
          }
        },
        "01R": {
          crs: "009",
          ils: "109.50",
          sids: {
            "AVNO1B": [
              { id: "CC011", spd: "210", alt: "2000" },
              { id: "KALYI", spd: "240", alt: "6500" },
              { id: "AVNOS", spd: "250", alt: "FL140" }
            ]
          },
          stars: {
            "LAMA1B": [
              { id: "LAMAR", spd: "250", alt: "FL130" },
              { id: "HALDI", spd: "220", alt: "7000" },
              { id: "FALTA", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "FALTA": [
              { id: "FALTA", spd: "200", alt: "4000" },
              { id: "FI01R", spd: "180", alt: "2500" }
            ]
          }
        }
      }
    },
    "VOHS": {
      name: "HYDERABAD / RAJIV GANDHI",
      elev: 2024,
      rwys: {
        "27L": {
          crs: "272",
          ils: "110.70",
          sids: {
            "VIKA1A": [
              { id: "HS271", spd: "210", alt: "4500" },
              { id: "SANGA", spd: "240", alt: "8500" },
              { id: "VIKAR", spd: "250", alt: "FL150" }
            ]
          },
          stars: {
            "KAMAL1A": [
              { id: "KAMAL", spd: "250", alt: "FL140" },
              { id: "BHONG", spd: "220", alt: "8500" },
              { id: "SHAMS", spd: "200", alt: "5500" }
            ]
          },
          vias: {
            "SHAMS": [
              { id: "SHAMS", spd: "200", alt: "5500" },
              { id: "FI27L", spd: "180", alt: "4000" }
            ]
          }
        },
        "09R": {
          crs: "092",
          ils: "109.10",
          sids: {
            "KAMA1B": [
              { id: "HS091", spd: "210", alt: "4500" },
              { id: "NALGO", spd: "240", alt: "8500" },
              { id: "KAMAL", spd: "250", alt: "FL150" }
            ]
          },
          stars: {
            "VIKA1B": [
              { id: "VIKAR", spd: "250", alt: "FL140" },
              { id: "SHADN", spd: "220", alt: "8500" },
              { id: "HAYAT", spd: "200", alt: "5500" }
            ]
          },
          vias: {
            "HAYAT": [
              { id: "HAYAT", spd: "200", alt: "5500" },
              { id: "FI09R", spd: "180", alt: "4000" }
            ]
          }
        }
      }
    },
    "VOCI": { name: "COCHIN INTL", elev: 30, rwys: { "09": { crs: "090", ils: "110.30" }, "27": { crs: "270", ils: "109.90" } } },
    "VAAH": { name: "AHMEDABAD", elev: 189, rwys: { "23": { crs: "229", ils: "110.30" }, "05": { crs: "049", ils: null } } },
    "VOGO": { name: "GOA / DABOLIM", elev: 184, rwys: { "26": { crs: "260", ils: "109.30" }, "08": { crs: "080", ils: null } } },
    "VOGA": { name: "MOPA / MANOHAR INTL", elev: 545, rwys: { "28": { crs: "281", ils: "110.50" }, "10": { crs: "101", ils: "111.10" } } },
    "VAPO": { name: "PUNE", elev: 1942, rwys: { "28": { crs: "280", ils: "110.10" }, "10": { crs: "100", ils: null } } },
    "VIJP": { name: "JAIPUR", elev: 1263, rwys: { "27": { crs: "267", ils: "110.90" }, "09": { crs: "087", ils: null } } },
    "VILK": { name: "LUCKNOW", elev: 410, rwys: { "27": { crs: "270", ils: "110.10" }, "09": { crs: "090", ils: null } } },
    "VOTV": { name: "THIRUVANANTHAPURAM", elev: 15, rwys: { "32": { crs: "319", ils: "110.30" }, "14": { crs: "139", ils: null } } },
    "VEGT": { name: "GUWAHATI", elev: 162, rwys: { "02": { crs: "023", ils: "110.30" }, "20": { crs: "203", ils: null } } }
  },
  airways: {
    "W10": ["IGID", "ALWAR", "JAIPU", "UDAIP", "POKAR"],
    "A474": ["BUTOP", "BHOPA", "NAGPU", "VIKAR", "TULNA"],
    "W45": ["MOLOX", "PUNE", "BELGA", "ANIPU"],
    "A791": ["POKAR", "SURAT", "AHMED", "KARKI"],
    "W20": ["DOKET", "VISAK", "BHUBA", "LAMAR"],
    "W114": ["AVMOR", "KKP", "VEMBO", "GUNIM"]
  },
  waypoints: {
    "DOKET": { lat: "1335.0N", lon: "08018.0E" },
    "VATMO": { lat: "1348.0N", lon: "07958.0E" },
    "AVMOR": { lat: "1305.0N", lon: "07922.0E" },
    "IDASO": { lat: "1322.0N", lon: "07935.0E" },
    "AKMIL": { lat: "1235.0N", lon: "07930.0E" },
    "DOLKI": { lat: "1215.0N", lon: "07955.0E" },
    "TEGUT": { lat: "1225.0N", lon: "07918.0E" },
    "TULNA": { lat: "1315.0N", lon: "07912.0E" },
    "ADKAL": { lat: "1248.0N", lon: "07910.0E" },
    "BOPRI": { lat: "1210.0N", lon: "08012.0E" },
    "BUTLA": { lat: "1255.0N", lon: "07938.0E" },
    "NOPES": { lat: "1308.0N", lon: "08028.0E" },
    "GIRNA": { lat: "1318.0N", lon: "08015.0E" },
    "AVNOS": { lat: "1325.0N", lon: "08005.0E" },
    "NUVTI": { lat: "1302.0N", lon: "07948.0E" },
    "SAGOR": { lat: "1310.0N", lon: "07952.0E" },
    "GULAM": { lat: "1245.0N", lon: "07950.0E" },
    "KAMGU": { lat: "1238.0N", lon: "08005.0E" },
    "DORAM": { lat: "1240.0N", lon: "08012.0E" },
    "KKP": { lat: "1249.5N", lon: "07940.2E" },
    "OPAMO": { lat: "1301.0N", lon: "07942.0E" },
    "GUNRI": { lat: "1318.0N", lon: "08012.0E" },
    "GURAS": { lat: "1316.0N", lon: "08025.0E" },
    "ANIRO": { lat: "1252.0N", lon: "08022.0E" },
    "RINTO": { lat: "1232.0N", lon: "08002.0E" },
    "XIVIL": { lat: "1248.0N", lon: "07958.0E" },
    "MM513": { lat: "1254.0N", lon: "07956.0E" },
    "MM523": { lat: "1304.5N", lon: "08024.0E" },
    "MM531": { lat: "1305.0N", lon: "08002.0E" },
    "MM541": { lat: "1253.0N", lon: "08018.0E" },
    "IGID": { lat: "2815.0N", lon: "07645.0E" },
    "BUTOP": { lat: "2750.0N", lon: "07718.0E" },
    "KARKI": { lat: "2845.0N", lon: "07635.0E" },
    "NOIDA": { lat: "2832.0N", lon: "07724.0E" },
    "FARID": { lat: "2825.0N", lon: "07655.0E" },
    "SAMPL": { lat: "2838.0N", lon: "07650.0E" },
    "POKAR": { lat: "1945.0N", lon: "07240.0E" },
    "MOLOX": { lat: "1850.0N", lon: "07325.0E" },
    "BOISA": { lat: "1948.0N", lon: "07245.0E" },
    "KALYA": { lat: "1914.0N", lon: "07308.0E" },
    "VASAI": { lat: "1921.0N", lon: "07248.0E" },
    "ANIPU": { lat: "1335.0N", lon: "07715.0E" },
    "VEMBO": { lat: "1310.0N", lon: "07825.0E" },
    "GUNIM": { lat: "1340.0N", lon: "07755.0E" },
    "YELAH": { lat: "1308.0N", lon: "07752.0E" },
    "HOSUR": { lat: "1312.0N", lon: "07728.0E" },
    "LAMAR": { lat: "2150.0N", lon: "08805.0E" },
    "VIKAR": { lat: "1720.0N", lon: "07755.0E" },
    "KAMAL": { lat: "1735.0N", lon: "07905.0E" },
    "JAIPU": { lat: "2649.4N", lon: "07548.7E" },
    "BHOPA": { lat: "2317.2N", lon: "07720.2E" },
    "NAGPU": { lat: "2105.5N", lon: "07903.0E" },
    "VISAK": { lat: "1743.2N", lon: "08313.5E" },
    "BHUBA": { lat: "2014.7N", lon: "08549.1E" }
  }
};
