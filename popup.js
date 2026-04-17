// Popup translations
const popupTranslations = {
  en: {
    title: "Lot Calculator",
    howToUse: "How to use:",
    step1: "Open TradingView page",
    step2: "Widget will appear automatically in the top right corner",
    step3: "Enter stop loss difference value",
    step4: "View lot size calculation results",
    ready: "Widget is active on TradingView",
    openTV: "Start Calculating on TradingView",
    supportText: "Support this project (optional)",
    donateLabel: "Donate (EVM wallet)",
    orVisit: "Or visit:",
    disclaimer: "No personal data is collected. Donations are completely optional and do not affect functionality."
  },
  ja: {
    title: "ロット計算機",
    howToUse: "使い方:",
    step1: "TradingViewページを開く",
    step2: "ウィジェットが右上に自動的に表示されます",
    step3: "ストップロスの差額を入力",
    step4: "ロットサイズの計算結果を確認",
    ready: "ウィジェットはTradingViewで有効です",
    openTV: "TradingViewで計算を開始",
    supportText: "このプロジェクトをサポート（任意）",
    donateLabel: "寄付 (EVMウォレット)",
    orVisit: "または訪問:",
    disclaimer: "個人データは収集されません。寄付は完全に任意であり、機能に影響しません。"
  },
  vi: {
    title: "Tính Lot",
    howToUse: "Cách sử dụng:",
    step1: "Mở trang TradingView",
    step2: "Widget sẽ tự động hiện ở góc phải",
    step3: "Nhập giá trị chênh lệch Stoploss",
    step4: "Xem kết quả tính toán lot size",
    ready: "Widget đang hoạt động trên TradingView",
    openTV: "Bắt đầu tính toán trên TradingView",
    supportText: "Ủng hộ dự án này (tùy chọn)",
    donateLabel: "Ủng hộ (Ví EVM)",
    orVisit: "Hoặc truy cập:",
    disclaimer: "Không thu thập dữ liệu cá nhân. Việc ủng hộ hoàn toàn tự nguyện và không ảnh hưởng đến chức năng."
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

  // Handle wallet address copy in popup
  const popupWalletAddress = document.getElementById('popup-wallet-address');
  if (popupWalletAddress) {
    popupWalletAddress.addEventListener('click', () => {
      const fullAddress = popupWalletAddress.getAttribute('data-full');
      navigator.clipboard.writeText(fullAddress).then(() => {
        const originalText = popupWalletAddress.textContent;
        popupWalletAddress.textContent = '✓ Copied!';
        popupWalletAddress.style.color = '#4caf50';
        setTimeout(() => {
          popupWalletAddress.textContent = originalText;
          popupWalletAddress.style.color = '';
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy:', err);
      });
    });
  }
});
