// Translations for Lot Calculator
const translations = {
  en: {
    title: "Lot Calculator",
    currencyPair: "Currency Pair",
    broker: "Broker",
    auto: "Auto",
    riskAmount: "Risk Amount ($)",
    custom: "Custom",
    enterAmount: "Enter amount",
    stopDistance: "Stop Distance",
    lotSize: "Lot Size",
    lots: "lots",
    supportText: "Support this project (optional)",
    donateLabel: "Donate (EVM wallet)",
    orVisit: "Or visit:",
    disclaimer: "No personal data is collected. Donations are completely optional and do not affect functionality."
  },
  ja: {
    title: "ロット計算機",
    currencyPair: "通貨ペア",
    broker: "ブローカー",
    auto: "自動",
    riskAmount: "リスク額 ($)",
    custom: "カスタム",
    enterAmount: "金額を入力",
    stopDistance: "ストップ距離",
    lotSize: "ロットサイズ",
    lots: "ロット",
    supportText: "このプロジェクトをサポート（任意）",
    donateLabel: "寄付 (EVMウォレット)",
    orVisit: "または訪問:",
    disclaimer: "個人データは収集されません。寄付は完全に任意であり、機能に影響しません。"
  },
  vi: {
    title: "Tính Lot",
    currencyPair: "Cặp tiền",
    broker: "Sàn",
    auto: "Tự động",
    riskAmount: "Số tiền risk ($)",
    custom: "Tùy chỉnh",
    enterAmount: "Nhập số tiền",
    stopDistance: "Chênh lệch Stop",
    lotSize: "Số lot cần vào",
    lots: "lots",
    supportText: "Ủng hộ dự án này (tùy chọn)",
    donateLabel: "Ủng hộ (Ví EVM)",
    orVisit: "Hoặc truy cập:",
    disclaimer: "Không thu thập dữ liệu cá nhân. Việc ủng hộ hoàn toàn tự nguyện và không ảnh hưởng đến chức năng."
  }
};

// Export for use in content.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = translations;
}
