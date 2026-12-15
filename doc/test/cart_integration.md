---
description: 測試案例規格 - 購物車與預約結帳系統整合 (cart_integration)
---

> 狀態：初始為 [ ]、完成為 [x]
> 注意：狀態只能在測試全數通過驗收後由流程更新。
> 測試類型：結帳合約、參數序列化、多品項精度、空車防呆

---

## [x] 【結帳合約】結帳按鈕生成合法之預約頁面跳轉 URL
**範例輸入**：購物車內有 2 件商品
**期待輸出**：結帳按鈕之 `href` 指向 `booking.html`，並正確帶入 `cart_total` 與 `cart_items` JSON 參數。

---

## [x] 【參數序列化】購物車清單序列化為 URL 安全編碼
**範例輸入**：商品名稱包含特殊字元或中文字串
**期待輸出**：`encodeURIComponent` 正確編碼，於目的地頁面可 100% 還原解析。

---

## [x] 【多品項精度】多品項多數量加乘計算精度至 1 元
**範例輸入**：多款商品不同單價與數量組合加乘
**期待輸出**：總金額無浮點數誤差，精確至個位數正整數。

---

## [x] 【空車防呆】購物車為空時禁用結帳按鈕
**範例輸入**：清空購物車
**期待輸出**：結帳按鈕套用 disabled 樣式，防止空單送出。

---

## [x] 【金流跳轉】購物車依目前來源自動解析本機或 Render 金流端點並發起 LINE Pay Sandbox 結帳
**範例輸入**：分別於 `127.0.0.1:5000` 與 `doterra-two.vercel.app` 來源呼叫 `resolvePaymentEndpoints()` 及 `checkoutWithLinePay()`
**期待輸出**：本機端依序探測本機 Flask、線上端指向 `https://doterra-73pv.onrender.com/api/payments/create`，並以 `provider: 'linepay'` 發起結帳請求。
