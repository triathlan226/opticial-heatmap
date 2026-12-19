window.HEATMAP_META = {
  "title": "光通訊 / CPO 供應鏈熱力圖",
  "subtitle": "六大環節、跨市場上市公司、同公司可重複出現在多個供應鏈位置。",
  "lastUpdated": "2026-12-19",
  "dateRange": "2026-12-11 → 2026-12-18",
  "totalTiles": 126,
  "totalCompanies": 97,
  "quoteSymbolsUpdated": 97,
  "quoteSymbolsFailed": 0,
  "priceStatusCounts": {
    "ok": 126
  },
  "topGainer": {
    "ticker": "JBL",
    "name": "Jabil",
    "change": 34.31
  },
  "topLoser": {
    "ticker": "4979.TWO",
    "name": "華星光",
    "change": -9.09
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
    "change": 11.47,
    "tags": [
      "ASIC",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 391.04998779296875,
    "referenceClose": 350.79998779296875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "asic",
    "sub": "GPU / Network ASIC",
    "role": "GPU, NVLink, Spectrum-X ecosystem",
    "change": 10.73,
    "tags": [
      "GPU",
      "networking"
    ],
    "priceStatus": "ok",
    "latestClose": 141.22000122070312,
    "referenceClose": 127.52999877929688,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "asic",
    "sub": "DSP / PAM4",
    "role": "Optical DSP, custom silicon, DCI chips",
    "change": 17.69,
    "tags": [
      "DSP",
      "custom silicon"
    ],
    "priceStatus": "ok",
    "latestClose": 175.1999969482422,
    "referenceClose": 148.86000061035156,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CRDO",
    "quoteSymbol": "CRDO",
    "name": "Credo",
    "market": "US",
    "segment": "asic",
    "sub": "Retimer / DSP",
    "role": "High-speed connectivity and optical DSP",
    "change": 15.86,
    "tags": [
      "DSP",
      "retimer"
    ],
    "priceStatus": "ok",
    "latestClose": 102.41000366210938,
    "referenceClose": 88.38999938964844,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "ALAB",
    "quoteSymbol": "ALAB",
    "name": "Astera Labs",
    "market": "US",
    "segment": "asic",
    "sub": "PCIe / CXL",
    "role": "AI data-center connectivity silicon",
    "change": 28.63,
    "tags": [
      "retimer",
      "CXL"
    ],
    "priceStatus": "ok",
    "latestClose": 240.6199951171875,
    "referenceClose": 187.07000732421875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Laser drivers, TIAs, high-speed analog",
    "change": 18.96,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 271.80999755859375,
    "referenceClose": 228.47999572753906,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "SMTC",
    "quoteSymbol": "SMTC",
    "name": "Semtech",
    "market": "US",
    "segment": "asic",
    "sub": "Signal IC",
    "role": "Signal integrity and optical analog ICs",
    "change": 20.17,
    "tags": [
      "signal"
    ],
    "priceStatus": "ok",
    "latestClose": 125.22000122070312,
    "referenceClose": 104.19999694824219,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "asic",
    "sub": "Network silicon",
    "role": "Silicon One and Acacia optical stack",
    "change": 11.39,
    "tags": [
      "switch",
      "acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 130.97000122070312,
    "referenceClose": 117.58000183105469,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "asic",
    "sub": "Coherent DSP",
    "role": "WaveLogic coherent DSP and systems",
    "change": 20.7,
    "tags": [
      "coherent",
      "DSP"
    ],
    "priceStatus": "ok",
    "latestClose": 293.30999755859375,
    "referenceClose": 243.00999450683594,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "AMD",
    "quoteSymbol": "AMD",
    "name": "AMD",
    "market": "US",
    "segment": "asic",
    "sub": "AI accelerator",
    "role": "AI accelerators and adaptive compute",
    "change": 22.02,
    "tags": [
      "accelerator"
    ],
    "priceStatus": "ok",
    "latestClose": 512.8400268554688,
    "referenceClose": 420.2799987792969,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "asic",
    "sub": "Foundry / I/O",
    "role": "Foundry, Ethernet, historical silicon photonics",
    "change": 7.59,
    "tags": [
      "foundry",
      "ethernet"
    ],
    "priceStatus": "ok",
    "latestClose": 58.79999923706055,
    "referenceClose": 54.650001525878906,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "QCOM",
    "quoteSymbol": "QCOM",
    "name": "Qualcomm",
    "market": "US",
    "segment": "asic",
    "sub": "Connectivity IC",
    "role": "High-speed connectivity and edge AI silicon",
    "change": 8.48,
    "tags": [
      "connectivity"
    ],
    "priceStatus": "ok",
    "latestClose": 168.85000610351562,
    "referenceClose": 155.64999389648438,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3661.TW",
    "quoteSymbol": "3661.TW",
    "name": "世芯-KY",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "Advanced-node custom ASIC design service",
    "change": 21.78,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 4585.0,
    "referenceClose": 3765.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3443.TW",
    "quoteSymbol": "3443.TW",
    "name": "創意",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "GUC ASIC design and implementation",
    "change": 14.29,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 6760.0,
    "referenceClose": 5915.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2454.TW",
    "quoteSymbol": "2454.TW",
    "name": "聯發科",
    "market": "TW",
    "segment": "asic",
    "sub": "Connectivity SoC",
    "role": "Networking, SerDes and edge AI chip exposure",
    "change": 4.16,
    "tags": [
      "SoC"
    ],
    "priceStatus": "ok",
    "latestClose": 3630.0,
    "referenceClose": 3485.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "5274.TWO",
    "quoteSymbol": "5274.TWO",
    "name": "信驊",
    "market": "TW",
    "segment": "asic",
    "sub": "BMC",
    "role": "Server management silicon",
    "change": 15.99,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 12440.0,
    "referenceClose": 10725.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "688536.SH",
    "quoteSymbol": "688536.SS",
    "name": "思瑞浦",
    "market": "CN",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Analog and signal-chain ICs",
    "change": 11.09,
    "tags": [
      "analog"
    ],
    "priceStatus": "ok",
    "latestClose": 225.00999450683594,
    "referenceClose": 202.5500030517578,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "asic",
    "sub": "Laser driver link",
    "role": "Optical chip supplier with upstream exposure",
    "change": 9.18,
    "tags": [
      "optical chip"
    ],
    "priceStatus": "ok",
    "latestClose": 796.97998046875,
    "referenceClose": 730.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2330.TW",
    "quoteSymbol": "2330.TW",
    "name": "台積電",
    "market": "TW",
    "segment": "sipic",
    "sub": "Foundry",
    "role": "Advanced-node and packaging platform for CPO ecosystem",
    "change": 5.72,
    "tags": [
      "foundry",
      "CoWoS"
    ],
    "priceStatus": "ok",
    "latestClose": 2125.0,
    "referenceClose": 2010.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "sipic",
    "sub": "Co-packaged optics",
    "role": "CPO roadmap and switch silicon integration",
    "change": 11.47,
    "tags": [
      "CPO",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 391.04998779296875,
    "referenceClose": 350.79998779296875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical I/O ecosystem",
    "role": "AI cluster architecture drives optical I/O demand",
    "change": 10.73,
    "tags": [
      "AI",
      "optical I/O"
    ],
    "priceStatus": "ok",
    "latestClose": 141.22000122070312,
    "referenceClose": 127.52999877929688,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical platform",
    "role": "DSP plus silicon photonics partnership ecosystem",
    "change": 17.69,
    "tags": [
      "DSP",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 175.1999969482422,
    "referenceClose": 148.86000061035156,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "sipic",
    "sub": "Silicon photonics",
    "role": "Integrated silicon photonics and foundry capabilities",
    "change": 7.59,
    "tags": [
      "SiPh",
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 58.79999923706055,
    "referenceClose": 54.650001525878906,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Lasers, transceivers and optical engine building blocks",
    "change": 14.66,
    "tags": [
      "laser",
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 293.3399963378906,
    "referenceClose": 255.8300018310547,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Datacom lasers and optical components",
    "change": 20.25,
    "tags": [
      "laser",
      "datacom"
    ],
    "priceStatus": "ok",
    "latestClose": 691.1900024414062,
    "referenceClose": 574.780029296875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "STM",
    "quoteSymbol": "STM",
    "name": "STMicro",
    "market": "EU",
    "segment": "sipic",
    "sub": "Photonics platform",
    "role": "Photonics and advanced semiconductor platform exposure",
    "change": 14.0,
    "tags": [
      "photonics"
    ],
    "priceStatus": "ok",
    "latestClose": 47.06999969482422,
    "referenceClose": 41.290000915527344,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "GFS",
    "quoteSymbol": "GFS",
    "name": "GlobalFoundries",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Silicon photonics and specialty process platform",
    "change": 8.7,
    "tags": [
      "foundry",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 40.119998931884766,
    "referenceClose": 36.90999984741211,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "TSEM",
    "quoteSymbol": "TSEM",
    "name": "Tower Semiconductor",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Analog, photonics and specialty manufacturing",
    "change": 13.95,
    "tags": [
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 146.8300018310547,
    "referenceClose": 128.85000610351562,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "sipic",
    "sub": "Optical systems",
    "role": "Photonic service engines and coherent optics",
    "change": 11.78,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 8.350000381469727,
    "referenceClose": 7.46999979019165,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "sipic",
    "sub": "Acacia optics",
    "role": "Coherent modules and optical interconnect roadmap",
    "change": 11.39,
    "tags": [
      "Acacia",
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 130.97000122070312,
    "referenceClose": 117.58000183105469,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "sipic",
    "sub": "Coherent optics",
    "role": "Coherent optical engine and network platforms",
    "change": 20.7,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 293.30999755859375,
    "referenceClose": 243.00999450683594,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "POET",
    "quoteSymbol": "POET",
    "name": "POET Technologies",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical interposer",
    "role": "Optical interposer platform for transceivers",
    "change": 9.72,
    "tags": [
      "interposer"
    ],
    "priceStatus": "ok",
    "latestClose": 4.289999961853027,
    "referenceClose": 3.9100000858306885,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "LWLG",
    "quoteSymbol": "LWLG",
    "name": "Lightwave Logic",
    "market": "US",
    "segment": "sipic",
    "sub": "EO polymer",
    "role": "Electro-optic polymer material platform",
    "change": 10.1,
    "tags": [
      "material"
    ],
    "priceStatus": "ok",
    "latestClose": 3.2699999809265137,
    "referenceClose": 2.9700000286102295,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "4966.TWO",
    "quoteSymbol": "4966.TWO",
    "name": "譜瑞-KY",
    "market": "TW",
    "segment": "sipic",
    "sub": "High-speed interface",
    "role": "High-speed interface ICs and data transmission",
    "change": 4.13,
    "tags": [
      "interface"
    ],
    "priceStatus": "ok",
    "latestClose": 365.5,
    "referenceClose": 351.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6789.TW",
    "quoteSymbol": "6789.TW",
    "name": "采鈺",
    "market": "TW",
    "segment": "sipic",
    "sub": "Optical process",
    "role": "Optical semiconductor process and sensor platform",
    "change": 1.86,
    "tags": [
      "process"
    ],
    "priceStatus": "ok",
    "latestClose": 301.5,
    "referenceClose": 296.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "688313.SH",
    "quoteSymbol": "688313.SS",
    "name": "仕佳光子",
    "market": "CN",
    "segment": "sipic",
    "sub": "PLC / optical chip",
    "role": "PLC splitter, AWG and optical chip supplier",
    "change": 9.0,
    "tags": [
      "PLC",
      "chip"
    ],
    "priceStatus": "ok",
    "latestClose": 94.0,
    "referenceClose": 86.23999786376953,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "laser",
    "sub": "Laser / InP",
    "role": "InP lasers, VCSELs, coherent and datacom components",
    "change": 14.66,
    "tags": [
      "InP",
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 293.3399963378906,
    "referenceClose": 255.8300018310547,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "laser",
    "sub": "Datacom laser",
    "role": "EML, DFB and high-speed datacom laser supply",
    "change": 20.25,
    "tags": [
      "EML",
      "DFB"
    ],
    "priceStatus": "ok",
    "latestClose": 691.1900024414062,
    "referenceClose": 574.780029296875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "laser",
    "sub": "Laser driver / TIA",
    "role": "Laser drivers, TIAs and analog front-end",
    "change": 18.96,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 271.80999755859375,
    "referenceClose": 228.47999572753906,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "IPGP",
    "quoteSymbol": "IPGP",
    "name": "IPG Photonics",
    "market": "US",
    "segment": "laser",
    "sub": "Fiber laser",
    "role": "Laser technology and optical components",
    "change": 0.36,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 69.0,
    "referenceClose": 68.75,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "AXTI",
    "quoteSymbol": "AXTI",
    "name": "AXT",
    "market": "US",
    "segment": "laser",
    "sub": "Substrate",
    "role": "Compound semiconductor substrates",
    "change": 22.46,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 41.220001220703125,
    "referenceClose": 33.65999984741211,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "IQE.L",
    "quoteSymbol": "IQE.L",
    "name": "IQE",
    "market": "EU",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "Compound semiconductor epitaxy wafers",
    "change": 12.99,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 30.0,
    "referenceClose": 26.549999237060547,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Compound semiconductor and optical components",
    "change": 6.82,
    "tags": [
      "InP",
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1520.0,
    "referenceClose": 1423.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6503.T",
    "quoteSymbol": "6503.T",
    "name": "三菱電機",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Optical devices, lasers and industrial electronics",
    "change": 5.24,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 4983.0,
    "referenceClose": 4735.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6965.T",
    "quoteSymbol": "6965.T",
    "name": "浜松光子",
    "market": "JP",
    "segment": "laser",
    "sub": "Photonics",
    "role": "Photodetectors, optoelectronics and photonics devices",
    "change": 7.41,
    "tags": [
      "detector"
    ],
    "priceStatus": "ok",
    "latestClose": 2274.5,
    "referenceClose": 2117.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "AMS.SW",
    "quoteSymbol": "AMS.SW",
    "name": "ams OSRAM",
    "market": "EU",
    "segment": "laser",
    "sub": "Emitter",
    "role": "Emitters, sensors and photonics devices",
    "change": 15.0,
    "tags": [
      "emitter"
    ],
    "priceStatus": "ok",
    "latestClose": 18.09000015258789,
    "referenceClose": 15.729999542236328,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3105.TWO",
    "quoteSymbol": "3105.TWO",
    "name": "穩懋",
    "market": "TW",
    "segment": "laser",
    "sub": "GaAs foundry",
    "role": "GaAs foundry with photonics-adjacent capabilities",
    "change": 15.13,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 586.0,
    "referenceClose": 509.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3081.TWO",
    "quoteSymbol": "3081.TWO",
    "name": "聯亞",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "III-V epitaxy wafers for optical communications",
    "change": -1.97,
    "tags": [
      "epi",
      "III-V"
    ],
    "priceStatus": "ok",
    "latestClose": 1495.0,
    "referenceClose": 1525.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2455.TW",
    "quoteSymbol": "2455.TW",
    "name": "全新",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "GaAs/InP epitaxy and compound semiconductor materials",
    "change": -3.67,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 288.5,
    "referenceClose": 299.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "8086.TWO",
    "quoteSymbol": "8086.TWO",
    "name": "宏捷科",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "GaAs foundry and compound semiconductor devices",
    "change": 2.38,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 81.80000305175781,
    "referenceClose": 79.9000015258789,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "4991.TWO",
    "quoteSymbol": "4991.TWO",
    "name": "環宇-KY",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "Compound semiconductor and optical device exposure",
    "change": -6.15,
    "tags": [
      "compound"
    ],
    "priceStatus": "ok",
    "latestClose": 229.0,
    "referenceClose": 244.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "laser",
    "sub": "Optical component",
    "role": "Optical communication components and modules",
    "change": -9.09,
    "tags": [
      "optical"
    ],
    "priceStatus": "ok",
    "latestClose": 270.0,
    "referenceClose": 297.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser chip",
    "role": "Optical communication laser chips",
    "change": 9.18,
    "tags": [
      "laser chip"
    ],
    "priceStatus": "ok",
    "latestClose": 796.97998046875,
    "referenceClose": 730.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser / module",
    "role": "Laser equipment and optical communication products",
    "change": -2.01,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 67.11000061035156,
    "referenceClose": 68.48999786376953,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "APH",
    "quoteSymbol": "APH",
    "name": "Amphenol",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "High-speed interconnect and optical connector ecosystem",
    "change": 5.47,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 78.62000274658203,
    "referenceClose": 74.54000091552734,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "GLW",
    "quoteSymbol": "GLW",
    "name": "Corning",
    "market": "US",
    "segment": "component",
    "sub": "Fiber / glass",
    "role": "Optical fiber, glass and datacenter cabling",
    "change": 9.56,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 111.62000274658203,
    "referenceClose": 101.87999725341797,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "TEL",
    "quoteSymbol": "TEL",
    "name": "TE Connectivity",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "Connectors, cable assemblies and sensors",
    "change": 3.98,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 214.39999389648438,
    "referenceClose": 206.1999969482422,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers, modulators and optical subassemblies",
    "change": 14.66,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 293.3399963378906,
    "referenceClose": 255.8300018310547,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers and optical communication components",
    "change": 20.25,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 691.1900024414062,
    "referenceClose": 574.780029296875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "component",
    "sub": "Manufacturing",
    "role": "Precision optical manufacturing and assembly",
    "change": 16.37,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 387.3999938964844,
    "referenceClose": 332.8999938964844,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3711.TW",
    "quoteSymbol": "3711.TW",
    "name": "日月光投控",
    "market": "TW",
    "segment": "component",
    "sub": "Advanced packaging",
    "role": "Semiconductor packaging and system-in-package",
    "change": 7.35,
    "tags": [
      "packaging"
    ],
    "priceStatus": "ok",
    "latestClose": 526.0,
    "referenceClose": 490.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2449.TW",
    "quoteSymbol": "2449.TW",
    "name": "京元電",
    "market": "TW",
    "segment": "component",
    "sub": "Test",
    "role": "IC testing services for high-speed chips",
    "change": 4.59,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 171.0,
    "referenceClose": 163.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6515.TW",
    "quoteSymbol": "6515.TW",
    "name": "穎崴",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card / socket",
    "role": "High-speed test interface and sockets",
    "change": -2.2,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3105.0,
    "referenceClose": 3175.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6223.TWO",
    "quoteSymbol": "6223.TWO",
    "name": "旺矽",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card",
    "role": "Probe cards and testing interface",
    "change": -5.9,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3745.0,
    "referenceClose": 3980.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3037.TW",
    "quoteSymbol": "3037.TW",
    "name": "欣興",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and advanced PCB",
    "change": 4.8,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 633.0,
    "referenceClose": 604.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3189.TW",
    "quoteSymbol": "3189.TW",
    "name": "景碩",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate supplier",
    "change": -3.86,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 411.0,
    "referenceClose": 427.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "8046.TW",
    "quoteSymbol": "8046.TW",
    "name": "南電",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and PCB",
    "change": -8.68,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 505.0,
    "referenceClose": 553.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2383.TW",
    "quoteSymbol": "2383.TW",
    "name": "台光電",
    "market": "TW",
    "segment": "component",
    "sub": "Copper clad laminate",
    "role": "High-speed CCL for AI servers and switches",
    "change": 5.29,
    "tags": [
      "CCL"
    ],
    "priceStatus": "ok",
    "latestClose": 3780.0,
    "referenceClose": 3590.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "component",
    "sub": "Connector / RF",
    "role": "Connectors and optical communication components",
    "change": 4.9,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 942.0,
    "referenceClose": 898.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3363.TWO",
    "quoteSymbol": "3363.TWO",
    "name": "上詮",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber optic components and passive devices",
    "change": -3.08,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 236.0,
    "referenceClose": 243.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "component",
    "sub": "Optical subassembly",
    "role": "Optical communication subassemblies and packaging",
    "change": -0.38,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 261.0,
    "referenceClose": 262.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6451.TW",
    "quoteSymbol": "6451.TW",
    "name": "訊芯-KY",
    "market": "TW",
    "segment": "component",
    "sub": "SiP / optical packaging",
    "role": "System-in-package and optical communication assembly",
    "change": -0.49,
    "tags": [
      "SiP"
    ],
    "priceStatus": "ok",
    "latestClose": 203.5,
    "referenceClose": 204.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber arrays, splitters and optical passive components",
    "change": -9.09,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 345.0,
    "referenceClose": 379.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical communication component supplier",
    "change": 6.13,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 62.29999923706055,
    "referenceClose": 58.70000076293945,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive components and precision parts",
    "change": 12.13,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 151.0,
    "referenceClose": 134.6699981689453,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "300548.SZ",
    "quoteSymbol": "300548.SZ",
    "name": "博創科技",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive and active components",
    "change": 4.03,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 123.79000091552734,
    "referenceClose": 119.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "601869.SH",
    "quoteSymbol": "601869.SS",
    "name": "長飛光纖",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber",
    "role": "Optical fiber and cable",
    "change": -0.75,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 249.0,
    "referenceClose": 250.8800048828125,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "600487.SH",
    "quoteSymbol": "600487.SS",
    "name": "亨通光電",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber cable and optical network products",
    "change": -0.6,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 38.369998931884766,
    "referenceClose": 38.599998474121094,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "5801.T",
    "quoteSymbol": "5801.T",
    "name": "古河電工",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Optical fiber, cable and network materials",
    "change": 8.69,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2132.0,
    "referenceClose": 1961.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "5803.T",
    "quoteSymbol": "5803.T",
    "name": "藤倉",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber, cable and optical interconnect products",
    "change": 5.6,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2415.0,
    "referenceClose": 2287.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "4062.T",
    "quoteSymbol": "4062.T",
    "name": "Ibiden",
    "market": "JP",
    "segment": "component",
    "sub": "Substrate",
    "role": "Advanced IC substrates",
    "change": 12.05,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 6027.0,
    "referenceClose": 5379.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom and telecom optical transceivers",
    "change": 14.66,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 293.3399963378906,
    "referenceClose": 255.8300018310547,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "module",
    "sub": "Laser / module",
    "role": "Laser engines and optical module supply",
    "change": 20.25,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 691.1900024414062,
    "referenceClose": 574.780029296875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "module",
    "sub": "Optical manufacturing",
    "role": "Optical module contract manufacturing",
    "change": 16.37,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 387.3999938964844,
    "referenceClose": 332.8999938964844,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "module",
    "sub": "Coherent module",
    "role": "Coherent optical modules and transport platforms",
    "change": 20.7,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 293.30999755859375,
    "referenceClose": 243.00999450683594,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "module",
    "sub": "Acacia module",
    "role": "Acacia coherent optics and pluggable modules",
    "change": 11.39,
    "tags": [
      "Acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 130.97000122070312,
    "referenceClose": 117.58000183105469,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "module",
    "sub": "Optical module",
    "role": "Coherent optics and network system modules",
    "change": 11.78,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 8.350000381469727,
    "referenceClose": 7.46999979019165,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical communication modules and components",
    "change": -9.09,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 270.0,
    "referenceClose": 297.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "4977.TW",
    "quoteSymbol": "4977.TW",
    "name": "眾達-KY",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical transceiver supplier",
    "change": 5.42,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 126.5,
    "referenceClose": 120.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver component",
    "role": "Optical communication and connector products",
    "change": 4.9,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 942.0,
    "referenceClose": 898.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "module",
    "sub": "OSA",
    "role": "Optical subassemblies for transceivers",
    "change": -0.38,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 261.0,
    "referenceClose": 262.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "module",
    "sub": "Passive optical",
    "role": "Fiber components used in modules",
    "change": -9.09,
    "tags": [
      "passive"
    ],
    "priceStatus": "ok",
    "latestClose": 345.0,
    "referenceClose": 379.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module exposure",
    "change": 6.13,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 62.29999923706055,
    "referenceClose": 58.70000076293945,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "4908.TWO",
    "quoteSymbol": "4908.TWO",
    "name": "前鼎",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module and equipment",
    "change": 4.25,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 135.0,
    "referenceClose": 129.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "300308.SZ",
    "quoteSymbol": "300308.SZ",
    "name": "中際旭創",
    "market": "CN",
    "segment": "module",
    "sub": "800G / 1.6T",
    "role": "High-speed optical transceiver leader",
    "change": 8.46,
    "tags": [
      "800G",
      "1.6T"
    ],
    "priceStatus": "ok",
    "latestClose": 452.0,
    "referenceClose": 416.75,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "300502.SZ",
    "quoteSymbol": "300502.SZ",
    "name": "新易盛",
    "market": "CN",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom optical transceivers",
    "change": 9.72,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 197.49000549316406,
    "referenceClose": 180.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "002281.SZ",
    "quoteSymbol": "002281.SZ",
    "name": "光迅科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical devices and modules",
    "change": 0.57,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 102.18000030517578,
    "referenceClose": 101.5999984741211,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "603083.SH",
    "quoteSymbol": "603083.SS",
    "name": "劍橋科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical modules and broadband equipment",
    "change": 3.52,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 100.56999969482422,
    "referenceClose": 97.1500015258789,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical engine parts",
    "role": "High-speed module precision components",
    "change": 12.13,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 151.0,
    "referenceClose": 134.6699981689453,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "688205.SH",
    "quoteSymbol": "688205.SS",
    "name": "德科立",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical transceiver modules",
    "change": 1.37,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 85.38999938964844,
    "referenceClose": 84.23999786376953,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication and laser products",
    "change": -2.01,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 67.11000061035156,
    "referenceClose": 68.48999786376953,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical network",
    "role": "Optical network systems and modules",
    "change": -5.78,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 28.3799991607666,
    "referenceClose": 30.1200008392334,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "module",
    "sub": "Optical device",
    "role": "Optical components and communication devices",
    "change": 6.82,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1520.0,
    "referenceClose": 1423.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "ANET",
    "quoteSymbol": "ANET",
    "name": "Arista Networks",
    "market": "US",
    "segment": "system",
    "sub": "AI switch",
    "role": "AI datacenter Ethernet switches",
    "change": 19.33,
    "tags": [
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 226.1999969482422,
    "referenceClose": 189.55999755859375,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "system",
    "sub": "Switch / router",
    "role": "Enterprise and cloud networking systems",
    "change": 11.39,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 130.97000122070312,
    "referenceClose": 117.58000183105469,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "HPE",
    "quoteSymbol": "HPE",
    "name": "HPE",
    "market": "US",
    "segment": "system",
    "sub": "Server / networking",
    "role": "AI servers, networking and cloud infrastructure",
    "change": 14.67,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 48.31999969482422,
    "referenceClose": 42.13999938964844,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "DELL",
    "quoteSymbol": "DELL",
    "name": "Dell",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and enterprise infrastructure",
    "change": 17.77,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 354.25,
    "referenceClose": 300.79998779296875,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "SMCI",
    "quoteSymbol": "SMCI",
    "name": "Supermicro",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server platforms and rack-scale systems",
    "change": 20.76,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 26.059999465942383,
    "referenceClose": 21.579999923706055,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "CLS",
    "quoteSymbol": "CLS",
    "name": "Celestica",
    "market": "US",
    "segment": "system",
    "sub": "ODM / EMS",
    "role": "Cloud hardware and networking manufacturing",
    "change": 20.5,
    "tags": [
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 243.8000030517578,
    "referenceClose": 202.3300018310547,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "JBL",
    "quoteSymbol": "JBL",
    "name": "Jabil",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing for networking systems",
    "change": 34.31,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 312.9599914550781,
    "referenceClose": 233.00999450683594,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "FLEX",
    "quoteSymbol": "FLEX",
    "name": "Flex",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing and cloud hardware",
    "change": 25.24,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 88.80999755859375,
    "referenceClose": 70.91000366210938,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2345.TW",
    "quoteSymbol": "2345.TW",
    "name": "智邦",
    "market": "TW",
    "segment": "system",
    "sub": "Switch ODM",
    "role": "White-box switch and cloud networking ODM",
    "change": 19.87,
    "tags": [
      "switch",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1840.0,
    "referenceClose": 1535.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2382.TW",
    "quoteSymbol": "2382.TW",
    "name": "廣達",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and cloud infrastructure ODM",
    "change": 7.46,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 281.0,
    "referenceClose": 261.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6669.TW",
    "quoteSymbol": "6669.TW",
    "name": "緯穎",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "Cloud datacenter server ODM",
    "change": 14.29,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1600.0,
    "referenceClose": 1400.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2317.TW",
    "quoteSymbol": "2317.TW",
    "name": "鴻海",
    "market": "TW",
    "segment": "system",
    "sub": "EMS / server",
    "role": "AI server and system assembly",
    "change": 8.01,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 222.5,
    "referenceClose": 206.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2308.TW",
    "quoteSymbol": "2308.TW",
    "name": "台達電",
    "market": "TW",
    "segment": "system",
    "sub": "Power / thermal",
    "role": "Power, thermal and datacenter infrastructure",
    "change": 9.95,
    "tags": [
      "power",
      "thermal"
    ],
    "priceStatus": "ok",
    "latestClose": 1050.0,
    "referenceClose": 955.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3706.TW",
    "quoteSymbol": "3706.TW",
    "name": "神達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and datacenter system integration",
    "change": 9.75,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 65.30000305175781,
    "referenceClose": 59.5,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3231.TW",
    "quoteSymbol": "3231.TW",
    "name": "緯創",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and system integration",
    "change": -0.34,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 148.5,
    "referenceClose": 149.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "2356.TW",
    "quoteSymbol": "2356.TW",
    "name": "英業達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and cloud equipment manufacturing",
    "change": 3.38,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 41.29999923706055,
    "referenceClose": 39.95000076293945,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "3380.TW",
    "quoteSymbol": "3380.TW",
    "name": "明泰",
    "market": "TW",
    "segment": "system",
    "sub": "Networking",
    "role": "Networking products and broadband equipment",
    "change": 1.09,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 27.75,
    "referenceClose": 27.450000762939453,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6285.TW",
    "quoteSymbol": "6285.TW",
    "name": "啟碁",
    "market": "TW",
    "segment": "system",
    "sub": "Network device",
    "role": "Wireless and networking equipment",
    "change": 27.27,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 252.0,
    "referenceClose": 198.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "system",
    "sub": "Optical systems",
    "role": "Optical communication and laser systems",
    "change": -2.01,
    "tags": [
      "system"
    ],
    "priceStatus": "ok",
    "latestClose": 67.11000061035156,
    "referenceClose": 68.48999786376953,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "system",
    "sub": "Optical network",
    "role": "Optical transmission and network equipment",
    "change": -5.78,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 28.3799991607666,
    "referenceClose": 30.1200008392334,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "000063.SZ",
    "quoteSymbol": "000063.SZ",
    "name": "中興通訊",
    "market": "CN",
    "segment": "system",
    "sub": "Telecom equipment",
    "role": "Telecom and datacenter network equipment",
    "change": 2.48,
    "tags": [
      "telecom"
    ],
    "priceStatus": "ok",
    "latestClose": 27.670000076293945,
    "referenceClose": 27.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6701.T",
    "quoteSymbol": "6701.T",
    "name": "NEC",
    "market": "JP",
    "segment": "system",
    "sub": "Network systems",
    "role": "Telecom, submarine and network systems",
    "change": 0.41,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 5389.0,
    "referenceClose": 5367.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  },
  {
    "ticker": "6702.T",
    "quoteSymbol": "6702.T",
    "name": "Fujitsu",
    "market": "JP",
    "segment": "system",
    "sub": "ICT systems",
    "role": "ICT infrastructure and network systems",
    "change": -1.95,
    "tags": [
      "ICT"
    ],
    "priceStatus": "ok",
    "latestClose": 3878.0,
    "referenceClose": 3955.0,
    "priceDate": "2026-12-18",
    "referenceDate": "2026-12-11"
  }
];

