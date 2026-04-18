// Simple Lot Calculator for TradingView
class LotCalculator {
  constructor() {
    this.widget = null;
    this.isVisible = true;
    this.currentLang = localStorage.getItem('lot-calculator-lang') || 'en';
    this.translations = translations;
    this.init();
  }

  init() {
    // Wait for page to load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.createWidget());
    } else {
      this.createWidget();
    }
  }

  createWidget() {
    // Create simple calculator widget
    this.widget = document.createElement('div');
    this.widget.id = 'lot-calculator-widget';
    this.widget.innerHTML = `
      <div class="lot-calc-header" id="widget-header">
        <h3 id="widget-title"></h3>
        <div class="header-actions">
          <select id="language-selector" class="lang-selector">
            <option value="en">EN</option>
            <option value="ja">日本語</option>
            <option value="vi">VI</option>
          </select>
          <button id="theme-toggle" class="theme-btn" title="Toggle Dark/Light Mode">🌙</button>
          <button id="lot-calc-toggle" class="toggle-btn">−</button>
        </div>
      </div>
      <div class="lot-calc-content">
        <div class="input-row">
          <div class="input-group half">
            <label><span data-i18n="currencyPair">Cặp tiền</span></label>
            <div class="currency-pair-wrapper">
              <label class="auto-checkbox">
                <input type="checkbox" id="auto-detect" checked>
                <span data-i18n="auto">Auto</span>
              </label>
              <select id="currency-pair">
                <option value="EURUSD">EUR/USD</option>
                <option value="GBPUSD">GBP/USD</option>
                <option value="USDJPY">USD/JPY</option>
                <option value="USDCHF">USD/CHF</option>
                <option value="AUDUSD">AUD/USD</option>
                <option value="USDCAD">USD/CAD</option>
                <option value="NZDUSD">NZD/USD</option>
                <option value="EURJPY">EUR/JPY</option>
                <option value="GBPJPY">GBP/JPY</option>
                <option value="AUDJPY">AUD/JPY</option>
                <option value="NZDJPY">NZD/JPY</option>
                <option value="CADJPY">CAD/JPY</option>
                <option value="CHFJPY">CHF/JPY</option>
                <option value="EURGBP">EUR/GBP</option>
                <option value="EURAUD">EUR/AUD</option>
                <option value="EURNZD">EUR/NZD</option>
                <option value="EURCAD">EUR/CAD</option>
                <option value="EURCHF">EUR/CHF</option>
                <option value="GBPAUD">GBP/AUD</option>
                <option value="GBPNZD">GBP/NZD</option>
                <option value="GBPCAD">GBP/CAD</option>
                <option value="GBPCHF">GBP/CHF</option>
                <option value="AUDNZD">AUD/NZD</option>
                <option value="AUDCAD">AUD/CAD</option>
                <option value="AUDCHF">AUD/CHF</option>
                <option value="NZDCAD">NZD/CAD</option>
                <option value="NZDCHF">NZD/CHF</option>
                <option value="CADCHF">CAD/CHF</option>
                <option value="XAUUSD">XAU/USD</option>
                <option value="USOIL">US OIL</option>
                <option value="BTCUSD">BTC/USD</option>
              </select>
            </div>
          </div>
          
          <div class="input-group half">
            <label><span data-i18n="broker">Sàn</span></label>
            <select id="broker">
              <option value="exness">Exness</option>
              <option value="fxcm">FXCM</option>
              <option value="ic-markets">IC Markets</option>
              <option value="xm">XM</option>
              <option value="pepperstone">Pepperstone</option>
              <option value="oanda">OANDA</option>
              <option value="forex-com">Forex.com</option>
              <option value="avatrade">AvaTrade</option>
            </select>
          </div>
        </div>
        
        <div class="input-group">
          <label><span data-i18n="riskAmount">Risk Amount ($)</span></label>
          <div class="radio-group">
            <div class="radio-row">
              <label class="radio-option">
                <input type="radio" name="risk-type" value="10" checked>
                <span>$10</span>
              </label>
              <label class="radio-option">
                <input type="radio" name="risk-type" value="20">
                <span>$20</span>
              </label>
              <label class="radio-option">
                <input type="radio" name="risk-type" value="50">
                <span>$50</span>
              </label>
              <label class="radio-option">
                <input type="radio" name="risk-type" value="100">
                <span>$100</span>
              </label>
              <label class="radio-option">
                <input type="radio" name="risk-type" value="200">
                <span>$200</span>
              </label>
            </div>
            <div class="custom-row">
              <label class="radio-option">
                <input type="radio" name="risk-type" value="500">
                <span>$500</span>
              </label>
              <label class="radio-option">
                <input type="radio" name="risk-type" value="1000">
                <span>$1000</span>
              </label>
              <label class="radio-option custom-option">
                <input type="radio" name="risk-type" value="custom">
                <span data-i18n="custom">Custom</span>
              </label>
              <input type="number" id="custom-risk-amount" data-i18n-placeholder="enterAmount" placeholder="Enter amount" step="1" min="1" max="10000" style="display: none;">
            </div>
          </div>
        </div>
        
        <div class="input-group">
          <label><span data-i18n="stopDistance">Chênh lệch Stop</span></label>
          <input type="number" id="stop-distance" placeholder="0.0050" step="0.0001" value="">
        </div>
        
        <div class="result-section">
          <div class="result-item highlight">
            <span><span data-i18n="lotSize">Số lot cần vào</span></span>
            <span id="lot-size" class="lot-size-value" title="Click to copy">-</span>
          </div>
        </div>
        
        <div class="support-section">
          <div class="support-header" id="support-toggle" style="cursor:pointer;">
            <small>❤️ <span data-i18n="supportText">Support this project</span></small>
            <span class="support-toggle-icon">▶</span>
          </div>
          <div class="support-body" style="display:none;">
            <div class="support-content">
              <div class="support-text">
                <small>
                  <strong><span data-i18n="donateLabel">Donate (EVM wallet)</span>:</strong> <span class="wallet-address" id="wallet-address" title="Click to copy full address" data-full="0x531B703B48e17e63Db760D2c1796795aEa123456">0x531B...3456</span><br>
                  <span data-i18n="orVisit">Or visit:</span> <a href="https://github.com/mraicodedev/LotSizeCalculator" target="_blank">GitHub</a>
                </small>
              </div>
              <div class="qr-code">
                <img src="${chrome.runtime.getURL('icons/qr-code.png')}" alt="QR Code" title="Scan to get wallet address">
              </div>
            </div>
            <div class="disclaimer-text">
              <em data-i18n="disclaimer">No personal data is collected. Donations are completely optional and do not affect functionality.</em>
            </div>
          </div>
        </div>
      </div>
    `;

    // Add to page
    document.body.appendChild(this.widget);

    // Add icon to header immediately (no setTimeout to avoid drag issues)
    const widgetTitle = document.getElementById('widget-title');
    if (widgetTitle) {
      const iconUrl = chrome.runtime.getURL('icons/icon48.png');
      const icon = document.createElement('img');
      icon.src = iconUrl;
      icon.alt = 'Icon';
      icon.className = 'header-icon';
      widgetTitle.appendChild(icon);
    }

    // Bind events
    this.bindEvents();
    
    // Load saved theme
    this.loadTheme();
    
    // Load saved language
    this.loadLanguage();
    
    // Add drag functionality (must be after icon is added)
    this.makeDraggable();
    
    // Add auto-detect symbol from TradingView
    this.setupSymbolDetection();
    
    // Auto-fill stop distance from Long/Short Position dialog
    this.setupPositionDialogDetection();
    
    // Auto-fill current price if possible
    this.autoFillCurrentPrice();
  }

  bindEvents() {
    // Toggle widget
    document.getElementById('lot-calc-toggle').addEventListener('click', () => {
      this.toggleWidget();
    });

    // Toggle theme
    document.getElementById('theme-toggle').addEventListener('click', () => {
      this.toggleTheme();
    });

    // Language selector
    document.getElementById('language-selector').addEventListener('change', (e) => {
      this.changeLanguage(e.target.value);
    });

    // Auto calculate when any input changes
    const inputs = ['stop-distance', 'custom-risk-amount'];
    inputs.forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        this.calculateLotSize();
      });
    });

    // Auto calculate when dropdown changes
    const selects = ['currency-pair', 'broker'];
    selects.forEach(id => {
      document.getElementById(id).addEventListener('change', () => {
        this.calculateLotSize();
      });
    });

    // Handle auto-detect checkbox
    document.getElementById('auto-detect').addEventListener('change', (e) => {
      const dropdown = document.getElementById('currency-pair');
      if (e.target.checked) {
        // Enable auto - disable dropdown and detect immediately
        dropdown.disabled = true;
        dropdown.style.opacity = '0.6';
        this.detectAndUpdateSymbol();
      } else {
        // Disable auto - enable dropdown
        dropdown.disabled = false;
        dropdown.style.opacity = '1';
      }
    });

    // Set initial state
    const autoDetect = document.getElementById('auto-detect');
    const dropdown = document.getElementById('currency-pair');
    if (autoDetect.checked) {
      dropdown.disabled = true;
      dropdown.style.opacity = '0.6';
    }

    // Handle radio buttons for risk amount
    const radioButtons = document.querySelectorAll('input[name="risk-type"]');
    radioButtons.forEach(radio => {
      radio.addEventListener('change', () => {
        this.handleRiskTypeChange();
        this.calculateLotSize();
      });
    });

    // Handle wallet address copy
    const walletAddress = document.getElementById('wallet-address');
    if (walletAddress) {
      walletAddress.addEventListener('click', () => {
        const fullAddress = walletAddress.getAttribute('data-full');
        navigator.clipboard.writeText(fullAddress).then(() => {
          const originalText = walletAddress.textContent;
          walletAddress.textContent = '✓ Copied!';
          walletAddress.style.color = '#4caf50';
          setTimeout(() => {
            walletAddress.textContent = originalText;
            walletAddress.style.color = '';
          }, 2000);
        }).catch(err => {
          console.error('Failed to copy:', err);
        });
      });
    }

    // Handle support section toggle
    const supportToggle = document.getElementById('support-toggle');
    if (supportToggle) {
      supportToggle.addEventListener('click', () => {
        const body = supportToggle.nextElementSibling;
        const icon = supportToggle.querySelector('.support-toggle-icon');
        const isHidden = body.style.display === 'none';
        body.style.display = isHidden ? 'block' : 'none';
        icon.textContent = isHidden ? '▼' : '▶';
      });
    }

    // Handle lot size copy
    const lotSizeElement = document.getElementById('lot-size');
    if (lotSizeElement) {
      lotSizeElement.addEventListener('click', () => {
        const lotSizeText = lotSizeElement.textContent;
        if (lotSizeText && lotSizeText !== '-') {
          // Extract only the number (remove " lots" text)
          const lotSizeValue = lotSizeText.replace(' lots', '').trim();
          navigator.clipboard.writeText(lotSizeValue).then(() => {
            const originalText = lotSizeElement.textContent;
            lotSizeElement.textContent = '✓ Copied!';
            setTimeout(() => {
              lotSizeElement.textContent = originalText;
            }, 1500);
          }).catch(err => {
            console.error('Failed to copy:', err);
          });
        }
      });
    }
  }

  toggleWidget() {
    const content = this.widget.querySelector('.lot-calc-content');
    const toggleBtn = document.getElementById('lot-calc-toggle');
    
    if (this.isVisible) {
      content.style.display = 'none';
      toggleBtn.textContent = '+';
      this.isVisible = false;
    } else {
      content.style.display = 'block';
      toggleBtn.textContent = '−';
      this.isVisible = true;
    }
  }

  toggleTheme() {
    const widget = document.getElementById('lot-calculator-widget');
    const themeBtn = document.getElementById('theme-toggle');
    const currentTheme = widget.getAttribute('data-theme') || 'dark';
    
    if (currentTheme === 'dark') {
      widget.setAttribute('data-theme', 'light');
      themeBtn.textContent = '☀️';
      localStorage.setItem('lot-calculator-theme', 'light');
    } else {
      widget.setAttribute('data-theme', 'dark');
      themeBtn.textContent = '🌙';
      localStorage.setItem('lot-calculator-theme', 'dark');
    }
  }

  loadTheme() {
    const savedTheme = localStorage.getItem('lot-calculator-theme') || 'dark';
    const widget = document.getElementById('lot-calculator-widget');
    const themeBtn = document.getElementById('theme-toggle');
    
    widget.setAttribute('data-theme', savedTheme);
    themeBtn.textContent = savedTheme === 'light' ? '☀️' : '🌙';
  }

  changeLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem('lot-calculator-lang', lang);
    this.updateTexts();
  }

  updateTexts() {
    const t = this.translations[this.currentLang];
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (t[key]) {
        element.textContent = t[key];
      }
    });

    // Update placeholder
    const customInput = document.getElementById('custom-risk-amount');
    if (customInput && t.enterAmount) {
      customInput.placeholder = t.enterAmount;
    }

    // Update language selector
    const langSelector = document.getElementById('language-selector');
    if (langSelector) {
      langSelector.value = this.currentLang;
    }
  }

  loadLanguage() {
    const savedLang = localStorage.getItem('lot-calculator-lang');
    
    // If not in localStorage, set default to EN
    if (!savedLang) {
      this.currentLang = 'en';
      localStorage.setItem('lot-calculator-lang', 'en');
    } else {
      this.currentLang = savedLang;
    }
    
    // Set language selector
    const langSelector = document.getElementById('language-selector');
    if (langSelector) {
      langSelector.value = this.currentLang;
    }
    
    // Update texts
    this.updateTexts();
  }

  autoFillCurrentPrice() {
    // Try to get current price from TradingView and set default stop distance
    setTimeout(() => {
      try {
        // Find element containing current price
        const priceElements = document.querySelectorAll('[class*="price"], [class*="last"], [data-name="legend-source-item"]');
        for (let element of priceElements) {
          const text = element.textContent.trim();
          const price = parseFloat(text.replace(/[^\d.-]/g, ''));
          if (price && price > 0 && price < 10) { // Reasonable price for forex
            // Set default distance based on currency pair
            const currencyPair = document.getElementById('currency-pair').value;
            let defaultDistance;
            if (currencyPair === 'XAUUSD') {
              defaultDistance = 0.5; // $0.5 for gold
            } else if (currencyPair.includes('JPY')) {
              defaultDistance = 0.50; // 50 pips for JPY pairs
            } else {
              defaultDistance = 0.0050; // 50 pips for major pairs
            }
            
            document.getElementById('stop-distance').value = defaultDistance;
            this.calculateLotSize();
            break;
          }
        }
      } catch (e) {
        // Set default stop distance
        document.getElementById('stop-distance').value = 0.0050;
      }
    }, 3000);
  }

  // Get contract size automatically by broker and currency pair
  getContractSize(broker, currencyPair) {
    const brokerConfig = {
      'exness': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'fxcm': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'ic-markets': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'xm': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 100, 'USOIL': 100, 'BTCUSD': 1
      },
      'pepperstone': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'oanda': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 1, 'USOIL': 1000, 'BTCUSD': 1
      },
      'forex-com': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'avatrade': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'AUDJPY': 100000, 'NZDJPY': 100000, 'CADJPY': 100000, 'CHFJPY': 100000,
        'EURGBP': 100000, 'EURAUD': 100000, 'EURNZD': 100000, 'EURCAD': 100000, 'EURCHF': 100000,
        'GBPAUD': 100000, 'GBPNZD': 100000, 'GBPCAD': 100000, 'GBPCHF': 100000,
        'AUDNZD': 100000, 'AUDCAD': 100000, 'AUDCHF': 100000,
        'NZDCAD': 100000, 'NZDCHF': 100000, 'CADCHF': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      }
    };

    return brokerConfig[broker]?.[currencyPair] || 100000; // Default 100k
  }

  handleRiskTypeChange() {
    const selectedRisk = document.querySelector('input[name="risk-type"]:checked').value;
    const customInput = document.getElementById('custom-risk-amount');
    
    if (selectedRisk === 'custom') {
      customInput.style.display = 'block';
      customInput.focus();
    } else {
      customInput.style.display = 'none';
    }
  }

  getRiskAmount() {
    const selectedRisk = document.querySelector('input[name="risk-type"]:checked').value;
    
    if (selectedRisk === 'custom') {
      return parseFloat(document.getElementById('custom-risk-amount').value) || 0;
    } else {
      return parseFloat(selectedRisk);
    }
  }

  calculateLotSize() {
    try {
      const stopDistance = parseFloat(document.getElementById('stop-distance').value) || 0;
      const riskAmount = this.getRiskAmount();
      const currencyPair = document.getElementById('currency-pair').value;
      const broker = document.getElementById('broker').value;

      if (!stopDistance || !riskAmount) {
        this.clearResults();
        return;
      }

      const contractSize = this.getContractSize(broker, currencyPair);
      const quoteToUSD = this.getQuoteToUSD(currencyPair);

      // Universal formula:
      // lotSize = riskAmount / (stopDistance × contractSize × quoteToUSD)
      const lotSize = riskAmount / (stopDistance * contractSize * quoteToUSD);

      document.getElementById('lot-size').textContent =
        (lotSize < 0.01 ? lotSize.toFixed(4) : lotSize.toFixed(2)) + ' lots';

    } catch (error) {
      console.error('Calculation error:', error);
      this.clearResults();
    }
  }

  /**
   * Returns the conversion rate from the pair's quote currency to USD.
   * - Quote = USD  → 1
   * - Quote = JPY  → 1 / USDJPY
   * - Quote = CHF  → 1 / USDCHF
   * - Quote = CAD  → 1 / USDCAD
   * - Quote = GBP  → GBPUSD
   * - Quote = AUD  → AUDUSD
   * - Quote = NZD  → NZDUSD
   */
  getQuoteToUSD(currencyPair) {
    // Fallback rates (updated April 2026)
    // Only need USD/quote or quote/USD rates to convert pip value → USD
    const rates = {
      'USDJPY': 159.0,  // 1 USD = 159 JPY  → 1 JPY = 1/159 USD
      'USDCHF': 0.784,  // 1 USD = 0.784 CHF → 1 CHF = 1/0.784 USD
      'USDCAD': 1.379,  // 1 USD = 1.379 CAD → 1 CAD = 1/1.379 USD
      'GBPUSD': 1.350,  // 1 GBP = 1.350 USD
      'AUDUSD': 0.708,  // 1 AUD = 0.708 USD
      'NZDUSD': 0.652,  // 1 NZD = 0.652 USD
    };

    // Live price from DOM is the price of the currently viewed pair.
    // Only useful when the pair itself is a USD/quote pair (e.g. USDJPY).
    const livePrice = this.getLivePriceFromDOM();
    const isUSDBase = currencyPair.startsWith('USD'); // e.g. USDJPY, USDCHF, USDCAD

    const quote = currencyPair.slice(-3);

    switch (quote) {
      case 'USD':
        // Quote is USD → pip value already in USD
        return 1;

      case 'JPY':
        // 1 JPY = 1/USDJPY USD
        // If viewing a USD/JPY pair live price is USDJPY itself
        return 1 / (isUSDBase && livePrice ? livePrice : rates['USDJPY']);

      case 'CHF':
        return 1 / (isUSDBase && livePrice ? livePrice : rates['USDCHF']);

      case 'CAD':
        return 1 / (isUSDBase && livePrice ? livePrice : rates['USDCAD']);

      case 'GBP':
        // 1 GBP = GBPUSD USD
        return rates['GBPUSD'];

      case 'AUD':
        return rates['AUDUSD'];

      case 'NZD':
        return rates['NZDUSD'];

      default:
        return 1;
    }
  }

  getLivePriceFromDOM() {
    try {
      const selectors = [
        '[class*="lastPrice"]',
        '[class*="last-price"]',
        '[class*="priceWrapper"] [class*="price"]',
        '[data-name="legend-source-item"] [class*="price"]',
      ];
      for (const sel of selectors) {
        const el = document.querySelector(sel);
        if (el) {
          const val = parseFloat(el.textContent.replace(/[^\d.]/g, ''));
          if (val && val > 0) return val;
        }
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  clearResults() {
    document.getElementById('lot-size').textContent = '-';
  }

  // Auto-detect symbol from TradingView
  setupSymbolDetection() {
    // Listen to clicks on watchlist and chart
    document.addEventListener('click', (e) => {
      // Only detect if auto is enabled
      const autoDetect = document.getElementById('auto-detect');
      if (!autoDetect || !autoDetect.checked) return;

      // Check if clicked on watchlist item or symbol
      const target = e.target.closest('[data-symbol], [class*="symbol"], [class*="row"]');
      if (target) {
        setTimeout(() => {
          this.detectAndUpdateSymbol();
        }, 100); // Reduce delay to 100ms
      }
    }, true); // Use capture phase to catch earlier

    // Check symbol immediately on load (if auto is enabled)
    setTimeout(() => {
      const autoDetect = document.getElementById('auto-detect');
      if (autoDetect && autoDetect.checked) {
        this.detectAndUpdateSymbol();
      }
    }, 2000);
  }

  detectAndUpdateSymbol() {
    try {
      let symbol = null;

      // Method 1: From chart header (fastest)
      const chartHeader = document.querySelector('[class*="chart-container"] [class*="symbol"]');
      if (chartHeader) {
        const text = chartHeader.textContent.trim().toUpperCase();
        const match = text.match(/([A-Z]{3,})/);
        if (match) symbol = match[1];
      }

      // Method 2: From page title
      if (!symbol) {
        const titleMatch = document.title.toUpperCase().match(/([A-Z]{3,})/);
        if (titleMatch) symbol = titleMatch[1];
      }

      // Method 3: From active watchlist item
      if (!symbol) {
        const activeItem = document.querySelector('[class*="active"] [data-symbol], [class*="selected"] [data-symbol]');
        if (activeItem) {
          symbol = (activeItem.getAttribute('data-symbol') || activeItem.textContent.trim()).toUpperCase();
        }
      }

      // Method 4: Scan page text for known symbols/aliases
      if (!symbol) {
        const allText = document.body.innerText.toUpperCase();
        const candidates = [
          'BTCUSD', 'BITCOIN', 'XAUUSD', 'GOLD',
          'EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD', 'USDCAD', 'NZDUSD',
          'EURJPY', 'GBPJPY', 'AUDJPY', 'NZDJPY', 'CADJPY', 'CHFJPY',
          'EURGBP', 'EURAUD', 'EURNZD', 'EURCAD', 'EURCHF',
          'GBPAUD', 'GBPNZD', 'GBPCAD', 'GBPCHF',
          'AUDNZD', 'AUDCAD', 'AUDCHF', 'NZDCAD', 'NZDCHF', 'CADCHF',
          'USOIL', 'CRUDE', 'WTI',
        ];
        for (const sym of candidates) {
          if (allText.includes(sym)) { symbol = sym; break; }
        }
      }

      if (symbol) {
        // Normalize: keep only A-Z (already uppercased above)
        symbol = symbol.replace(/[^A-Z]/g, '');

        const symbolMap = {
          'EURUSD': 'EURUSD', 'GBPUSD': 'GBPUSD', 'USDJPY': 'USDJPY',
          'USDCHF': 'USDCHF', 'AUDUSD': 'AUDUSD', 'USDCAD': 'USDCAD', 'NZDUSD': 'NZDUSD',
          'EURJPY': 'EURJPY', 'GBPJPY': 'GBPJPY', 'AUDJPY': 'AUDJPY', 'NZDJPY': 'NZDJPY',
          'CADJPY': 'CADJPY', 'CHFJPY': 'CHFJPY',
          'EURGBP': 'EURGBP', 'EURAUD': 'EURAUD', 'EURNZD': 'EURNZD',
          'EURCAD': 'EURCAD', 'EURCHF': 'EURCHF',
          'GBPAUD': 'GBPAUD', 'GBPNZD': 'GBPNZD', 'GBPCAD': 'GBPCAD', 'GBPCHF': 'GBPCHF',
          'AUDNZD': 'AUDNZD', 'AUDCAD': 'AUDCAD', 'AUDCHF': 'AUDCHF',
          'NZDCAD': 'NZDCAD', 'NZDCHF': 'NZDCHF', 'CADCHF': 'CADCHF',
          'XAUUSD': 'XAUUSD', 'GOLD': 'XAUUSD',
          'USOIL': 'USOIL', 'CRUDE': 'USOIL', 'WTI': 'USOIL', 'CL': 'USOIL',
          'BTCUSD': 'BTCUSD', 'BTCUSDT': 'BTCUSD', 'BITCOIN': 'BTCUSD', 'BTC': 'BTCUSD',
        };

        const mappedSymbol = symbolMap[symbol];
        if (mappedSymbol) {
          const dropdown = document.getElementById('currency-pair');
          if (dropdown && dropdown.value !== mappedSymbol) {
            dropdown.value = mappedSymbol;
            if (document.getElementById('stop-distance').value) {
              this.calculateLotSize();
            }
          }
        }
      }
    } catch (error) {
      // Symbol detection error - silently ignore
    }
  }

  // Auto-detect and fill stop distance from Long/Short Position dialog
  setupPositionDialogDetection() {
    // Method 1: Use MutationObserver to detect when position dialog opens
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // Element node
            // Check if this is a position dialog by data-dialog-name attribute
            const dialogName = node.getAttribute && node.getAttribute('data-dialog-name');
            
            if (dialogName === 'Long position' || dialogName === 'Short position') {
              // Wait a bit for dialog to fully render
              setTimeout(() => {
                this.extractStopDistanceFromDialog(node);
              }, 300);
            }
            
            // Also check children for dialog
            if (node.querySelector) {
              const childDialog = node.querySelector('[data-dialog-name="Long position"], [data-dialog-name="Short position"]');
              if (childDialog) {
                setTimeout(() => {
                  this.extractStopDistanceFromDialog(childDialog);
                }, 300);
              }
            }
          }
        });
      });
    });

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Method 2: Check if dialog already exists
    setTimeout(() => {
      const existingDialog = document.querySelector('[data-dialog-name="Long position"], [data-dialog-name="Short position"]');
      if (existingDialog) {
        this.extractStopDistanceFromDialog(existingDialog);
      }
    }, 1000);

    // Method 3: Listen for clicks on the page to detect dialog opening
    document.addEventListener('click', () => {
      setTimeout(() => {
        const dialog = document.querySelector('[data-dialog-name="Long position"], [data-dialog-name="Short position"]');
        if (dialog) {
          this.extractStopDistanceFromDialog(dialog);
        }
      }, 500);
    }, true);
  }

  extractStopDistanceFromDialog(dialogElement) {
    try {
      // Find Entry Price - support both Long and Short
      let entryPriceInput = dialogElement.querySelector('input[data-name="Risk/rewardlongEntryPrice"]');
      if (!entryPriceInput) {
        entryPriceInput = dialogElement.querySelector('input[data-name="Risk/rewardshortEntryPrice"]');
      }
      const entryPrice = entryPriceInput ? parseFloat(entryPriceInput.value) : null;
      
      // Find Stop Level Price - support both Long and Short
      let stopPriceInput = dialogElement.querySelector('input[data-name="Risk/rewardlongStopLevelPrice"]');
      if (!stopPriceInput) {
        stopPriceInput = dialogElement.querySelector('input[data-name="Risk/rewardshortStopLevelPrice"]');
      }
      const stopPrice = stopPriceInput ? parseFloat(stopPriceInput.value) : null;

      // Calculate and fill stop distance
      if (entryPrice && stopPrice && entryPrice !== stopPrice) {
        const stopDistance = Math.abs(entryPrice - stopPrice);

        // Fill into widget
        const stopDistanceInput = document.getElementById('stop-distance');
        if (stopDistanceInput) {
          stopDistanceInput.value = stopDistance;
          
          // Trigger calculation
          this.calculateLotSize();
        }
      }

      // Also listen for changes in the dialog inputs (only add listener once)
      if (entryPriceInput && !entryPriceInput.hasAttribute('data-listener-added')) {
        entryPriceInput.setAttribute('data-listener-added', 'true');
        entryPriceInput.addEventListener('input', () => {
          setTimeout(() => this.extractStopDistanceFromDialog(dialogElement), 200);
        });
      }
      
      if (stopPriceInput && !stopPriceInput.hasAttribute('data-listener-added')) {
        stopPriceInput.setAttribute('data-listener-added', 'true');
        stopPriceInput.addEventListener('input', () => {
          setTimeout(() => this.extractStopDistanceFromDialog(dialogElement), 200);
        });
      }

    } catch (error) {
      console.error('Error extracting stop distance:', error);
    }
  }

  // Add drag & drop functionality
  makeDraggable() {
    const header = document.getElementById('widget-header');
    const widget = document.getElementById('lot-calculator-widget');
    
    if (!header || !widget) {
      console.error('Cannot setup drag: header or widget not found');
      return;
    }
    
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    // Get current position from localStorage if available
    const savedPosition = localStorage.getItem('lot-calculator-position');
    if (savedPosition) {
      try {
        const position = JSON.parse(savedPosition);
        widget.style.left = position.x + 'px';
        widget.style.top = position.y + 'px';
        widget.style.right = 'auto';
        xOffset = position.x;
        yOffset = position.y;
      } catch (e) {
        console.error('Error loading saved position:', e);
      }
    }

    // Drag move handler
    const dragMove = (e) => {
      if (isDragging) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;

        // Limit within viewport
        const rect = widget.getBoundingClientRect();
        const maxX = window.innerWidth - rect.width;
        const maxY = window.innerHeight - rect.height;

        currentX = Math.max(0, Math.min(currentX, maxX));
        currentY = Math.max(0, Math.min(currentY, maxY));

        xOffset = currentX;
        yOffset = currentY;

        widget.style.left = currentX + 'px';
        widget.style.top = currentY + 'px';
        widget.style.right = 'auto';
      }
    };

    // Drag end handler
    const dragEnd = (e) => {
      if (isDragging) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
        header.style.cursor = 'grab';

        // Save position to localStorage
        try {
          localStorage.setItem('lot-calculator-position', JSON.stringify({
            x: currentX,
            y: currentY
          }));
        } catch (e) {
          console.error('Error saving position:', e);
        }
        
        // Remove global listeners
        document.removeEventListener('mousemove', dragMove, true);
        document.removeEventListener('mouseup', dragEnd, true);
      }
    };

    // Drag start handler
    const dragStart = (e) => {
      // Only start drag if clicking on header (not on buttons or selects)
      const isClickOnControl = e.target.closest('button') || 
                               e.target.closest('select') || 
                               e.target.closest('input');
      
      if (!isClickOnControl && (e.target === header || header.contains(e.target))) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
        isDragging = true;
        header.style.cursor = 'grabbing';
        
        // Add global listeners only when dragging
        document.addEventListener('mousemove', dragMove, true);
        document.addEventListener('mouseup', dragEnd, true);
      }
    };

    // Use capture phase and stop propagation to prevent conflicts with TradingView
    header.addEventListener('mousedown', dragStart, true);
  }
}

// Initialize calculator when page loads
if (window.location.hostname.includes('tradingview.com')) {
  new LotCalculator();
}