// Popup translations
const popupTranslations = {
  en: {
    title: "Lot Calculator",
    howToUse: "How to use:",
    step1: "Open TradingView page",
    step2: "Widget will appear automatically in the top right corner",
    step3: "Enter stop loss difference value",
    step4: "View lot size calculation results",
    features: "Features:",
    feature1: "Calculate lot size based on risk amount",
    feature2: "Support multiple currency pairs",
    feature3: "Compatible with various brokers",
    feature4: "User-friendly interface with TradingView",
    ready: "Extension is ready",
    openTV: "Open TradingView"
  },
  ja: {
    title: "ロット計算機",
    howToUse: "使い方:",
    step1: "TradingViewページを開く",
    step2: "ウィジェットが右上に自動的に表示されます",
    step3: "ストップロスの差額を入力",
    step4: "ロットサイズの計算結果を確認",
    features: "機能:",
    feature1: "リスク金額に基づいてロットサイズを計算",
    feature2: "複数の通貨ペアをサポート",
    feature3: "様々なブローカーに対応",
    feature4: "TradingViewとの使いやすいインターフェース",
    ready: "拡張機能の準備完了",
    openTV: "TradingViewを開く"
  },
  vi: {
    title: "Tính Lot",
    howToUse: "Cách sử dụng:",
    step1: "Mở trang TradingView",
    step2: "Widget sẽ tự động hiện ở góc phải",
    step3: "Nhập giá trị chênh lệch Stoploss",
    step4: "Xem kết quả tính toán lot size",
    features: "Tính năng:",
    feature1: "Tính toán số lot dựa trên số tiền cho risk",
    feature2: "Hỗ trợ nhiều cặp tiền tệ",
    feature3: "Tương thích với các loại broker",
    feature4: "Giao diện thân thiện với TradingView",
    ready: "Extension đã sẵn sàng",
    openTV: "Mở TradingView"
  }
};

// Load saved language or default to English
let currentLang = localStorage.getItem('lot-calculator-lang');
if (!currentLang) {
  currentLang = 'en';
  localStorage.setItem('lot-calculator-lang', 'en');
}

// Update texts based on language
function updateTexts() {
  const t = popupTranslations[currentLang];
  
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (t[key]) {
      element.textContent = t[key];
    }
  });
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Set language selector value
  document.getElementById('language-selector').value = currentLang;
  updateTexts();

  // Language change handler
  document.getElementById('language-selector').addEventListener('change', (e) => {
    currentLang = e.target.value;
    localStorage.setItem('lot-calculator-lang', currentLang);
    updateTexts();
  });

  // Open TradingView button
  document.getElementById('openTradingView').addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://www.tradingview.com/' });
  });
});
