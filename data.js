window.HEATMAP_META = {
  "title": "光通訊 / CPO 供應鏈熱力圖",
  "subtitle": "六大環節、跨市場上市公司、同公司可重複出現在多個供應鏈位置。",
  "lastUpdated": "2026-11-21",
  "dateRange": "2026-11-13 → 2026-11-20",
  "totalTiles": 126,
  "totalCompanies": 97,
  "quoteSymbolsUpdated": 97,
  "quoteSymbolsFailed": 0,
  "priceStatusCounts": {
    "ok": 126
  },
  "topGainer": {
    "ticker": "6701.T",
    "name": "NEC",
    "change": -2.09
  },
  "topLoser": {
    "ticker": "3443.TW",
    "name": "創意",
    "change": -37.28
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
    "change": -12.28,
    "tags": [
      "ASIC",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 304.4100036621094,
    "referenceClose": 347.010009765625,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "asic",
    "sub": "GPU / Network ASIC",
    "role": "GPU, NVLink, Spectrum-X ecosystem",
    "change": -22.92,
    "tags": [
      "GPU",
      "networking"
    ],
    "priceStatus": "ok",
    "latestClose": 125.52999877929688,
    "referenceClose": 162.85000610351562,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "asic",
    "sub": "DSP / PAM4",
    "role": "Optical DSP, custom silicon, DCI chips",
    "change": -22.0,
    "tags": [
      "DSP",
      "custom silicon"
    ],
    "priceStatus": "ok",
    "latestClose": 122.27999877929688,
    "referenceClose": 156.75999450683594,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CRDO",
    "quoteSymbol": "CRDO",
    "name": "Credo",
    "market": "US",
    "segment": "asic",
    "sub": "Retimer / DSP",
    "role": "High-speed connectivity and optical DSP",
    "change": -24.07,
    "tags": [
      "DSP",
      "retimer"
    ],
    "priceStatus": "ok",
    "latestClose": 99.86000061035156,
    "referenceClose": 131.50999450683594,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "ALAB",
    "quoteSymbol": "ALAB",
    "name": "Astera Labs",
    "market": "US",
    "segment": "asic",
    "sub": "PCIe / CXL",
    "role": "AI data-center connectivity silicon",
    "change": -18.7,
    "tags": [
      "retimer",
      "CXL"
    ],
    "priceStatus": "ok",
    "latestClose": 180.35000610351562,
    "referenceClose": 221.8300018310547,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Laser drivers, TIAs, high-speed analog",
    "change": -16.01,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 194.91000366210938,
    "referenceClose": 232.05999755859375,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "SMTC",
    "quoteSymbol": "SMTC",
    "name": "Semtech",
    "market": "US",
    "segment": "asic",
    "sub": "Signal IC",
    "role": "Signal integrity and optical analog ICs",
    "change": -23.53,
    "tags": [
      "signal"
    ],
    "priceStatus": "ok",
    "latestClose": 87.62999725341797,
    "referenceClose": 114.58999633789062,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "asic",
    "sub": "Network silicon",
    "role": "Silicon One and Acacia optical stack",
    "change": -5.23,
    "tags": [
      "switch",
      "acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 90.63999938964844,
    "referenceClose": 95.63999938964844,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "asic",
    "sub": "Coherent DSP",
    "role": "WaveLogic coherent DSP and systems",
    "change": -16.46,
    "tags": [
      "coherent",
      "DSP"
    ],
    "priceStatus": "ok",
    "latestClose": 234.3699951171875,
    "referenceClose": 280.5400085449219,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "AMD",
    "quoteSymbol": "AMD",
    "name": "AMD",
    "market": "US",
    "segment": "asic",
    "sub": "AI accelerator",
    "role": "AI accelerators and adaptive compute",
    "change": -20.54,
    "tags": [
      "accelerator"
    ],
    "priceStatus": "ok",
    "latestClose": 424.3900146484375,
    "referenceClose": 534.0599975585938,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "asic",
    "sub": "Foundry / I/O",
    "role": "Foundry, Ethernet, historical silicon photonics",
    "change": -14.05,
    "tags": [
      "foundry",
      "ethernet"
    ],
    "priceStatus": "ok",
    "latestClose": 51.279998779296875,
    "referenceClose": 59.65999984741211,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "QCOM",
    "quoteSymbol": "QCOM",
    "name": "Qualcomm",
    "market": "US",
    "segment": "asic",
    "sub": "Connectivity IC",
    "role": "High-speed connectivity and edge AI silicon",
    "change": -13.06,
    "tags": [
      "connectivity"
    ],
    "priceStatus": "ok",
    "latestClose": 149.94000244140625,
    "referenceClose": 172.47000122070312,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3661.TW",
    "quoteSymbol": "3661.TW",
    "name": "世芯-KY",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "Advanced-node custom ASIC design service",
    "change": -19.4,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 3240.0,
    "referenceClose": 4020.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3443.TW",
    "quoteSymbol": "3443.TW",
    "name": "創意",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "GUC ASIC design and implementation",
    "change": -37.28,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 5400.0,
    "referenceClose": 8610.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2454.TW",
    "quoteSymbol": "2454.TW",
    "name": "聯發科",
    "market": "TW",
    "segment": "asic",
    "sub": "Connectivity SoC",
    "role": "Networking, SerDes and edge AI chip exposure",
    "change": -18.69,
    "tags": [
      "SoC"
    ],
    "priceStatus": "ok",
    "latestClose": 3350.0,
    "referenceClose": 4120.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "5274.TWO",
    "quoteSymbol": "5274.TWO",
    "name": "信驊",
    "market": "TW",
    "segment": "asic",
    "sub": "BMC",
    "role": "Server management silicon",
    "change": -34.5,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 7860.0,
    "referenceClose": 12000.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "688536.SH",
    "quoteSymbol": "688536.SS",
    "name": "思瑞浦",
    "market": "CN",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Analog and signal-chain ICs",
    "change": -13.79,
    "tags": [
      "analog"
    ],
    "priceStatus": "ok",
    "latestClose": 204.0,
    "referenceClose": 236.63999938964844,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "asic",
    "sub": "Laser driver link",
    "role": "Optical chip supplier with upstream exposure",
    "change": -13.24,
    "tags": [
      "optical chip"
    ],
    "priceStatus": "ok",
    "latestClose": 584.0,
    "referenceClose": 673.0999755859375,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2330.TW",
    "quoteSymbol": "2330.TW",
    "name": "台積電",
    "market": "TW",
    "segment": "sipic",
    "sub": "Foundry",
    "role": "Advanced-node and packaging platform for CPO ecosystem",
    "change": -14.89,
    "tags": [
      "foundry",
      "CoWoS"
    ],
    "priceStatus": "ok",
    "latestClose": 2000.0,
    "referenceClose": 2350.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "sipic",
    "sub": "Co-packaged optics",
    "role": "CPO roadmap and switch silicon integration",
    "change": -12.28,
    "tags": [
      "CPO",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 304.4100036621094,
    "referenceClose": 347.010009765625,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical I/O ecosystem",
    "role": "AI cluster architecture drives optical I/O demand",
    "change": -22.92,
    "tags": [
      "AI",
      "optical I/O"
    ],
    "priceStatus": "ok",
    "latestClose": 125.52999877929688,
    "referenceClose": 162.85000610351562,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical platform",
    "role": "DSP plus silicon photonics partnership ecosystem",
    "change": -22.0,
    "tags": [
      "DSP",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 122.27999877929688,
    "referenceClose": 156.75999450683594,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "sipic",
    "sub": "Silicon photonics",
    "role": "Integrated silicon photonics and foundry capabilities",
    "change": -14.05,
    "tags": [
      "SiPh",
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 51.279998779296875,
    "referenceClose": 59.65999984741211,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Lasers, transceivers and optical engine building blocks",
    "change": -14.18,
    "tags": [
      "laser",
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 187.22000122070312,
    "referenceClose": 218.14999389648438,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Datacom lasers and optical components",
    "change": -22.81,
    "tags": [
      "laser",
      "datacom"
    ],
    "priceStatus": "ok",
    "latestClose": 460.5400085449219,
    "referenceClose": 596.6199951171875,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "STM",
    "quoteSymbol": "STM",
    "name": "STMicro",
    "market": "EU",
    "segment": "sipic",
    "sub": "Photonics platform",
    "role": "Photonics and advanced semiconductor platform exposure",
    "change": -16.31,
    "tags": [
      "photonics"
    ],
    "priceStatus": "ok",
    "latestClose": 39.11000061035156,
    "referenceClose": 46.72999954223633,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "GFS",
    "quoteSymbol": "GFS",
    "name": "GlobalFoundries",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Silicon photonics and specialty process platform",
    "change": -14.25,
    "tags": [
      "foundry",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 35.560001373291016,
    "referenceClose": 41.470001220703125,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "TSEM",
    "quoteSymbol": "TSEM",
    "name": "Tower Semiconductor",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Analog, photonics and specialty manufacturing",
    "change": -21.33,
    "tags": [
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 115.55999755859375,
    "referenceClose": 146.88999938964844,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "sipic",
    "sub": "Optical systems",
    "role": "Photonic service engines and coherent optics",
    "change": -14.75,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 6.880000114440918,
    "referenceClose": 8.069999694824219,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "sipic",
    "sub": "Acacia optics",
    "role": "Coherent modules and optical interconnect roadmap",
    "change": -5.23,
    "tags": [
      "Acacia",
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 90.63999938964844,
    "referenceClose": 95.63999938964844,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "sipic",
    "sub": "Coherent optics",
    "role": "Coherent optical engine and network platforms",
    "change": -16.46,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 234.3699951171875,
    "referenceClose": 280.5400085449219,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "POET",
    "quoteSymbol": "POET",
    "name": "POET Technologies",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical interposer",
    "role": "Optical interposer platform for transceivers",
    "change": -33.33,
    "tags": [
      "interposer"
    ],
    "priceStatus": "ok",
    "latestClose": 3.4200000762939453,
    "referenceClose": 5.130000114440918,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "LWLG",
    "quoteSymbol": "LWLG",
    "name": "Lightwave Logic",
    "market": "US",
    "segment": "sipic",
    "sub": "EO polymer",
    "role": "Electro-optic polymer material platform",
    "change": -19.31,
    "tags": [
      "material"
    ],
    "priceStatus": "ok",
    "latestClose": 2.5899999141693115,
    "referenceClose": 3.2100000381469727,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "4966.TWO",
    "quoteSymbol": "4966.TWO",
    "name": "譜瑞-KY",
    "market": "TW",
    "segment": "sipic",
    "sub": "High-speed interface",
    "role": "High-speed interface ICs and data transmission",
    "change": -14.66,
    "tags": [
      "interface"
    ],
    "priceStatus": "ok",
    "latestClose": 343.5,
    "referenceClose": 402.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6789.TW",
    "quoteSymbol": "6789.TW",
    "name": "采鈺",
    "market": "TW",
    "segment": "sipic",
    "sub": "Optical process",
    "role": "Optical semiconductor process and sensor platform",
    "change": -27.59,
    "tags": [
      "process"
    ],
    "priceStatus": "ok",
    "latestClose": 290.0,
    "referenceClose": 400.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "688313.SH",
    "quoteSymbol": "688313.SS",
    "name": "仕佳光子",
    "market": "CN",
    "segment": "sipic",
    "sub": "PLC / optical chip",
    "role": "PLC splitter, AWG and optical chip supplier",
    "change": -22.0,
    "tags": [
      "PLC",
      "chip"
    ],
    "priceStatus": "ok",
    "latestClose": 75.0,
    "referenceClose": 96.1500015258789,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "laser",
    "sub": "Laser / InP",
    "role": "InP lasers, VCSELs, coherent and datacom components",
    "change": -14.18,
    "tags": [
      "InP",
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 187.22000122070312,
    "referenceClose": 218.14999389648438,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "laser",
    "sub": "Datacom laser",
    "role": "EML, DFB and high-speed datacom laser supply",
    "change": -22.81,
    "tags": [
      "EML",
      "DFB"
    ],
    "priceStatus": "ok",
    "latestClose": 460.5400085449219,
    "referenceClose": 596.6199951171875,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "laser",
    "sub": "Laser driver / TIA",
    "role": "Laser drivers, TIAs and analog front-end",
    "change": -16.01,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 194.91000366210938,
    "referenceClose": 232.05999755859375,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "IPGP",
    "quoteSymbol": "IPGP",
    "name": "IPG Photonics",
    "market": "US",
    "segment": "laser",
    "sub": "Fiber laser",
    "role": "Laser technology and optical components",
    "change": -13.48,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 58.63999938964844,
    "referenceClose": 67.77999877929688,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "AXTI",
    "quoteSymbol": "AXTI",
    "name": "AXT",
    "market": "US",
    "segment": "laser",
    "sub": "Substrate",
    "role": "Compound semiconductor substrates",
    "change": -26.94,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 30.56999969482422,
    "referenceClose": 41.84000015258789,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "IQE.L",
    "quoteSymbol": "IQE.L",
    "name": "IQE",
    "market": "EU",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "Compound semiconductor epitaxy wafers",
    "change": -18.1,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 25.799999237060547,
    "referenceClose": 31.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Compound semiconductor and optical components",
    "change": -18.66,
    "tags": [
      "InP",
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1235.5,
    "referenceClose": 1519.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6503.T",
    "quoteSymbol": "6503.T",
    "name": "三菱電機",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Optical devices, lasers and industrial electronics",
    "change": -8.22,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 4364.0,
    "referenceClose": 4755.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6965.T",
    "quoteSymbol": "6965.T",
    "name": "浜松光子",
    "market": "JP",
    "segment": "laser",
    "sub": "Photonics",
    "role": "Photodetectors, optoelectronics and photonics devices",
    "change": -13.79,
    "tags": [
      "detector"
    ],
    "priceStatus": "ok",
    "latestClose": 1881.0,
    "referenceClose": 2182.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "AMS.SW",
    "quoteSymbol": "AMS.SW",
    "name": "ams OSRAM",
    "market": "EU",
    "segment": "laser",
    "sub": "Emitter",
    "role": "Emitters, sensors and photonics devices",
    "change": -17.7,
    "tags": [
      "emitter"
    ],
    "priceStatus": "ok",
    "latestClose": 12.550000190734863,
    "referenceClose": 15.25,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3105.TWO",
    "quoteSymbol": "3105.TWO",
    "name": "穩懋",
    "market": "TW",
    "segment": "laser",
    "sub": "GaAs foundry",
    "role": "GaAs foundry with photonics-adjacent capabilities",
    "change": -32.92,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 381.0,
    "referenceClose": 568.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3081.TWO",
    "quoteSymbol": "3081.TWO",
    "name": "聯亞",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "III-V epitaxy wafers for optical communications",
    "change": -35.31,
    "tags": [
      "epi",
      "III-V"
    ],
    "priceStatus": "ok",
    "latestClose": 1365.0,
    "referenceClose": 2110.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2455.TW",
    "quoteSymbol": "2455.TW",
    "name": "全新",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "GaAs/InP epitaxy and compound semiconductor materials",
    "change": -32.4,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 265.0,
    "referenceClose": 392.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "8086.TWO",
    "quoteSymbol": "8086.TWO",
    "name": "宏捷科",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "GaAs foundry and compound semiconductor devices",
    "change": -26.99,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 75.19999694824219,
    "referenceClose": 103.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "4991.TWO",
    "quoteSymbol": "4991.TWO",
    "name": "環宇-KY",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "Compound semiconductor and optical device exposure",
    "change": -32.55,
    "tags": [
      "compound"
    ],
    "priceStatus": "ok",
    "latestClose": 245.5,
    "referenceClose": 364.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "laser",
    "sub": "Optical component",
    "role": "Optical communication components and modules",
    "change": -29.82,
    "tags": [
      "optical"
    ],
    "priceStatus": "ok",
    "latestClose": 266.0,
    "referenceClose": 379.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser chip",
    "role": "Optical communication laser chips",
    "change": -13.24,
    "tags": [
      "laser chip"
    ],
    "priceStatus": "ok",
    "latestClose": 584.0,
    "referenceClose": 673.0999755859375,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser / module",
    "role": "Laser equipment and optical communication products",
    "change": -10.81,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 58.5,
    "referenceClose": 65.58999633789062,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "APH",
    "quoteSymbol": "APH",
    "name": "Amphenol",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "High-speed interconnect and optical connector ecosystem",
    "change": -10.88,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 69.72000122070312,
    "referenceClose": 78.2300033569336,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "GLW",
    "quoteSymbol": "GLW",
    "name": "Corning",
    "market": "US",
    "segment": "component",
    "sub": "Fiber / glass",
    "role": "Optical fiber, glass and datacenter cabling",
    "change": -17.27,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 94.37999725341797,
    "referenceClose": 114.08000183105469,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "TEL",
    "quoteSymbol": "TEL",
    "name": "TE Connectivity",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "Connectors, cable assemblies and sensors",
    "change": -7.57,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 199.97000122070312,
    "referenceClose": 216.33999633789062,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers, modulators and optical subassemblies",
    "change": -14.18,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 187.22000122070312,
    "referenceClose": 218.14999389648438,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers and optical communication components",
    "change": -22.81,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 460.5400085449219,
    "referenceClose": 596.6199951171875,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "component",
    "sub": "Manufacturing",
    "role": "Precision optical manufacturing and assembly",
    "change": -13.09,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 285.0400085449219,
    "referenceClose": 327.9800109863281,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3711.TW",
    "quoteSymbol": "3711.TW",
    "name": "日月光投控",
    "market": "TW",
    "segment": "component",
    "sub": "Advanced packaging",
    "role": "Semiconductor packaging and system-in-package",
    "change": -23.58,
    "tags": [
      "packaging"
    ],
    "priceStatus": "ok",
    "latestClose": 457.0,
    "referenceClose": 598.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2449.TW",
    "quoteSymbol": "2449.TW",
    "name": "京元電",
    "market": "TW",
    "segment": "component",
    "sub": "Test",
    "role": "IC testing services for high-speed chips",
    "change": -26.23,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 157.5,
    "referenceClose": 213.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6515.TW",
    "quoteSymbol": "6515.TW",
    "name": "穎崴",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card / socket",
    "role": "High-speed test interface and sockets",
    "change": -29.89,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 2885.0,
    "referenceClose": 4115.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6223.TWO",
    "quoteSymbol": "6223.TWO",
    "name": "旺矽",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card",
    "role": "Probe cards and testing interface",
    "change": -23.77,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3560.0,
    "referenceClose": 4670.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3037.TW",
    "quoteSymbol": "3037.TW",
    "name": "欣興",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and advanced PCB",
    "change": -31.59,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 537.0,
    "referenceClose": 785.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3189.TW",
    "quoteSymbol": "3189.TW",
    "name": "景碩",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate supplier",
    "change": -29.64,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 470.0,
    "referenceClose": 668.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "8046.TW",
    "quoteSymbol": "8046.TW",
    "name": "南電",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and PCB",
    "change": -35.62,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 629.0,
    "referenceClose": 977.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2383.TW",
    "quoteSymbol": "2383.TW",
    "name": "台光電",
    "market": "TW",
    "segment": "component",
    "sub": "Copper clad laminate",
    "role": "High-speed CCL for AI servers and switches",
    "change": -33.33,
    "tags": [
      "CCL"
    ],
    "priceStatus": "ok",
    "latestClose": 2810.0,
    "referenceClose": 4215.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "component",
    "sub": "Connector / RF",
    "role": "Connectors and optical communication components",
    "change": -25.52,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 864.0,
    "referenceClose": 1160.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3363.TWO",
    "quoteSymbol": "3363.TWO",
    "name": "上詮",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber optic components and passive devices",
    "change": -31.87,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 256.5,
    "referenceClose": 376.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "component",
    "sub": "Optical subassembly",
    "role": "Optical communication subassemblies and packaging",
    "change": -29.59,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 257.0,
    "referenceClose": 365.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6451.TW",
    "quoteSymbol": "6451.TW",
    "name": "訊芯-KY",
    "market": "TW",
    "segment": "component",
    "sub": "SiP / optical packaging",
    "role": "System-in-package and optical communication assembly",
    "change": -34.04,
    "tags": [
      "SiP"
    ],
    "priceStatus": "ok",
    "latestClose": 188.0,
    "referenceClose": 285.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber arrays, splitters and optical passive components",
    "change": -32.41,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 342.0,
    "referenceClose": 506.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical communication component supplier",
    "change": -27.16,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 53.900001525878906,
    "referenceClose": 74.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive components and precision parts",
    "change": -18.25,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 102.18000030517578,
    "referenceClose": 124.98999786376953,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "300548.SZ",
    "quoteSymbol": "300548.SZ",
    "name": "博創科技",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive and active components",
    "change": -16.04,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 103.0,
    "referenceClose": 122.68000030517578,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "601869.SH",
    "quoteSymbol": "601869.SS",
    "name": "長飛光纖",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber",
    "role": "Optical fiber and cable",
    "change": -18.61,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 203.89999389648438,
    "referenceClose": 250.50999450683594,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "600487.SH",
    "quoteSymbol": "600487.SS",
    "name": "亨通光電",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber cable and optical network products",
    "change": -13.44,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 36.0099983215332,
    "referenceClose": 41.599998474121094,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "5801.T",
    "quoteSymbol": "5801.T",
    "name": "古河電工",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Optical fiber, cable and network materials",
    "change": -25.26,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1620.0,
    "referenceClose": 2167.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "5803.T",
    "quoteSymbol": "5803.T",
    "name": "藤倉",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber, cable and optical interconnect products",
    "change": -22.51,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2252.0,
    "referenceClose": 2906.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "4062.T",
    "quoteSymbol": "4062.T",
    "name": "Ibiden",
    "market": "JP",
    "segment": "component",
    "sub": "Substrate",
    "role": "Advanced IC substrates",
    "change": -23.25,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 4672.0,
    "referenceClose": 6087.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom and telecom optical transceivers",
    "change": -14.18,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 187.22000122070312,
    "referenceClose": 218.14999389648438,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "module",
    "sub": "Laser / module",
    "role": "Laser engines and optical module supply",
    "change": -22.81,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 460.5400085449219,
    "referenceClose": 596.6199951171875,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "module",
    "sub": "Optical manufacturing",
    "role": "Optical module contract manufacturing",
    "change": -13.09,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 285.0400085449219,
    "referenceClose": 327.9800109863281,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "module",
    "sub": "Coherent module",
    "role": "Coherent optical modules and transport platforms",
    "change": -16.46,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 234.3699951171875,
    "referenceClose": 280.5400085449219,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "module",
    "sub": "Acacia module",
    "role": "Acacia coherent optics and pluggable modules",
    "change": -5.23,
    "tags": [
      "Acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 90.63999938964844,
    "referenceClose": 95.63999938964844,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "module",
    "sub": "Optical module",
    "role": "Coherent optics and network system modules",
    "change": -14.75,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 6.880000114440918,
    "referenceClose": 8.069999694824219,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical communication modules and components",
    "change": -29.82,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 266.0,
    "referenceClose": 379.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "4977.TW",
    "quoteSymbol": "4977.TW",
    "name": "眾達-KY",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical transceiver supplier",
    "change": -15.12,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 160.0,
    "referenceClose": 188.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver component",
    "role": "Optical communication and connector products",
    "change": -25.52,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 864.0,
    "referenceClose": 1160.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "module",
    "sub": "OSA",
    "role": "Optical subassemblies for transceivers",
    "change": -29.59,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 257.0,
    "referenceClose": 365.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "module",
    "sub": "Passive optical",
    "role": "Fiber components used in modules",
    "change": -32.41,
    "tags": [
      "passive"
    ],
    "priceStatus": "ok",
    "latestClose": 342.0,
    "referenceClose": 506.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module exposure",
    "change": -27.16,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 53.900001525878906,
    "referenceClose": 74.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "4908.TWO",
    "quoteSymbol": "4908.TWO",
    "name": "前鼎",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module and equipment",
    "change": -28.29,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 125.5,
    "referenceClose": 175.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "300308.SZ",
    "quoteSymbol": "300308.SZ",
    "name": "中際旭創",
    "market": "CN",
    "segment": "module",
    "sub": "800G / 1.6T",
    "role": "High-speed optical transceiver leader",
    "change": -15.66,
    "tags": [
      "800G",
      "1.6T"
    ],
    "priceStatus": "ok",
    "latestClose": 393.20001220703125,
    "referenceClose": 466.20001220703125,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "300502.SZ",
    "quoteSymbol": "300502.SZ",
    "name": "新易盛",
    "market": "CN",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom optical transceivers",
    "change": -12.04,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 165.0,
    "referenceClose": 187.5800018310547,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "002281.SZ",
    "quoteSymbol": "002281.SZ",
    "name": "光迅科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical devices and modules",
    "change": -15.45,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 79.91999816894531,
    "referenceClose": 94.5199966430664,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "603083.SH",
    "quoteSymbol": "603083.SS",
    "name": "劍橋科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical modules and broadband equipment",
    "change": -19.49,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 94.02999877929688,
    "referenceClose": 116.79000091552734,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical engine parts",
    "role": "High-speed module precision components",
    "change": -18.25,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 102.18000030517578,
    "referenceClose": 124.98999786376953,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "688205.SH",
    "quoteSymbol": "688205.SS",
    "name": "德科立",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical transceiver modules",
    "change": -24.1,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 71.66999816894531,
    "referenceClose": 94.43000030517578,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication and laser products",
    "change": -10.81,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 58.5,
    "referenceClose": 65.58999633789062,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical network",
    "role": "Optical network systems and modules",
    "change": -13.97,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 24.31999969482422,
    "referenceClose": 28.270000457763672,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "module",
    "sub": "Optical device",
    "role": "Optical components and communication devices",
    "change": -18.66,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1235.5,
    "referenceClose": 1519.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "ANET",
    "quoteSymbol": "ANET",
    "name": "Arista Networks",
    "market": "US",
    "segment": "system",
    "sub": "AI switch",
    "role": "AI datacenter Ethernet switches",
    "change": -15.04,
    "tags": [
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 167.6199951171875,
    "referenceClose": 197.2899932861328,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "system",
    "sub": "Switch / router",
    "role": "Enterprise and cloud networking systems",
    "change": -5.23,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 90.63999938964844,
    "referenceClose": 95.63999938964844,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "HPE",
    "quoteSymbol": "HPE",
    "name": "HPE",
    "market": "US",
    "segment": "system",
    "sub": "Server / networking",
    "role": "AI servers, networking and cloud infrastructure",
    "change": -15.28,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 40.90999984741211,
    "referenceClose": 48.290000915527344,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "DELL",
    "quoteSymbol": "DELL",
    "name": "Dell",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and enterprise infrastructure",
    "change": -19.3,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 278.0199890136719,
    "referenceClose": 344.5299987792969,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "SMCI",
    "quoteSymbol": "SMCI",
    "name": "Supermicro",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server platforms and rack-scale systems",
    "change": -19.43,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 21.649999618530273,
    "referenceClose": 26.8700008392334,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "CLS",
    "quoteSymbol": "CLS",
    "name": "Celestica",
    "market": "US",
    "segment": "system",
    "sub": "ODM / EMS",
    "role": "Cloud hardware and networking manufacturing",
    "change": -16.04,
    "tags": [
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 201.8000030517578,
    "referenceClose": 240.33999633789062,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "JBL",
    "quoteSymbol": "JBL",
    "name": "Jabil",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing for networking systems",
    "change": -11.2,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 225.77000427246094,
    "referenceClose": 254.25,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "FLEX",
    "quoteSymbol": "FLEX",
    "name": "Flex",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing and cloud hardware",
    "change": -11.66,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 66.23999786376953,
    "referenceClose": 74.9800033569336,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2345.TW",
    "quoteSymbol": "2345.TW",
    "name": "智邦",
    "market": "TW",
    "segment": "system",
    "sub": "Switch ODM",
    "role": "White-box switch and cloud networking ODM",
    "change": -19.08,
    "tags": [
      "switch",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1230.0,
    "referenceClose": 1520.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2382.TW",
    "quoteSymbol": "2382.TW",
    "name": "廣達",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and cloud infrastructure ODM",
    "change": -8.86,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 252.0,
    "referenceClose": 276.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6669.TW",
    "quoteSymbol": "6669.TW",
    "name": "緯穎",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "Cloud datacenter server ODM",
    "change": -18.96,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1325.0,
    "referenceClose": 1635.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2317.TW",
    "quoteSymbol": "2317.TW",
    "name": "鴻海",
    "market": "TW",
    "segment": "system",
    "sub": "EMS / server",
    "role": "AI server and system assembly",
    "change": -12.86,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 210.0,
    "referenceClose": 241.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2308.TW",
    "quoteSymbol": "2308.TW",
    "name": "台達電",
    "market": "TW",
    "segment": "system",
    "sub": "Power / thermal",
    "role": "Power, thermal and datacenter infrastructure",
    "change": -27.42,
    "tags": [
      "power",
      "thermal"
    ],
    "priceStatus": "ok",
    "latestClose": 900.0,
    "referenceClose": 1240.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3706.TW",
    "quoteSymbol": "3706.TW",
    "name": "神達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and datacenter system integration",
    "change": -20.3,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 53.0,
    "referenceClose": 66.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3231.TW",
    "quoteSymbol": "3231.TW",
    "name": "緯創",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and system integration",
    "change": -14.04,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 147.0,
    "referenceClose": 171.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "2356.TW",
    "quoteSymbol": "2356.TW",
    "name": "英業達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and cloud equipment manufacturing",
    "change": -14.77,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 39.25,
    "referenceClose": 46.04999923706055,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "3380.TW",
    "quoteSymbol": "3380.TW",
    "name": "明泰",
    "market": "TW",
    "segment": "system",
    "sub": "Networking",
    "role": "Networking products and broadband equipment",
    "change": -15.65,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 24.25,
    "referenceClose": 28.75,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6285.TW",
    "quoteSymbol": "6285.TW",
    "name": "啟碁",
    "market": "TW",
    "segment": "system",
    "sub": "Network device",
    "role": "Wireless and networking equipment",
    "change": -11.11,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 172.0,
    "referenceClose": 193.5,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "system",
    "sub": "Optical systems",
    "role": "Optical communication and laser systems",
    "change": -10.81,
    "tags": [
      "system"
    ],
    "priceStatus": "ok",
    "latestClose": 58.5,
    "referenceClose": 65.58999633789062,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "system",
    "sub": "Optical network",
    "role": "Optical transmission and network equipment",
    "change": -13.97,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 24.31999969482422,
    "referenceClose": 28.270000457763672,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "000063.SZ",
    "quoteSymbol": "000063.SZ",
    "name": "中興通訊",
    "market": "CN",
    "segment": "system",
    "sub": "Telecom equipment",
    "role": "Telecom and datacenter network equipment",
    "change": -6.27,
    "tags": [
      "telecom"
    ],
    "priceStatus": "ok",
    "latestClose": 26.299999237060547,
    "referenceClose": 28.059999465942383,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6701.T",
    "quoteSymbol": "6701.T",
    "name": "NEC",
    "market": "JP",
    "segment": "system",
    "sub": "Network systems",
    "role": "Telecom, submarine and network systems",
    "change": -2.09,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 4225.0,
    "referenceClose": 4315.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  },
  {
    "ticker": "6702.T",
    "quoteSymbol": "6702.T",
    "name": "Fujitsu",
    "market": "JP",
    "segment": "system",
    "sub": "ICT systems",
    "role": "ICT infrastructure and network systems",
    "change": -3.56,
    "tags": [
      "ICT"
    ],
    "priceStatus": "ok",
    "latestClose": 3332.0,
    "referenceClose": 3455.0,
    "priceDate": "2026-11-20",
    "referenceDate": "2026-11-13"
  }
];

