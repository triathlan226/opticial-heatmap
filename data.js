window.HEATMAP_META = {
  "title": "光通訊 / CPO 供應鏈熱力圖",
  "subtitle": "六大環節、跨市場上市公司、同公司可重複出現在多個供應鏈位置。",
  "lastUpdated": "2026-12-05",
  "dateRange": "2026-11-27 → 2026-12-04",
  "totalTiles": 126,
  "totalCompanies": 97,
  "quoteSymbolsUpdated": 97,
  "quoteSymbolsFailed": 0,
  "priceStatusCounts": {
    "ok": 126
  },
  "topGainer": {
    "ticker": "3443.TW",
    "name": "創意",
    "change": 32.22
  },
  "topLoser": {
    "ticker": "300308.SZ",
    "name": "中際旭創",
    "change": -14.75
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
    "change": 1.55,
    "tags": [
      "ASIC",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 317.17999267578125,
    "referenceClose": 312.3399963378906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "asic",
    "sub": "GPU / Network ASIC",
    "role": "GPU, NVLink, Spectrum-X ecosystem",
    "change": -7.76,
    "tags": [
      "GPU",
      "networking"
    ],
    "priceStatus": "ok",
    "latestClose": 138.80999755859375,
    "referenceClose": 150.49000549316406,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "asic",
    "sub": "DSP / PAM4",
    "role": "Optical DSP, custom silicon, DCI chips",
    "change": 8.09,
    "tags": [
      "DSP",
      "custom silicon"
    ],
    "priceStatus": "ok",
    "latestClose": 151.91000366210938,
    "referenceClose": 140.5399932861328,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CRDO",
    "quoteSymbol": "CRDO",
    "name": "Credo",
    "market": "US",
    "segment": "asic",
    "sub": "Retimer / DSP",
    "role": "High-speed connectivity and optical DSP",
    "change": -11.53,
    "tags": [
      "DSP",
      "retimer"
    ],
    "priceStatus": "ok",
    "latestClose": 102.25,
    "referenceClose": 115.56999969482422,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "ALAB",
    "quoteSymbol": "ALAB",
    "name": "Astera Labs",
    "market": "US",
    "segment": "asic",
    "sub": "PCIe / CXL",
    "role": "AI data-center connectivity silicon",
    "change": -2.62,
    "tags": [
      "retimer",
      "CXL"
    ],
    "priceStatus": "ok",
    "latestClose": 201.42999267578125,
    "referenceClose": 206.83999633789062,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Laser drivers, TIAs, high-speed analog",
    "change": 8.02,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 226.35000610351562,
    "referenceClose": 209.5500030517578,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "SMTC",
    "quoteSymbol": "SMTC",
    "name": "Semtech",
    "market": "US",
    "segment": "asic",
    "sub": "Signal IC",
    "role": "Signal integrity and optical analog ICs",
    "change": 8.23,
    "tags": [
      "signal"
    ],
    "priceStatus": "ok",
    "latestClose": 105.37000274658203,
    "referenceClose": 97.36000061035156,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "asic",
    "sub": "Network silicon",
    "role": "Silicon One and Acacia optical stack",
    "change": 12.8,
    "tags": [
      "switch",
      "acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 109.45999908447266,
    "referenceClose": 97.04000091552734,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "asic",
    "sub": "Coherent DSP",
    "role": "WaveLogic coherent DSP and systems",
    "change": 8.35,
    "tags": [
      "coherent",
      "DSP"
    ],
    "priceStatus": "ok",
    "latestClose": 278.010009765625,
    "referenceClose": 256.5799865722656,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "AMD",
    "quoteSymbol": "AMD",
    "name": "AMD",
    "market": "US",
    "segment": "asic",
    "sub": "AI accelerator",
    "role": "AI accelerators and adaptive compute",
    "change": 6.27,
    "tags": [
      "accelerator"
    ],
    "priceStatus": "ok",
    "latestClose": 451.1400146484375,
    "referenceClose": 424.5400085449219,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "asic",
    "sub": "Foundry / I/O",
    "role": "Foundry, Ethernet, historical silicon photonics",
    "change": 1.93,
    "tags": [
      "foundry",
      "ethernet"
    ],
    "priceStatus": "ok",
    "latestClose": 58.5099983215332,
    "referenceClose": 57.400001525878906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "QCOM",
    "quoteSymbol": "QCOM",
    "name": "Qualcomm",
    "market": "US",
    "segment": "asic",
    "sub": "Connectivity IC",
    "role": "High-speed connectivity and edge AI silicon",
    "change": -9.65,
    "tags": [
      "connectivity"
    ],
    "priceStatus": "ok",
    "latestClose": 161.97000122070312,
    "referenceClose": 179.27000427246094,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3661.TW",
    "quoteSymbol": "3661.TW",
    "name": "世芯-KY",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "Advanced-node custom ASIC design service",
    "change": 17.39,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 4220.0,
    "referenceClose": 3595.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3443.TW",
    "quoteSymbol": "3443.TW",
    "name": "創意",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "GUC ASIC design and implementation",
    "change": 32.22,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 6730.0,
    "referenceClose": 5090.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2454.TW",
    "quoteSymbol": "2454.TW",
    "name": "聯發科",
    "market": "TW",
    "segment": "asic",
    "sub": "Connectivity SoC",
    "role": "Networking, SerDes and edge AI chip exposure",
    "change": 4.62,
    "tags": [
      "SoC"
    ],
    "priceStatus": "ok",
    "latestClose": 3850.0,
    "referenceClose": 3680.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "5274.TWO",
    "quoteSymbol": "5274.TWO",
    "name": "信驊",
    "market": "TW",
    "segment": "asic",
    "sub": "BMC",
    "role": "Server management silicon",
    "change": 26.41,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 12135.0,
    "referenceClose": 9600.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "688536.SH",
    "quoteSymbol": "688536.SS",
    "name": "思瑞浦",
    "market": "CN",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Analog and signal-chain ICs",
    "change": -0.99,
    "tags": [
      "analog"
    ],
    "priceStatus": "ok",
    "latestClose": 234.8000030517578,
    "referenceClose": 237.14999389648438,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "asic",
    "sub": "Laser driver link",
    "role": "Optical chip supplier with upstream exposure",
    "change": 12.44,
    "tags": [
      "optical chip"
    ],
    "priceStatus": "ok",
    "latestClose": 792.0,
    "referenceClose": 704.4000244140625,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2330.TW",
    "quoteSymbol": "2330.TW",
    "name": "台積電",
    "market": "TW",
    "segment": "sipic",
    "sub": "Foundry",
    "role": "Advanced-node and packaging platform for CPO ecosystem",
    "change": 3.67,
    "tags": [
      "foundry",
      "CoWoS"
    ],
    "priceStatus": "ok",
    "latestClose": 2260.0,
    "referenceClose": 2180.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "sipic",
    "sub": "Co-packaged optics",
    "role": "CPO roadmap and switch silicon integration",
    "change": 1.55,
    "tags": [
      "CPO",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 317.17999267578125,
    "referenceClose": 312.3399963378906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical I/O ecosystem",
    "role": "AI cluster architecture drives optical I/O demand",
    "change": -7.76,
    "tags": [
      "AI",
      "optical I/O"
    ],
    "priceStatus": "ok",
    "latestClose": 138.80999755859375,
    "referenceClose": 150.49000549316406,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical platform",
    "role": "DSP plus silicon photonics partnership ecosystem",
    "change": 8.09,
    "tags": [
      "DSP",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 151.91000366210938,
    "referenceClose": 140.5399932861328,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "sipic",
    "sub": "Silicon photonics",
    "role": "Integrated silicon photonics and foundry capabilities",
    "change": 1.93,
    "tags": [
      "SiPh",
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 58.5099983215332,
    "referenceClose": 57.400001525878906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Lasers, transceivers and optical engine building blocks",
    "change": 9.16,
    "tags": [
      "laser",
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 244.3000030517578,
    "referenceClose": 223.7899932861328,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Datacom lasers and optical components",
    "change": 12.29,
    "tags": [
      "laser",
      "datacom"
    ],
    "priceStatus": "ok",
    "latestClose": 577.8699951171875,
    "referenceClose": 514.6300048828125,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "STM",
    "quoteSymbol": "STM",
    "name": "STMicro",
    "market": "EU",
    "segment": "sipic",
    "sub": "Photonics platform",
    "role": "Photonics and advanced semiconductor platform exposure",
    "change": 3.71,
    "tags": [
      "photonics"
    ],
    "priceStatus": "ok",
    "latestClose": 42.529998779296875,
    "referenceClose": 41.0099983215332,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "GFS",
    "quoteSymbol": "GFS",
    "name": "GlobalFoundries",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Silicon photonics and specialty process platform",
    "change": 2.33,
    "tags": [
      "foundry",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 38.59000015258789,
    "referenceClose": 37.709999084472656,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "TSEM",
    "quoteSymbol": "TSEM",
    "name": "Tower Semiconductor",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Analog, photonics and specialty manufacturing",
    "change": 2.51,
    "tags": [
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 133.14999389648438,
    "referenceClose": 129.88999938964844,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "sipic",
    "sub": "Optical systems",
    "role": "Photonic service engines and coherent optics",
    "change": 4.49,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 7.920000076293945,
    "referenceClose": 7.579999923706055,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "sipic",
    "sub": "Acacia optics",
    "role": "Coherent modules and optical interconnect roadmap",
    "change": 12.8,
    "tags": [
      "Acacia",
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 109.45999908447266,
    "referenceClose": 97.04000091552734,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "sipic",
    "sub": "Coherent optics",
    "role": "Coherent optical engine and network platforms",
    "change": 8.35,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 278.010009765625,
    "referenceClose": 256.5799865722656,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "POET",
    "quoteSymbol": "POET",
    "name": "POET Technologies",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical interposer",
    "role": "Optical interposer platform for transceivers",
    "change": 10.82,
    "tags": [
      "interposer"
    ],
    "priceStatus": "ok",
    "latestClose": 4.300000190734863,
    "referenceClose": 3.880000114440918,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "LWLG",
    "quoteSymbol": "LWLG",
    "name": "Lightwave Logic",
    "market": "US",
    "segment": "sipic",
    "sub": "EO polymer",
    "role": "Electro-optic polymer material platform",
    "change": 9.9,
    "tags": [
      "material"
    ],
    "priceStatus": "ok",
    "latestClose": 3.2200000286102295,
    "referenceClose": 2.930000066757202,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "4966.TWO",
    "quoteSymbol": "4966.TWO",
    "name": "譜瑞-KY",
    "market": "TW",
    "segment": "sipic",
    "sub": "High-speed interface",
    "role": "High-speed interface ICs and data transmission",
    "change": -0.65,
    "tags": [
      "interface"
    ],
    "priceStatus": "ok",
    "latestClose": 384.0,
    "referenceClose": 386.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6789.TW",
    "quoteSymbol": "6789.TW",
    "name": "采鈺",
    "market": "TW",
    "segment": "sipic",
    "sub": "Optical process",
    "role": "Optical semiconductor process and sensor platform",
    "change": 8.19,
    "tags": [
      "process"
    ],
    "priceStatus": "ok",
    "latestClose": 350.0,
    "referenceClose": 323.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "688313.SH",
    "quoteSymbol": "688313.SS",
    "name": "仕佳光子",
    "market": "CN",
    "segment": "sipic",
    "sub": "PLC / optical chip",
    "role": "PLC splitter, AWG and optical chip supplier",
    "change": 8.9,
    "tags": [
      "PLC",
      "chip"
    ],
    "priceStatus": "ok",
    "latestClose": 94.9800033569336,
    "referenceClose": 87.22000122070312,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "laser",
    "sub": "Laser / InP",
    "role": "InP lasers, VCSELs, coherent and datacom components",
    "change": 9.16,
    "tags": [
      "InP",
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 244.3000030517578,
    "referenceClose": 223.7899932861328,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "laser",
    "sub": "Datacom laser",
    "role": "EML, DFB and high-speed datacom laser supply",
    "change": 12.29,
    "tags": [
      "EML",
      "DFB"
    ],
    "priceStatus": "ok",
    "latestClose": 577.8699951171875,
    "referenceClose": 514.6300048828125,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "laser",
    "sub": "Laser driver / TIA",
    "role": "Laser drivers, TIAs and analog front-end",
    "change": 8.02,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 226.35000610351562,
    "referenceClose": 209.5500030517578,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "IPGP",
    "quoteSymbol": "IPGP",
    "name": "IPG Photonics",
    "market": "US",
    "segment": "laser",
    "sub": "Fiber laser",
    "role": "Laser technology and optical components",
    "change": 6.52,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 67.83999633789062,
    "referenceClose": 63.689998626708984,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "AXTI",
    "quoteSymbol": "AXTI",
    "name": "AXT",
    "market": "US",
    "segment": "laser",
    "sub": "Substrate",
    "role": "Compound semiconductor substrates",
    "change": 0.91,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 36.70000076293945,
    "referenceClose": 36.369998931884766,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "IQE.L",
    "quoteSymbol": "IQE.L",
    "name": "IQE",
    "market": "EU",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "Compound semiconductor epitaxy wafers",
    "change": -2.34,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 27.100000381469727,
    "referenceClose": 27.75,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Compound semiconductor and optical components",
    "change": 12.83,
    "tags": [
      "InP",
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1543.5,
    "referenceClose": 1368.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6503.T",
    "quoteSymbol": "6503.T",
    "name": "三菱電機",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Optical devices, lasers and industrial electronics",
    "change": 7.08,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 5009.0,
    "referenceClose": 4678.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6965.T",
    "quoteSymbol": "6965.T",
    "name": "浜松光子",
    "market": "JP",
    "segment": "laser",
    "sub": "Photonics",
    "role": "Photodetectors, optoelectronics and photonics devices",
    "change": 8.0,
    "tags": [
      "detector"
    ],
    "priceStatus": "ok",
    "latestClose": 2168.0,
    "referenceClose": 2007.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "AMS.SW",
    "quoteSymbol": "AMS.SW",
    "name": "ams OSRAM",
    "market": "EU",
    "segment": "laser",
    "sub": "Emitter",
    "role": "Emitters, sensors and photonics devices",
    "change": -0.32,
    "tags": [
      "emitter"
    ],
    "priceStatus": "ok",
    "latestClose": 15.59000015258789,
    "referenceClose": 15.640000343322754,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3105.TWO",
    "quoteSymbol": "3105.TWO",
    "name": "穩懋",
    "market": "TW",
    "segment": "laser",
    "sub": "GaAs foundry",
    "role": "GaAs foundry with photonics-adjacent capabilities",
    "change": 31.38,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 584.0,
    "referenceClose": 444.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3081.TWO",
    "quoteSymbol": "3081.TWO",
    "name": "聯亞",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "III-V epitaxy wafers for optical communications",
    "change": 19.71,
    "tags": [
      "epi",
      "III-V"
    ],
    "priceStatus": "ok",
    "latestClose": 1670.0,
    "referenceClose": 1395.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2455.TW",
    "quoteSymbol": "2455.TW",
    "name": "全新",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "GaAs/InP epitaxy and compound semiconductor materials",
    "change": 21.25,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 348.0,
    "referenceClose": 287.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "8086.TWO",
    "quoteSymbol": "8086.TWO",
    "name": "宏捷科",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "GaAs foundry and compound semiconductor devices",
    "change": 5.47,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 90.5999984741211,
    "referenceClose": 85.9000015258789,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "4991.TWO",
    "quoteSymbol": "4991.TWO",
    "name": "環宇-KY",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "Compound semiconductor and optical device exposure",
    "change": 15.54,
    "tags": [
      "compound"
    ],
    "priceStatus": "ok",
    "latestClose": 282.5,
    "referenceClose": 244.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "laser",
    "sub": "Optical component",
    "role": "Optical communication components and modules",
    "change": 25.6,
    "tags": [
      "optical"
    ],
    "priceStatus": "ok",
    "latestClose": 338.5,
    "referenceClose": 269.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser chip",
    "role": "Optical communication laser chips",
    "change": 12.44,
    "tags": [
      "laser chip"
    ],
    "priceStatus": "ok",
    "latestClose": 792.0,
    "referenceClose": 704.4000244140625,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser / module",
    "role": "Laser equipment and optical communication products",
    "change": 13.53,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 73.25,
    "referenceClose": 64.5199966430664,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "APH",
    "quoteSymbol": "APH",
    "name": "Amphenol",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "High-speed interconnect and optical connector ecosystem",
    "change": 5.58,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 79.33000183105469,
    "referenceClose": 75.13999938964844,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "GLW",
    "quoteSymbol": "GLW",
    "name": "Corning",
    "market": "US",
    "segment": "component",
    "sub": "Fiber / glass",
    "role": "Optical fiber, glass and datacenter cabling",
    "change": 7.47,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 112.93000030517578,
    "referenceClose": 105.08000183105469,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "TEL",
    "quoteSymbol": "TEL",
    "name": "TE Connectivity",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "Connectors, cable assemblies and sensors",
    "change": -0.56,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 216.61000061035156,
    "referenceClose": 217.82000732421875,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers, modulators and optical subassemblies",
    "change": 9.16,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 244.3000030517578,
    "referenceClose": 223.7899932861328,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers and optical communication components",
    "change": 12.29,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 577.8699951171875,
    "referenceClose": 514.6300048828125,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "component",
    "sub": "Manufacturing",
    "role": "Precision optical manufacturing and assembly",
    "change": 5.05,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 323.1300048828125,
    "referenceClose": 307.5899963378906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3711.TW",
    "quoteSymbol": "3711.TW",
    "name": "日月光投控",
    "market": "TW",
    "segment": "component",
    "sub": "Advanced packaging",
    "role": "Semiconductor packaging and system-in-package",
    "change": 12.65,
    "tags": [
      "packaging"
    ],
    "priceStatus": "ok",
    "latestClose": 579.0,
    "referenceClose": 514.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2449.TW",
    "quoteSymbol": "2449.TW",
    "name": "京元電",
    "market": "TW",
    "segment": "component",
    "sub": "Test",
    "role": "IC testing services for high-speed chips",
    "change": 9.24,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 201.0,
    "referenceClose": 184.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6515.TW",
    "quoteSymbol": "6515.TW",
    "name": "穎崴",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card / socket",
    "role": "High-speed test interface and sockets",
    "change": 18.69,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3905.0,
    "referenceClose": 3290.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6223.TWO",
    "quoteSymbol": "6223.TWO",
    "name": "旺矽",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card",
    "role": "Probe cards and testing interface",
    "change": 26.08,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 4955.0,
    "referenceClose": 3930.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3037.TW",
    "quoteSymbol": "3037.TW",
    "name": "欣興",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and advanced PCB",
    "change": 21.98,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 788.0,
    "referenceClose": 646.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3189.TW",
    "quoteSymbol": "3189.TW",
    "name": "景碩",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate supplier",
    "change": 9.28,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 577.0,
    "referenceClose": 528.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "8046.TW",
    "quoteSymbol": "8046.TW",
    "name": "南電",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and PCB",
    "change": 5.19,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 750.0,
    "referenceClose": 713.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2383.TW",
    "quoteSymbol": "2383.TW",
    "name": "台光電",
    "market": "TW",
    "segment": "component",
    "sub": "Copper clad laminate",
    "role": "High-speed CCL for AI servers and switches",
    "change": 23.99,
    "tags": [
      "CCL"
    ],
    "priceStatus": "ok",
    "latestClose": 4470.0,
    "referenceClose": 3605.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "component",
    "sub": "Connector / RF",
    "role": "Connectors and optical communication components",
    "change": 17.86,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 1115.0,
    "referenceClose": 946.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3363.TWO",
    "quoteSymbol": "3363.TWO",
    "name": "上詮",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber optic components and passive devices",
    "change": 16.31,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 303.0,
    "referenceClose": 260.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "component",
    "sub": "Optical subassembly",
    "role": "Optical communication subassemblies and packaging",
    "change": 11.43,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 312.0,
    "referenceClose": 280.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6451.TW",
    "quoteSymbol": "6451.TW",
    "name": "訊芯-KY",
    "market": "TW",
    "segment": "component",
    "sub": "SiP / optical packaging",
    "role": "System-in-package and optical communication assembly",
    "change": 24.03,
    "tags": [
      "SiP"
    ],
    "priceStatus": "ok",
    "latestClose": 240.0,
    "referenceClose": 193.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber arrays, splitters and optical passive components",
    "change": 16.88,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 415.5,
    "referenceClose": 355.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical communication component supplier",
    "change": 11.81,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 64.4000015258789,
    "referenceClose": 57.599998474121094,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive components and precision parts",
    "change": -12.66,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 140.1999969482422,
    "referenceClose": 160.52000427246094,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "300548.SZ",
    "quoteSymbol": "300548.SZ",
    "name": "博創科技",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive and active components",
    "change": 4.72,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 126.8499984741211,
    "referenceClose": 121.12999725341797,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "601869.SH",
    "quoteSymbol": "601869.SS",
    "name": "長飛光纖",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber",
    "role": "Optical fiber and cable",
    "change": 17.91,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 261.1000061035156,
    "referenceClose": 221.44000244140625,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "600487.SH",
    "quoteSymbol": "600487.SS",
    "name": "亨通光電",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber cable and optical network products",
    "change": 4.88,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 39.9900016784668,
    "referenceClose": 38.130001068115234,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "5801.T",
    "quoteSymbol": "5801.T",
    "name": "古河電工",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Optical fiber, cable and network materials",
    "change": 15.67,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2107.5,
    "referenceClose": 1822.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "5803.T",
    "quoteSymbol": "5803.T",
    "name": "藤倉",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber, cable and optical interconnect products",
    "change": 12.21,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2468.0,
    "referenceClose": 2199.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "4062.T",
    "quoteSymbol": "4062.T",
    "name": "Ibiden",
    "market": "JP",
    "segment": "component",
    "sub": "Substrate",
    "role": "Advanced IC substrates",
    "change": 18.2,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 6052.0,
    "referenceClose": 5120.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom and telecom optical transceivers",
    "change": 9.16,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 244.3000030517578,
    "referenceClose": 223.7899932861328,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "module",
    "sub": "Laser / module",
    "role": "Laser engines and optical module supply",
    "change": 12.29,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 577.8699951171875,
    "referenceClose": 514.6300048828125,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "module",
    "sub": "Optical manufacturing",
    "role": "Optical module contract manufacturing",
    "change": 5.05,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 323.1300048828125,
    "referenceClose": 307.5899963378906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "module",
    "sub": "Coherent module",
    "role": "Coherent optical modules and transport platforms",
    "change": 8.35,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 278.010009765625,
    "referenceClose": 256.5799865722656,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "module",
    "sub": "Acacia module",
    "role": "Acacia coherent optics and pluggable modules",
    "change": 12.8,
    "tags": [
      "Acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 109.45999908447266,
    "referenceClose": 97.04000091552734,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "module",
    "sub": "Optical module",
    "role": "Coherent optics and network system modules",
    "change": 4.49,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 7.920000076293945,
    "referenceClose": 7.579999923706055,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical communication modules and components",
    "change": 25.6,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 338.5,
    "referenceClose": 269.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "4977.TW",
    "quoteSymbol": "4977.TW",
    "name": "眾達-KY",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical transceiver supplier",
    "change": 4.2,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 136.5,
    "referenceClose": 131.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver component",
    "role": "Optical communication and connector products",
    "change": 17.86,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1115.0,
    "referenceClose": 946.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "module",
    "sub": "OSA",
    "role": "Optical subassemblies for transceivers",
    "change": 11.43,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 312.0,
    "referenceClose": 280.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "module",
    "sub": "Passive optical",
    "role": "Fiber components used in modules",
    "change": 16.88,
    "tags": [
      "passive"
    ],
    "priceStatus": "ok",
    "latestClose": 415.5,
    "referenceClose": 355.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module exposure",
    "change": 11.81,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 64.4000015258789,
    "referenceClose": 57.599998474121094,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "4908.TWO",
    "quoteSymbol": "4908.TWO",
    "name": "前鼎",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module and equipment",
    "change": 11.2,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 144.0,
    "referenceClose": 129.5,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "300308.SZ",
    "quoteSymbol": "300308.SZ",
    "name": "中際旭創",
    "market": "CN",
    "segment": "module",
    "sub": "800G / 1.6T",
    "role": "High-speed optical transceiver leader",
    "change": -14.75,
    "tags": [
      "800G",
      "1.6T"
    ],
    "priceStatus": "ok",
    "latestClose": 440.0,
    "referenceClose": 516.1500244140625,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "300502.SZ",
    "quoteSymbol": "300502.SZ",
    "name": "新易盛",
    "market": "CN",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom optical transceivers",
    "change": -13.38,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 196.5,
    "referenceClose": 226.83999633789062,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "002281.SZ",
    "quoteSymbol": "002281.SZ",
    "name": "光迅科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical devices and modules",
    "change": 28.66,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 112.0,
    "referenceClose": 87.05000305175781,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "603083.SH",
    "quoteSymbol": "603083.SS",
    "name": "劍橋科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical modules and broadband equipment",
    "change": 1.07,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 106.76000213623047,
    "referenceClose": 105.62999725341797,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical engine parts",
    "role": "High-speed module precision components",
    "change": -12.66,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 140.1999969482422,
    "referenceClose": 160.52000427246094,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "688205.SH",
    "quoteSymbol": "688205.SS",
    "name": "德科立",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical transceiver modules",
    "change": 8.79,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 95.30000305175781,
    "referenceClose": 87.5999984741211,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication and laser products",
    "change": 13.53,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 73.25,
    "referenceClose": 64.5199966430664,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical network",
    "role": "Optical network systems and modules",
    "change": 8.65,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 29.6299991607666,
    "referenceClose": 27.270000457763672,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "module",
    "sub": "Optical device",
    "role": "Optical components and communication devices",
    "change": 12.83,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1543.5,
    "referenceClose": 1368.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "ANET",
    "quoteSymbol": "ANET",
    "name": "Arista Networks",
    "market": "US",
    "segment": "system",
    "sub": "AI switch",
    "role": "AI datacenter Ethernet switches",
    "change": 12.2,
    "tags": [
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 196.0500030517578,
    "referenceClose": 174.72999572753906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "system",
    "sub": "Switch / router",
    "role": "Enterprise and cloud networking systems",
    "change": 12.8,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 109.45999908447266,
    "referenceClose": 97.04000091552734,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "HPE",
    "quoteSymbol": "HPE",
    "name": "HPE",
    "market": "US",
    "segment": "system",
    "sub": "Server / networking",
    "role": "AI servers, networking and cloud infrastructure",
    "change": 8.09,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 46.220001220703125,
    "referenceClose": 42.7599983215332,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "DELL",
    "quoteSymbol": "DELL",
    "name": "Dell",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and enterprise infrastructure",
    "change": 12.06,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 355.1700134277344,
    "referenceClose": 316.9599914550781,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "SMCI",
    "quoteSymbol": "SMCI",
    "name": "Supermicro",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server platforms and rack-scale systems",
    "change": 3.24,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 24.530000686645508,
    "referenceClose": 23.760000228881836,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "CLS",
    "quoteSymbol": "CLS",
    "name": "Celestica",
    "market": "US",
    "segment": "system",
    "sub": "ODM / EMS",
    "role": "Cloud hardware and networking manufacturing",
    "change": 0.92,
    "tags": [
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 205.10000610351562,
    "referenceClose": 203.24000549316406,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "JBL",
    "quoteSymbol": "JBL",
    "name": "Jabil",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing for networking systems",
    "change": 4.14,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 245.67999267578125,
    "referenceClose": 235.91000366210938,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "FLEX",
    "quoteSymbol": "FLEX",
    "name": "Flex",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing and cloud hardware",
    "change": 6.03,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 73.9800033569336,
    "referenceClose": 69.7699966430664,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2345.TW",
    "quoteSymbol": "2345.TW",
    "name": "智邦",
    "market": "TW",
    "segment": "system",
    "sub": "Switch ODM",
    "role": "White-box switch and cloud networking ODM",
    "change": 1.03,
    "tags": [
      "switch",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1565.0,
    "referenceClose": 1549.001953125,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2382.TW",
    "quoteSymbol": "2382.TW",
    "name": "廣達",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and cloud infrastructure ODM",
    "change": -2.88,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 270.0,
    "referenceClose": 278.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6669.TW",
    "quoteSymbol": "6669.TW",
    "name": "緯穎",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "Cloud datacenter server ODM",
    "change": -7.19,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1550.0,
    "referenceClose": 1670.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2317.TW",
    "quoteSymbol": "2317.TW",
    "name": "鴻海",
    "market": "TW",
    "segment": "system",
    "sub": "EMS / server",
    "role": "AI server and system assembly",
    "change": 1.83,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 223.0,
    "referenceClose": 219.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2308.TW",
    "quoteSymbol": "2308.TW",
    "name": "台達電",
    "market": "TW",
    "segment": "system",
    "sub": "Power / thermal",
    "role": "Power, thermal and datacenter infrastructure",
    "change": 6.67,
    "tags": [
      "power",
      "thermal"
    ],
    "priceStatus": "ok",
    "latestClose": 1200.0,
    "referenceClose": 1125.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3706.TW",
    "quoteSymbol": "3706.TW",
    "name": "神達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and datacenter system integration",
    "change": 0.68,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 59.400001525878906,
    "referenceClose": 59.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3231.TW",
    "quoteSymbol": "3231.TW",
    "name": "緯創",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and system integration",
    "change": 1.23,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 164.0,
    "referenceClose": 162.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "2356.TW",
    "quoteSymbol": "2356.TW",
    "name": "英業達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and cloud equipment manufacturing",
    "change": -0.12,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 41.849998474121094,
    "referenceClose": 41.900001525878906,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "3380.TW",
    "quoteSymbol": "3380.TW",
    "name": "明泰",
    "market": "TW",
    "segment": "system",
    "sub": "Networking",
    "role": "Networking products and broadband equipment",
    "change": 3.52,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 27.950000762939453,
    "referenceClose": 27.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6285.TW",
    "quoteSymbol": "6285.TW",
    "name": "啟碁",
    "market": "TW",
    "segment": "system",
    "sub": "Network device",
    "role": "Wireless and networking equipment",
    "change": 2.99,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 207.0,
    "referenceClose": 201.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "system",
    "sub": "Optical systems",
    "role": "Optical communication and laser systems",
    "change": 13.53,
    "tags": [
      "system"
    ],
    "priceStatus": "ok",
    "latestClose": 73.25,
    "referenceClose": 64.5199966430664,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "system",
    "sub": "Optical network",
    "role": "Optical transmission and network equipment",
    "change": 8.65,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 29.6299991607666,
    "referenceClose": 27.270000457763672,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "000063.SZ",
    "quoteSymbol": "000063.SZ",
    "name": "中興通訊",
    "market": "CN",
    "segment": "system",
    "sub": "Telecom equipment",
    "role": "Telecom and datacenter network equipment",
    "change": -1.46,
    "tags": [
      "telecom"
    ],
    "priceStatus": "ok",
    "latestClose": 26.950000762939453,
    "referenceClose": 27.350000381469727,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6701.T",
    "quoteSymbol": "6701.T",
    "name": "NEC",
    "market": "JP",
    "segment": "system",
    "sub": "Network systems",
    "role": "Telecom, submarine and network systems",
    "change": 11.16,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 5179.0,
    "referenceClose": 4659.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  },
  {
    "ticker": "6702.T",
    "quoteSymbol": "6702.T",
    "name": "Fujitsu",
    "market": "JP",
    "segment": "system",
    "sub": "ICT systems",
    "role": "ICT infrastructure and network systems",
    "change": 9.9,
    "tags": [
      "ICT"
    ],
    "priceStatus": "ok",
    "latestClose": 3931.0,
    "referenceClose": 3577.0,
    "priceDate": "2026-12-04",
    "referenceDate": "2026-11-27"
  }
];

