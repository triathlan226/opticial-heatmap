window.HEATMAP_META = {
  "title": "光通訊 / CPO 供應鏈熱力圖",
  "subtitle": "六大環節、跨市場上市公司、同公司可重複出現在多個供應鏈位置。",
  "lastUpdated": "2026-11-14",
  "dateRange": "2026-11-06 → 2026-11-13",
  "totalTiles": 126,
  "totalCompanies": 97,
  "quoteSymbolsUpdated": 97,
  "quoteSymbolsFailed": 0,
  "priceStatusCounts": {
    "ok": 126
  },
  "topGainer": {
    "ticker": "3661.TW",
    "name": "世芯-KY",
    "change": 42.05
  },
  "topLoser": {
    "ticker": "LWLG",
    "name": "Lightwave Logic",
    "change": -26.54
  },
  "dataNote": "來源：Google Sheet / remote CSV；已更新 97 個報價代號的週漲跌。"
};

window.SUPPLY_CHAIN_SEGMENTS = [
  {
    "id": "asic",
    "title": "ASIC / DSP",
    "eyebrow": "Compute & SerDes",
    "description": "AI ASIC、交換晶片、DSP、SerDes 與高速互連晶片"
  },
  {
    "id": "sipic",
    "title": "矽光子 / PIC",
    "eyebrow": "SiPh & Optical Engine",
    "description": "矽光子 IC、PIC、光引擎、晶圓代工與共同封裝光學"
  },
  {
    "id": "laser",
    "title": "雷射 / 磊晶",
    "eyebrow": "Laser & Epitaxy",
    "description": "InP/GaAs 磊晶、EML/DFB/CW 雷射、化合物半導體"
  },
  {
    "id": "component",
    "title": "元件 / 封裝",
    "eyebrow": "Components & Packaging",
    "description": "TOSA/ROSA、連接器、光纖、封裝、測試與載板"
  },
  {
    "id": "module",
    "title": "光模組",
    "eyebrow": "Transceiver & AOC",
    "description": "800G/1.6T 光模組、AOC、光收發器與整合模組"
  },
  {
    "id": "system",
    "title": "網通系統",
    "eyebrow": "Switch & ODM",
    "description": "交換器、路由器、AI 伺服器、系統組裝與雲端設備"
  }
];

window.HEATMAP_COMPANIES = [
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "asic",
    "sub": "Switch ASIC",
    "role": "Tomahawk / Jericho switch silicon",
    "change": 18.16,
    "tags": [
      "ASIC",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 347.010009765625,
    "referenceClose": 293.69000244140625,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "asic",
    "sub": "GPU / Network ASIC",
    "role": "GPU, NVLink, Spectrum-X ecosystem",
    "change": -12.75,
    "tags": [
      "GPU",
      "networking"
    ],
    "priceStatus": "ok",
    "latestClose": 162.85000610351562,
    "referenceClose": 186.63999938964844,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "asic",
    "sub": "DSP / PAM4",
    "role": "Optical DSP, custom silicon, DCI chips",
    "change": 11.02,
    "tags": [
      "DSP",
      "custom silicon"
    ],
    "priceStatus": "ok",
    "latestClose": 156.75999450683594,
    "referenceClose": 141.1999969482422,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CRDO",
    "quoteSymbol": "CRDO",
    "name": "Credo",
    "market": "US",
    "segment": "asic",
    "sub": "Retimer / DSP",
    "role": "High-speed connectivity and optical DSP",
    "change": 9.13,
    "tags": [
      "DSP",
      "retimer"
    ],
    "priceStatus": "ok",
    "latestClose": 131.50999450683594,
    "referenceClose": 120.51000213623047,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "ALAB",
    "quoteSymbol": "ALAB",
    "name": "Astera Labs",
    "market": "US",
    "segment": "asic",
    "sub": "PCIe / CXL",
    "role": "AI data-center connectivity silicon",
    "change": 16.32,
    "tags": [
      "retimer",
      "CXL"
    ],
    "priceStatus": "ok",
    "latestClose": 221.8300018310547,
    "referenceClose": 190.7100067138672,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Laser drivers, TIAs, high-speed analog",
    "change": 9.99,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 232.05999755859375,
    "referenceClose": 210.97999572753906,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "SMTC",
    "quoteSymbol": "SMTC",
    "name": "Semtech",
    "market": "US",
    "segment": "asic",
    "sub": "Signal IC",
    "role": "Signal integrity and optical analog ICs",
    "change": 11.03,
    "tags": [
      "signal"
    ],
    "priceStatus": "ok",
    "latestClose": 114.58999633789062,
    "referenceClose": 103.20999908447266,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "asic",
    "sub": "Network silicon",
    "role": "Silicon One and Acacia optical stack",
    "change": 1.91,
    "tags": [
      "switch",
      "acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 95.63999938964844,
    "referenceClose": 93.8499984741211,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "asic",
    "sub": "Coherent DSP",
    "role": "WaveLogic coherent DSP and systems",
    "change": 15.26,
    "tags": [
      "coherent",
      "DSP"
    ],
    "priceStatus": "ok",
    "latestClose": 280.5400085449219,
    "referenceClose": 243.38999938964844,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "AMD",
    "quoteSymbol": "AMD",
    "name": "AMD",
    "market": "US",
    "segment": "asic",
    "sub": "AI accelerator",
    "role": "AI accelerators and adaptive compute",
    "change": 18.93,
    "tags": [
      "accelerator"
    ],
    "priceStatus": "ok",
    "latestClose": 534.0599975585938,
    "referenceClose": 449.0400085449219,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "asic",
    "sub": "Foundry / I/O",
    "role": "Foundry, Ethernet, historical silicon photonics",
    "change": 6.01,
    "tags": [
      "foundry",
      "ethernet"
    ],
    "priceStatus": "ok",
    "latestClose": 59.65999984741211,
    "referenceClose": 56.279998779296875,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "QCOM",
    "quoteSymbol": "QCOM",
    "name": "Qualcomm",
    "market": "US",
    "segment": "asic",
    "sub": "Connectivity IC",
    "role": "High-speed connectivity and edge AI silicon",
    "change": 4.27,
    "tags": [
      "connectivity"
    ],
    "priceStatus": "ok",
    "latestClose": 172.47000122070312,
    "referenceClose": 165.41000366210938,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3661.TW",
    "quoteSymbol": "3661.TW",
    "name": "世芯-KY",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "Advanced-node custom ASIC design service",
    "change": 42.05,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 4020.0,
    "referenceClose": 2830.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3443.TW",
    "quoteSymbol": "3443.TW",
    "name": "創意",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "GUC ASIC design and implementation",
    "change": 38.76,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 8610.0,
    "referenceClose": 6205.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2454.TW",
    "quoteSymbol": "2454.TW",
    "name": "聯發科",
    "market": "TW",
    "segment": "asic",
    "sub": "Connectivity SoC",
    "role": "Networking, SerDes and edge AI chip exposure",
    "change": 21.53,
    "tags": [
      "SoC"
    ],
    "priceStatus": "ok",
    "latestClose": 4120.0,
    "referenceClose": 3390.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "5274.TWO",
    "quoteSymbol": "5274.TWO",
    "name": "信驊",
    "market": "TW",
    "segment": "asic",
    "sub": "BMC",
    "role": "Server management silicon",
    "change": 5.49,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 12000.0,
    "referenceClose": 11375.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "688536.SH",
    "quoteSymbol": "688536.SS",
    "name": "思瑞浦",
    "market": "CN",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Analog and signal-chain ICs",
    "change": -6.83,
    "tags": [
      "analog"
    ],
    "priceStatus": "ok",
    "latestClose": 236.63999938964844,
    "referenceClose": 253.97999572753906,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "asic",
    "sub": "Laser driver link",
    "role": "Optical chip supplier with upstream exposure",
    "change": 12.39,
    "tags": [
      "optical chip"
    ],
    "priceStatus": "ok",
    "latestClose": 673.0999755859375,
    "referenceClose": 598.9000244140625,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2330.TW",
    "quoteSymbol": "2330.TW",
    "name": "台積電",
    "market": "TW",
    "segment": "sipic",
    "sub": "Foundry",
    "role": "Advanced-node and packaging platform for CPO ecosystem",
    "change": 10.07,
    "tags": [
      "foundry",
      "CoWoS"
    ],
    "priceStatus": "ok",
    "latestClose": 2350.0,
    "referenceClose": 2135.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "sipic",
    "sub": "Co-packaged optics",
    "role": "CPO roadmap and switch silicon integration",
    "change": 18.16,
    "tags": [
      "CPO",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 347.010009765625,
    "referenceClose": 293.69000244140625,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical I/O ecosystem",
    "role": "AI cluster architecture drives optical I/O demand",
    "change": -12.75,
    "tags": [
      "AI",
      "optical I/O"
    ],
    "priceStatus": "ok",
    "latestClose": 162.85000610351562,
    "referenceClose": 186.63999938964844,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical platform",
    "role": "DSP plus silicon photonics partnership ecosystem",
    "change": 11.02,
    "tags": [
      "DSP",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 156.75999450683594,
    "referenceClose": 141.1999969482422,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "sipic",
    "sub": "Silicon photonics",
    "role": "Integrated silicon photonics and foundry capabilities",
    "change": 6.01,
    "tags": [
      "SiPh",
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 59.65999984741211,
    "referenceClose": 56.279998779296875,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Lasers, transceivers and optical engine building blocks",
    "change": 13.14,
    "tags": [
      "laser",
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 218.14999389648438,
    "referenceClose": 192.80999755859375,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Datacom lasers and optical components",
    "change": 10.77,
    "tags": [
      "laser",
      "datacom"
    ],
    "priceStatus": "ok",
    "latestClose": 596.6199951171875,
    "referenceClose": 538.5900268554688,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "STM",
    "quoteSymbol": "STM",
    "name": "STMicro",
    "market": "EU",
    "segment": "sipic",
    "sub": "Photonics platform",
    "role": "Photonics and advanced semiconductor platform exposure",
    "change": 12.01,
    "tags": [
      "photonics"
    ],
    "priceStatus": "ok",
    "latestClose": 46.72999954223633,
    "referenceClose": 41.720001220703125,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "GFS",
    "quoteSymbol": "GFS",
    "name": "GlobalFoundries",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Silicon photonics and specialty process platform",
    "change": 7.38,
    "tags": [
      "foundry",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 41.470001220703125,
    "referenceClose": 38.619998931884766,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "TSEM",
    "quoteSymbol": "TSEM",
    "name": "Tower Semiconductor",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Analog, photonics and specialty manufacturing",
    "change": 6.95,
    "tags": [
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 146.88999938964844,
    "referenceClose": 137.33999633789062,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "sipic",
    "sub": "Optical systems",
    "role": "Photonic service engines and coherent optics",
    "change": 5.35,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 8.069999694824219,
    "referenceClose": 7.659999847412109,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "sipic",
    "sub": "Acacia optics",
    "role": "Coherent modules and optical interconnect roadmap",
    "change": 1.91,
    "tags": [
      "Acacia",
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 95.63999938964844,
    "referenceClose": 93.8499984741211,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "sipic",
    "sub": "Coherent optics",
    "role": "Coherent optical engine and network platforms",
    "change": 15.26,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 280.5400085449219,
    "referenceClose": 243.38999938964844,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "POET",
    "quoteSymbol": "POET",
    "name": "POET Technologies",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical interposer",
    "role": "Optical interposer platform for transceivers",
    "change": 1.18,
    "tags": [
      "interposer"
    ],
    "priceStatus": "ok",
    "latestClose": 5.130000114440918,
    "referenceClose": 5.070000171661377,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "LWLG",
    "quoteSymbol": "LWLG",
    "name": "Lightwave Logic",
    "market": "US",
    "segment": "sipic",
    "sub": "EO polymer",
    "role": "Electro-optic polymer material platform",
    "change": -26.54,
    "tags": [
      "material"
    ],
    "priceStatus": "ok",
    "latestClose": 3.2100000381469727,
    "referenceClose": 4.369999885559082,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "4966.TWO",
    "quoteSymbol": "4966.TWO",
    "name": "譜瑞-KY",
    "market": "TW",
    "segment": "sipic",
    "sub": "High-speed interface",
    "role": "High-speed interface ICs and data transmission",
    "change": 4.41,
    "tags": [
      "interface"
    ],
    "priceStatus": "ok",
    "latestClose": 402.5,
    "referenceClose": 385.5,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6789.TW",
    "quoteSymbol": "6789.TW",
    "name": "采鈺",
    "market": "TW",
    "segment": "sipic",
    "sub": "Optical process",
    "role": "Optical semiconductor process and sensor platform",
    "change": 21.92,
    "tags": [
      "process"
    ],
    "priceStatus": "ok",
    "latestClose": 400.5,
    "referenceClose": 328.5,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "688313.SH",
    "quoteSymbol": "688313.SS",
    "name": "仕佳光子",
    "market": "CN",
    "segment": "sipic",
    "sub": "PLC / optical chip",
    "role": "PLC splitter, AWG and optical chip supplier",
    "change": 13.91,
    "tags": [
      "PLC",
      "chip"
    ],
    "priceStatus": "ok",
    "latestClose": 96.1500015258789,
    "referenceClose": 84.41000366210938,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "laser",
    "sub": "Laser / InP",
    "role": "InP lasers, VCSELs, coherent and datacom components",
    "change": 13.14,
    "tags": [
      "InP",
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 218.14999389648438,
    "referenceClose": 192.80999755859375,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "laser",
    "sub": "Datacom laser",
    "role": "EML, DFB and high-speed datacom laser supply",
    "change": 10.77,
    "tags": [
      "EML",
      "DFB"
    ],
    "priceStatus": "ok",
    "latestClose": 596.6199951171875,
    "referenceClose": 538.5900268554688,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "laser",
    "sub": "Laser driver / TIA",
    "role": "Laser drivers, TIAs and analog front-end",
    "change": 9.99,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 232.05999755859375,
    "referenceClose": 210.97999572753906,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "IPGP",
    "quoteSymbol": "IPGP",
    "name": "IPG Photonics",
    "market": "US",
    "segment": "laser",
    "sub": "Fiber laser",
    "role": "Laser technology and optical components",
    "change": 3.78,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 67.77999877929688,
    "referenceClose": 65.30999755859375,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "AXTI",
    "quoteSymbol": "AXTI",
    "name": "AXT",
    "market": "US",
    "segment": "laser",
    "sub": "Substrate",
    "role": "Compound semiconductor substrates",
    "change": 7.61,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 41.84000015258789,
    "referenceClose": 38.880001068115234,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "IQE.L",
    "quoteSymbol": "IQE.L",
    "name": "IQE",
    "market": "EU",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "Compound semiconductor epitaxy wafers",
    "change": 9.76,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 31.5,
    "referenceClose": 28.700000762939453,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Compound semiconductor and optical components",
    "change": 11.69,
    "tags": [
      "InP",
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1519.0,
    "referenceClose": 1360.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6503.T",
    "quoteSymbol": "6503.T",
    "name": "三菱電機",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Optical devices, lasers and industrial electronics",
    "change": 5.74,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 4755.0,
    "referenceClose": 4497.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6965.T",
    "quoteSymbol": "6965.T",
    "name": "浜松光子",
    "market": "JP",
    "segment": "laser",
    "sub": "Photonics",
    "role": "Photodetectors, optoelectronics and photonics devices",
    "change": 15.97,
    "tags": [
      "detector"
    ],
    "priceStatus": "ok",
    "latestClose": 2182.0,
    "referenceClose": 1881.5,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "AMS.SW",
    "quoteSymbol": "AMS.SW",
    "name": "ams OSRAM",
    "market": "EU",
    "segment": "laser",
    "sub": "Emitter",
    "role": "Emitters, sensors and photonics devices",
    "change": 3.81,
    "tags": [
      "emitter"
    ],
    "priceStatus": "ok",
    "latestClose": 15.25,
    "referenceClose": 14.6899995803833,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3105.TWO",
    "quoteSymbol": "3105.TWO",
    "name": "穩懋",
    "market": "TW",
    "segment": "laser",
    "sub": "GaAs foundry",
    "role": "GaAs foundry with photonics-adjacent capabilities",
    "change": 39.9,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 568.0,
    "referenceClose": 406.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3081.TWO",
    "quoteSymbol": "3081.TWO",
    "name": "聯亞",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "III-V epitaxy wafers for optical communications",
    "change": 20.57,
    "tags": [
      "epi",
      "III-V"
    ],
    "priceStatus": "ok",
    "latestClose": 2110.0,
    "referenceClose": 1750.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2455.TW",
    "quoteSymbol": "2455.TW",
    "name": "全新",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "GaAs/InP epitaxy and compound semiconductor materials",
    "change": 22.88,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 392.0,
    "referenceClose": 319.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "8086.TWO",
    "quoteSymbol": "8086.TWO",
    "name": "宏捷科",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "GaAs foundry and compound semiconductor devices",
    "change": 14.06,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 103.0,
    "referenceClose": 90.30000305175781,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "4991.TWO",
    "quoteSymbol": "4991.TWO",
    "name": "環宇-KY",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "Compound semiconductor and optical device exposure",
    "change": 25.09,
    "tags": [
      "compound"
    ],
    "priceStatus": "ok",
    "latestClose": 364.0,
    "referenceClose": 291.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "laser",
    "sub": "Optical component",
    "role": "Optical communication components and modules",
    "change": 19.56,
    "tags": [
      "optical"
    ],
    "priceStatus": "ok",
    "latestClose": 379.0,
    "referenceClose": 317.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser chip",
    "role": "Optical communication laser chips",
    "change": 12.39,
    "tags": [
      "laser chip"
    ],
    "priceStatus": "ok",
    "latestClose": 673.0999755859375,
    "referenceClose": 598.9000244140625,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser / module",
    "role": "Laser equipment and optical communication products",
    "change": 3.68,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 65.58999633789062,
    "referenceClose": 63.2599983215332,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "APH",
    "quoteSymbol": "APH",
    "name": "Amphenol",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "High-speed interconnect and optical connector ecosystem",
    "change": 4.88,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 78.2300033569336,
    "referenceClose": 74.58999633789062,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "GLW",
    "quoteSymbol": "GLW",
    "name": "Corning",
    "market": "US",
    "segment": "component",
    "sub": "Fiber / glass",
    "role": "Optical fiber, glass and datacenter cabling",
    "change": 7.49,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 114.08000183105469,
    "referenceClose": 106.12999725341797,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "TEL",
    "quoteSymbol": "TEL",
    "name": "TE Connectivity",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "Connectors, cable assemblies and sensors",
    "change": 4.51,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 216.33999633789062,
    "referenceClose": 207.00999450683594,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers, modulators and optical subassemblies",
    "change": 13.14,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 218.14999389648438,
    "referenceClose": 192.80999755859375,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers and optical communication components",
    "change": 10.77,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 596.6199951171875,
    "referenceClose": 538.5900268554688,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "component",
    "sub": "Manufacturing",
    "role": "Precision optical manufacturing and assembly",
    "change": 0.26,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 327.9800109863281,
    "referenceClose": 327.1300048828125,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3711.TW",
    "quoteSymbol": "3711.TW",
    "name": "日月光投控",
    "market": "TW",
    "segment": "component",
    "sub": "Advanced packaging",
    "role": "Semiconductor packaging and system-in-package",
    "change": 13.47,
    "tags": [
      "packaging"
    ],
    "priceStatus": "ok",
    "latestClose": 598.0,
    "referenceClose": 527.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2449.TW",
    "quoteSymbol": "2449.TW",
    "name": "京元電",
    "market": "TW",
    "segment": "component",
    "sub": "Test",
    "role": "IC testing services for high-speed chips",
    "change": 3.64,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 213.5,
    "referenceClose": 206.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6515.TW",
    "quoteSymbol": "6515.TW",
    "name": "穎崴",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card / socket",
    "role": "High-speed test interface and sockets",
    "change": 24.89,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 4115.0,
    "referenceClose": 3295.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6223.TWO",
    "quoteSymbol": "6223.TWO",
    "name": "旺矽",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card",
    "role": "Probe cards and testing interface",
    "change": 35.56,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 4670.0,
    "referenceClose": 3445.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3037.TW",
    "quoteSymbol": "3037.TW",
    "name": "欣興",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and advanced PCB",
    "change": 7.98,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 785.0,
    "referenceClose": 727.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3189.TW",
    "quoteSymbol": "3189.TW",
    "name": "景碩",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate supplier",
    "change": -0.45,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 668.0,
    "referenceClose": 671.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "8046.TW",
    "quoteSymbol": "8046.TW",
    "name": "南電",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and PCB",
    "change": 11.66,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 977.0,
    "referenceClose": 875.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2383.TW",
    "quoteSymbol": "2383.TW",
    "name": "台光電",
    "market": "TW",
    "segment": "component",
    "sub": "Copper clad laminate",
    "role": "High-speed CCL for AI servers and switches",
    "change": 10.34,
    "tags": [
      "CCL"
    ],
    "priceStatus": "ok",
    "latestClose": 4215.0,
    "referenceClose": 3820.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "component",
    "sub": "Connector / RF",
    "role": "Connectors and optical communication components",
    "change": 15.42,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 1160.0,
    "referenceClose": 1005.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3363.TWO",
    "quoteSymbol": "3363.TWO",
    "name": "上詮",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber optic components and passive devices",
    "change": 4.44,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 376.5,
    "referenceClose": 360.5,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "component",
    "sub": "Optical subassembly",
    "role": "Optical communication subassemblies and packaging",
    "change": 18.12,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 365.0,
    "referenceClose": 309.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6451.TW",
    "quoteSymbol": "6451.TW",
    "name": "訊芯-KY",
    "market": "TW",
    "segment": "component",
    "sub": "SiP / optical packaging",
    "role": "System-in-package and optical communication assembly",
    "change": 17.28,
    "tags": [
      "SiP"
    ],
    "priceStatus": "ok",
    "latestClose": 285.0,
    "referenceClose": 243.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber arrays, splitters and optical passive components",
    "change": 28.1,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 506.0,
    "referenceClose": 395.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical communication component supplier",
    "change": 11.61,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 74.0,
    "referenceClose": 66.30000305175781,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive components and precision parts",
    "change": 2.45,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 124.98999786376953,
    "referenceClose": 122.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "300548.SZ",
    "quoteSymbol": "300548.SZ",
    "name": "博創科技",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive and active components",
    "change": 15.74,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 122.68000030517578,
    "referenceClose": 106.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "601869.SH",
    "quoteSymbol": "601869.SS",
    "name": "長飛光纖",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber",
    "role": "Optical fiber and cable",
    "change": 4.38,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 250.50999450683594,
    "referenceClose": 240.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "600487.SH",
    "quoteSymbol": "600487.SS",
    "name": "亨通光電",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber cable and optical network products",
    "change": 1.71,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 41.599998474121094,
    "referenceClose": 40.900001525878906,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "5801.T",
    "quoteSymbol": "5801.T",
    "name": "古河電工",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Optical fiber, cable and network materials",
    "change": 10.59,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2167.5,
    "referenceClose": 1960.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "5803.T",
    "quoteSymbol": "5803.T",
    "name": "藤倉",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber, cable and optical interconnect products",
    "change": -1.89,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2906.0,
    "referenceClose": 2962.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "4062.T",
    "quoteSymbol": "4062.T",
    "name": "Ibiden",
    "market": "JP",
    "segment": "component",
    "sub": "Substrate",
    "role": "Advanced IC substrates",
    "change": -0.98,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 6087.0,
    "referenceClose": 6147.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom and telecom optical transceivers",
    "change": 13.14,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 218.14999389648438,
    "referenceClose": 192.80999755859375,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "module",
    "sub": "Laser / module",
    "role": "Laser engines and optical module supply",
    "change": 10.77,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 596.6199951171875,
    "referenceClose": 538.5900268554688,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "module",
    "sub": "Optical manufacturing",
    "role": "Optical module contract manufacturing",
    "change": 0.26,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 327.9800109863281,
    "referenceClose": 327.1300048828125,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "module",
    "sub": "Coherent module",
    "role": "Coherent optical modules and transport platforms",
    "change": 15.26,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 280.5400085449219,
    "referenceClose": 243.38999938964844,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "module",
    "sub": "Acacia module",
    "role": "Acacia coherent optics and pluggable modules",
    "change": 1.91,
    "tags": [
      "Acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 95.63999938964844,
    "referenceClose": 93.8499984741211,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "module",
    "sub": "Optical module",
    "role": "Coherent optics and network system modules",
    "change": 5.35,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 8.069999694824219,
    "referenceClose": 7.659999847412109,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical communication modules and components",
    "change": 19.56,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 379.0,
    "referenceClose": 317.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "4977.TW",
    "quoteSymbol": "4977.TW",
    "name": "眾達-KY",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical transceiver supplier",
    "change": 14.24,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 188.5,
    "referenceClose": 165.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver component",
    "role": "Optical communication and connector products",
    "change": 15.42,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1160.0,
    "referenceClose": 1005.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "module",
    "sub": "OSA",
    "role": "Optical subassemblies for transceivers",
    "change": 18.12,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 365.0,
    "referenceClose": 309.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "module",
    "sub": "Passive optical",
    "role": "Fiber components used in modules",
    "change": 28.1,
    "tags": [
      "passive"
    ],
    "priceStatus": "ok",
    "latestClose": 506.0,
    "referenceClose": 395.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module exposure",
    "change": 11.61,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 74.0,
    "referenceClose": 66.30000305175781,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "4908.TWO",
    "quoteSymbol": "4908.TWO",
    "name": "前鼎",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module and equipment",
    "change": 21.53,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 175.0,
    "referenceClose": 144.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "300308.SZ",
    "quoteSymbol": "300308.SZ",
    "name": "中際旭創",
    "market": "CN",
    "segment": "module",
    "sub": "800G / 1.6T",
    "role": "High-speed optical transceiver leader",
    "change": 4.06,
    "tags": [
      "800G",
      "1.6T"
    ],
    "priceStatus": "ok",
    "latestClose": 466.20001220703125,
    "referenceClose": 448.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "300502.SZ",
    "quoteSymbol": "300502.SZ",
    "name": "新易盛",
    "market": "CN",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom optical transceivers",
    "change": 8.99,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 187.5800018310547,
    "referenceClose": 172.10000610351562,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "002281.SZ",
    "quoteSymbol": "002281.SZ",
    "name": "光迅科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical devices and modules",
    "change": 3.53,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 94.5199966430664,
    "referenceClose": 91.30000305175781,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "603083.SH",
    "quoteSymbol": "603083.SS",
    "name": "劍橋科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical modules and broadband equipment",
    "change": 11.43,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 116.79000091552734,
    "referenceClose": 104.80999755859375,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical engine parts",
    "role": "High-speed module precision components",
    "change": 2.45,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 124.98999786376953,
    "referenceClose": 122.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "688205.SH",
    "quoteSymbol": "688205.SS",
    "name": "德科立",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical transceiver modules",
    "change": 2.45,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 94.43000030517578,
    "referenceClose": 92.16999816894531,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication and laser products",
    "change": 3.68,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 65.58999633789062,
    "referenceClose": 63.2599983215332,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical network",
    "role": "Optical network systems and modules",
    "change": 4.7,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 28.270000457763672,
    "referenceClose": 27.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "module",
    "sub": "Optical device",
    "role": "Optical components and communication devices",
    "change": 11.69,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1519.0,
    "referenceClose": 1360.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "ANET",
    "quoteSymbol": "ANET",
    "name": "Arista Networks",
    "market": "US",
    "segment": "system",
    "sub": "AI switch",
    "role": "AI datacenter Ethernet switches",
    "change": 15.51,
    "tags": [
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 197.2899932861328,
    "referenceClose": 170.8000030517578,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "system",
    "sub": "Switch / router",
    "role": "Enterprise and cloud networking systems",
    "change": 1.91,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 95.63999938964844,
    "referenceClose": 93.8499984741211,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "HPE",
    "quoteSymbol": "HPE",
    "name": "HPE",
    "market": "US",
    "segment": "system",
    "sub": "Server / networking",
    "role": "AI servers, networking and cloud infrastructure",
    "change": 7.86,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 48.290000915527344,
    "referenceClose": 44.77000045776367,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "DELL",
    "quoteSymbol": "DELL",
    "name": "Dell",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and enterprise infrastructure",
    "change": 4.87,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 344.5299987792969,
    "referenceClose": 328.5299987792969,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "SMCI",
    "quoteSymbol": "SMCI",
    "name": "Supermicro",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server platforms and rack-scale systems",
    "change": -6.57,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 26.8700008392334,
    "referenceClose": 28.760000228881836,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "CLS",
    "quoteSymbol": "CLS",
    "name": "Celestica",
    "market": "US",
    "segment": "system",
    "sub": "ODM / EMS",
    "role": "Cloud hardware and networking manufacturing",
    "change": 16.29,
    "tags": [
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 240.33999633789062,
    "referenceClose": 206.67999267578125,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "JBL",
    "quoteSymbol": "JBL",
    "name": "Jabil",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing for networking systems",
    "change": 6.34,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 254.25,
    "referenceClose": 239.08999633789062,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "FLEX",
    "quoteSymbol": "FLEX",
    "name": "Flex",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing and cloud hardware",
    "change": 7.45,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 74.9800033569336,
    "referenceClose": 69.77999877929688,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2345.TW",
    "quoteSymbol": "2345.TW",
    "name": "智邦",
    "market": "TW",
    "segment": "system",
    "sub": "Switch ODM",
    "role": "White-box switch and cloud networking ODM",
    "change": 18.75,
    "tags": [
      "switch",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1520.0,
    "referenceClose": 1280.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2382.TW",
    "quoteSymbol": "2382.TW",
    "name": "廣達",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and cloud infrastructure ODM",
    "change": -4.82,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 276.5,
    "referenceClose": 290.5,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6669.TW",
    "quoteSymbol": "6669.TW",
    "name": "緯穎",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "Cloud datacenter server ODM",
    "change": 5.14,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1635.0,
    "referenceClose": 1555.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2317.TW",
    "quoteSymbol": "2317.TW",
    "name": "鴻海",
    "market": "TW",
    "segment": "system",
    "sub": "EMS / server",
    "role": "AI server and system assembly",
    "change": 7.35,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 241.0,
    "referenceClose": 224.5,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2308.TW",
    "quoteSymbol": "2308.TW",
    "name": "台達電",
    "market": "TW",
    "segment": "system",
    "sub": "Power / thermal",
    "role": "Power, thermal and datacenter infrastructure",
    "change": 17.54,
    "tags": [
      "power",
      "thermal"
    ],
    "priceStatus": "ok",
    "latestClose": 1240.0,
    "referenceClose": 1055.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3706.TW",
    "quoteSymbol": "3706.TW",
    "name": "神達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and datacenter system integration",
    "change": -2.21,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 66.5,
    "referenceClose": 68.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3231.TW",
    "quoteSymbol": "3231.TW",
    "name": "緯創",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and system integration",
    "change": 6.88,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 171.0,
    "referenceClose": 160.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "2356.TW",
    "quoteSymbol": "2356.TW",
    "name": "英業達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and cloud equipment manufacturing",
    "change": -12.45,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 46.04999923706055,
    "referenceClose": 52.599998474121094,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "3380.TW",
    "quoteSymbol": "3380.TW",
    "name": "明泰",
    "market": "TW",
    "segment": "system",
    "sub": "Networking",
    "role": "Networking products and broadband equipment",
    "change": 7.88,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 28.75,
    "referenceClose": 26.649999618530273,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6285.TW",
    "quoteSymbol": "6285.TW",
    "name": "啟碁",
    "market": "TW",
    "segment": "system",
    "sub": "Network device",
    "role": "Wireless and networking equipment",
    "change": 17.63,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 193.5,
    "referenceClose": 164.5,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "system",
    "sub": "Optical systems",
    "role": "Optical communication and laser systems",
    "change": 3.68,
    "tags": [
      "system"
    ],
    "priceStatus": "ok",
    "latestClose": 65.58999633789062,
    "referenceClose": 63.2599983215332,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "system",
    "sub": "Optical network",
    "role": "Optical transmission and network equipment",
    "change": 4.7,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 28.270000457763672,
    "referenceClose": 27.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "000063.SZ",
    "quoteSymbol": "000063.SZ",
    "name": "中興通訊",
    "market": "CN",
    "segment": "system",
    "sub": "Telecom equipment",
    "role": "Telecom and datacenter network equipment",
    "change": -0.5,
    "tags": [
      "telecom"
    ],
    "priceStatus": "ok",
    "latestClose": 28.059999465942383,
    "referenceClose": 28.200000762939453,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6701.T",
    "quoteSymbol": "6701.T",
    "name": "NEC",
    "market": "JP",
    "segment": "system",
    "sub": "Network systems",
    "role": "Telecom, submarine and network systems",
    "change": -0.05,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 4315.0,
    "referenceClose": 4317.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  },
  {
    "ticker": "6702.T",
    "quoteSymbol": "6702.T",
    "name": "Fujitsu",
    "market": "JP",
    "segment": "system",
    "sub": "ICT systems",
    "role": "ICT infrastructure and network systems",
    "change": 7.36,
    "tags": [
      "ICT"
    ],
    "priceStatus": "ok",
    "latestClose": 3455.0,
    "referenceClose": 3218.0,
    "priceDate": "2026-11-13",
    "referenceDate": "2026-11-06"
  }
];

