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
    // Đợi trang load xong
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.createWidget());
    } else {
      this.createWidget();
    }
  }

  createWidget() {
    // Tạo widget calculator đơn giản
    this.widget = document.createElement('div');
    this.widget.id = 'lot-calculator-widget';
    this.widget.innerHTML = `
      <div class="lot-calc-header" id="widget-header">
        <h3 data-i18n="title">📊 Lot Calculator</h3>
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
            <label><span data-i18n="currencyPair">Cặp tiền</span>:</label>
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
                <option value="EURGBP">EUR/GBP</option>
                <option value="EURAUD">EUR/AUD</option>
                <option value="AUDJPY">AUD/JPY</option>
                <option value="XAUUSD">XAU/USD</option>
                <option value="USOIL">US OIL</option>
                <option value="BTCUSD">BTC/USD</option>
              </select>
            </div>
          </div>
          
          <div class="input-group half">
            <label><span data-i18n="broker">Sàn</span>:</label>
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
          <label><span data-i18n="riskAmount">Risk Amount ($)</span>:</label>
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
          <label><span data-i18n="stopDistance">Chênh lệch Stop</span>:</label>
          <input type="number" id="stop-distance" placeholder="0.0050" step="0.0001" value="">
        </div>
        
        <div class="result-section">
          <div class="result-item highlight">
            <span><span data-i18n="lotSize">Số lot cần vào</span>:</span>
            <span id="lot-size">-</span>
          </div>
        </div>
      </div>
    `;

    // Thêm vào trang
    document.body.appendChild(this.widget);

    // Bind events
    this.bindEvents();
    
    // Load saved theme
    this.loadTheme();
    
    // Load saved language
    this.loadLanguage();
    
    // Thêm drag functionality
    this.makeDraggable();
    
    // Thêm auto-detect symbol từ TradingView
    this.setupSymbolDetection();
    
    // Auto-fill giá hiện tại nếu có thể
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

    // Auto calculate khi thay đổi bất kỳ input nào
    const inputs = ['stop-distance', 'custom-risk-amount'];
    inputs.forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        this.calculateLotSize();
      });
    });

    // Auto calculate khi thay đổi dropdown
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
        // Bật auto - disable dropdown và detect ngay
        dropdown.disabled = true;
        dropdown.style.opacity = '0.6';
        this.detectAndUpdateSymbol();
      } else {
        // Tắt auto - enable dropdown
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

    // Handle radio buttons cho risk amount
    const radioButtons = document.querySelectorAll('input[name="risk-type"]');
    radioButtons.forEach(radio => {
      radio.addEventListener('change', () => {
        this.handleRiskTypeChange();
        this.calculateLotSize();
      });
    });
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
        // Keep emoji for title
        if (key === 'title') {
          element.textContent = '📊 ' + t[key];
        } else {
          element.textContent = t[key];
        }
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
    
    // Nếu chưa có trong localStorage, set mặc định là EN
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
    // Cố gắng lấy giá hiện tại từ TradingView và set stop distance mặc định
    setTimeout(() => {
      try {
        // Tìm element chứa giá hiện tại
        const priceElements = document.querySelectorAll('[class*="price"], [class*="last"], [data-name="legend-source-item"]');
        for (let element of priceElements) {
          const text = element.textContent.trim();
          const price = parseFloat(text.replace(/[^\d.-]/g, ''));
          if (price && price > 0 && price < 10) { // Giá hợp lý cho forex
            // Set chênh lệch mặc định dựa trên cặp tiền
            const currencyPair = document.getElementById('currency-pair').value;
            let defaultDistance;
            if (currencyPair === 'XAUUSD') {
              defaultDistance = 0.5; // $0.5 cho gold
            } else if (currencyPair.includes('JPY')) {
              defaultDistance = 0.50; // 50 pips cho JPY pairs
            } else {
              defaultDistance = 0.0050; // 50 pips cho major pairs
            }
            
            document.getElementById('stop-distance').value = defaultDistance;
            this.calculateLotSize();
            break;
          }
        }
      } catch (e) {
        console.log('Không thể tự động lấy giá hiện tại');
        // Set default stop distance
        document.getElementById('stop-distance').value = 0.0050;
      }
    }, 3000);
  }

  // Lấy contract size tự động theo broker và cặp tiền
  getContractSize(broker, currencyPair) {
    const brokerConfig = {
      'exness': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000, 
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'fxcm': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'ic-markets': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'xm': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
        'XAUUSD': 100, 'USOIL': 100, 'BTCUSD': 1
      },
      'pepperstone': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'oanda': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
        'XAUUSD': 1, 'USOIL': 1000, 'BTCUSD': 1
      },
      'forex-com': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
        'XAUUSD': 100, 'USOIL': 1000, 'BTCUSD': 1
      },
      'avatrade': {
        'EURUSD': 100000, 'GBPUSD': 100000, 'USDCHF': 100000, 'AUDUSD': 100000,
        'USDCAD': 100000, 'NZDUSD': 100000, 'USDJPY': 100000,
        'EURJPY': 100000, 'GBPJPY': 100000, 'EURGBP': 100000, 'EURAUD': 100000, 'AUDJPY': 100000,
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

      // Lấy contract size
      const contractSize = this.getContractSize(broker, currencyPair);

      // Tính lot size trực tiếp từ chênh lệch giá
      let lotSize;
      
      if (currencyPair.includes('JPY')) {
        // JPY pairs: cần chia cho current price vì quote currency là JPY
        const currentPrice = this.getCurrentPrice();
        lotSize = riskAmount / (stopDistance * contractSize / currentPrice);
      } else {
        // Major pairs và Gold: quote currency là USD
        // Với EUR/USD, chênh lệch 0.223 quá lớn, có thể là lỗi input
        // Thông thường chênh lệch EUR/USD chỉ 0.0050 (50 pips)
        lotSize = riskAmount / (stopDistance * contractSize);
      }
      
      // Debug log
      console.log('=== SIMPLE CALCULATION ===');
      console.log('Currency Pair:', currencyPair);
      console.log('Stop Distance:', stopDistance);
      console.log('Risk Amount:', riskAmount);
      console.log('Contract Size:', contractSize);
      if (currencyPair.includes('JPY')) {
        console.log('Current Price (for JPY):', this.getCurrentPrice());
      }
      console.log('Calculated Lot Size:', lotSize);
      console.log('========================');

      // Hiển thị kết quả với nhiều chữ số thập phân hơn
      if (lotSize < 0.01) {
        document.getElementById('lot-size').textContent = lotSize.toFixed(4) + ' lots';
      } else {
        document.getElementById('lot-size').textContent = lotSize.toFixed(2) + ' lots';
      }

    } catch (error) {
      console.error('Lỗi tính toán:', error);
      this.clearResults();
    }
  }

  getCurrentPrice() {
    try {
      const currencyPair = document.getElementById('currency-pair').value;
      
      // Cố gắng lấy giá hiện tại từ TradingView
      const priceElements = document.querySelectorAll('[class*="price"], [class*="last"], [data-name="legend-source-item"]');
      for (let element of priceElements) {
        const text = element.textContent.trim();
        const price = parseFloat(text.replace(/[^\d.-]/g, ''));
        
        // Kiểm tra giá có hợp lý cho từng cặp tiền không
        if (price && price > 0) {
          if (currencyPair.includes('JPY') && price >= 80 && price <= 200) {
            return price; // JPY pairs: 80-200
          } else if (currencyPair === 'XAUUSD' && price >= 1500 && price <= 3000) {
            return price; // Gold: 1500-3000
          } else if (currencyPair === 'USOIL' && price >= 40 && price <= 120) {
            return price; // Oil: 40-120
          } else if (currencyPair === 'BTCUSD' && price >= 15000 && price <= 100000) {
            return price; // Bitcoin: 15000-100000
          } else if (!currencyPair.includes('JPY') && !currencyPair.includes('XAU') && !currencyPair.includes('OIL') && !currencyPair.includes('BTC') && price >= 0.5 && price <= 2.0) {
            return price; // Major pairs: 0.5-2.0
          }
        }
      }
    } catch (e) {
      console.log('Không thể lấy giá từ TradingView, dùng giá mặc định');
    }
    
    // Fallback prices theo cặp tiền
    const currencyPair = document.getElementById('currency-pair').value;
    const fallbackPrices = {
      'USDJPY': 147.0,
      'EURUSD': 1.1000,
      'GBPUSD': 1.2500,
      'USDCHF': 0.9000,
      'AUDUSD': 0.6500,
      'USDCAD': 1.3500,
      'NZDUSD': 0.6000,
      'EURJPY': 162.0,
      'GBPJPY': 184.0,
      'EURGBP': 0.8500,
      'EURAUD': 1.6500,
      'AUDJPY': 95.0,
      'XAUUSD': 2000.0,
      'USOIL': 75.0,
      'BTCUSD': 45000.0
    };
    
    return fallbackPrices[currencyPair] || 147.0;
  }

  clearResults() {
    document.getElementById('lot-size').textContent = '-';
  }

  // Tự động nhận diện symbol từ TradingView
  setupSymbolDetection() {
    // Lắng nghe click trên watchlist và chart
    document.addEventListener('click', (e) => {
      // Chỉ detect nếu auto được bật
      const autoDetect = document.getElementById('auto-detect');
      if (!autoDetect || !autoDetect.checked) return;

      // Check nếu click vào watchlist item hoặc symbol
      const target = e.target.closest('[data-symbol], [class*="symbol"], [class*="row"]');
      if (target) {
        setTimeout(() => {
          this.detectAndUpdateSymbol();
        }, 100); // Giảm delay xuống 100ms
      }
    }, true); // Use capture phase để bắt sớm hơn

    // Check symbol ngay khi load (nếu auto được bật)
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

      // Phương pháp 1: Từ chart header (nhanh nhất)
      const chartHeader = document.querySelector('[class*="chart-container"] [class*="symbol"]');
      if (chartHeader) {
        const text = chartHeader.textContent.trim();
        const match = text.match(/([A-Z]{3,})/);
        if (match) {
          symbol = match[1];
        }
      }

      // Phương pháp 2: Từ title
      if (!symbol) {
        const titleMatch = document.title.match(/([A-Z]{3,})/);
        if (titleMatch) {
          symbol = titleMatch[1];
        }
      }

      // Phương pháp 3: Từ active watchlist item
      if (!symbol) {
        const activeItem = document.querySelector('[class*="active"] [data-symbol], [class*="selected"] [data-symbol]');
        if (activeItem) {
          symbol = activeItem.getAttribute('data-symbol') || activeItem.textContent.trim();
        }
      }

      // Phương pháp 4: Từ bất kỳ text nào có chứa symbol
      if (!symbol) {
        const allText = document.body.innerText;
        const symbols = ['EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD', 'USDCAD', 'NZDUSD',
                        'EURJPY', 'GBPJPY', 'EURGBP', 'EURAUD', 'AUDJPY',
                        'XAUUSD', 'USOIL', 'BTCUSD', 'CRUDE', 'WTI'];
        for (let sym of symbols) {
          if (allText.includes(sym)) {
            symbol = sym;
            break;
          }
        }
      }

      if (symbol) {
        // Normalize symbol (remove spaces, special chars)
        symbol = symbol.replace(/[^A-Z]/g, '').toUpperCase();
        
        // Map symbol sang format của extension (bao gồm aliases)
        const symbolMap = {
          'EURUSD': 'EURUSD',
          'GBPUSD': 'GBPUSD', 
          'USDJPY': 'USDJPY',
          'USDCHF': 'USDCHF',
          'AUDUSD': 'AUDUSD',
          'USDCAD': 'USDCAD',
          'NZDUSD': 'NZDUSD',
          'EURJPY': 'EURJPY',
          'GBPJPY': 'GBPJPY',
          'EURGBP': 'EURGBP',
          'EURAUD': 'EURAUD',
          'AUDJPY': 'AUDJPY',
          'XAUUSD': 'XAUUSD',
          'GOLD': 'XAUUSD',
          'USOIL': 'USOIL',
          'CRUDE': 'USOIL',
          'WTI': 'USOIL',
          'CL': 'USOIL',
          'BTCUSD': 'BTCUSD',
          'BITCOIN': 'BTCUSD',
          'BTC': 'BTCUSD'
        };

        const mappedSymbol = symbolMap[symbol];
        if (mappedSymbol) {
          const dropdown = document.getElementById('currency-pair');
          if (dropdown && dropdown.value !== mappedSymbol) {
            dropdown.value = mappedSymbol;
            console.log('🎯 Auto-detected symbol:', symbol, '→', mappedSymbol);
            // Trigger calculation nếu có đủ thông tin
            if (document.getElementById('stop-distance').value) {
              this.calculateLotSize();
            }
          }
        } else {
          console.log('⚠️ Symbol not mapped:', symbol);
        }
      }
    } catch (error) {
      console.log('Symbol detection error:', error);
    }
  }

  // Thêm tính năng drag & drop
  makeDraggable() {
    const header = document.getElementById('widget-header');
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    // Lấy vị trí hiện tại từ localStorage nếu có
    const savedPosition = localStorage.getItem('lot-calculator-position');
    if (savedPosition) {
      const position = JSON.parse(savedPosition);
      this.widget.style.left = position.x + 'px';
      this.widget.style.top = position.y + 'px';
      this.widget.style.right = 'auto';
      xOffset = position.x;
      yOffset = position.y;
    }

    header.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);

    function dragStart(e) {
      initialX = e.clientX - xOffset;
      initialY = e.clientY - yOffset;

      if (e.target === header || header.contains(e.target)) {
        isDragging = true;
        header.style.cursor = 'grabbing';
      }
    }

    function drag(e) {
      if (isDragging) {
        e.preventDefault();
        
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;

        // Giới hạn trong viewport
        const rect = document.querySelector('#lot-calculator-widget').getBoundingClientRect();
        const maxX = window.innerWidth - rect.width;
        const maxY = window.innerHeight - rect.height;

        currentX = Math.max(0, Math.min(currentX, maxX));
        currentY = Math.max(0, Math.min(currentY, maxY));

        xOffset = currentX;
        yOffset = currentY;

        const widget = document.querySelector('#lot-calculator-widget');
        widget.style.left = currentX + 'px';
        widget.style.top = currentY + 'px';
        widget.style.right = 'auto';
      }
    }

    function dragEnd(e) {
      if (isDragging) {
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
        header.style.cursor = 'grab';

        // Lưu vị trí vào localStorage
        localStorage.setItem('lot-calculator-position', JSON.stringify({
          x: currentX,
          y: currentY
        }));
      }
    }
  }
}

// Khởi tạo calculator khi trang load
if (window.location.hostname.includes('tradingview.com')) {
  new LotCalculator();
}