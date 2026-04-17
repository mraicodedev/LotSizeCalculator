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
    lots: "lots"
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
    lots: "ロット"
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
    lots: "lots"
  }
};

// Export for use in content.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = translations;
}
