window.HEATMAP_META = {
  "title": "光通訊 / CPO 供應鏈熱力圖",
  "subtitle": "六大環節、跨市場上市公司、同公司可重複出現在多個供應鏈位置。",
  "lastUpdated": "2026-12-13",
  "dateRange": "2026-12-04 → 2026-12-11",
  "totalTiles": 126,
  "totalCompanies": 97,
  "quoteSymbolsUpdated": 97,
  "quoteSymbolsFailed": 0,
  "priceStatusCounts": {
    "ok": 126
  },
  "topGainer": {
    "ticker": "AVGO",
    "name": "Broadcom",
    "change": 10.6
  },
  "topLoser": {
    "ticker": "8046.TW",
    "name": "南電",
    "change": -26.27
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
    "change": 10.6,
    "tags": [
      "ASIC",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 350.79998779296875,
    "referenceClose": 317.17999267578125,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "asic",
    "sub": "GPU / Network ASIC",
    "role": "GPU, NVLink, Spectrum-X ecosystem",
    "change": -8.13,
    "tags": [
      "GPU",
      "networking"
    ],
    "priceStatus": "ok",
    "latestClose": 127.52999877929688,
    "referenceClose": 138.80999755859375,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "asic",
    "sub": "DSP / PAM4",
    "role": "Optical DSP, custom silicon, DCI chips",
    "change": -2.01,
    "tags": [
      "DSP",
      "custom silicon"
    ],
    "priceStatus": "ok",
    "latestClose": 148.86000061035156,
    "referenceClose": 151.91000366210938,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CRDO",
    "quoteSymbol": "CRDO",
    "name": "Credo",
    "market": "US",
    "segment": "asic",
    "sub": "Retimer / DSP",
    "role": "High-speed connectivity and optical DSP",
    "change": -13.55,
    "tags": [
      "DSP",
      "retimer"
    ],
    "priceStatus": "ok",
    "latestClose": 88.38999938964844,
    "referenceClose": 102.25,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "ALAB",
    "quoteSymbol": "ALAB",
    "name": "Astera Labs",
    "market": "US",
    "segment": "asic",
    "sub": "PCIe / CXL",
    "role": "AI data-center connectivity silicon",
    "change": -7.13,
    "tags": [
      "retimer",
      "CXL"
    ],
    "priceStatus": "ok",
    "latestClose": 187.07000732421875,
    "referenceClose": 201.42999267578125,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Laser drivers, TIAs, high-speed analog",
    "change": 0.94,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 228.47999572753906,
    "referenceClose": 226.35000610351562,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "SMTC",
    "quoteSymbol": "SMTC",
    "name": "Semtech",
    "market": "US",
    "segment": "asic",
    "sub": "Signal IC",
    "role": "Signal integrity and optical analog ICs",
    "change": -1.11,
    "tags": [
      "signal"
    ],
    "priceStatus": "ok",
    "latestClose": 104.19999694824219,
    "referenceClose": 105.37000274658203,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "asic",
    "sub": "Network silicon",
    "role": "Silicon One and Acacia optical stack",
    "change": 7.42,
    "tags": [
      "switch",
      "acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 117.58000183105469,
    "referenceClose": 109.45999908447266,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "asic",
    "sub": "Coherent DSP",
    "role": "WaveLogic coherent DSP and systems",
    "change": -12.59,
    "tags": [
      "coherent",
      "DSP"
    ],
    "priceStatus": "ok",
    "latestClose": 243.00999450683594,
    "referenceClose": 278.010009765625,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "AMD",
    "quoteSymbol": "AMD",
    "name": "AMD",
    "market": "US",
    "segment": "asic",
    "sub": "AI accelerator",
    "role": "AI accelerators and adaptive compute",
    "change": -6.84,
    "tags": [
      "accelerator"
    ],
    "priceStatus": "ok",
    "latestClose": 420.2799987792969,
    "referenceClose": 451.1400146484375,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "asic",
    "sub": "Foundry / I/O",
    "role": "Foundry, Ethernet, historical silicon photonics",
    "change": -6.6,
    "tags": [
      "foundry",
      "ethernet"
    ],
    "priceStatus": "ok",
    "latestClose": 54.650001525878906,
    "referenceClose": 58.5099983215332,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "QCOM",
    "quoteSymbol": "QCOM",
    "name": "Qualcomm",
    "market": "US",
    "segment": "asic",
    "sub": "Connectivity IC",
    "role": "High-speed connectivity and edge AI silicon",
    "change": -3.9,
    "tags": [
      "connectivity"
    ],
    "priceStatus": "ok",
    "latestClose": 155.64999389648438,
    "referenceClose": 161.97000122070312,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3661.TW",
    "quoteSymbol": "3661.TW",
    "name": "世芯-KY",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "Advanced-node custom ASIC design service",
    "change": -10.78,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 3765.0,
    "referenceClose": 4220.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3443.TW",
    "quoteSymbol": "3443.TW",
    "name": "創意",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "GUC ASIC design and implementation",
    "change": -12.11,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 5915.0,
    "referenceClose": 6730.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2454.TW",
    "quoteSymbol": "2454.TW",
    "name": "聯發科",
    "market": "TW",
    "segment": "asic",
    "sub": "Connectivity SoC",
    "role": "Networking, SerDes and edge AI chip exposure",
    "change": -9.48,
    "tags": [
      "SoC"
    ],
    "priceStatus": "ok",
    "latestClose": 3485.0,
    "referenceClose": 3850.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "5274.TWO",
    "quoteSymbol": "5274.TWO",
    "name": "信驊",
    "market": "TW",
    "segment": "asic",
    "sub": "BMC",
    "role": "Server management silicon",
    "change": -11.62,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 10725.0,
    "referenceClose": 12135.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "688536.SH",
    "quoteSymbol": "688536.SS",
    "name": "思瑞浦",
    "market": "CN",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Analog and signal-chain ICs",
    "change": -13.74,
    "tags": [
      "analog"
    ],
    "priceStatus": "ok",
    "latestClose": 202.5500030517578,
    "referenceClose": 234.8000030517578,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "asic",
    "sub": "Laser driver link",
    "role": "Optical chip supplier with upstream exposure",
    "change": -7.83,
    "tags": [
      "optical chip"
    ],
    "priceStatus": "ok",
    "latestClose": 730.0,
    "referenceClose": 792.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2330.TW",
    "quoteSymbol": "2330.TW",
    "name": "台積電",
    "market": "TW",
    "segment": "sipic",
    "sub": "Foundry",
    "role": "Advanced-node and packaging platform for CPO ecosystem",
    "change": -11.06,
    "tags": [
      "foundry",
      "CoWoS"
    ],
    "priceStatus": "ok",
    "latestClose": 2010.0,
    "referenceClose": 2260.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "sipic",
    "sub": "Co-packaged optics",
    "role": "CPO roadmap and switch silicon integration",
    "change": 10.6,
    "tags": [
      "CPO",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 350.79998779296875,
    "referenceClose": 317.17999267578125,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical I/O ecosystem",
    "role": "AI cluster architecture drives optical I/O demand",
    "change": -8.13,
    "tags": [
      "AI",
      "optical I/O"
    ],
    "priceStatus": "ok",
    "latestClose": 127.52999877929688,
    "referenceClose": 138.80999755859375,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical platform",
    "role": "DSP plus silicon photonics partnership ecosystem",
    "change": -2.01,
    "tags": [
      "DSP",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 148.86000061035156,
    "referenceClose": 151.91000366210938,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "sipic",
    "sub": "Silicon photonics",
    "role": "Integrated silicon photonics and foundry capabilities",
    "change": -6.6,
    "tags": [
      "SiPh",
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 54.650001525878906,
    "referenceClose": 58.5099983215332,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Lasers, transceivers and optical engine building blocks",
    "change": 4.72,
    "tags": [
      "laser",
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 255.8300018310547,
    "referenceClose": 244.3000030517578,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Datacom lasers and optical components",
    "change": -0.53,
    "tags": [
      "laser",
      "datacom"
    ],
    "priceStatus": "ok",
    "latestClose": 574.780029296875,
    "referenceClose": 577.8699951171875,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "STM",
    "quoteSymbol": "STM",
    "name": "STMicro",
    "market": "EU",
    "segment": "sipic",
    "sub": "Photonics platform",
    "role": "Photonics and advanced semiconductor platform exposure",
    "change": -2.92,
    "tags": [
      "photonics"
    ],
    "priceStatus": "ok",
    "latestClose": 41.290000915527344,
    "referenceClose": 42.529998779296875,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "GFS",
    "quoteSymbol": "GFS",
    "name": "GlobalFoundries",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Silicon photonics and specialty process platform",
    "change": -4.35,
    "tags": [
      "foundry",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 36.90999984741211,
    "referenceClose": 38.59000015258789,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "TSEM",
    "quoteSymbol": "TSEM",
    "name": "Tower Semiconductor",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Analog, photonics and specialty manufacturing",
    "change": -3.23,
    "tags": [
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 128.85000610351562,
    "referenceClose": 133.14999389648438,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "sipic",
    "sub": "Optical systems",
    "role": "Photonic service engines and coherent optics",
    "change": -5.68,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 7.46999979019165,
    "referenceClose": 7.920000076293945,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "sipic",
    "sub": "Acacia optics",
    "role": "Coherent modules and optical interconnect roadmap",
    "change": 7.42,
    "tags": [
      "Acacia",
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 117.58000183105469,
    "referenceClose": 109.45999908447266,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "sipic",
    "sub": "Coherent optics",
    "role": "Coherent optical engine and network platforms",
    "change": -12.59,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 243.00999450683594,
    "referenceClose": 278.010009765625,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "POET",
    "quoteSymbol": "POET",
    "name": "POET Technologies",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical interposer",
    "role": "Optical interposer platform for transceivers",
    "change": -9.07,
    "tags": [
      "interposer"
    ],
    "priceStatus": "ok",
    "latestClose": 3.9100000858306885,
    "referenceClose": 4.300000190734863,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "LWLG",
    "quoteSymbol": "LWLG",
    "name": "Lightwave Logic",
    "market": "US",
    "segment": "sipic",
    "sub": "EO polymer",
    "role": "Electro-optic polymer material platform",
    "change": -7.76,
    "tags": [
      "material"
    ],
    "priceStatus": "ok",
    "latestClose": 2.9700000286102295,
    "referenceClose": 3.2200000286102295,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "4966.TWO",
    "quoteSymbol": "4966.TWO",
    "name": "譜瑞-KY",
    "market": "TW",
    "segment": "sipic",
    "sub": "High-speed interface",
    "role": "High-speed interface ICs and data transmission",
    "change": -8.59,
    "tags": [
      "interface"
    ],
    "priceStatus": "ok",
    "latestClose": 351.0,
    "referenceClose": 384.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6789.TW",
    "quoteSymbol": "6789.TW",
    "name": "采鈺",
    "market": "TW",
    "segment": "sipic",
    "sub": "Optical process",
    "role": "Optical semiconductor process and sensor platform",
    "change": -15.43,
    "tags": [
      "process"
    ],
    "priceStatus": "ok",
    "latestClose": 296.0,
    "referenceClose": 350.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "688313.SH",
    "quoteSymbol": "688313.SS",
    "name": "仕佳光子",
    "market": "CN",
    "segment": "sipic",
    "sub": "PLC / optical chip",
    "role": "PLC splitter, AWG and optical chip supplier",
    "change": -9.2,
    "tags": [
      "PLC",
      "chip"
    ],
    "priceStatus": "ok",
    "latestClose": 86.23999786376953,
    "referenceClose": 94.9800033569336,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "laser",
    "sub": "Laser / InP",
    "role": "InP lasers, VCSELs, coherent and datacom components",
    "change": 4.72,
    "tags": [
      "InP",
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 255.8300018310547,
    "referenceClose": 244.3000030517578,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "laser",
    "sub": "Datacom laser",
    "role": "EML, DFB and high-speed datacom laser supply",
    "change": -0.53,
    "tags": [
      "EML",
      "DFB"
    ],
    "priceStatus": "ok",
    "latestClose": 574.780029296875,
    "referenceClose": 577.8699951171875,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "laser",
    "sub": "Laser driver / TIA",
    "role": "Laser drivers, TIAs and analog front-end",
    "change": 0.94,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 228.47999572753906,
    "referenceClose": 226.35000610351562,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "IPGP",
    "quoteSymbol": "IPGP",
    "name": "IPG Photonics",
    "market": "US",
    "segment": "laser",
    "sub": "Fiber laser",
    "role": "Laser technology and optical components",
    "change": 1.34,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 68.75,
    "referenceClose": 67.83999633789062,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "AXTI",
    "quoteSymbol": "AXTI",
    "name": "AXT",
    "market": "US",
    "segment": "laser",
    "sub": "Substrate",
    "role": "Compound semiconductor substrates",
    "change": -8.28,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 33.65999984741211,
    "referenceClose": 36.70000076293945,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "IQE.L",
    "quoteSymbol": "IQE.L",
    "name": "IQE",
    "market": "EU",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "Compound semiconductor epitaxy wafers",
    "change": -2.03,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 26.549999237060547,
    "referenceClose": 27.100000381469727,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Compound semiconductor and optical components",
    "change": -7.81,
    "tags": [
      "InP",
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1423.0,
    "referenceClose": 1543.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6503.T",
    "quoteSymbol": "6503.T",
    "name": "三菱電機",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Optical devices, lasers and industrial electronics",
    "change": -5.47,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 4735.0,
    "referenceClose": 5009.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6965.T",
    "quoteSymbol": "6965.T",
    "name": "浜松光子",
    "market": "JP",
    "segment": "laser",
    "sub": "Photonics",
    "role": "Photodetectors, optoelectronics and photonics devices",
    "change": -2.33,
    "tags": [
      "detector"
    ],
    "priceStatus": "ok",
    "latestClose": 2117.5,
    "referenceClose": 2168.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "AMS.SW",
    "quoteSymbol": "AMS.SW",
    "name": "ams OSRAM",
    "market": "EU",
    "segment": "laser",
    "sub": "Emitter",
    "role": "Emitters, sensors and photonics devices",
    "change": 0.9,
    "tags": [
      "emitter"
    ],
    "priceStatus": "ok",
    "latestClose": 15.729999542236328,
    "referenceClose": 15.59000015258789,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3105.TWO",
    "quoteSymbol": "3105.TWO",
    "name": "穩懋",
    "market": "TW",
    "segment": "laser",
    "sub": "GaAs foundry",
    "role": "GaAs foundry with photonics-adjacent capabilities",
    "change": -12.84,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 509.0,
    "referenceClose": 584.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3081.TWO",
    "quoteSymbol": "3081.TWO",
    "name": "聯亞",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "III-V epitaxy wafers for optical communications",
    "change": -8.68,
    "tags": [
      "epi",
      "III-V"
    ],
    "priceStatus": "ok",
    "latestClose": 1525.0,
    "referenceClose": 1670.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2455.TW",
    "quoteSymbol": "2455.TW",
    "name": "全新",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "GaAs/InP epitaxy and compound semiconductor materials",
    "change": -13.94,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 299.5,
    "referenceClose": 348.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "8086.TWO",
    "quoteSymbol": "8086.TWO",
    "name": "宏捷科",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "GaAs foundry and compound semiconductor devices",
    "change": -11.81,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 79.9000015258789,
    "referenceClose": 90.5999984741211,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "4991.TWO",
    "quoteSymbol": "4991.TWO",
    "name": "環宇-KY",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "Compound semiconductor and optical device exposure",
    "change": -13.63,
    "tags": [
      "compound"
    ],
    "priceStatus": "ok",
    "latestClose": 244.0,
    "referenceClose": 282.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "laser",
    "sub": "Optical component",
    "role": "Optical communication components and modules",
    "change": -12.26,
    "tags": [
      "optical"
    ],
    "priceStatus": "ok",
    "latestClose": 297.0,
    "referenceClose": 338.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser chip",
    "role": "Optical communication laser chips",
    "change": -7.83,
    "tags": [
      "laser chip"
    ],
    "priceStatus": "ok",
    "latestClose": 730.0,
    "referenceClose": 792.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser / module",
    "role": "Laser equipment and optical communication products",
    "change": -6.5,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 68.48999786376953,
    "referenceClose": 73.25,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "APH",
    "quoteSymbol": "APH",
    "name": "Amphenol",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "High-speed interconnect and optical connector ecosystem",
    "change": -6.04,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 74.54000091552734,
    "referenceClose": 79.33000183105469,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "GLW",
    "quoteSymbol": "GLW",
    "name": "Corning",
    "market": "US",
    "segment": "component",
    "sub": "Fiber / glass",
    "role": "Optical fiber, glass and datacenter cabling",
    "change": -9.78,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 101.87999725341797,
    "referenceClose": 112.93000030517578,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "TEL",
    "quoteSymbol": "TEL",
    "name": "TE Connectivity",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "Connectors, cable assemblies and sensors",
    "change": -4.81,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 206.1999969482422,
    "referenceClose": 216.61000061035156,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers, modulators and optical subassemblies",
    "change": 4.72,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 255.8300018310547,
    "referenceClose": 244.3000030517578,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers and optical communication components",
    "change": -0.53,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 574.780029296875,
    "referenceClose": 577.8699951171875,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "component",
    "sub": "Manufacturing",
    "role": "Precision optical manufacturing and assembly",
    "change": 3.02,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 332.8999938964844,
    "referenceClose": 323.1300048828125,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3711.TW",
    "quoteSymbol": "3711.TW",
    "name": "日月光投控",
    "market": "TW",
    "segment": "component",
    "sub": "Advanced packaging",
    "role": "Semiconductor packaging and system-in-package",
    "change": -15.37,
    "tags": [
      "packaging"
    ],
    "priceStatus": "ok",
    "latestClose": 490.0,
    "referenceClose": 579.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2449.TW",
    "quoteSymbol": "2449.TW",
    "name": "京元電",
    "market": "TW",
    "segment": "component",
    "sub": "Test",
    "role": "IC testing services for high-speed chips",
    "change": -18.66,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 163.5,
    "referenceClose": 201.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6515.TW",
    "quoteSymbol": "6515.TW",
    "name": "穎崴",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card / socket",
    "role": "High-speed test interface and sockets",
    "change": -18.69,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3175.0,
    "referenceClose": 3905.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6223.TWO",
    "quoteSymbol": "6223.TWO",
    "name": "旺矽",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card",
    "role": "Probe cards and testing interface",
    "change": -19.68,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3980.0,
    "referenceClose": 4955.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3037.TW",
    "quoteSymbol": "3037.TW",
    "name": "欣興",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and advanced PCB",
    "change": -23.35,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 604.0,
    "referenceClose": 788.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3189.TW",
    "quoteSymbol": "3189.TW",
    "name": "景碩",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate supplier",
    "change": -25.91,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 427.5,
    "referenceClose": 577.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "8046.TW",
    "quoteSymbol": "8046.TW",
    "name": "南電",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and PCB",
    "change": -26.27,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 553.0,
    "referenceClose": 750.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2383.TW",
    "quoteSymbol": "2383.TW",
    "name": "台光電",
    "market": "TW",
    "segment": "component",
    "sub": "Copper clad laminate",
    "role": "High-speed CCL for AI servers and switches",
    "change": -19.69,
    "tags": [
      "CCL"
    ],
    "priceStatus": "ok",
    "latestClose": 3590.0,
    "referenceClose": 4470.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "component",
    "sub": "Connector / RF",
    "role": "Connectors and optical communication components",
    "change": -19.46,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 898.0,
    "referenceClose": 1115.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3363.TWO",
    "quoteSymbol": "3363.TWO",
    "name": "上詮",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber optic components and passive devices",
    "change": -19.64,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 243.5,
    "referenceClose": 303.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "component",
    "sub": "Optical subassembly",
    "role": "Optical communication subassemblies and packaging",
    "change": -16.03,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 262.0,
    "referenceClose": 312.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6451.TW",
    "quoteSymbol": "6451.TW",
    "name": "訊芯-KY",
    "market": "TW",
    "segment": "component",
    "sub": "SiP / optical packaging",
    "role": "System-in-package and optical communication assembly",
    "change": -14.79,
    "tags": [
      "SiP"
    ],
    "priceStatus": "ok",
    "latestClose": 204.5,
    "referenceClose": 240.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber arrays, splitters and optical passive components",
    "change": -8.66,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 379.5,
    "referenceClose": 415.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical communication component supplier",
    "change": -8.85,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 58.70000076293945,
    "referenceClose": 64.4000015258789,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive components and precision parts",
    "change": -3.94,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 134.6699981689453,
    "referenceClose": 140.1999969482422,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "300548.SZ",
    "quoteSymbol": "300548.SZ",
    "name": "博創科技",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive and active components",
    "change": -6.19,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 119.0,
    "referenceClose": 126.8499984741211,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "601869.SH",
    "quoteSymbol": "601869.SS",
    "name": "長飛光纖",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber",
    "role": "Optical fiber and cable",
    "change": -3.91,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 250.8800048828125,
    "referenceClose": 261.1000061035156,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "600487.SH",
    "quoteSymbol": "600487.SS",
    "name": "亨通光電",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber cable and optical network products",
    "change": -3.48,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 38.599998474121094,
    "referenceClose": 39.9900016784668,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "5801.T",
    "quoteSymbol": "5801.T",
    "name": "古河電工",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Optical fiber, cable and network materials",
    "change": -6.93,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1961.5,
    "referenceClose": 2107.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "5803.T",
    "quoteSymbol": "5803.T",
    "name": "藤倉",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber, cable and optical interconnect products",
    "change": -7.33,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2287.0,
    "referenceClose": 2468.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "4062.T",
    "quoteSymbol": "4062.T",
    "name": "Ibiden",
    "market": "JP",
    "segment": "component",
    "sub": "Substrate",
    "role": "Advanced IC substrates",
    "change": -11.12,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 5379.0,
    "referenceClose": 6052.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom and telecom optical transceivers",
    "change": 4.72,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 255.8300018310547,
    "referenceClose": 244.3000030517578,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "module",
    "sub": "Laser / module",
    "role": "Laser engines and optical module supply",
    "change": -0.53,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 574.780029296875,
    "referenceClose": 577.8699951171875,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "module",
    "sub": "Optical manufacturing",
    "role": "Optical module contract manufacturing",
    "change": 3.02,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 332.8999938964844,
    "referenceClose": 323.1300048828125,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "module",
    "sub": "Coherent module",
    "role": "Coherent optical modules and transport platforms",
    "change": -12.59,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 243.00999450683594,
    "referenceClose": 278.010009765625,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "module",
    "sub": "Acacia module",
    "role": "Acacia coherent optics and pluggable modules",
    "change": 7.42,
    "tags": [
      "Acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 117.58000183105469,
    "referenceClose": 109.45999908447266,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "module",
    "sub": "Optical module",
    "role": "Coherent optics and network system modules",
    "change": -5.68,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 7.46999979019165,
    "referenceClose": 7.920000076293945,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical communication modules and components",
    "change": -12.26,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 297.0,
    "referenceClose": 338.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "4977.TW",
    "quoteSymbol": "4977.TW",
    "name": "眾達-KY",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical transceiver supplier",
    "change": -12.09,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 120.0,
    "referenceClose": 136.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver component",
    "role": "Optical communication and connector products",
    "change": -19.46,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 898.0,
    "referenceClose": 1115.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "module",
    "sub": "OSA",
    "role": "Optical subassemblies for transceivers",
    "change": -16.03,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 262.0,
    "referenceClose": 312.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "module",
    "sub": "Passive optical",
    "role": "Fiber components used in modules",
    "change": -8.66,
    "tags": [
      "passive"
    ],
    "priceStatus": "ok",
    "latestClose": 379.5,
    "referenceClose": 415.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module exposure",
    "change": -8.85,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 58.70000076293945,
    "referenceClose": 64.4000015258789,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "4908.TWO",
    "quoteSymbol": "4908.TWO",
    "name": "前鼎",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module and equipment",
    "change": -10.07,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 129.5,
    "referenceClose": 144.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "300308.SZ",
    "quoteSymbol": "300308.SZ",
    "name": "中際旭創",
    "market": "CN",
    "segment": "module",
    "sub": "800G / 1.6T",
    "role": "High-speed optical transceiver leader",
    "change": -5.28,
    "tags": [
      "800G",
      "1.6T"
    ],
    "priceStatus": "ok",
    "latestClose": 416.75,
    "referenceClose": 440.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "300502.SZ",
    "quoteSymbol": "300502.SZ",
    "name": "新易盛",
    "market": "CN",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom optical transceivers",
    "change": -8.4,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 180.0,
    "referenceClose": 196.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "002281.SZ",
    "quoteSymbol": "002281.SZ",
    "name": "光迅科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical devices and modules",
    "change": -9.29,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 101.5999984741211,
    "referenceClose": 112.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "603083.SH",
    "quoteSymbol": "603083.SS",
    "name": "劍橋科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical modules and broadband equipment",
    "change": -9.0,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 97.1500015258789,
    "referenceClose": 106.76000213623047,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical engine parts",
    "role": "High-speed module precision components",
    "change": -3.94,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 134.6699981689453,
    "referenceClose": 140.1999969482422,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "688205.SH",
    "quoteSymbol": "688205.SS",
    "name": "德科立",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical transceiver modules",
    "change": -11.61,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 84.23999786376953,
    "referenceClose": 95.30000305175781,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication and laser products",
    "change": -6.5,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 68.48999786376953,
    "referenceClose": 73.25,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical network",
    "role": "Optical network systems and modules",
    "change": 1.65,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 30.1200008392334,
    "referenceClose": 29.6299991607666,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "module",
    "sub": "Optical device",
    "role": "Optical components and communication devices",
    "change": -7.81,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1423.0,
    "referenceClose": 1543.5,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "ANET",
    "quoteSymbol": "ANET",
    "name": "Arista Networks",
    "market": "US",
    "segment": "system",
    "sub": "AI switch",
    "role": "AI datacenter Ethernet switches",
    "change": -3.31,
    "tags": [
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 189.55999755859375,
    "referenceClose": 196.0500030517578,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "system",
    "sub": "Switch / router",
    "role": "Enterprise and cloud networking systems",
    "change": 7.42,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 117.58000183105469,
    "referenceClose": 109.45999908447266,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "HPE",
    "quoteSymbol": "HPE",
    "name": "HPE",
    "market": "US",
    "segment": "system",
    "sub": "Server / networking",
    "role": "AI servers, networking and cloud infrastructure",
    "change": -8.83,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 42.13999938964844,
    "referenceClose": 46.220001220703125,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "DELL",
    "quoteSymbol": "DELL",
    "name": "Dell",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and enterprise infrastructure",
    "change": -15.31,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 300.79998779296875,
    "referenceClose": 355.1700134277344,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "SMCI",
    "quoteSymbol": "SMCI",
    "name": "Supermicro",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server platforms and rack-scale systems",
    "change": -12.03,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 21.579999923706055,
    "referenceClose": 24.530000686645508,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "CLS",
    "quoteSymbol": "CLS",
    "name": "Celestica",
    "market": "US",
    "segment": "system",
    "sub": "ODM / EMS",
    "role": "Cloud hardware and networking manufacturing",
    "change": -1.35,
    "tags": [
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 202.3300018310547,
    "referenceClose": 205.10000610351562,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "JBL",
    "quoteSymbol": "JBL",
    "name": "Jabil",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing for networking systems",
    "change": -5.16,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 233.00999450683594,
    "referenceClose": 245.67999267578125,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "FLEX",
    "quoteSymbol": "FLEX",
    "name": "Flex",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing and cloud hardware",
    "change": -4.15,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 70.91000366210938,
    "referenceClose": 73.9800033569336,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2345.TW",
    "quoteSymbol": "2345.TW",
    "name": "智邦",
    "market": "TW",
    "segment": "system",
    "sub": "Switch ODM",
    "role": "White-box switch and cloud networking ODM",
    "change": -1.92,
    "tags": [
      "switch",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1535.0,
    "referenceClose": 1565.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2382.TW",
    "quoteSymbol": "2382.TW",
    "name": "廣達",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and cloud infrastructure ODM",
    "change": -3.15,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 261.5,
    "referenceClose": 270.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6669.TW",
    "quoteSymbol": "6669.TW",
    "name": "緯穎",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "Cloud datacenter server ODM",
    "change": -9.68,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1400.0,
    "referenceClose": 1550.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2317.TW",
    "quoteSymbol": "2317.TW",
    "name": "鴻海",
    "market": "TW",
    "segment": "system",
    "sub": "EMS / server",
    "role": "AI server and system assembly",
    "change": -7.62,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 206.0,
    "referenceClose": 223.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2308.TW",
    "quoteSymbol": "2308.TW",
    "name": "台達電",
    "market": "TW",
    "segment": "system",
    "sub": "Power / thermal",
    "role": "Power, thermal and datacenter infrastructure",
    "change": -20.42,
    "tags": [
      "power",
      "thermal"
    ],
    "priceStatus": "ok",
    "latestClose": 955.0,
    "referenceClose": 1200.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3706.TW",
    "quoteSymbol": "3706.TW",
    "name": "神達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and datacenter system integration",
    "change": 0.17,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 59.5,
    "referenceClose": 59.400001525878906,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3231.TW",
    "quoteSymbol": "3231.TW",
    "name": "緯創",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and system integration",
    "change": -9.15,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 149.0,
    "referenceClose": 164.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "2356.TW",
    "quoteSymbol": "2356.TW",
    "name": "英業達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and cloud equipment manufacturing",
    "change": -4.54,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 39.95000076293945,
    "referenceClose": 41.849998474121094,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "3380.TW",
    "quoteSymbol": "3380.TW",
    "name": "明泰",
    "market": "TW",
    "segment": "system",
    "sub": "Networking",
    "role": "Networking products and broadband equipment",
    "change": -1.79,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 27.450000762939453,
    "referenceClose": 27.950000762939453,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6285.TW",
    "quoteSymbol": "6285.TW",
    "name": "啟碁",
    "market": "TW",
    "segment": "system",
    "sub": "Network device",
    "role": "Wireless and networking equipment",
    "change": -4.35,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 198.0,
    "referenceClose": 207.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "system",
    "sub": "Optical systems",
    "role": "Optical communication and laser systems",
    "change": -6.5,
    "tags": [
      "system"
    ],
    "priceStatus": "ok",
    "latestClose": 68.48999786376953,
    "referenceClose": 73.25,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "system",
    "sub": "Optical network",
    "role": "Optical transmission and network equipment",
    "change": 1.65,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 30.1200008392334,
    "referenceClose": 29.6299991607666,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "000063.SZ",
    "quoteSymbol": "000063.SZ",
    "name": "中興通訊",
    "market": "CN",
    "segment": "system",
    "sub": "Telecom equipment",
    "role": "Telecom and datacenter network equipment",
    "change": 0.19,
    "tags": [
      "telecom"
    ],
    "priceStatus": "ok",
    "latestClose": 27.0,
    "referenceClose": 26.950000762939453,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6701.T",
    "quoteSymbol": "6701.T",
    "name": "NEC",
    "market": "JP",
    "segment": "system",
    "sub": "Network systems",
    "role": "Telecom, submarine and network systems",
    "change": 3.63,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 5367.0,
    "referenceClose": 5179.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  },
  {
    "ticker": "6702.T",
    "quoteSymbol": "6702.T",
    "name": "Fujitsu",
    "market": "JP",
    "segment": "system",
    "sub": "ICT systems",
    "role": "ICT infrastructure and network systems",
    "change": 0.61,
    "tags": [
      "ICT"
    ],
    "priceStatus": "ok",
    "latestClose": 3955.0,
    "referenceClose": 3931.0,
    "priceDate": "2026-12-11",
    "referenceDate": "2026-12-04"
  }
];

