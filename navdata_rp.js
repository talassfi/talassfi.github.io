// Philippine Regional Navigation Database (navdata_rp.js) - Official CAAP RPLL, RPVM & RPMD RNP Procedures
window.NAVDATA_REGIONS = window.NAVDATA_REGIONS || {};
window.NAVDATA_REGIONS.RP = {
  airports: {
    "RPLL": {
      name: "MANILA / NINOY AQUINO",
      elev: 75,
      rwys: {
        "06": {
          crs: "062",
          ils: "109.10",
          sids: {
            "IPATA2R": [
              { id: "LL061", spd: "210", alt: "2000" },
              { id: "ANTIP", spd: "240", alt: "6000" },
              { id: "IPATA", spd: "250", alt: "FL130" }
            ],
            "JOM2R": [
              { id: "LL061", spd: "210", alt: "2000" },
              { id: "TANAY", spd: "240", alt: "6000" },
              { id: "JOM", spd: "250", alt: "FL130" }
            ],
            "CAB2R": [
              { id: "LL061", spd: "210", alt: "2000" },
              { id: "MARIK", spd: "230", alt: "5000" },
              { id: "CAB", spd: "250", alt: "FL120" }
            ],
            "BUCAL2R": [
              { id: "LL062", spd: "210", alt: "2500" },
              { id: "CAVIT", spd: "240", alt: "7000" },
              { id: "BUCAL", spd: "250", alt: "FL140" }
            ],
            "TIMON2R": [
              { id: "LL063", spd: "210", alt: "3000" },
              { id: "ALABA", spd: "240", alt: "6500" },
              { id: "TIMON", spd: "250", alt: "FL140" }
            ],
            "BETEL2R": [
              { id: "LL061", spd: "210", alt: "2000" },
              { id: "NORZA", spd: "240", alt: "6000" },
              { id: "BETEL", spd: "250", alt: "FL120" }
            ]
          },
          stars: {
            "IBAGO3R": [
              { id: "IBAGO", spd: "250", alt: "FL130" },
              { id: "LIGPA", spd: "220", alt: "7000" },
              { id: "ROSAR", spd: "200", alt: "3500" }
            ],
            "LAIYA3R": [
              { id: "LAIYA", spd: "250", alt: "FL130" },
              { id: "LIGPA", spd: "220", alt: "7000" },
              { id: "ROSAR", spd: "200", alt: "3500" }
            ],
            "LUBAN3R": [
              { id: "LUBAN", spd: "250", alt: "FL120" },
              { id: "CORRE", spd: "220", alt: "6000" },
              { id: "ROSAR", spd: "200", alt: "3500" }
            ],
            "CAB3R": [
              { id: "CAB", spd: "250", alt: "FL130" },
              { id: "NORZA", spd: "220", alt: "7000" },
              { id: "PINAT", spd: "200", alt: "4000" }
            ],
            "POLIO3R": [
              { id: "POLIO", spd: "250", alt: "FL130" },
              { id: "INFAN", spd: "220", alt: "7000" },
              { id: "ALABA", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "ROSAR": [
              { id: "ROSAR", spd: "200", alt: "3500" },
              { id: "FI06", spd: "180", alt: "2500" }
            ],
            "PINAT": [
              { id: "PINAT", spd: "200", alt: "4000" },
              { id: "FI06", spd: "180", alt: "2500" }
            ],
            "ALABA": [
              { id: "ALABA", spd: "200", alt: "4000" },
              { id: "FI06", spd: "180", alt: "2500" }
            ]
          }
        },
        "24": {
          crs: "242",
          ils: "111.50",
          sids: {
            "IPATA2P": [
              { id: "LL241", spd: "210", alt: "2500" },
              { id: "NATAY", spd: "240", alt: "7000" },
              { id: "IPATA", spd: "250", alt: "FL140" }
            ],
            "JOM2P": [
              { id: "LL241", spd: "210", alt: "2500" },
              { id: "TANAY", spd: "240", alt: "7000" },
              { id: "JOM", spd: "250", alt: "FL140" }
            ],
            "TIMON2P": [
              { id: "LL242", spd: "210", alt: "2500" },
              { id: "TAGAY", spd: "240", alt: "6500" },
              { id: "TIMON", spd: "250", alt: "FL130" }
            ],
            "BUCAL2P": [
              { id: "LL243", spd: "210", alt: "2000" },
              { id: "CAVIT", spd: "240", alt: "6000" },
              { id: "BUCAL", spd: "250", alt: "FL130" }
            ],
            "CAB2P": [
              { id: "LL241", spd: "210", alt: "2500" },
              { id: "MEDAM", spd: "240", alt: "7000" },
              { id: "CAB", spd: "250", alt: "FL130" }
            ],
            "BETEL2P": [
              { id: "LL243", spd: "210", alt: "2000" },
              { id: "BATAAN", spd: "240", alt: "6000" },
              { id: "BETEL", spd: "250", alt: "FL120" }
            ]
          },
          stars: {
            "IBAGO3P": [
              { id: "IBAGO", spd: "250", alt: "FL130" },
              { id: "LIGPA", spd: "220", alt: "7500" },
              { id: "NATAY", spd: "200", alt: "4500" }
            ],
            "LAIYA3P": [
              { id: "LAIYA", spd: "250", alt: "FL130" },
              { id: "LIGPA", spd: "220", alt: "7500" },
              { id: "NATAY", spd: "200", alt: "4500" }
            ],
            "LUBAN3P": [
              { id: "LUBAN", spd: "250", alt: "FL120" },
              { id: "NAIC", spd: "220", alt: "7000" },
              { id: "TAGAY", spd: "200", alt: "4500" }
            ],
            "CAB3P": [
              { id: "CAB", spd: "250", alt: "FL120" },
              { id: "MEDAM", spd: "220", alt: "7500" },
              { id: "MUTAN", spd: "200", alt: "4500" }
            ],
            "POLIO3P": [
              { id: "POLIO", spd: "250", alt: "FL130" },
              { id: "INFAN", spd: "220", alt: "8000" },
              { id: "MUTAN", spd: "200", alt: "4500" }
            ]
          },
          vias: {
            "NATAY": [
              { id: "NATAY", spd: "200", alt: "4500" },
              { id: "FI24", spd: "180", alt: "2800" }
            ],
            "MUTAN": [
              { id: "MUTAN", spd: "200", alt: "4500" },
              { id: "FI24", spd: "180", alt: "2800" }
            ],
            "TAGAY": [
              { id: "TAGAY", spd: "200", alt: "4500" },
              { id: "FI24", spd: "180", alt: "2800" }
            ]
          }
        },
        "13": {
          crs: "132",
          ils: null,
          sids: {
            "IPATA2V": [
              { id: "LL131", spd: "200", alt: "2000" },
              { id: "LAGUN", spd: "230", alt: "5500" },
              { id: "IPATA", spd: "250", alt: "FL130" }
            ],
            "TIMON2V": [
              { id: "LL131", spd: "200", alt: "2000" },
              { id: "ALABA", spd: "230", alt: "5000" },
              { id: "TIMON", spd: "250", alt: "FL120" }
            ],
            "BUCAL2V": [
              { id: "LL132", spd: "200", alt: "2000" },
              { id: "TAGAY", spd: "230", alt: "5500" },
              { id: "BUCAL", spd: "250", alt: "FL120" }
            ]
          },
          stars: {
            "CAB1H": [
              { id: "CAB", spd: "240", alt: "FL110" },
              { id: "NORZA", spd: "210", alt: "5500" },
              { id: "MARIK", spd: "190", alt: "3500" }
            ],
            "IBAGO1H": [
              { id: "IBAGO", spd: "240", alt: "FL110" },
              { id: "LIGPA", spd: "210", alt: "5500" },
              { id: "MARIK", spd: "190", alt: "3500" }
            ]
          },
          vias: {
            "MARIK": [
              { id: "MARIK", spd: "190", alt: "3500" },
              { id: "FD13", spd: "175", alt: "2200" }
            ]
          }
        },
        "31": {
          crs: "312",
          ils: null,
          sids: {
            "HARBO1": [
              { id: "LL311", spd: "200", alt: "2000" },
              { id: "BATAAN", spd: "230", alt: "5500" },
              { id: "OLIVA", spd: "250", alt: "FL120" }
            ],
            "CAB4V": [
              { id: "LL312", spd: "200", alt: "2000" },
              { id: "NORZA", spd: "230", alt: "5500" },
              { id: "CAB", spd: "250", alt: "FL120" }
            ],
            "IPATA4V": [
              { id: "LL312", spd: "200", alt: "2000" },
              { id: "TANAY", spd: "230", alt: "5500" },
              { id: "IPATA", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "IBAGO1A": [
              { id: "IBAGO", spd: "240", alt: "FL110" },
              { id: "LIGPA", spd: "210", alt: "5500" },
              { id: "ALABA", spd: "190", alt: "3500" }
            ],
            "LUBAN1A": [
              { id: "LUBAN", spd: "240", alt: "FL110" },
              { id: "TAGAY", spd: "210", alt: "5500" },
              { id: "ALABA", spd: "190", alt: "3500" }
            ]
          },
          vias: {
            "ALABA": [
              { id: "ALABA", spd: "190", alt: "3500" },
              { id: "FD31", spd: "175", alt: "2200" }
            ]
          }
        }
      }
    },
    "RPVM": {
      name: "MACTAN-CEBU INTL",
      elev: 31,
      rwys: {
        "04R": {
          crs: "042",
          ils: null,
          sids: {
            "ALDIN4P": [
              { id: "MC041", spd: "210", alt: "2000" },
              { id: "DANAO", spd: "240", alt: "6000" },
              { id: "ALDIN", spd: "250", alt: "FL140" }
            ],
            "POXOS4P": [
              { id: "MC041", spd: "210", alt: "2000" },
              { id: "BOGO", spd: "240", alt: "6500" },
              { id: "POXOS", spd: "250", alt: "FL140" }
            ],
            "MULOP4P": [
              { id: "MC042", spd: "210", alt: "2500" },
              { id: "BOHOL", spd: "240", alt: "6500" },
              { id: "MULOP", spd: "250", alt: "FL140" }
            ],
            "KEVAN4P": [
              { id: "MC042", spd: "210", alt: "2500" },
              { id: "TAGBI", spd: "240", alt: "6500" },
              { id: "KEVAN", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "POXOS1A": [
              { id: "POXOS", spd: "250", alt: "FL140" },
              { id: "BOGO", spd: "220", alt: "7000" },
              { id: "BOHOL", spd: "200", alt: "4000" }
            ],
            "ALDIN1A": [
              { id: "ALDIN", spd: "250", alt: "FL130" },
              { id: "TUBIG", spd: "220", alt: "6500" },
              { id: "BOHOL", spd: "200", alt: "4000" }
            ],
            "MULOP1A": [
              { id: "MULOP", spd: "250", alt: "FL130" },
              { id: "DUMAG", spd: "220", alt: "6500" },
              { id: "BOHOL", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "BOHOL": [
              { id: "BOHOL", spd: "200", alt: "4000" },
              { id: "FI04R", spd: "180", alt: "2500" }
            ]
          }
        },
        "22L": {
          crs: "222",
          ils: "110.90",
          sids: {
            "ALDIN4R": [
              { id: "MC221", spd: "210", alt: "2000" },
              { id: "TALIS", spd: "240", alt: "6000" },
              { id: "ALDIN", spd: "250", alt: "FL140" }
            ],
            "POXOS4R": [
              { id: "MC221", spd: "210", alt: "2000" },
              { id: "MCT", spd: "240", alt: "6000" },
              { id: "POXOS", spd: "250", alt: "FL140" }
            ],
            "MULOP4R": [
              { id: "MC222", spd: "210", alt: "2500" },
              { id: "BOHOL", spd: "240", alt: "6500" },
              { id: "MULOP", spd: "250", alt: "FL140" }
            ],
            "KEVAN4R": [
              { id: "MC222", spd: "210", alt: "2500" },
              { id: "TAGBI", spd: "240", alt: "6500" },
              { id: "KEVAN", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "POXOS1B": [
              { id: "POXOS", spd: "250", alt: "FL140" },
              { id: "BOGO", spd: "220", alt: "7000" },
              { id: "DANAO", spd: "200", alt: "4000" }
            ],
            "ALDIN1B": [
              { id: "ALDIN", spd: "250", alt: "FL130" },
              { id: "TUBIG", spd: "220", alt: "6500" },
              { id: "DANAO", spd: "200", alt: "4000" }
            ],
            "MULOP1B": [
              { id: "MULOP", spd: "250", alt: "FL130" },
              { id: "DUMAG", spd: "220", alt: "6500" },
              { id: "DANAO", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "DANAO": [
              { id: "DANAO", spd: "200", alt: "4000" },
              { id: "FI22L", spd: "180", alt: "2500" }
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
          crs: "050",
          ils: "109.90",
          sids: {
            "ANOXI5P": [
              { id: "DV051", spd: "210", alt: "2500" },
              { id: "SAMAL", spd: "240", alt: "6500" },
              { id: "ANOXI", spd: "250", alt: "FL140" }
            ],
            "JOFER5P": [
              { id: "DV051", spd: "210", alt: "2500" },
              { id: "PANAB", spd: "240", alt: "6500" },
              { id: "JOFER", spd: "250", alt: "FL140" }
            ],
            "LATIA5P": [
              { id: "DV052", spd: "210", alt: "2500" },
              { id: "MATI", spd: "240", alt: "6500" },
              { id: "LATIA", spd: "250", alt: "FL140" }
            ],
            "MEGOM5P": [
              { id: "DV052", spd: "210", alt: "2500" },
              { id: "DIGOS", spd: "240", alt: "6500" },
              { id: "MEGOM", spd: "250", alt: "FL140" }
            ]
          },
          stars: {
            "LINAO2P": [
              { id: "LINAO", spd: "250", alt: "FL140" },
              { id: "PANAB", spd: "220", alt: "7000" },
              { id: "DIGOS", spd: "200", alt: "4500" }
            ],
            "RIMAR2P": [
              { id: "RIMAR", spd: "250", alt: "FL140" },
              { id: "GENSA", spd: "220", alt: "7000" },
              { id: "DIGOS", spd: "200", alt: "4500" }
            ]
          },
          vias: {
            "DIGOS": [
              { id: "DIGOS", spd: "200", alt: "4500" },
              { id: "FI05", spd: "180", alt: "2600" }
            ]
          }
        },
        "23": {
          crs: "230",
          ils: "109.10",
          sids: {
            "ANOXI5R": [
              { id: "DV231", spd: "210", alt: "2500" },
              { id: "DIGOS", spd: "240", alt: "6500" },
              { id: "ANOXI", spd: "250", alt: "FL140" }
            ],
            "JOFER5R": [
              { id: "DV231", spd: "210", alt: "2500" },
              { id: "KIDAP", spd: "240", alt: "6500" },
              { id: "JOFER", spd: "250", alt: "FL140" }
            ],
            "LATIA5R": [
              { id: "DV232", spd: "210", alt: "2500" },
              { id: "MATI", spd: "240", alt: "6500" },
              { id: "LATIA", spd: "250", alt: "FL140" }
            ],
            "MEGOM5R": [
              { id: "DV232", spd: "210", alt: "2500" },
              { id: "GENSA", spd: "240", alt: "6500" },
              { id: "MEGOM", spd: "250", alt: "FL140" }
            ]
          },
          stars: {
            "LINAO2R": [
              { id: "LINAO", spd: "250", alt: "FL140" },
              { id: "PANAB", spd: "220", alt: "7000" },
              { id: "SAMAL", spd: "200", alt: "4500" }
            ],
            "RIMAR2N": [
              { id: "RIMAR", spd: "250", alt: "FL140" },
              { id: "MATI", spd: "220", alt: "7000" },
              { id: "SAMAL", spd: "200", alt: "4500" }
            ]
          },
          vias: {
            "SAMAL": [
              { id: "SAMAL", spd: "200", alt: "4500" },
              { id: "FI23", spd: "180", alt: "2600" }
            ]
          }
        }
      }
    },
    "RPLC": {
      name: "CLARK INTL",
      elev: 484,
      rwys: {
        "02R": {
          crs: "021",
          ils: "110.30",
          sids: {
            "CAB2A": [
              { id: "CL021", spd: "210", alt: "2500" },
              { id: "ARAYA", spd: "240", alt: "6000" },
              { id: "CAB", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "ARAY1A": [
              { id: "CAB", spd: "250", alt: "FL120" },
              { id: "MAGAL", spd: "220", alt: "6500" },
              { id: "ARAYA", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "ARAYA": [
              { id: "ARAYA", spd: "200", alt: "4000" },
              { id: "FI02R", spd: "180", alt: "2600" }
            ]
          }
        },
        "20L": {
          crs: "201",
          ils: "111.10",
          sids: {
            "OLIV3A": [
              { id: "CL201", spd: "210", alt: "2500" },
              { id: "SUBIC", spd: "240", alt: "6000" },
              { id: "OLIVA", spd: "250", alt: "FL130" }
            ]
          },
          stars: {
            "SUBI1B": [
              { id: "LUBAN", spd: "250", alt: "FL120" },
              { id: "BATAAN", spd: "220", alt: "6500" },
              { id: "SUBIC", spd: "200", alt: "4000" }
            ]
          },
          vias: {
            "SUBIC": [
              { id: "SUBIC", spd: "200", alt: "4000" },
              { id: "FI20L", spd: "180", alt: "2600" }
            ]
          }
        }
      }
    },
    "RPVI": { name: "ILOILO INTL", elev: 52, rwys: { "02": { crs: "023", ils: "110.50" }, "20": { crs: "203", ils: null } } },
    "RPVB": { name: "BACOLOD-SILAY", elev: 75, rwys: { "03": { crs: "031", ils: "111.70" }, "21": { crs: "211", ils: null } } },
    "RPVP": { name: "PUERTO PRINCESA", elev: 71, rwys: { "09": { crs: "092", ils: "109.70" }, "27": { crs: "272", ils: null } } },
    "RPVK": { name: "KALIBO INTL", elev: 14, rwys: { "05": { crs: "052", ils: "110.10" }, "23": { crs: "232", ils: null } } },
    "RPVE": { name: "CATICLAN / BORACAY", elev: 15, rwys: { "06": { crs: "061", ils: null }, "24": { crs: "241", ils: null } } },
    "RPUB": { name: "BAGUIO / LOAKAN", elev: 4251, rwys: { "09": { crs: "091", ils: null }, "27": { crs: "271", ils: null } } },
    "RPLI": { name: "LAOAG INTL", elev: 25, rwys: { "01": { crs: "012", ils: "110.70" }, "19": { crs: "192", ils: null } } },
    "RPMZ": { name: "ZAMBOANGA INTL", elev: 33, rwys: { "09": { crs: "091", ils: "109.30" }, "27": { crs: "271", ils: null } } },
    "RPMY": { name: "LAGUINDINGAN", elev: 190, rwys: { "09": { crs: "091", ils: "111.30" }, "27": { crs: "271", ils: null } } },
    "RPVA": { name: "TACLOBAN", elev: 10, rwys: { "18": { crs: "181", ils: "108.90" }, "36": { crs: "361", ils: null } } },
    "RPLP": { name: "LEGAZPI / BICOL", elev: 66, rwys: { "05": { crs: "052", ils: "110.50" }, "23": { crs: "232", ils: null } } }
  },
  airways: {
    "B462": ["IPATA", "LEGAZ", "TACLO", "POXOS", "MCT", "ALDIN", "LINAO"],
    "W9": ["OLIVA", "LUBAN", "ROXAS", "POXOS", "MCT"],
    "M646": ["BUCAL", "OLRAX", "PUERT"],
    "W11": ["CAB", "SANFE", "LAOAG"],
    "W15": ["TIMON", "ROXAS", "MCT"]
  },
  waypoints: {
    "IPATA": { lat: "1352.0N", lon: "12148.8E" },
    "TIMON": { lat: "1340.5N", lon: "12122.0E" },
    "BUCAL": { lat: "1358.2N", lon: "12035.5E" },
    "BETEL": { lat: "1455.0N", lon: "12028.0E" },
    "IBAGO": { lat: "1348.5N", lon: "12118.2E" },
    "LAIYA": { lat: "1341.0N", lon: "12124.5E" },
    "LIGPA": { lat: "1408.5N", lon: "12112.0E" },
    "LUBAN": { lat: "1351.4N", lon: "12007.8E" },
    "POLIO": { lat: "1448.0N", lon: "12155.0E" },
    "NATAY": { lat: "1429.7N", lon: "12116.9E" },
    "MUTAN": { lat: "1442.4N", lon: "12122.5E" },
    "MEDAM": { lat: "1443.9N", lon: "12108.6E" },
    "OLIVA": { lat: "1415.2N", lon: "12055.0E" },
    "ROXAS": { lat: "1135.4N", lon: "12245.1E" },
    "MCT": { lat: "1018.5N", lon: "12358.8E" },
    "POXOS": { lat: "1058.0N", lon: "12345.0E" },
    "ALDIN": { lat: "0945.0N", lon: "12412.0E" },
    "MULOP": { lat: "0932.0N", lon: "12335.0E" },
    "KEVAN": { lat: "0915.0N", lon: "12325.0E" },
    "BOGO": { lat: "1103.0N", lon: "12400.0E" },
    "TUBIG": { lat: "0957.0N", lon: "12357.0E" },
    "TALIS": { lat: "1014.0N", lon: "12350.0E" },
    "TAGBI": { lat: "0939.0N", lon: "12351.0E" },
    "ANOXI": { lat: "0735.0N", lon: "12555.0E" },
    "JOFER": { lat: "0728.0N", lon: "12512.0E" },
    "LATIA": { lat: "0648.0N", lon: "12615.0E" },
    "MEGOM": { lat: "0622.0N", lon: "12518.0E" },
    "LINAO": { lat: "0755.0N", lon: "12535.0E" },
    "RIMAR": { lat: "0635.0N", lon: "12605.0E" },
    "SAMAL": { lat: "0704.0N", lon: "12543.0E" },
    "PANAB": { lat: "0718.0N", lon: "12541.0E" },
    "KIDAP": { lat: "0701.0N", lon: "12505.0E" },
    "CAB": { lat: "1528.8N", lon: "12058.1E" },
    "JOM": { lat: "1445.0N", lon: "12221.5E" },
    "TANAY": { lat: "1434.1N", lon: "12122.4E" },
    "TAGAY": { lat: "1406.0N", lon: "12056.2E" },
    "CAVIT": { lat: "1428.5N", lon: "12053.0E" },
    "NAIC": { lat: "1419.1N", lon: "12046.0E" },
    "MARIK": { lat: "1438.0N", lon: "12106.5E" },
    "ANTIP": { lat: "1435.5N", lon: "12110.5E" },
    "ALABA": { lat: "1425.0N", lon: "12102.8E" },
    "PINAT": { lat: "1508.2N", lon: "12021.0E" },
    "NORZA": { lat: "1454.5N", lon: "12102.5E" },
    "CORRE": { lat: "1423.0N", lon: "12034.5E" },
    "ROSAR": { lat: "1424.5N", lon: "12051.2E" },
    "LAGUN": { lat: "1418.5N", lon: "12115.0E" },
    "INFAN": { lat: "1444.5N", lon: "12138.0E" },
    "BATAAN": { lat: "1438.5N", lon: "12026.0E" },
    "SUBIC": { lat: "1447.6N", lon: "12016.2E" },
    "DANAO": { lat: "1031.2N", lon: "12401.5E" },
    "BOHOL": { lat: "0949.0N", lon: "12352.0E" },
    "DIGOS": { lat: "0645.1N", lon: "12521.4E" },
    "MATI": { lat: "0657.0N", lon: "12613.2E" },
    "GENSA": { lat: "0606.5N", lon: "12506.0E" },
    "DUMAG": { lat: "0920.1N", lon: "12318.0E" },
    "LEGAZ": { lat: "1309.4N", lon: "12344.1E" },
    "TACLO": { lat: "1113.6N", lon: "12501.6E" },
    "PUERT": { lat: "0944.5N", lon: "11845.5E" },
    "ZAMBO": { lat: "0655.3N", lon: "12203.6E" },
    "LAOAG": { lat: "1810.7N", lon: "12031.9E" },
    "SANFE": { lat: "1635.8N", lon: "12018.2E" },
    "OLRAX": { lat: "1155.0N", lon: "11950.0E" }
  }
};
