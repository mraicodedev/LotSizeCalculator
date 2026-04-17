# TradingView Lot Calculator Extension

Extension Chrome giúp tính toán số lot cần thiết cho trading trên TradingView dựa trên quản lý rủi ro.

## 🚀 Tính năng

- **Tính toán lot size tự động** dựa trên % risk và stop loss
- **Hỗ trợ nhiều cặp tiền tệ**: EUR/USD, GBP/USD, USD/JPY, XAU/USD, v.v.
- **Tương thích với các loại sàn**: Standard, Mini, Micro lots
- **Giao diện thân thiện** tích hợp trực tiếp vào TradingView
- **Tự động lấy giá hiện tại** từ chart (nếu có thể)

## 📦 Cài đặt

1. **Tải extension:**
   - Tải toàn bộ thư mục này về máy
   - Hoặc clone repository: `git clone [repo-url]`

2. **Cài đặt vào Chrome:**
   - Mở Chrome và vào `chrome://extensions/`
   - Bật "Developer mode" ở góc phải trên
   - Click "Load unpacked" và chọn thư mục extension
   - Extension sẽ xuất hiện trong danh sách

3. **Sử dụng:**
   - Mở trang TradingView
   - Widget calculator sẽ tự động hiện ở góc phải màn hình
   - Nhập thông tin và xem kết quả tính toán

## 🎯 Cách sử dụng

### Thông tin cần nhập:

1. **Số dư tài khoản ($)**: Tổng số tiền trong tài khoản trading
2. **% Risk mỗi lệnh**: Phần trăm tài khoản bạn sẵn sàng rủi ro (thường 1-3%)
3. **Cặp tiền**: Chọn cặp tiền bạn muốn trade
4. **Sàn giao dịch**: Loại lot của broker (Standard/Mini/Micro)
5. **Giá vào lệnh**: Giá dự định vào lệnh
6. **Giá stop loss**: Giá stop loss của bạn

### Kết quả hiển thị:

- **Số pips rủi ro**: Khoảng cách từ entry đến stop loss
- **Số tiền rủi ro**: Số tiền thực tế bạn có thể mất
- **Số lot cần vào**: Kết quả chính - số lot để vào lệnh
- **Giá trị 1 pip**: Giá trị tiền của 1 pip với lot size hiện tại

## 🔧 Công thức tính toán

```
Số tiền rủi ro = Số dư tài khoản × % Risk / 100
Số pips rủi ro = |Giá vào lệnh - Giá stop loss|
Giá trị 1 pip = Contract Size × Pip Size / Exchange Rate (nếu cần)
Số lot = Số tiền rủi ro / (Số pips rủi ro × Giá trị 1 pip)
```

## 📋 Ví dụ sử dụng

**Tình huống:**
- Tài khoản: $10,000
- Risk: 2%
- Cặp tiền: EUR/USD
- Entry: 1.1000
- Stop loss: 1.0950
- Broker: Standard lot

**Kết quả:**
- Số pips rủi ro: 50 pips
- Số tiền rủi ro: $200
- Số lot cần vào: 0.40 lots
- Giá trị 1 pip: $10

## 🎨 Giao diện

Extension có giao diện tối tương thích với TradingView:
- Widget có thể thu gọn/mở rộng
- Tự động tính toán khi thay đổi input
- Responsive trên các kích thước màn hình
- Hiệu ứng animation mượt mà

## ⚙️ Cấu hình

### Các loại sàn được hỗ trợ:
- **Standard**: 1 lot = 100,000 đơn vị tiền tệ
- **Mini**: 1 lot = 10,000 đơn vị tiền tệ  
- **Micro**: 1 lot = 1,000 đơn vị tiền tệ

### Cặp tiền được hỗ trợ:
- Major pairs: EUR/USD, GBP/USD, USD/JPY, USD/CHF
- Commodity pairs: AUD/USD, USD/CAD, NZD/USD
- Metals: XAU/USD (Gold)

## 🔒 Bảo mật

Extension chỉ hoạt động trên domain TradingView và không thu thập dữ liệu cá nhân. Tất cả tính toán được thực hiện locally trên trình duyệt.

## 🐛 Báo lỗi

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra Console (F12) để xem lỗi
2. Đảm bảo đang ở trang TradingView
3. Thử refresh trang và extension

## 📝 Changelog

### v1.0.0
- Phiên bản đầu tiên
- Tính toán lot size cơ bản
- Hỗ trợ các cặp tiền chính
- Giao diện tích hợp TradingView

## 🤝 Đóng góp

Mọi đóng góp và phản hồi đều được hoan nghênh! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License - Sử dụng tự do cho mục đích cá nhân và thương mại.