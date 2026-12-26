window.HEATMAP_META = {
  "title": "光通訊 / CPO 供應鏈熱力圖",
  "subtitle": "六大環節、跨市場上市公司、同公司可重複出現在多個供應鏈位置。",
  "lastUpdated": "2026-12-26",
  "dateRange": "2026-12-16 → 2026-12-25",
  "totalTiles": 126,
  "totalCompanies": 97,
  "quoteSymbolsUpdated": 97,
  "quoteSymbolsFailed": 0,
  "priceStatusCounts": {
    "ok": 126
  },
  "topGainer": {
    "ticker": "3706.TW",
    "name": "神達",
    "change": 17.34
  },
  "topLoser": {
    "ticker": "6223.TWO",
    "name": "旺矽",
    "change": -28.97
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
    "change": 2.4,
    "tags": [
      "ASIC",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 398.3800048828125,
    "referenceClose": 389.04998779296875,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "asic",
    "sub": "GPU / Network ASIC",
    "role": "GPU, NVLink, Spectrum-X ecosystem",
    "change": 2.95,
    "tags": [
      "GPU",
      "networking"
    ],
    "priceStatus": "ok",
    "latestClose": 141.8300018310547,
    "referenceClose": 137.77000427246094,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "asic",
    "sub": "DSP / PAM4",
    "role": "Optical DSP, custom silicon, DCI chips",
    "change": -9.1,
    "tags": [
      "DSP",
      "custom silicon"
    ],
    "priceStatus": "ok",
    "latestClose": 160.61000061035156,
    "referenceClose": 176.69000244140625,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CRDO",
    "quoteSymbol": "CRDO",
    "name": "Credo",
    "market": "US",
    "segment": "asic",
    "sub": "Retimer / DSP",
    "role": "High-speed connectivity and optical DSP",
    "change": -12.12,
    "tags": [
      "DSP",
      "retimer"
    ],
    "priceStatus": "ok",
    "latestClose": 94.1500015258789,
    "referenceClose": 107.13999938964844,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "ALAB",
    "quoteSymbol": "ALAB",
    "name": "Astera Labs",
    "market": "US",
    "segment": "asic",
    "sub": "PCIe / CXL",
    "role": "AI data-center connectivity silicon",
    "change": -12.93,
    "tags": [
      "retimer",
      "CXL"
    ],
    "priceStatus": "ok",
    "latestClose": 207.0500030517578,
    "referenceClose": 237.80999755859375,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Laser drivers, TIAs, high-speed analog",
    "change": -9.48,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 245.41000366210938,
    "referenceClose": 271.1000061035156,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "SMTC",
    "quoteSymbol": "SMTC",
    "name": "Semtech",
    "market": "US",
    "segment": "asic",
    "sub": "Signal IC",
    "role": "Signal integrity and optical analog ICs",
    "change": -9.31,
    "tags": [
      "signal"
    ],
    "priceStatus": "ok",
    "latestClose": 112.11000061035156,
    "referenceClose": 123.62000274658203,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "asic",
    "sub": "Network silicon",
    "role": "Silicon One and Acacia optical stack",
    "change": 6.4,
    "tags": [
      "switch",
      "acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 133.22999572753906,
    "referenceClose": 125.22000122070312,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "asic",
    "sub": "Coherent DSP",
    "role": "WaveLogic coherent DSP and systems",
    "change": -10.26,
    "tags": [
      "coherent",
      "DSP"
    ],
    "priceStatus": "ok",
    "latestClose": 267.3500061035156,
    "referenceClose": 297.92999267578125,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "AMD",
    "quoteSymbol": "AMD",
    "name": "AMD",
    "market": "US",
    "segment": "asic",
    "sub": "AI accelerator",
    "role": "AI accelerators and adaptive compute",
    "change": -5.14,
    "tags": [
      "accelerator"
    ],
    "priceStatus": "ok",
    "latestClose": 481.1000061035156,
    "referenceClose": 507.17999267578125,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "asic",
    "sub": "Foundry / I/O",
    "role": "Foundry, Ethernet, historical silicon photonics",
    "change": -2.59,
    "tags": [
      "foundry",
      "ethernet"
    ],
    "priceStatus": "ok",
    "latestClose": 57.06999969482422,
    "referenceClose": 58.59000015258789,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "QCOM",
    "quoteSymbol": "QCOM",
    "name": "Qualcomm",
    "market": "US",
    "segment": "asic",
    "sub": "Connectivity IC",
    "role": "High-speed connectivity and edge AI silicon",
    "change": -1.87,
    "tags": [
      "connectivity"
    ],
    "priceStatus": "ok",
    "latestClose": 164.86000061035156,
    "referenceClose": 168.00999450683594,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3661.TW",
    "quoteSymbol": "3661.TW",
    "name": "世芯-KY",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "Advanced-node custom ASIC design service",
    "change": -7.92,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 4125.0,
    "referenceClose": 4480.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3443.TW",
    "quoteSymbol": "3443.TW",
    "name": "創意",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "GUC ASIC design and implementation",
    "change": -6.53,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 6445.0,
    "referenceClose": 6895.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2454.TW",
    "quoteSymbol": "2454.TW",
    "name": "聯發科",
    "market": "TW",
    "segment": "asic",
    "sub": "Connectivity SoC",
    "role": "Networking, SerDes and edge AI chip exposure",
    "change": -2.63,
    "tags": [
      "SoC"
    ],
    "priceStatus": "ok",
    "latestClose": 3515.0,
    "referenceClose": 3610.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "5274.TWO",
    "quoteSymbol": "5274.TWO",
    "name": "信驊",
    "market": "TW",
    "segment": "asic",
    "sub": "BMC",
    "role": "Server management silicon",
    "change": -24.76,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 9650.0,
    "referenceClose": 12825.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "688536.SH",
    "quoteSymbol": "688536.SS",
    "name": "思瑞浦",
    "market": "CN",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Analog and signal-chain ICs",
    "change": -16.0,
    "tags": [
      "analog"
    ],
    "priceStatus": "ok",
    "latestClose": 189.0,
    "referenceClose": 225.00999450683594,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "asic",
    "sub": "Laser driver link",
    "role": "Optical chip supplier with upstream exposure",
    "change": -17.94,
    "tags": [
      "optical chip"
    ],
    "priceStatus": "ok",
    "latestClose": 654.0,
    "referenceClose": 796.97998046875,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "2330.TW",
    "quoteSymbol": "2330.TW",
    "name": "台積電",
    "market": "TW",
    "segment": "sipic",
    "sub": "Foundry",
    "role": "Advanced-node and packaging platform for CPO ecosystem",
    "change": 1.44,
    "tags": [
      "foundry",
      "CoWoS"
    ],
    "priceStatus": "ok",
    "latestClose": 2120.0,
    "referenceClose": 2090.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "sipic",
    "sub": "Co-packaged optics",
    "role": "CPO roadmap and switch silicon integration",
    "change": 2.4,
    "tags": [
      "CPO",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 398.3800048828125,
    "referenceClose": 389.04998779296875,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical I/O ecosystem",
    "role": "AI cluster architecture drives optical I/O demand",
    "change": 2.95,
    "tags": [
      "AI",
      "optical I/O"
    ],
    "priceStatus": "ok",
    "latestClose": 141.8300018310547,
    "referenceClose": 137.77000427246094,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical platform",
    "role": "DSP plus silicon photonics partnership ecosystem",
    "change": -9.1,
    "tags": [
      "DSP",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 160.61000061035156,
    "referenceClose": 176.69000244140625,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "sipic",
    "sub": "Silicon photonics",
    "role": "Integrated silicon photonics and foundry capabilities",
    "change": -2.59,
    "tags": [
      "SiPh",
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 57.06999969482422,
    "referenceClose": 58.59000015258789,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Lasers, transceivers and optical engine building blocks",
    "change": -10.43,
    "tags": [
      "laser",
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 257.3999938964844,
    "referenceClose": 287.3699951171875,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Datacom lasers and optical components",
    "change": -9.59,
    "tags": [
      "laser",
      "datacom"
    ],
    "priceStatus": "ok",
    "latestClose": 632.3300170898438,
    "referenceClose": 699.4199829101562,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "STM",
    "quoteSymbol": "STM",
    "name": "STMicro",
    "market": "EU",
    "segment": "sipic",
    "sub": "Photonics platform",
    "role": "Photonics and advanced semiconductor platform exposure",
    "change": -3.55,
    "tags": [
      "photonics"
    ],
    "priceStatus": "ok",
    "latestClose": 44.83000183105469,
    "referenceClose": 46.47999954223633,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "GFS",
    "quoteSymbol": "GFS",
    "name": "GlobalFoundries",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Silicon photonics and specialty process platform",
    "change": -6.64,
    "tags": [
      "foundry",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 37.65999984741211,
    "referenceClose": 40.34000015258789,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "TSEM",
    "quoteSymbol": "TSEM",
    "name": "Tower Semiconductor",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Analog, photonics and specialty manufacturing",
    "change": -11.72,
    "tags": [
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 133.07000732421875,
    "referenceClose": 150.72999572753906,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "sipic",
    "sub": "Optical systems",
    "role": "Photonic service engines and coherent optics",
    "change": 1.6,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 8.279999732971191,
    "referenceClose": 8.149999618530273,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "sipic",
    "sub": "Acacia optics",
    "role": "Coherent modules and optical interconnect roadmap",
    "change": 6.4,
    "tags": [
      "Acacia",
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 133.22999572753906,
    "referenceClose": 125.22000122070312,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "sipic",
    "sub": "Coherent optics",
    "role": "Coherent optical engine and network platforms",
    "change": -10.26,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 267.3500061035156,
    "referenceClose": 297.92999267578125,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "POET",
    "quoteSymbol": "POET",
    "name": "POET Technologies",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical interposer",
    "role": "Optical interposer platform for transceivers",
    "change": -8.53,
    "tags": [
      "interposer"
    ],
    "priceStatus": "ok",
    "latestClose": 3.859999895095825,
    "referenceClose": 4.21999979019165,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "LWLG",
    "quoteSymbol": "LWLG",
    "name": "Lightwave Logic",
    "market": "US",
    "segment": "sipic",
    "sub": "EO polymer",
    "role": "Electro-optic polymer material platform",
    "change": -3.49,
    "tags": [
      "material"
    ],
    "priceStatus": "ok",
    "latestClose": 3.0399999618530273,
    "referenceClose": 3.1500000953674316,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "4966.TWO",
    "quoteSymbol": "4966.TWO",
    "name": "譜瑞-KY",
    "market": "TW",
    "segment": "sipic",
    "sub": "High-speed interface",
    "role": "High-speed interface ICs and data transmission",
    "change": 4.45,
    "tags": [
      "interface"
    ],
    "priceStatus": "ok",
    "latestClose": 387.0,
    "referenceClose": 370.5,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6789.TW",
    "quoteSymbol": "6789.TW",
    "name": "采鈺",
    "market": "TW",
    "segment": "sipic",
    "sub": "Optical process",
    "role": "Optical semiconductor process and sensor platform",
    "change": -6.13,
    "tags": [
      "process"
    ],
    "priceStatus": "ok",
    "latestClose": 291.0,
    "referenceClose": 310.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "688313.SH",
    "quoteSymbol": "688313.SS",
    "name": "仕佳光子",
    "market": "CN",
    "segment": "sipic",
    "sub": "PLC / optical chip",
    "role": "PLC splitter, AWG and optical chip supplier",
    "change": -19.33,
    "tags": [
      "PLC",
      "chip"
    ],
    "priceStatus": "ok",
    "latestClose": 75.83000183105469,
    "referenceClose": 94.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "laser",
    "sub": "Laser / InP",
    "role": "InP lasers, VCSELs, coherent and datacom components",
    "change": -10.43,
    "tags": [
      "InP",
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 257.3999938964844,
    "referenceClose": 287.3699951171875,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "laser",
    "sub": "Datacom laser",
    "role": "EML, DFB and high-speed datacom laser supply",
    "change": -9.59,
    "tags": [
      "EML",
      "DFB"
    ],
    "priceStatus": "ok",
    "latestClose": 632.3300170898438,
    "referenceClose": 699.4199829101562,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "laser",
    "sub": "Laser driver / TIA",
    "role": "Laser drivers, TIAs and analog front-end",
    "change": -9.48,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 245.41000366210938,
    "referenceClose": 271.1000061035156,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "IPGP",
    "quoteSymbol": "IPGP",
    "name": "IPG Photonics",
    "market": "US",
    "segment": "laser",
    "sub": "Fiber laser",
    "role": "Laser technology and optical components",
    "change": -5.27,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 65.4000015258789,
    "referenceClose": 69.04000091552734,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "AXTI",
    "quoteSymbol": "AXTI",
    "name": "AXT",
    "market": "US",
    "segment": "laser",
    "sub": "Substrate",
    "role": "Compound semiconductor substrates",
    "change": -8.69,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 35.209999084472656,
    "referenceClose": 38.560001373291016,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "IQE.L",
    "quoteSymbol": "IQE.L",
    "name": "IQE",
    "market": "EU",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "Compound semiconductor epitaxy wafers",
    "change": 12.52,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 31.899999618530273,
    "referenceClose": 28.350000381469727,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Compound semiconductor and optical components",
    "change": 0.62,
    "tags": [
      "InP",
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1529.5,
    "referenceClose": 1520.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "6503.T",
    "quoteSymbol": "6503.T",
    "name": "三菱電機",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Optical devices, lasers and industrial electronics",
    "change": 4.33,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 5199.0,
    "referenceClose": 4983.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "6965.T",
    "quoteSymbol": "6965.T",
    "name": "浜松光子",
    "market": "JP",
    "segment": "laser",
    "sub": "Photonics",
    "role": "Photodetectors, optoelectronics and photonics devices",
    "change": -2.31,
    "tags": [
      "detector"
    ],
    "priceStatus": "ok",
    "latestClose": 2222.0,
    "referenceClose": 2274.5,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "AMS.SW",
    "quoteSymbol": "AMS.SW",
    "name": "ams OSRAM",
    "market": "EU",
    "segment": "laser",
    "sub": "Emitter",
    "role": "Emitters, sensors and photonics devices",
    "change": 7.91,
    "tags": [
      "emitter"
    ],
    "priceStatus": "ok",
    "latestClose": 18.010000228881836,
    "referenceClose": 16.690000534057617,
    "priceDate": "2026-12-23",
    "referenceDate": "2026-12-16"
  },
  {
    "ticker": "3105.TWO",
    "quoteSymbol": "3105.TWO",
    "name": "穩懋",
    "market": "TW",
    "segment": "laser",
    "sub": "GaAs foundry",
    "role": "GaAs foundry with photonics-adjacent capabilities",
    "change": -8.21,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 537.0,
    "referenceClose": 585.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3081.TWO",
    "quoteSymbol": "3081.TWO",
    "name": "聯亞",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "III-V epitaxy wafers for optical communications",
    "change": -17.63,
    "tags": [
      "epi",
      "III-V"
    ],
    "priceStatus": "ok",
    "latestClose": 1285.0,
    "referenceClose": 1560.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2455.TW",
    "quoteSymbol": "2455.TW",
    "name": "全新",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "GaAs/InP epitaxy and compound semiconductor materials",
    "change": -13.99,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 267.5,
    "referenceClose": 311.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "8086.TWO",
    "quoteSymbol": "8086.TWO",
    "name": "宏捷科",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "GaAs foundry and compound semiconductor devices",
    "change": 0.24,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 84.30000305175781,
    "referenceClose": 84.0999984741211,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "4991.TWO",
    "quoteSymbol": "4991.TWO",
    "name": "環宇-KY",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "Compound semiconductor and optical device exposure",
    "change": -13.43,
    "tags": [
      "compound"
    ],
    "priceStatus": "ok",
    "latestClose": 209.5,
    "referenceClose": 242.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "laser",
    "sub": "Optical component",
    "role": "Optical communication components and modules",
    "change": 1.7,
    "tags": [
      "optical"
    ],
    "priceStatus": "ok",
    "latestClose": 269.0,
    "referenceClose": 264.5,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser chip",
    "role": "Optical communication laser chips",
    "change": -17.94,
    "tags": [
      "laser chip"
    ],
    "priceStatus": "ok",
    "latestClose": 654.0,
    "referenceClose": 796.97998046875,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser / module",
    "role": "Laser equipment and optical communication products",
    "change": -12.92,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 58.439998626708984,
    "referenceClose": 67.11000061035156,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "APH",
    "quoteSymbol": "APH",
    "name": "Amphenol",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "High-speed interconnect and optical connector ecosystem",
    "change": 1.38,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 78.47000122070312,
    "referenceClose": 77.4000015258789,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "GLW",
    "quoteSymbol": "GLW",
    "name": "Corning",
    "market": "US",
    "segment": "component",
    "sub": "Fiber / glass",
    "role": "Optical fiber, glass and datacenter cabling",
    "change": -4.36,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 107.11000061035156,
    "referenceClose": 111.98999786376953,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "TEL",
    "quoteSymbol": "TEL",
    "name": "TE Connectivity",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "Connectors, cable assemblies and sensors",
    "change": 5.21,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 220.36000061035156,
    "referenceClose": 209.4499969482422,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers, modulators and optical subassemblies",
    "change": -10.43,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 257.3999938964844,
    "referenceClose": 287.3699951171875,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers and optical communication components",
    "change": -9.59,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 632.3300170898438,
    "referenceClose": 699.4199829101562,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "component",
    "sub": "Manufacturing",
    "role": "Precision optical manufacturing and assembly",
    "change": -11.33,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 348.4700012207031,
    "referenceClose": 393.010009765625,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3711.TW",
    "quoteSymbol": "3711.TW",
    "name": "日月光投控",
    "market": "TW",
    "segment": "component",
    "sub": "Advanced packaging",
    "role": "Semiconductor packaging and system-in-package",
    "change": -4.87,
    "tags": [
      "packaging"
    ],
    "priceStatus": "ok",
    "latestClose": 508.0,
    "referenceClose": 534.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2449.TW",
    "quoteSymbol": "2449.TW",
    "name": "京元電",
    "market": "TW",
    "segment": "component",
    "sub": "Test",
    "role": "IC testing services for high-speed chips",
    "change": -5.81,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 162.0,
    "referenceClose": 172.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6515.TW",
    "quoteSymbol": "6515.TW",
    "name": "穎崴",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card / socket",
    "role": "High-speed test interface and sockets",
    "change": -20.96,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 2640.0,
    "referenceClose": 3340.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6223.TWO",
    "quoteSymbol": "6223.TWO",
    "name": "旺矽",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card",
    "role": "Probe cards and testing interface",
    "change": -28.97,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 2955.0,
    "referenceClose": 4160.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3037.TW",
    "quoteSymbol": "3037.TW",
    "name": "欣興",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and advanced PCB",
    "change": -14.48,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 561.0,
    "referenceClose": 656.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3189.TW",
    "quoteSymbol": "3189.TW",
    "name": "景碩",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate supplier",
    "change": -19.93,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 357.5,
    "referenceClose": 446.5,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "8046.TW",
    "quoteSymbol": "8046.TW",
    "name": "南電",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and PCB",
    "change": -14.75,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 459.5,
    "referenceClose": 539.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2383.TW",
    "quoteSymbol": "2383.TW",
    "name": "台光電",
    "market": "TW",
    "segment": "component",
    "sub": "Copper clad laminate",
    "role": "High-speed CCL for AI servers and switches",
    "change": -18.95,
    "tags": [
      "CCL"
    ],
    "priceStatus": "ok",
    "latestClose": 3250.0,
    "referenceClose": 4010.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "component",
    "sub": "Connector / RF",
    "role": "Connectors and optical communication components",
    "change": -6.39,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 893.0,
    "referenceClose": 954.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3363.TWO",
    "quoteSymbol": "3363.TWO",
    "name": "上詮",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber optic components and passive devices",
    "change": -8.79,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 218.0,
    "referenceClose": 239.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "component",
    "sub": "Optical subassembly",
    "role": "Optical communication subassemblies and packaging",
    "change": -6.93,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 248.5,
    "referenceClose": 267.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6451.TW",
    "quoteSymbol": "6451.TW",
    "name": "訊芯-KY",
    "market": "TW",
    "segment": "component",
    "sub": "SiP / optical packaging",
    "role": "System-in-package and optical communication assembly",
    "change": -13.54,
    "tags": [
      "SiP"
    ],
    "priceStatus": "ok",
    "latestClose": 182.0,
    "referenceClose": 210.5,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber arrays, splitters and optical passive components",
    "change": -4.39,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 337.5,
    "referenceClose": 353.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical communication component supplier",
    "change": -1.28,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 61.599998474121094,
    "referenceClose": 62.400001525878906,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive components and precision parts",
    "change": -17.05,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 125.25,
    "referenceClose": 151.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "300548.SZ",
    "quoteSymbol": "300548.SZ",
    "name": "博創科技",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive and active components",
    "change": -24.3,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 93.70999908447266,
    "referenceClose": 123.79000091552734,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "601869.SH",
    "quoteSymbol": "601869.SS",
    "name": "長飛光纖",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber",
    "role": "Optical fiber and cable",
    "change": -16.11,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 208.88999938964844,
    "referenceClose": 249.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "600487.SH",
    "quoteSymbol": "600487.SS",
    "name": "亨通光電",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber cable and optical network products",
    "change": -12.98,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 33.38999938964844,
    "referenceClose": 38.369998931884766,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "5801.T",
    "quoteSymbol": "5801.T",
    "name": "古河電工",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Optical fiber, cable and network materials",
    "change": -7.46,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1973.0,
    "referenceClose": 2132.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "5803.T",
    "quoteSymbol": "5803.T",
    "name": "藤倉",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber, cable and optical interconnect products",
    "change": -2.9,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2345.0,
    "referenceClose": 2415.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "4062.T",
    "quoteSymbol": "4062.T",
    "name": "Ibiden",
    "market": "JP",
    "segment": "component",
    "sub": "Substrate",
    "role": "Advanced IC substrates",
    "change": -8.76,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 5499.0,
    "referenceClose": 6027.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom and telecom optical transceivers",
    "change": -10.43,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 257.3999938964844,
    "referenceClose": 287.3699951171875,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "module",
    "sub": "Laser / module",
    "role": "Laser engines and optical module supply",
    "change": -9.59,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 632.3300170898438,
    "referenceClose": 699.4199829101562,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "module",
    "sub": "Optical manufacturing",
    "role": "Optical module contract manufacturing",
    "change": -11.33,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 348.4700012207031,
    "referenceClose": 393.010009765625,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "module",
    "sub": "Coherent module",
    "role": "Coherent optical modules and transport platforms",
    "change": -10.26,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 267.3500061035156,
    "referenceClose": 297.92999267578125,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "module",
    "sub": "Acacia module",
    "role": "Acacia coherent optics and pluggable modules",
    "change": 6.4,
    "tags": [
      "Acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 133.22999572753906,
    "referenceClose": 125.22000122070312,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "module",
    "sub": "Optical module",
    "role": "Coherent optics and network system modules",
    "change": 1.6,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 8.279999732971191,
    "referenceClose": 8.149999618530273,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical communication modules and components",
    "change": 1.7,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 269.0,
    "referenceClose": 264.5,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "4977.TW",
    "quoteSymbol": "4977.TW",
    "name": "眾達-KY",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical transceiver supplier",
    "change": -0.39,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 127.5,
    "referenceClose": 128.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver component",
    "role": "Optical communication and connector products",
    "change": -6.39,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 893.0,
    "referenceClose": 954.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "module",
    "sub": "OSA",
    "role": "Optical subassemblies for transceivers",
    "change": -6.93,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 248.5,
    "referenceClose": 267.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "module",
    "sub": "Passive optical",
    "role": "Fiber components used in modules",
    "change": -4.39,
    "tags": [
      "passive"
    ],
    "priceStatus": "ok",
    "latestClose": 337.5,
    "referenceClose": 353.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module exposure",
    "change": -1.28,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 61.599998474121094,
    "referenceClose": 62.400001525878906,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "4908.TWO",
    "quoteSymbol": "4908.TWO",
    "name": "前鼎",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module and equipment",
    "change": -11.19,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 119.0,
    "referenceClose": 134.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "300308.SZ",
    "quoteSymbol": "300308.SZ",
    "name": "中際旭創",
    "market": "CN",
    "segment": "module",
    "sub": "800G / 1.6T",
    "role": "High-speed optical transceiver leader",
    "change": -19.97,
    "tags": [
      "800G",
      "1.6T"
    ],
    "priceStatus": "ok",
    "latestClose": 361.739990234375,
    "referenceClose": 452.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "300502.SZ",
    "quoteSymbol": "300502.SZ",
    "name": "新易盛",
    "market": "CN",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom optical transceivers",
    "change": -20.83,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 156.36000061035156,
    "referenceClose": 197.49000549316406,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "002281.SZ",
    "quoteSymbol": "002281.SZ",
    "name": "光迅科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical devices and modules",
    "change": -15.22,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 86.62999725341797,
    "referenceClose": 102.18000030517578,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "603083.SH",
    "quoteSymbol": "603083.SS",
    "name": "劍橋科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical modules and broadband equipment",
    "change": -21.48,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 78.97000122070312,
    "referenceClose": 100.56999969482422,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical engine parts",
    "role": "High-speed module precision components",
    "change": -17.05,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 125.25,
    "referenceClose": 151.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "688205.SH",
    "quoteSymbol": "688205.SS",
    "name": "德科立",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical transceiver modules",
    "change": -23.19,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 65.58999633789062,
    "referenceClose": 85.38999938964844,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication and laser products",
    "change": -12.92,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 58.439998626708984,
    "referenceClose": 67.11000061035156,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical network",
    "role": "Optical network systems and modules",
    "change": -11.7,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 25.059999465942383,
    "referenceClose": 28.3799991607666,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "module",
    "sub": "Optical device",
    "role": "Optical components and communication devices",
    "change": 0.62,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1529.5,
    "referenceClose": 1520.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "ANET",
    "quoteSymbol": "ANET",
    "name": "Arista Networks",
    "market": "US",
    "segment": "system",
    "sub": "AI switch",
    "role": "AI datacenter Ethernet switches",
    "change": 6.77,
    "tags": [
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 234.5399932861328,
    "referenceClose": 219.6699981689453,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "system",
    "sub": "Switch / router",
    "role": "Enterprise and cloud networking systems",
    "change": 6.4,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 133.22999572753906,
    "referenceClose": 125.22000122070312,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "HPE",
    "quoteSymbol": "HPE",
    "name": "HPE",
    "market": "US",
    "segment": "system",
    "sub": "Server / networking",
    "role": "AI servers, networking and cloud infrastructure",
    "change": 8.0,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 50.91999816894531,
    "referenceClose": 47.150001525878906,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "DELL",
    "quoteSymbol": "DELL",
    "name": "Dell",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and enterprise infrastructure",
    "change": 5.7,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 369.7099914550781,
    "referenceClose": 349.760009765625,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "SMCI",
    "quoteSymbol": "SMCI",
    "name": "Supermicro",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server platforms and rack-scale systems",
    "change": 8.8,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 27.68000030517578,
    "referenceClose": 25.440000534057617,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "CLS",
    "quoteSymbol": "CLS",
    "name": "Celestica",
    "market": "US",
    "segment": "system",
    "sub": "ODM / EMS",
    "role": "Cloud hardware and networking manufacturing",
    "change": -4.33,
    "tags": [
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 228.99000549316406,
    "referenceClose": 239.36000061035156,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "JBL",
    "quoteSymbol": "JBL",
    "name": "Jabil",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing for networking systems",
    "change": -2.29,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 300.94000244140625,
    "referenceClose": 308.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "FLEX",
    "quoteSymbol": "FLEX",
    "name": "Flex",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing and cloud hardware",
    "change": -2.17,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 85.30999755859375,
    "referenceClose": 87.19999694824219,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2345.TW",
    "quoteSymbol": "2345.TW",
    "name": "智邦",
    "market": "TW",
    "segment": "system",
    "sub": "Switch ODM",
    "role": "White-box switch and cloud networking ODM",
    "change": -13.11,
    "tags": [
      "switch",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1590.0,
    "referenceClose": 1830.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2382.TW",
    "quoteSymbol": "2382.TW",
    "name": "廣達",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and cloud infrastructure ODM",
    "change": 9.43,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 296.0,
    "referenceClose": 270.5,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6669.TW",
    "quoteSymbol": "6669.TW",
    "name": "緯穎",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "Cloud datacenter server ODM",
    "change": 7.03,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1675.0,
    "referenceClose": 1565.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2317.TW",
    "quoteSymbol": "2317.TW",
    "name": "鴻海",
    "market": "TW",
    "segment": "system",
    "sub": "EMS / server",
    "role": "AI server and system assembly",
    "change": 4.17,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 225.0,
    "referenceClose": 216.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2308.TW",
    "quoteSymbol": "2308.TW",
    "name": "台達電",
    "market": "TW",
    "segment": "system",
    "sub": "Power / thermal",
    "role": "Power, thermal and datacenter infrastructure",
    "change": 0.0,
    "tags": [
      "power",
      "thermal"
    ],
    "priceStatus": "ok",
    "latestClose": 1035.0,
    "referenceClose": 1035.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3706.TW",
    "quoteSymbol": "3706.TW",
    "name": "神達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and datacenter system integration",
    "change": 17.34,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 75.0999984741211,
    "referenceClose": 64.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3231.TW",
    "quoteSymbol": "3231.TW",
    "name": "緯創",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and system integration",
    "change": 2.08,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 147.0,
    "referenceClose": 144.0,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "2356.TW",
    "quoteSymbol": "2356.TW",
    "name": "英業達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and cloud equipment manufacturing",
    "change": -0.74,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 40.0,
    "referenceClose": 40.29999923706055,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "3380.TW",
    "quoteSymbol": "3380.TW",
    "name": "明泰",
    "market": "TW",
    "segment": "system",
    "sub": "Networking",
    "role": "Networking products and broadband equipment",
    "change": 11.11,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 31.0,
    "referenceClose": 27.899999618530273,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "6285.TW",
    "quoteSymbol": "6285.TW",
    "name": "啟碁",
    "market": "TW",
    "segment": "system",
    "sub": "Network device",
    "role": "Wireless and networking equipment",
    "change": 9.0,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 278.5,
    "referenceClose": 255.5,
    "priceDate": "2026-12-24",
    "referenceDate": "2026-12-17"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "system",
    "sub": "Optical systems",
    "role": "Optical communication and laser systems",
    "change": -12.92,
    "tags": [
      "system"
    ],
    "priceStatus": "ok",
    "latestClose": 58.439998626708984,
    "referenceClose": 67.11000061035156,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "system",
    "sub": "Optical network",
    "role": "Optical transmission and network equipment",
    "change": -11.7,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 25.059999465942383,
    "referenceClose": 28.3799991607666,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "000063.SZ",
    "quoteSymbol": "000063.SZ",
    "name": "中興通訊",
    "market": "CN",
    "segment": "system",
    "sub": "Telecom equipment",
    "role": "Telecom and datacenter network equipment",
    "change": -2.75,
    "tags": [
      "telecom"
    ],
    "priceStatus": "ok",
    "latestClose": 26.90999984741211,
    "referenceClose": 27.670000076293945,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "6701.T",
    "quoteSymbol": "6701.T",
    "name": "NEC",
    "market": "JP",
    "segment": "system",
    "sub": "Network systems",
    "role": "Telecom, submarine and network systems",
    "change": 10.43,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 5951.0,
    "referenceClose": 5389.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  },
  {
    "ticker": "6702.T",
    "quoteSymbol": "6702.T",
    "name": "Fujitsu",
    "market": "JP",
    "segment": "system",
    "sub": "ICT systems",
    "role": "ICT infrastructure and network systems",
    "change": 8.17,
    "tags": [
      "ICT"
    ],
    "priceStatus": "ok",
    "latestClose": 4195.0,
    "referenceClose": 3878.0,
    "priceDate": "2026-12-25",
    "referenceDate": "2026-12-18"
  }
];

