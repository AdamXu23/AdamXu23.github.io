export const profile = {
  name: '徐善昭',
  englishName: 'Adam Xu',
  location: '台灣 · 臺中',
  summary: '從生產線建置、產品技術支援與現場試作，逐步轉向客製設備開發及系統整合。現於靄崴科技負責專案與系統整合開發，從釐清客戶需求、評估可行性，到規劃初步架構、選型與估價。',
}

export const experience = [
  {
    company: '靄崴科技股份有限公司',
    department: '新規事業開發部',
    title: '專案經理兼系統整合開發副課長',
    period: '2018 年 7 月至今',
    employment: '全職',
    location: '台灣臺中市',
    description: '最初任職現場試作組，改善生產作業、工作流程與產品。之後接手代客開發，轉調新規事業開發部從事研發與系統整合，負責客戶需求訪談、可行性評估、初步架構規劃、物料選型與預算報價。',
    tools: 'C#、AutoCAD',
    projects: [
      {
        title: '半導體設備 PLC 控制系統開發',
        details: '既有客戶在設備開發上遇到技術瓶頸，由團隊提出解決方案。我在三個月內獨立完成整套設備的 PLC 程式，涵蓋感測器通訊、自動化控制流程，以及 PLC 與上位機的通訊整合。該設備最終進入日本半導體廠。',
      },
      {
        title: '量產產品升級與系統穩定性改善',
        details: '我也協助同一客戶升級既有量產產品。測試期間，客戶多次調整需求，我迅速提出修改方案並實作，改善了系統穩定性，也加深了客戶對團隊的信任。該產品的生產數量持續穩定成長。',
      },
    ],
    departmentResult: '部門整體營收連續三年成長，從 1.2 億增至 3.3 億。',
  },
  {
    company: '中外運敦豪',
    title: '生產線工程師與產品技術',
    period: '2014 年 7 月 – 2016 年 7 月',
    employment: '正職',
    location: '中國上海市 · 現場',
    description: '負責建立工廠生產線、處理產品相關技術問題，並參與客製化設備開發。',
  },
]

export const skills = [
  {
    name: '系統架構規劃',
    details: '依客戶需求與現場使用條件，規劃系統的初步架構，評估方案在實際環境中的可行性。',
  },
  {
    name: '客戶需求訪談與代客開發',
    details: '透過與客戶討論使用情境和現場問題，釐清實際要解決的需求，並將需求整理為客製開發的評估依據。',
  },
  {
    name: '物料選型與初步報價',
    details: '依初步系統架構篩選所需物料與規格，估算方案預算並提出初步報價。',
  },
  {
    name: '現場試作與生產改善',
    details: '從現場試作與實際生產作業找出改善項目，優化工作流程、作業方式及產品。',
  },
]

export const credentials = [
  {
    category: '工程與技術證照',
    entries: [
      { title: 'AutoCAD Professional', details: 'Autodesk · 2013 年 1 月取得' },
      { title: 'AutoCAD Associate', details: 'Autodesk · 2013 年 1 月取得' },
      { title: 'CAD 中級', details: '全國 CAD 應用培訓網絡工程設計中心 · 2012 年 6 月取得' },
      { title: '維修電工（中級／四級）', details: '2013 年 11 月取得' },
      { title: '特種作業操作證（電工）', details: '2013 年 7 月初領 · 證載有效期限至 2019 年 7 月' },
    ],
  },
  {
    category: '競賽獲獎',
    entries: [
      {
        title: '上海市「星光計畫」第五屆中等職業學校職業技能大賽',
        details: '機電一體化設備安裝調試項目 · 專業類全能三等獎 · 2013 年 10 月獲頒校級榮譽證書',
        description: '兩人分工進行設備組裝與程式調試，並共同排查人機介面與 PLC 的連線問題。',
      },
    ],
  },
  {
    category: '進修與其他證照',
    entries: [
      {
        title: '專案管理基礎（Fundamental Project Management）',
        details: '大人學／Fast Track Project Management Services · 2025 年 1 月 7 日結訓 · 7 PDUs',
      },
      {
        title: '體適能健身 C 級指導員',
        details: '中華民國健身運動協會 · 完成 16 小時課程並通過學、術科考核 · 證載有效期限至 2026 年 6 月 30 日',
      },
    ],
  },
]

export const businessCard = {
  title: '副課長',
  email: 'avex822@avex-sg.com',
  mobile: { label: '0909-126-476', href: 'tel:+886909126476' },
  office: { label: '+886 4 2350 3000 #776', href: 'tel:+886423503000;ext=776' },
  website: 'https://www.avex-sg.com/',
  headquarters: '408018 台中市南屯區精科五路 38 號',
}
