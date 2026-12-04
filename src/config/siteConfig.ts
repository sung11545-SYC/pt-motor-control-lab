export const SITE_CONFIG = {
  appVersion: 'v1.0',
  copyrightText: '© 2026 中山醫學大學附設醫院 物理治療室 保留所有權利。',
  developerCredit: '教學設計與平台建置：Sung Yi-Chien / PTedu',
  pt3dMatUrl: 'https://sung11545-syc.github.io/PT-3D-MAT-Project/', // 未來部署 PT-3D-MAT 後填入網址，首頁與 Ch 5 橋接卡即自動啟用外部連結按鈕
  gasEndpointUrl:
    'https://script.google.com/macros/s/AKfycbwqrSb0hFRlQ1TixhS9O7HbZ42hbErRFm48ys5SVVQlY9a5g-bClpmBoHRlPJfudUO45g/exec', // 部署 docs/gas-backend/Code.gs 後填入 Web App 網址 (.../exec)，全站即可一鍵送出（絕對不要把 TEACHER_READ_KEY 寫入此檔）
} as const;
