window.HEATMAP_META = {
  "title": "光通訊 / CPO 供應鏈熱力圖",
  "subtitle": "六大環節、跨市場上市公司、同公司可重複出現在多個供應鏈位置。",
  "lastUpdated": "2026-11-28",
  "dateRange": "2026-11-20 → 2026-11-27",
  "totalTiles": 126,
  "totalCompanies": 97,
  "quoteSymbolsUpdated": 97,
  "quoteSymbolsFailed": 0,
  "priceStatusCounts": {
    "ok": 126
  },
  "topGainer": {
    "ticker": "300394.SZ",
    "name": "天孚通信",
    "change": 57.1
  },
  "topLoser": {
    "ticker": "4977.TW",
    "name": "眾達-KY",
    "change": -18.12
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
    "change": 2.6,
    "tags": [
      "ASIC",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 312.3399963378906,
    "referenceClose": 304.4100036621094,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "asic",
    "sub": "GPU / Network ASIC",
    "role": "GPU, NVLink, Spectrum-X ecosystem",
    "change": 19.88,
    "tags": [
      "GPU",
      "networking"
    ],
    "priceStatus": "ok",
    "latestClose": 150.49000549316406,
    "referenceClose": 125.52999877929688,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "asic",
    "sub": "DSP / PAM4",
    "role": "Optical DSP, custom silicon, DCI chips",
    "change": 14.93,
    "tags": [
      "DSP",
      "custom silicon"
    ],
    "priceStatus": "ok",
    "latestClose": 140.5399932861328,
    "referenceClose": 122.27999877929688,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CRDO",
    "quoteSymbol": "CRDO",
    "name": "Credo",
    "market": "US",
    "segment": "asic",
    "sub": "Retimer / DSP",
    "role": "High-speed connectivity and optical DSP",
    "change": 15.73,
    "tags": [
      "DSP",
      "retimer"
    ],
    "priceStatus": "ok",
    "latestClose": 115.56999969482422,
    "referenceClose": 99.86000061035156,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "ALAB",
    "quoteSymbol": "ALAB",
    "name": "Astera Labs",
    "market": "US",
    "segment": "asic",
    "sub": "PCIe / CXL",
    "role": "AI data-center connectivity silicon",
    "change": 14.69,
    "tags": [
      "retimer",
      "CXL"
    ],
    "priceStatus": "ok",
    "latestClose": 206.83999633789062,
    "referenceClose": 180.35000610351562,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Laser drivers, TIAs, high-speed analog",
    "change": 7.51,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 209.5500030517578,
    "referenceClose": 194.91000366210938,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "SMTC",
    "quoteSymbol": "SMTC",
    "name": "Semtech",
    "market": "US",
    "segment": "asic",
    "sub": "Signal IC",
    "role": "Signal integrity and optical analog ICs",
    "change": 11.1,
    "tags": [
      "signal"
    ],
    "priceStatus": "ok",
    "latestClose": 97.36000061035156,
    "referenceClose": 87.62999725341797,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "asic",
    "sub": "Network silicon",
    "role": "Silicon One and Acacia optical stack",
    "change": 7.06,
    "tags": [
      "switch",
      "acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 97.04000091552734,
    "referenceClose": 90.63999938964844,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "asic",
    "sub": "Coherent DSP",
    "role": "WaveLogic coherent DSP and systems",
    "change": 9.48,
    "tags": [
      "coherent",
      "DSP"
    ],
    "priceStatus": "ok",
    "latestClose": 256.5799865722656,
    "referenceClose": 234.3699951171875,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "AMD",
    "quoteSymbol": "AMD",
    "name": "AMD",
    "market": "US",
    "segment": "asic",
    "sub": "AI accelerator",
    "role": "AI accelerators and adaptive compute",
    "change": 0.04,
    "tags": [
      "accelerator"
    ],
    "priceStatus": "ok",
    "latestClose": 424.5400085449219,
    "referenceClose": 424.3900146484375,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "asic",
    "sub": "Foundry / I/O",
    "role": "Foundry, Ethernet, historical silicon photonics",
    "change": 11.93,
    "tags": [
      "foundry",
      "ethernet"
    ],
    "priceStatus": "ok",
    "latestClose": 57.400001525878906,
    "referenceClose": 51.279998779296875,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "QCOM",
    "quoteSymbol": "QCOM",
    "name": "Qualcomm",
    "market": "US",
    "segment": "asic",
    "sub": "Connectivity IC",
    "role": "High-speed connectivity and edge AI silicon",
    "change": 19.56,
    "tags": [
      "connectivity"
    ],
    "priceStatus": "ok",
    "latestClose": 179.27000427246094,
    "referenceClose": 149.94000244140625,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3661.TW",
    "quoteSymbol": "3661.TW",
    "name": "世芯-KY",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "Advanced-node custom ASIC design service",
    "change": 10.96,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 3595.0,
    "referenceClose": 3240.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3443.TW",
    "quoteSymbol": "3443.TW",
    "name": "創意",
    "market": "TW",
    "segment": "asic",
    "sub": "ASIC design",
    "role": "GUC ASIC design and implementation",
    "change": -5.74,
    "tags": [
      "ASIC",
      "design"
    ],
    "priceStatus": "ok",
    "latestClose": 5090.0,
    "referenceClose": 5400.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2454.TW",
    "quoteSymbol": "2454.TW",
    "name": "聯發科",
    "market": "TW",
    "segment": "asic",
    "sub": "Connectivity SoC",
    "role": "Networking, SerDes and edge AI chip exposure",
    "change": 9.85,
    "tags": [
      "SoC"
    ],
    "priceStatus": "ok",
    "latestClose": 3680.0,
    "referenceClose": 3350.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "5274.TWO",
    "quoteSymbol": "5274.TWO",
    "name": "信驊",
    "market": "TW",
    "segment": "asic",
    "sub": "BMC",
    "role": "Server management silicon",
    "change": 22.14,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 9600.0,
    "referenceClose": 7860.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "688536.SH",
    "quoteSymbol": "688536.SS",
    "name": "思瑞浦",
    "market": "CN",
    "segment": "asic",
    "sub": "Analog IC",
    "role": "Analog and signal-chain ICs",
    "change": 16.25,
    "tags": [
      "analog"
    ],
    "priceStatus": "ok",
    "latestClose": 237.14999389648438,
    "referenceClose": 204.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "asic",
    "sub": "Laser driver link",
    "role": "Optical chip supplier with upstream exposure",
    "change": 20.62,
    "tags": [
      "optical chip"
    ],
    "priceStatus": "ok",
    "latestClose": 704.4000244140625,
    "referenceClose": 584.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2330.TW",
    "quoteSymbol": "2330.TW",
    "name": "台積電",
    "market": "TW",
    "segment": "sipic",
    "sub": "Foundry",
    "role": "Advanced-node and packaging platform for CPO ecosystem",
    "change": 9.0,
    "tags": [
      "foundry",
      "CoWoS"
    ],
    "priceStatus": "ok",
    "latestClose": 2180.0,
    "referenceClose": 2000.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "AVGO",
    "quoteSymbol": "AVGO",
    "name": "Broadcom",
    "market": "US",
    "segment": "sipic",
    "sub": "Co-packaged optics",
    "role": "CPO roadmap and switch silicon integration",
    "change": 2.6,
    "tags": [
      "CPO",
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 312.3399963378906,
    "referenceClose": 304.4100036621094,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "NVDA",
    "quoteSymbol": "NVDA",
    "name": "NVIDIA",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical I/O ecosystem",
    "role": "AI cluster architecture drives optical I/O demand",
    "change": 19.88,
    "tags": [
      "AI",
      "optical I/O"
    ],
    "priceStatus": "ok",
    "latestClose": 150.49000549316406,
    "referenceClose": 125.52999877929688,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "MRVL",
    "quoteSymbol": "MRVL",
    "name": "Marvell",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical platform",
    "role": "DSP plus silicon photonics partnership ecosystem",
    "change": 14.93,
    "tags": [
      "DSP",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 140.5399932861328,
    "referenceClose": 122.27999877929688,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "INTC",
    "quoteSymbol": "INTC",
    "name": "Intel",
    "market": "US",
    "segment": "sipic",
    "sub": "Silicon photonics",
    "role": "Integrated silicon photonics and foundry capabilities",
    "change": 11.93,
    "tags": [
      "SiPh",
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 57.400001525878906,
    "referenceClose": 51.279998779296875,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Lasers, transceivers and optical engine building blocks",
    "change": 19.53,
    "tags": [
      "laser",
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 223.7899932861328,
    "referenceClose": 187.22000122070312,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical engine",
    "role": "Datacom lasers and optical components",
    "change": 11.74,
    "tags": [
      "laser",
      "datacom"
    ],
    "priceStatus": "ok",
    "latestClose": 514.6300048828125,
    "referenceClose": 460.5400085449219,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "STM",
    "quoteSymbol": "STM",
    "name": "STMicro",
    "market": "EU",
    "segment": "sipic",
    "sub": "Photonics platform",
    "role": "Photonics and advanced semiconductor platform exposure",
    "change": 4.86,
    "tags": [
      "photonics"
    ],
    "priceStatus": "ok",
    "latestClose": 41.0099983215332,
    "referenceClose": 39.11000061035156,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "GFS",
    "quoteSymbol": "GFS",
    "name": "GlobalFoundries",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Silicon photonics and specialty process platform",
    "change": 6.05,
    "tags": [
      "foundry",
      "SiPh"
    ],
    "priceStatus": "ok",
    "latestClose": 37.709999084472656,
    "referenceClose": 35.560001373291016,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "TSEM",
    "quoteSymbol": "TSEM",
    "name": "Tower Semiconductor",
    "market": "US",
    "segment": "sipic",
    "sub": "Specialty foundry",
    "role": "Analog, photonics and specialty manufacturing",
    "change": 12.4,
    "tags": [
      "foundry"
    ],
    "priceStatus": "ok",
    "latestClose": 129.88999938964844,
    "referenceClose": 115.55999755859375,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "sipic",
    "sub": "Optical systems",
    "role": "Photonic service engines and coherent optics",
    "change": 10.17,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 7.579999923706055,
    "referenceClose": 6.880000114440918,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "sipic",
    "sub": "Acacia optics",
    "role": "Coherent modules and optical interconnect roadmap",
    "change": 7.06,
    "tags": [
      "Acacia",
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 97.04000091552734,
    "referenceClose": 90.63999938964844,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "sipic",
    "sub": "Coherent optics",
    "role": "Coherent optical engine and network platforms",
    "change": 9.48,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 256.5799865722656,
    "referenceClose": 234.3699951171875,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "POET",
    "quoteSymbol": "POET",
    "name": "POET Technologies",
    "market": "US",
    "segment": "sipic",
    "sub": "Optical interposer",
    "role": "Optical interposer platform for transceivers",
    "change": 13.45,
    "tags": [
      "interposer"
    ],
    "priceStatus": "ok",
    "latestClose": 3.880000114440918,
    "referenceClose": 3.4200000762939453,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "LWLG",
    "quoteSymbol": "LWLG",
    "name": "Lightwave Logic",
    "market": "US",
    "segment": "sipic",
    "sub": "EO polymer",
    "role": "Electro-optic polymer material platform",
    "change": 13.13,
    "tags": [
      "material"
    ],
    "priceStatus": "ok",
    "latestClose": 2.930000066757202,
    "referenceClose": 2.5899999141693115,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "4966.TWO",
    "quoteSymbol": "4966.TWO",
    "name": "譜瑞-KY",
    "market": "TW",
    "segment": "sipic",
    "sub": "High-speed interface",
    "role": "High-speed interface ICs and data transmission",
    "change": 12.52,
    "tags": [
      "interface"
    ],
    "priceStatus": "ok",
    "latestClose": 386.5,
    "referenceClose": 343.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6789.TW",
    "quoteSymbol": "6789.TW",
    "name": "采鈺",
    "market": "TW",
    "segment": "sipic",
    "sub": "Optical process",
    "role": "Optical semiconductor process and sensor platform",
    "change": 11.55,
    "tags": [
      "process"
    ],
    "priceStatus": "ok",
    "latestClose": 323.5,
    "referenceClose": 290.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "688313.SH",
    "quoteSymbol": "688313.SS",
    "name": "仕佳光子",
    "market": "CN",
    "segment": "sipic",
    "sub": "PLC / optical chip",
    "role": "PLC splitter, AWG and optical chip supplier",
    "change": 16.29,
    "tags": [
      "PLC",
      "chip"
    ],
    "priceStatus": "ok",
    "latestClose": 87.22000122070312,
    "referenceClose": 75.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "laser",
    "sub": "Laser / InP",
    "role": "InP lasers, VCSELs, coherent and datacom components",
    "change": 19.53,
    "tags": [
      "InP",
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 223.7899932861328,
    "referenceClose": 187.22000122070312,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "laser",
    "sub": "Datacom laser",
    "role": "EML, DFB and high-speed datacom laser supply",
    "change": 11.74,
    "tags": [
      "EML",
      "DFB"
    ],
    "priceStatus": "ok",
    "latestClose": 514.6300048828125,
    "referenceClose": 460.5400085449219,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "MTSI",
    "quoteSymbol": "MTSI",
    "name": "MACOM",
    "market": "US",
    "segment": "laser",
    "sub": "Laser driver / TIA",
    "role": "Laser drivers, TIAs and analog front-end",
    "change": 7.51,
    "tags": [
      "driver",
      "TIA"
    ],
    "priceStatus": "ok",
    "latestClose": 209.5500030517578,
    "referenceClose": 194.91000366210938,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "IPGP",
    "quoteSymbol": "IPGP",
    "name": "IPG Photonics",
    "market": "US",
    "segment": "laser",
    "sub": "Fiber laser",
    "role": "Laser technology and optical components",
    "change": 8.61,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 63.689998626708984,
    "referenceClose": 58.63999938964844,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "AXTI",
    "quoteSymbol": "AXTI",
    "name": "AXT",
    "market": "US",
    "segment": "laser",
    "sub": "Substrate",
    "role": "Compound semiconductor substrates",
    "change": 18.97,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 36.369998931884766,
    "referenceClose": 30.56999969482422,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "IQE.L",
    "quoteSymbol": "IQE.L",
    "name": "IQE",
    "market": "EU",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "Compound semiconductor epitaxy wafers",
    "change": 7.56,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 27.75,
    "referenceClose": 25.799999237060547,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Compound semiconductor and optical components",
    "change": 10.72,
    "tags": [
      "InP",
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1368.0,
    "referenceClose": 1235.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6503.T",
    "quoteSymbol": "6503.T",
    "name": "三菱電機",
    "market": "JP",
    "segment": "laser",
    "sub": "Optical device",
    "role": "Optical devices, lasers and industrial electronics",
    "change": 7.2,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 4678.0,
    "referenceClose": 4364.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6965.T",
    "quoteSymbol": "6965.T",
    "name": "浜松光子",
    "market": "JP",
    "segment": "laser",
    "sub": "Photonics",
    "role": "Photodetectors, optoelectronics and photonics devices",
    "change": 6.73,
    "tags": [
      "detector"
    ],
    "priceStatus": "ok",
    "latestClose": 2007.5,
    "referenceClose": 1881.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "AMS.SW",
    "quoteSymbol": "AMS.SW",
    "name": "ams OSRAM",
    "market": "EU",
    "segment": "laser",
    "sub": "Emitter",
    "role": "Emitters, sensors and photonics devices",
    "change": 24.62,
    "tags": [
      "emitter"
    ],
    "priceStatus": "ok",
    "latestClose": 15.640000343322754,
    "referenceClose": 12.550000190734863,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3105.TWO",
    "quoteSymbol": "3105.TWO",
    "name": "穩懋",
    "market": "TW",
    "segment": "laser",
    "sub": "GaAs foundry",
    "role": "GaAs foundry with photonics-adjacent capabilities",
    "change": 16.67,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 444.5,
    "referenceClose": 381.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3081.TWO",
    "quoteSymbol": "3081.TWO",
    "name": "聯亞",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "III-V epitaxy wafers for optical communications",
    "change": 2.2,
    "tags": [
      "epi",
      "III-V"
    ],
    "priceStatus": "ok",
    "latestClose": 1395.0,
    "referenceClose": 1365.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2455.TW",
    "quoteSymbol": "2455.TW",
    "name": "全新",
    "market": "TW",
    "segment": "laser",
    "sub": "Epitaxy",
    "role": "GaAs/InP epitaxy and compound semiconductor materials",
    "change": 8.3,
    "tags": [
      "epi"
    ],
    "priceStatus": "ok",
    "latestClose": 287.0,
    "referenceClose": 265.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "8086.TWO",
    "quoteSymbol": "8086.TWO",
    "name": "宏捷科",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "GaAs foundry and compound semiconductor devices",
    "change": 14.23,
    "tags": [
      "GaAs"
    ],
    "priceStatus": "ok",
    "latestClose": 85.9000015258789,
    "referenceClose": 75.19999694824219,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "4991.TWO",
    "quoteSymbol": "4991.TWO",
    "name": "環宇-KY",
    "market": "TW",
    "segment": "laser",
    "sub": "Compound semiconductor",
    "role": "Compound semiconductor and optical device exposure",
    "change": -0.41,
    "tags": [
      "compound"
    ],
    "priceStatus": "ok",
    "latestClose": 244.5,
    "referenceClose": 245.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "laser",
    "sub": "Optical component",
    "role": "Optical communication components and modules",
    "change": 1.32,
    "tags": [
      "optical"
    ],
    "priceStatus": "ok",
    "latestClose": 269.5,
    "referenceClose": 266.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "688498.SH",
    "quoteSymbol": "688498.SS",
    "name": "源傑科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser chip",
    "role": "Optical communication laser chips",
    "change": 20.62,
    "tags": [
      "laser chip"
    ],
    "priceStatus": "ok",
    "latestClose": 704.4000244140625,
    "referenceClose": 584.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "laser",
    "sub": "Laser / module",
    "role": "Laser equipment and optical communication products",
    "change": 10.29,
    "tags": [
      "laser"
    ],
    "priceStatus": "ok",
    "latestClose": 64.5199966430664,
    "referenceClose": 58.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "APH",
    "quoteSymbol": "APH",
    "name": "Amphenol",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "High-speed interconnect and optical connector ecosystem",
    "change": 7.77,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 75.13999938964844,
    "referenceClose": 69.72000122070312,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "GLW",
    "quoteSymbol": "GLW",
    "name": "Corning",
    "market": "US",
    "segment": "component",
    "sub": "Fiber / glass",
    "role": "Optical fiber, glass and datacenter cabling",
    "change": 11.34,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 105.08000183105469,
    "referenceClose": 94.37999725341797,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "TEL",
    "quoteSymbol": "TEL",
    "name": "TE Connectivity",
    "market": "US",
    "segment": "component",
    "sub": "Connector",
    "role": "Connectors, cable assemblies and sensors",
    "change": 8.93,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 217.82000732421875,
    "referenceClose": 199.97000122070312,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers, modulators and optical subassemblies",
    "change": 19.53,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 223.7899932861328,
    "referenceClose": 187.22000122070312,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "component",
    "sub": "Optical component",
    "role": "Lasers and optical communication components",
    "change": 11.74,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 514.6300048828125,
    "referenceClose": 460.5400085449219,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "component",
    "sub": "Manufacturing",
    "role": "Precision optical manufacturing and assembly",
    "change": 7.91,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 307.5899963378906,
    "referenceClose": 285.0400085449219,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3711.TW",
    "quoteSymbol": "3711.TW",
    "name": "日月光投控",
    "market": "TW",
    "segment": "component",
    "sub": "Advanced packaging",
    "role": "Semiconductor packaging and system-in-package",
    "change": 12.47,
    "tags": [
      "packaging"
    ],
    "priceStatus": "ok",
    "latestClose": 514.0,
    "referenceClose": 457.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2449.TW",
    "quoteSymbol": "2449.TW",
    "name": "京元電",
    "market": "TW",
    "segment": "component",
    "sub": "Test",
    "role": "IC testing services for high-speed chips",
    "change": 16.83,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 184.0,
    "referenceClose": 157.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6515.TW",
    "quoteSymbol": "6515.TW",
    "name": "穎崴",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card / socket",
    "role": "High-speed test interface and sockets",
    "change": 14.04,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3290.0,
    "referenceClose": 2885.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6223.TWO",
    "quoteSymbol": "6223.TWO",
    "name": "旺矽",
    "market": "TW",
    "segment": "component",
    "sub": "Probe card",
    "role": "Probe cards and testing interface",
    "change": 10.39,
    "tags": [
      "test"
    ],
    "priceStatus": "ok",
    "latestClose": 3930.0,
    "referenceClose": 3560.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3037.TW",
    "quoteSymbol": "3037.TW",
    "name": "欣興",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and advanced PCB",
    "change": 20.3,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 646.0,
    "referenceClose": 537.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3189.TW",
    "quoteSymbol": "3189.TW",
    "name": "景碩",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate supplier",
    "change": 12.34,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 528.0,
    "referenceClose": 470.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "8046.TW",
    "quoteSymbol": "8046.TW",
    "name": "南電",
    "market": "TW",
    "segment": "component",
    "sub": "Substrate",
    "role": "IC substrate and PCB",
    "change": 13.35,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 713.0,
    "referenceClose": 629.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2383.TW",
    "quoteSymbol": "2383.TW",
    "name": "台光電",
    "market": "TW",
    "segment": "component",
    "sub": "Copper clad laminate",
    "role": "High-speed CCL for AI servers and switches",
    "change": 28.29,
    "tags": [
      "CCL"
    ],
    "priceStatus": "ok",
    "latestClose": 3605.0,
    "referenceClose": 2810.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "component",
    "sub": "Connector / RF",
    "role": "Connectors and optical communication components",
    "change": 9.49,
    "tags": [
      "connector"
    ],
    "priceStatus": "ok",
    "latestClose": 946.0,
    "referenceClose": 864.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3363.TWO",
    "quoteSymbol": "3363.TWO",
    "name": "上詮",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber optic components and passive devices",
    "change": 1.56,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 260.5,
    "referenceClose": 256.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "component",
    "sub": "Optical subassembly",
    "role": "Optical communication subassemblies and packaging",
    "change": 8.95,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 280.0,
    "referenceClose": 257.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6451.TW",
    "quoteSymbol": "6451.TW",
    "name": "訊芯-KY",
    "market": "TW",
    "segment": "component",
    "sub": "SiP / optical packaging",
    "role": "System-in-package and optical communication assembly",
    "change": 2.93,
    "tags": [
      "SiP"
    ],
    "priceStatus": "ok",
    "latestClose": 193.5,
    "referenceClose": 188.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "component",
    "sub": "Fiber component",
    "role": "Fiber arrays, splitters and optical passive components",
    "change": 3.95,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 355.5,
    "referenceClose": 342.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical communication component supplier",
    "change": 6.86,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 57.599998474121094,
    "referenceClose": 53.900001525878906,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive components and precision parts",
    "change": 57.1,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 160.52000427246094,
    "referenceClose": 102.18000030517578,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "300548.SZ",
    "quoteSymbol": "300548.SZ",
    "name": "博創科技",
    "market": "CN",
    "segment": "component",
    "sub": "Optical component",
    "role": "Optical passive and active components",
    "change": 17.6,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 121.12999725341797,
    "referenceClose": 103.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "601869.SH",
    "quoteSymbol": "601869.SS",
    "name": "長飛光纖",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber",
    "role": "Optical fiber and cable",
    "change": 8.6,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 221.44000244140625,
    "referenceClose": 203.89999389648438,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "600487.SH",
    "quoteSymbol": "600487.SS",
    "name": "亨通光電",
    "market": "CN",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber cable and optical network products",
    "change": 5.89,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 38.130001068115234,
    "referenceClose": 36.0099983215332,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "5801.T",
    "quoteSymbol": "5801.T",
    "name": "古河電工",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Optical fiber, cable and network materials",
    "change": 12.47,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 1822.0,
    "referenceClose": 1620.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "5803.T",
    "quoteSymbol": "5803.T",
    "name": "藤倉",
    "market": "JP",
    "segment": "component",
    "sub": "Fiber / cable",
    "role": "Fiber, cable and optical interconnect products",
    "change": -2.33,
    "tags": [
      "fiber"
    ],
    "priceStatus": "ok",
    "latestClose": 2199.5,
    "referenceClose": 2252.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "4062.T",
    "quoteSymbol": "4062.T",
    "name": "Ibiden",
    "market": "JP",
    "segment": "component",
    "sub": "Substrate",
    "role": "Advanced IC substrates",
    "change": 9.59,
    "tags": [
      "substrate"
    ],
    "priceStatus": "ok",
    "latestClose": 5120.0,
    "referenceClose": 4672.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "COHR",
    "quoteSymbol": "COHR",
    "name": "Coherent",
    "market": "US",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom and telecom optical transceivers",
    "change": 19.53,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 223.7899932861328,
    "referenceClose": 187.22000122070312,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "LITE",
    "quoteSymbol": "LITE",
    "name": "Lumentum",
    "market": "US",
    "segment": "module",
    "sub": "Laser / module",
    "role": "Laser engines and optical module supply",
    "change": 11.74,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 514.6300048828125,
    "referenceClose": 460.5400085449219,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "FN",
    "quoteSymbol": "FN",
    "name": "Fabrinet",
    "market": "US",
    "segment": "module",
    "sub": "Optical manufacturing",
    "role": "Optical module contract manufacturing",
    "change": 7.91,
    "tags": [
      "manufacturing"
    ],
    "priceStatus": "ok",
    "latestClose": 307.5899963378906,
    "referenceClose": 285.0400085449219,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CIEN",
    "quoteSymbol": "CIEN",
    "name": "Ciena",
    "market": "US",
    "segment": "module",
    "sub": "Coherent module",
    "role": "Coherent optical modules and transport platforms",
    "change": 9.48,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 256.5799865722656,
    "referenceClose": 234.3699951171875,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "module",
    "sub": "Acacia module",
    "role": "Acacia coherent optics and pluggable modules",
    "change": 7.06,
    "tags": [
      "Acacia"
    ],
    "priceStatus": "ok",
    "latestClose": 97.04000091552734,
    "referenceClose": 90.63999938964844,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "NOK",
    "quoteSymbol": "NOK",
    "name": "Nokia",
    "market": "EU",
    "segment": "module",
    "sub": "Optical module",
    "role": "Coherent optics and network system modules",
    "change": 10.17,
    "tags": [
      "coherent"
    ],
    "priceStatus": "ok",
    "latestClose": 7.579999923706055,
    "referenceClose": 6.880000114440918,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "4979.TWO",
    "quoteSymbol": "4979.TWO",
    "name": "華星光",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical communication modules and components",
    "change": 1.32,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 269.5,
    "referenceClose": 266.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "4977.TW",
    "quoteSymbol": "4977.TW",
    "name": "眾達-KY",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Optical transceiver supplier",
    "change": -18.12,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 131.0,
    "referenceClose": 160.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6442.TW",
    "quoteSymbol": "6442.TW",
    "name": "光聖",
    "market": "TW",
    "segment": "module",
    "sub": "Transceiver component",
    "role": "Optical communication and connector products",
    "change": 9.49,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 946.0,
    "referenceClose": 864.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3450.TW",
    "quoteSymbol": "3450.TW",
    "name": "聯鈞",
    "market": "TW",
    "segment": "module",
    "sub": "OSA",
    "role": "Optical subassemblies for transceivers",
    "change": 8.95,
    "tags": [
      "OSA"
    ],
    "priceStatus": "ok",
    "latestClose": 280.0,
    "referenceClose": 257.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3163.TWO",
    "quoteSymbol": "3163.TWO",
    "name": "波若威",
    "market": "TW",
    "segment": "module",
    "sub": "Passive optical",
    "role": "Fiber components used in modules",
    "change": 3.95,
    "tags": [
      "passive"
    ],
    "priceStatus": "ok",
    "latestClose": 355.5,
    "referenceClose": 342.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6530.TWO",
    "quoteSymbol": "6530.TWO",
    "name": "創威",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module exposure",
    "change": 6.86,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 57.599998474121094,
    "referenceClose": 53.900001525878906,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "4908.TWO",
    "quoteSymbol": "4908.TWO",
    "name": "前鼎",
    "market": "TW",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication module and equipment",
    "change": 3.19,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 129.5,
    "referenceClose": 125.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "300308.SZ",
    "quoteSymbol": "300308.SZ",
    "name": "中際旭創",
    "market": "CN",
    "segment": "module",
    "sub": "800G / 1.6T",
    "role": "High-speed optical transceiver leader",
    "change": 31.27,
    "tags": [
      "800G",
      "1.6T"
    ],
    "priceStatus": "ok",
    "latestClose": 516.1500244140625,
    "referenceClose": 393.20001220703125,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "300502.SZ",
    "quoteSymbol": "300502.SZ",
    "name": "新易盛",
    "market": "CN",
    "segment": "module",
    "sub": "Transceiver",
    "role": "Datacom optical transceivers",
    "change": 37.48,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 226.83999633789062,
    "referenceClose": 165.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "002281.SZ",
    "quoteSymbol": "002281.SZ",
    "name": "光迅科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical devices and modules",
    "change": 8.92,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 87.05000305175781,
    "referenceClose": 79.91999816894531,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "603083.SH",
    "quoteSymbol": "603083.SS",
    "name": "劍橋科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical modules and broadband equipment",
    "change": 12.34,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 105.62999725341797,
    "referenceClose": 94.02999877929688,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "300394.SZ",
    "quoteSymbol": "300394.SZ",
    "name": "天孚通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical engine parts",
    "role": "High-speed module precision components",
    "change": 57.1,
    "tags": [
      "component"
    ],
    "priceStatus": "ok",
    "latestClose": 160.52000427246094,
    "referenceClose": 102.18000030517578,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "688205.SH",
    "quoteSymbol": "688205.SS",
    "name": "德科立",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical transceiver modules",
    "change": 22.23,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 87.5999984741211,
    "referenceClose": 71.66999816894531,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "module",
    "sub": "Optical module",
    "role": "Optical communication and laser products",
    "change": 10.29,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 64.5199966430664,
    "referenceClose": 58.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "module",
    "sub": "Optical network",
    "role": "Optical network systems and modules",
    "change": 12.13,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 27.270000457763672,
    "referenceClose": 24.31999969482422,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "5802.T",
    "quoteSymbol": "5802.T",
    "name": "住友電工",
    "market": "JP",
    "segment": "module",
    "sub": "Optical device",
    "role": "Optical components and communication devices",
    "change": 10.72,
    "tags": [
      "module"
    ],
    "priceStatus": "ok",
    "latestClose": 1368.0,
    "referenceClose": 1235.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "ANET",
    "quoteSymbol": "ANET",
    "name": "Arista Networks",
    "market": "US",
    "segment": "system",
    "sub": "AI switch",
    "role": "AI datacenter Ethernet switches",
    "change": 4.24,
    "tags": [
      "switch"
    ],
    "priceStatus": "ok",
    "latestClose": 174.72999572753906,
    "referenceClose": 167.6199951171875,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CSCO",
    "quoteSymbol": "CSCO",
    "name": "Cisco",
    "market": "US",
    "segment": "system",
    "sub": "Switch / router",
    "role": "Enterprise and cloud networking systems",
    "change": 7.06,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 97.04000091552734,
    "referenceClose": 90.63999938964844,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "HPE",
    "quoteSymbol": "HPE",
    "name": "HPE",
    "market": "US",
    "segment": "system",
    "sub": "Server / networking",
    "role": "AI servers, networking and cloud infrastructure",
    "change": 4.52,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 42.7599983215332,
    "referenceClose": 40.90999984741211,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "DELL",
    "quoteSymbol": "DELL",
    "name": "Dell",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and enterprise infrastructure",
    "change": 14.01,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 316.9599914550781,
    "referenceClose": 278.0199890136719,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "SMCI",
    "quoteSymbol": "SMCI",
    "name": "Supermicro",
    "market": "US",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server platforms and rack-scale systems",
    "change": 9.75,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 23.760000228881836,
    "referenceClose": 21.649999618530273,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "CLS",
    "quoteSymbol": "CLS",
    "name": "Celestica",
    "market": "US",
    "segment": "system",
    "sub": "ODM / EMS",
    "role": "Cloud hardware and networking manufacturing",
    "change": 0.71,
    "tags": [
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 203.24000549316406,
    "referenceClose": 201.8000030517578,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "JBL",
    "quoteSymbol": "JBL",
    "name": "Jabil",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing for networking systems",
    "change": 4.49,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 235.91000366210938,
    "referenceClose": 225.77000427246094,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "FLEX",
    "quoteSymbol": "FLEX",
    "name": "Flex",
    "market": "US",
    "segment": "system",
    "sub": "EMS",
    "role": "Electronics manufacturing and cloud hardware",
    "change": 5.33,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 69.7699966430664,
    "referenceClose": 66.23999786376953,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2345.TW",
    "quoteSymbol": "2345.TW",
    "name": "智邦",
    "market": "TW",
    "segment": "system",
    "sub": "Switch ODM",
    "role": "White-box switch and cloud networking ODM",
    "change": 26.42,
    "tags": [
      "switch",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1555.0,
    "referenceClose": 1230.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2382.TW",
    "quoteSymbol": "2382.TW",
    "name": "廣達",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and cloud infrastructure ODM",
    "change": 10.32,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 278.0,
    "referenceClose": 252.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6669.TW",
    "quoteSymbol": "6669.TW",
    "name": "緯穎",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "Cloud datacenter server ODM",
    "change": 26.04,
    "tags": [
      "server",
      "ODM"
    ],
    "priceStatus": "ok",
    "latestClose": 1670.0,
    "referenceClose": 1325.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2317.TW",
    "quoteSymbol": "2317.TW",
    "name": "鴻海",
    "market": "TW",
    "segment": "system",
    "sub": "EMS / server",
    "role": "AI server and system assembly",
    "change": 4.29,
    "tags": [
      "EMS"
    ],
    "priceStatus": "ok",
    "latestClose": 219.0,
    "referenceClose": 210.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2308.TW",
    "quoteSymbol": "2308.TW",
    "name": "台達電",
    "market": "TW",
    "segment": "system",
    "sub": "Power / thermal",
    "role": "Power, thermal and datacenter infrastructure",
    "change": 25.0,
    "tags": [
      "power",
      "thermal"
    ],
    "priceStatus": "ok",
    "latestClose": 1125.0,
    "referenceClose": 900.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3706.TW",
    "quoteSymbol": "3706.TW",
    "name": "神達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and datacenter system integration",
    "change": 12.25,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 59.0,
    "referenceClose": 52.55927658081055,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3231.TW",
    "quoteSymbol": "3231.TW",
    "name": "緯創",
    "market": "TW",
    "segment": "system",
    "sub": "AI server",
    "role": "AI server and system integration",
    "change": 10.2,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 162.0,
    "referenceClose": 147.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "2356.TW",
    "quoteSymbol": "2356.TW",
    "name": "英業達",
    "market": "TW",
    "segment": "system",
    "sub": "Server",
    "role": "Server and cloud equipment manufacturing",
    "change": 6.75,
    "tags": [
      "server"
    ],
    "priceStatus": "ok",
    "latestClose": 41.900001525878906,
    "referenceClose": 39.25,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "3380.TW",
    "quoteSymbol": "3380.TW",
    "name": "明泰",
    "market": "TW",
    "segment": "system",
    "sub": "Networking",
    "role": "Networking products and broadband equipment",
    "change": 11.34,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 27.0,
    "referenceClose": 24.25,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6285.TW",
    "quoteSymbol": "6285.TW",
    "name": "啟碁",
    "market": "TW",
    "segment": "system",
    "sub": "Network device",
    "role": "Wireless and networking equipment",
    "change": 16.86,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 201.0,
    "referenceClose": 172.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "000988.SZ",
    "quoteSymbol": "000988.SZ",
    "name": "華工科技",
    "market": "CN",
    "segment": "system",
    "sub": "Optical systems",
    "role": "Optical communication and laser systems",
    "change": 10.29,
    "tags": [
      "system"
    ],
    "priceStatus": "ok",
    "latestClose": 64.5199966430664,
    "referenceClose": 58.5,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "600498.SH",
    "quoteSymbol": "600498.SS",
    "name": "烽火通信",
    "market": "CN",
    "segment": "system",
    "sub": "Optical network",
    "role": "Optical transmission and network equipment",
    "change": 12.13,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 27.270000457763672,
    "referenceClose": 24.31999969482422,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "000063.SZ",
    "quoteSymbol": "000063.SZ",
    "name": "中興通訊",
    "market": "CN",
    "segment": "system",
    "sub": "Telecom equipment",
    "role": "Telecom and datacenter network equipment",
    "change": 3.99,
    "tags": [
      "telecom"
    ],
    "priceStatus": "ok",
    "latestClose": 27.350000381469727,
    "referenceClose": 26.299999237060547,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6701.T",
    "quoteSymbol": "6701.T",
    "name": "NEC",
    "market": "JP",
    "segment": "system",
    "sub": "Network systems",
    "role": "Telecom, submarine and network systems",
    "change": 10.27,
    "tags": [
      "network"
    ],
    "priceStatus": "ok",
    "latestClose": 4659.0,
    "referenceClose": 4225.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  },
  {
    "ticker": "6702.T",
    "quoteSymbol": "6702.T",
    "name": "Fujitsu",
    "market": "JP",
    "segment": "system",
    "sub": "ICT systems",
    "role": "ICT infrastructure and network systems",
    "change": 7.35,
    "tags": [
      "ICT"
    ],
    "priceStatus": "ok",
    "latestClose": 3577.0,
    "referenceClose": 3332.0,
    "priceDate": "2026-11-27",
    "referenceDate": "2026-11-20"
  }
];

