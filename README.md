# 現代精油心靈指引卡 · 雫之洞悉 · 返魂堂
> **MODERN OIL ORACLE** —— 結合多特瑞純粹植物精油與日系塔羅直覺的 3 分鐘身心校準、植物芳香文化圖鑑與六大 Agent 專業分工電商平台。

[![Vercel Deployment](https://img.shields.io/badge/Vercel-READY-355343?logo=vercel&logoColor=white)](https://doterra-two.vercel.app/)
[![Render Backend](https://img.shields.io/badge/Render-Online-22c55e?logo=render&logoColor=white)](https://doterra-73pv.onrender.com/health)
[![Supabase Database](https://img.shields.io/badge/Supabase-Healthy-3ecf8e?logo=supabase&logoColor=white)](https://supabase.com/)
[![GitHub Actions CI](https://img.shields.io/badge/CI-Passing-brightgreen?logo=githubactions&logoColor=white)](https://github.com/nm2y2nhwbm-hue/doterra/actions)
[![Agent Architecture](https://img.shields.io/badge/Architecture-6--Agent%20System-blueviolet)](AGENTS.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📖 1. 專案名稱與一句話介紹

**雫之洞悉 · 返魂堂（MODERN OIL ORACLE）** 是一套以日式款待美學（おもてなし）為核心打造的現代精油心靈互動系統。為繁忙的高壓現代人提供 3 分鐘身心自我校準儀式，無縫串聯 **LINE 官方帳號**、**LIFF 全螢幕抽卡**、**131 款植物文化精油圖鑑**、**全站日式側滑購物車與全頁管理面板**、**線上預約接待後台**、**雲端庫存儀表板與 iOS 捷徑自動化** 及 **六大 Agent 專業分工體系**。

* **正式線上展示站**：[https://doterra-two.vercel.app/](https://doterra-two.vercel.app/)
* **LINE 官方應用入口**：[https://miniapp.line.me/2010916161-HrIOEAda](https://miniapp.line.me/2010916161-HrIOEAda)
* **後端 API 伺服器**：[https://doterra-73pv.onrender.com/](https://doterra-73pv.onrender.com/)

---

## ✨ 2. 功能特色列表

* 🔮 **12 大主題牌陣線上抽卡**
  * **🪞 鏡子（模式 1~5）**：照看當下·今日能量、生活導引、三牌陣（身心靈深度解析）、探索自我與單一指示牌。
  * **🌊 河流（模式 6~10）**：時間流動·月運勢、二選一決策與年度生命軌跡梳理。
  * **⛩️ 岔路（模式 11~12）**：十字路口·重大人生決策與深度心靈香氣解方。
* 🛒 **全站日式側滑購物車 (Cart Drawer) 與選品商城**
  * 日式極簡側滑抽屜體驗，支援數量增減、購物袋清空、商品移除與即時建議零售價總計。
  * 採用 `localStorage` 本地狀態持久化管理，關閉網頁或跨頁切換不遺失選品。
  * 一鍵將所選精油與禮盒資訊帶入貴賓預約表單進行結帳諮詢。
* 🏷️ **多特瑞官方單一「建議零售價」與容量規格透明機制**
  * 徹底去除雙軌定價疑惑，全站 131 款精油與 4 大禮盒全面採用台灣多特瑞官方單一「建議零售價」。
  * 規格嚴格落實多特瑞官方標準（15ml / 5ml / 10ml 滾珠 / 115ml 基底油）。
  * 首頁 4 大禮盒（鏡子組 NT$1,845、河流組 NT$1,965、岔路組 NT$4,895、客製滾珠油 NT$1,040）容量與價值精準對等。
* 🌿 **131 款「精油圖鑑 · 植物芳香與位格全書」**
  * 完整收錄 131 款純粹單方與複方精油，提供「中柱、右柱、左柱」三大位格歸屬、建議零售價與規格速查。
  * 嚴格落實《台日雙軌滾動式合規守護規範 v3.0》：徹底移除醫療與背書用語，將**`『植物精油』`（傳統文獻記載參考）**封裝於預設收合之「植物文化與古籍小百科」`<details>` 折疊區塊，與商品規格、價格及按鈕明確隔離，並於所有公開頁面頁尾固定渲染法定【合規聲明】。
* 📲 **LINE 官方帳號與 LIFF 原生無縫整合**
  * 圖文選單點選文字即時辨識，後台回傳帶直跳按鈕之 Flex Message 卡片。
  * 支援短效 Opaque Handoff 憑證，防止體驗碼於 URL 或前台被篡改偽造。
* 🛡️ **頂級資安防禦與權限架構**
  * **反向代理真實 IP 辨識**：支援 Cloudflare 與 Render 多層代理標頭防偽。
  * **Stored XSS 防禦**：管理後台對預約人欄位全面採用純文字實體編碼跳脫。
  * **Edge Function 白名單驗證**：庫存同步函式嚴格校驗管理員 JWT 與資料表白名單。
* 📊 **行動友善日式管理後台**
  * **受付處（reception.html）**：預約清單、受付編號檢索、抽牌明細展開與處理狀態管理。
  * **庫存儀表板（inventory.html）**：瓶數即時統計、60 天效期預警、相機掃描條碼與 Google 試算表雙向同步。
  * **站點監控中心（sites.html）**：GitHub、Render、Vercel、Supabase 與 LINE Webhook 全站健康探測。

---

## 🏛️ 3. 六大 Agent 專業分工體系 (Six-Agent Architecture · 全端自動化編制)

專案全面落實「測試先行 (TDD)、後端接力、前端收斂、自動化串接」之六星專業分工與目錄級權責分立，嚴禁越權跨目錄修改：

| 代理人角色 | 專屬目錄 | 職責與管轄範圍 |
| :--- | :--- | :--- |
| 🛡️ **Agent 1（品管與測試工程師）** | [`/tests/`](tests/)、[`/doc/test/`](doc/test/) | 第一順位品質守護，全站 12 大深度測試矩陣（Testing Depth 2.0）、CI/CD 管線（`.github/workflows/ci.yml` · Python 3.13 + Node 20）、對標林鼎淵（Dean Lin）《Vibe Coding Testing Practice》五步防呆 SOP，收錄完整教學規範、MSW Mock 伺服器與 DevPanel 測試面板資產（[`doc/test/reference-vibe-testing/`](doc/test/reference-vibe-testing/) 與 [`tests/reference/`](tests/reference/)） |
| ⚙️ **Agent 2（後端工程師）** | [`/api/`](api/)、`line_bot.py`、`router.py`、[`/core/`](core/)、[`/adapters/`](adapters/) | 核心業務邏輯與 API 路由藍圖（`/health`, `/api/oils`, `/api/draws`, `/api/payments/create`）、LINE Webhook 防回音路由、Supabase RPC 安全互動與金流訂單持久化 |
| 🎨 **Agent 3（前端切版工程師）** | [`/components/`](components/)、[`/static/`](static/)（`/frontend/` 目前規劃中） | 日式美學 UI 元件庫（側滑購物車 Drawer、首頁選品、圖鑑彈窗）、`DESIGN.md` 配色字體規範、TW-JP v3.0 折疊隔離與頁尾合規聲明、發布目錄 [`/static/`](static/) 與全站 XSS `escapeHtml` 實體轉義（`/frontend/` 為後續 React 演進規劃目錄，暫不建空殼） |
| 📦 **Agent 4（商品與文案主編）** | [`/catalog/`](catalog/)、`doterra.csv`、`indicator_cards.csv` | 131 款精油資料庫母體、官方單一建議零售價審定、官方標準容量規範、TW-JP v3.0 去醫療化合規文案把關（`『植物精油』`·傳統文獻記載參考）與商品圖鑑同步工具（`sync_catalog.py`） |
| 💳 **Agent 5（維運與金流工程師）** | [`/infra/`](infra/)、[`/supabase/`](supabase/) | 自訂獨立頂級網域 DNS 解析配置、Vercel 邊緣 CDN、Render 外部 Ingress 活躍保溫探測、LINE Pay v3 Sandbox 金流架構與 Supabase RLS / Edge Functions 安全管理 |
| 📱 **Agent 6（iOS 捷徑與自動化工程師）** | [`/shortcuts/`](shortcuts/) | 負責維護 `/shortcuts/oil_inventory_shortcut_v4.0.3.md` 的精油庫存管理 iOS 捷徑規格與 GAS 腳本（`JIN.md`），當前端或 GAS API 結構與合規標籤（`『植物精油』`）變動時比對並確保參數與字典同步 |

---

### 🛡️ 3.1 兩分支防呆保護機制（`main` / `cart` 模式）

專案嚴格維持 GitHub 兩分支模式，貫徹日本 5S 與工程防護規範：
1. **👑 1. 主分支 (`main`)**：唯一的 Production Source of Truth，受分支保護，嚴禁未經測試或未經使用者授權直接 commit／push。
2. **🛡️ 2. 測試工作分支 (`test/cart-management`，即 `cart` 分支)**：本專案唯一的開發與測試分支，嚴禁建立第三條分支；所有新功能、TW-JP v3.0 合規修訂與測試皆於此分支進行。
3. **🚦 品質驗收鐵律**：**「於測試分支執行 `python tests/run_all_tests.py` 與 `git diff --check` 獲得 100% 綠燈驗收通過並經使用者確認後，才准合併至主分支 `main`」**。

---

### ⚡ 3.1 Antigravity 團隊協同與裂變標準指令庫

在 Google Antigravity 2.0 桌面端或 IDE 中，可直接在對話框複製貼上下列標準指令：

#### 🚀 指令 A：六星 Subagent 協同團隊裂變標準指令（全自動模式）
```text
/teamwork-preview 請讀取本專案根目錄之 AGENTS.md，嚴格依據最新「六星專業分工架構（全端自動化編制）」組建協同團隊。

【重要命名要求】：調用 Subagent 時，請將各子代理的 Role（名稱）嚴格命名為帶有編號的完整格式，不得省略 Agent 編號：

1. Role: "Agent 1: 品管與測試工程師 (/tests/, CI/CD)"
   - 專屬邊界 `/tests/`：第一順位品質守護，優先執行全站 12 大深度自動化測試矩陣（`run_all_tests.py`）與全站「照妖鏡」資安與 TW-JP v3.0 合規審計，產出驗收報告與待修清單。
2. Role: "Agent 2: 後端工程師 (/api/, line_bot.py, router.py, /core/, /adapters/)"
   - 專屬邊界 `/api/`、`line_bot.py`、`router.py`、`/core/`、`/adapters/`：依據 Agent 1 驗收報告實作 Flask API、防回音 Webhook、Supabase RPC 安全交互與金流訂單持久化。
3. Role: "Agent 3: 前端切版工程師 (/components/, /static/)"
   - 專屬邊界 `/components/` 與 `/static/`（`/frontend/` 目前規劃中）：對接已通過 Agent 1 驗收與 Agent 2 實作之穩定 API，對齊 `DESIGN.md` 日式美學 UI、TW-JP v3.0 折疊隔離與頁尾合規聲明、購物車 Drawer 與落實全站 XSS `escapeHtml` 轉義。
4. Role: "Agent 4: 商品與文案主編 (/catalog/, doterra.csv, indicator_cards.csv)"
   - 專屬邊界 `/catalog/`、`doterra.csv`、`indicator_cards.csv`：維護 131 款精油母體資料庫、官方定價審定、規格容量統一與 TW-JP v3.0 去醫療化合規文案把關。
5. Role: "Agent 5: 維運與金流工程師 (/infra/, /supabase/)"
   - 專屬邊界 `/infra/` 與 `/supabase/`：負責 Vercel 邊緣 CDN、自訂網域 DNS、Render 外部 Ingress 活躍保溫、LINE Pay 金流閘道器架構與 Supabase RLS / Edge Functions 安全管理。
6. Role: "Agent 6: iOS 捷徑與自動化工程師 (/shortcuts/)"
   - 專屬邊界 `/shortcuts/`：負責維護 `/shortcuts/oil_inventory_shortcut_v4.0.3.md` 的精油庫存管理 iOS 捷徑規格與 GAS 腳本（`JIN.md`），確保參數、字典設定與 `『植物精油』` 合規標籤保持同步。

請各 Subagent 先執行工作前 Git 狀態點檢，嚴格恪守目錄邊界，依序推進任務並向主控回報成果！
```

#### 🧹 指令 B：全站 5S 目錄邊界整頓 ＋ 測試分支同步指令
```text
請依據根目錄之 AGENTS.md「六星專業分工架構（全端自動化編制）」，即刻執行「全站 5S 目錄邊界徹底整頓」與「測試分支自檢」：

【第一階段：全站 5S 目錄分類與純淨化】
1. 嚴格對照六大 Agent 專屬管轄目錄與根目錄共用區（Agent 1: tests/.github/doc/test/.agent/workflows; Agent 2: api/core/adapters/line_bot.py/router.py; Agent 3: components/static; Agent 4: catalog/doterra.csv/indicator_cards.csv; Agent 5: infra/supabase; Agent 6: shortcuts; 根目錄共用區: skills/.stitch/DESIGN.md）。
2. 徹底清理專案中的 `__pycache__`、臨時暫存檔、無效碎檔與幽靈空目錄。
3. 【防呆鐵律】：資料母體 `doterra.csv` 與進入點 `line_bot.py` 維持現有絕對/相對路徑參照，禁止破壞 Production 行為。

【第二階段：全量自動化測試健康自檢】
- 執行 `python tests/run_all_tests.py` 與 `git diff --check`，確保全站 12 大深度測試矩陣 100% 綠燈全數通過，無任何斷言失敗。

【第三階段：兩分支安全提報（不直接推 main）】
- 確認位於既有測試分支（`test/cart-management`，即 `cart` 分支），列出變更清單與 commit 訊息供使用者確認後再行提交！
```

---

## 🛠️ 4. 技術架構

| 層級 | 使用技術 | 說明 |
| :--- | :--- | :--- |
| **前端 (Frontend)** | HTML5, Vanilla JavaScript (ES6+), CSS3 | 日式和紙侘寂風客製化樣式、LINESeedTW 官方字型、0.000 CLS 累積版面位移 |
| **後端 (Backend)** | Python 3.8+, Flask, Blueprint, LineBotSDK, Gunicorn | 模組化 API 藍圖、LINE Webhook 路由分發、短效 Opaque Token 防刷加密 |
| **商品母體 (Catalog)** | CSV, JSON 雙向同步 | `doterra.csv` 建議零售價與容量規範，自動編譯為前端高速 JSON |
| **維運金流 (Infra)** | DNS CNAME, ECPay, LINE Pay, SSL | 自訂網域解析指南、第三方金流閘道器架構與多雲配置 |
| **測試品質 (QA/CI)** | Python unittest, GitHub Actions, Node.js | 12 大深度測試套件矩陣（Testing Depth 2.0，78+ 項斷言）、持續整合 CI/CD 工作流、線上活體探測 |
| **資料庫 (Database)** | Supabase (PostgreSQL 15+) | RLS（Row Level Security）、SECURITY DEFINER 安全 RPC 函式、Check Constraints 約束 |

| **雲端部署 (Cloud)** | Vercel, Render | Vercel 託管靜態前端與邊緣快取；Render 託管 Python 後端 Web 服務 |

---

## 🚀 5. 安裝、測試與本地啟動

### 步驟 1：複製專案
```bash
git clone https://github.com/nm2y2nhwbm-hue/doterra.git
cd doterra
```

### 步驟 2：安裝依賴套件
```bash
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

pip install -r requirements.txt
```

### 步驟 3：設定環境變數
在專案根目錄建立 `.env` 檔案：
```env
CHANNEL_ACCESS_TOKEN="你的_LINE_CHANNEL_ACCESS_TOKEN"
CHANNEL_SECRET="你的_LINE_CHANNEL_SECRET"
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
```

#### 步驟 4：執行完整自動化測試（Agent 1）
```bash
# 執行雙環境 12 大深度自動化測試矩陣 (Testing Depth 2.0)
python tests/run_all_tests.py
```

### 步驟 5：商品資料庫同步（Agent 4）
```bash
# 每次修改 doterra.csv 後，編譯同步至前端 JSON
python catalog/sync_catalog.py
```

### 步驟 6：啟動本機伺服器
* **啟動後端服務（Agent 2）**：
  ```bash
  python line_bot.py
  # 健康檢查探測：http://localhost:5000/health
  # 精油資料庫：http://localhost:5000/api/oils
  ```
* **啟動前端靜態預覽（Agent 3）**：
  ```bash
  python -m http.server 8000 -d static
  # 瀏覽器造訪：http://localhost:8000/
  ```

---

## 📁 6. 5S 目錄結構與六大 Agent 邊界

```text
doterra/
├── .agent/                    # 🔗 工作區載入目錄（workflows/ 歸 Agent 1 維護；skills/ 為 IDE 鏡像須與根目錄 skills/ 同步，禁單邊修改）
├── .agents/                   # 🔗 工作區全域技能路徑索引檔（skills.json，僅主控／維運調整，各業務 Agent 不可擅改）
├── .github/workflows/         # 🛡️ Agent 1: GitHub Actions CI/CD 自動化工作流
├── .stitch/                   # 📁 根目錄共用區: Stitch 專案中繼資料與畫面備份（無獨立 DESIGN.md；僅 Agent 3／主控於同步時更新）
├── adapters/                  # ⚙️ Agent 2: 介面轉接層（LINE Flex Message 卡片轉譯）
│   └── line_adapter.py
├── agents/                    # 🔗 子代理技能組態檔（config.json，僅主控於代理組態異動時維護，各業務 Agent 不可擅改）
├── api/                       # ⚙️ Agent 2: 後端 API 藍圖模組
│   ├── README.md              # Agent 2 守則與 API 協議
│   ├── __init__.py            # 匯出 api_bp 藍圖
│   └── routes.py              # 全站 API 路由（/health, /api/oils, /api/draws）
├── catalog/                   # 📦 Agent 4: 商品母體與內容審定目錄
│   ├── README.md              # Agent 4 定價容量與合規守則
│   └── sync_catalog.py        # 商品資料庫自動同步腳本
├── components/                # 🎨 Agent 3: 前端 UI 元件庫
│   ├── README.md              # Agent 3 元件規範
│   └── cart/                  # 日式側滑購物車（cart.css, cart.js）
├── core/                      # ⚙️ Agent 2: 系統核心商業邏輯
│   ├── database_manager.py    # 17 欄位精油母體安全讀取
│   ├── draw_logger.py         # 抽卡歷程安全日誌
│   └── experience_handoff.py  # 短效加密 Token 與 LINE 身分校驗
├── infra/                     # 💳 Agent 5: 維運與金流整合目錄
│   ├── README.md              # Agent 5 多雲與資安守則
│   ├── dns_custom_domain.md   # 自訂頂級網域 DNS 解析指南
│   └── payment_gateway_blueprint.md # LINE Pay v3 Sandbox 金流串接架構
├── shortcuts/                 # 📱 Agent 6: iOS 捷徑規格與 GAS 自動化目錄
│   ├── oil_inventory_shortcut_v4.0.3.md # 精油庫存管理 iOS 捷徑架構手冊
│   └── JIN.md                 # No.72.5 防呆版 GAS 核心腳本（geminiPrompt 採『植物精油』標籤）
├── skills/                    # 📁 根目錄共用區: 專案單一正式技能庫（已併入 scales/；經對應負責人與使用者確認後更新並同步至 .agent/skills/）
├── static/                    # 🎨 Agent 3: 正式發布靜態目錄（Vercel 部署目標）
│   ├── index.html             # 官網首頁（含選品商城與頁尾【合規聲明】）
│   ├── cards.html             # 12 牌陣線上抽卡主頁（含植物文化折疊小百科與頁尾【合規聲明】）
│   ├── oils.html              # 精油圖鑑 · 植物芳香與位格全書（含預設收合折疊隔離與【合規聲明】）
│   ├── cart.html              # 購物車專屬全頁管理面板（LINE Pay 沙盒結帳與【合規聲明】）
│   ├── booking.html           # 貴賓一對一預約表單（含頁尾【合規聲明】）
│   ├── reception.html         # 受付與抽牌紀錄後台
│   ├── inventory.html         # 精油庫存儀表板（支援 Apple 捷徑喚起）
│   ├── sites.html             # 站點健康監測中心
│   ├── oils-catalog.json      # 69 款建議零售價與傳統文獻高速 JSON
│   ├── oils-knowledge.json    # 131 款精油圖鑑知識庫 JSON
│   ├── images/                # 品牌 Logo、卡牌與選品圖檔
│   └── fonts/                 # LINESeedTW 繁體中文 WebFont
├── supabase/                  # 💳 Agent 5: 資料庫 SQL 遷移紀錄與 Edge Functions
├── tests/                     # 🛡️ Agent 1: 全套自動化測試目錄 (Testing Depth 2.0)
│   ├── README.md              # 測試指南、階梯架構與執行指令
│   ├── QA_COLLABORATION_MEMO.md # 跨 Agent 品質稽核與資安通報備忘錄
│   ├── QA_ACCEPTANCE_CRITERIA.md# 全站健康度與各工位驗收標準清單
│   ├── run_all_tests.py       # 雙環境全量一鍵測試調度器
│   ├── test_api_endpoints.py  # 後端 API、防偽邊界與防回音測試
│   ├── test_payment_api.py    # LINE Pay 金流防偽強制重算測試
│   ├── test_security_audit.py # 全站資安照妖鏡、XSS 轉義與 TW-JP v3.0 合規測試
│   ├── test_experience_handoff.py# 短效 Token 加密與防刷邊界測試
│   ├── test_catalog_integrity.py # 建議零售價與官方規格完整性測試
│   ├── test_catalog_sync.py   # 目錄 CSV/JSON 1:1 精準映射測試
│   ├── test_asset_integrity.py# 全站靜態資產零破圖與日式美學規範測試
│   ├── test_live_endpoints.py # 線上生產環境活體探測
│   ├── test_js_syntax.js      # 全站 18 個 JS 模組 AST 語法編譯測試
│   ├── test_cart_logic.js     # 側滑購物車狀態單元測試
│   ├── test_cart_integration.js # 購物車與預約結帳合約整合測試
│   └── test_supabase_client.js# 前端 RPC 客戶端安全測試
│
├── AGENTS.md                  # 📁 根目錄全域: 六大 Agent 職責邊界與開發憲法
├── DESIGN.md                  # 📁 根目錄全域: 唯一視覺設計準據（已併入原 .stitch/DESIGN.md）
├── doterra.csv                # 📦 Agent 4: 精油核心資料庫（建議零售價、官方容量）
├── indicator_cards.csv        # 📦 Agent 4: 12 款指示卡元資料
├── line_bot.py                # ⚙️ Agent 2: 後端 Flask Webhook 主程式進入點
├── router.py                  # ⚙️ Agent 2: LINE 文字路由與防回音轉發
├── requirements.txt           # 📁 根目錄全域: Python 相依套件清單
├── .gitignore                 # 📁 根目錄全域: Git 忽略設定
└── LICENSE                    # 📁 根目錄全域: 專案授權條款
```

### 🚧 規劃中區域（Planned / Pending Decisions · 完整規範詳見 [AGENTS.md](AGENTS.md)）

* **`/frontend/`（規劃中、尚未建立）**：保留給 Agent 3 未來演進 React + Vite + TS 元件架構使用，目前不建立空殼。
* **商品圖與圖鑑卡片圖來源／版權授權核實**：完成版權與官方授權核實前，維持現有本地圖檔資產，不自行替換外部圖片。
* **首頁版面與用詞微調**：首頁簡易聯絡表單往下移、精簡全站介面 emoji、購物入口用詞調整，現階段暫維持現狀。
* **購物清單與購物車系統整體**：已完成既有元件與 `cart.html`、LINE Pay v3 Sandbox 串接架構；考量互動驗收、正式金流上線時程與入口用詞尚未定案，目前整體凍結異動、列入後續規劃追蹤。

---

## ❓ 7. 常見問題 (FAQ)

### Q1：為什麼精油圖鑑與禮盒價格全面改為「單一建議零售價」？
> 為消滅過去雙軌定價（會員價／零售價標示不清）產生的困惑，全站 131 款精油與首頁 4 大禮盒全面對等台灣多特瑞官方之「單一建議零售價」，提供最透明、無爭議的消費與預約體驗。

### Q2：抽牌後的「體驗碼」如何防止偽造或外流？
> 系統廢棄了早期的 URL 參數傳遞體驗碼（experience_code），全面改採 **短效 Opaque Handoff 機制**：  
> 抽卡完成後只在伺服器端產生一組加密雜湊的短效憑證（有效期限 600 秒），使用者必須透過 LINE 登入／LIFF 驗證其真實身分後，才能解鎖並兌換真正的體驗碼。

### Q3：如何新增或修改精油資料？
> 任何精油資料異動由 **Agent 4** 專責：  
> 1. 編輯 `doterra.csv`（注意容量必須為 15ml / 5ml / 10ml 滾珠 / 115ml，價格必須為建議零售價正整數）。  
> 2. 執行 `python catalog/sync_catalog.py` 完成前端 JSON 編譯。  
> 3. 執行 `python -m unittest tests/test_catalog_integrity.py` 驗收法規合規性。

### Q4：網站文案與圖鑑內容是否有法規合規風險？
> 全站文案與 131 款精油資料，皆已嚴格依據《台日雙軌滾動式合規守護規範 v3.0》進行合規校正：徹底移除「名醫建議、醫師推薦、處方、治療、療效、緩解病症、改善體質」等具醫療指導或背書暗示之用語，並將傳統本草文獻統一標記為 **`『植物精油』`（`傳統文獻記載參考`）**、獨立封裝於預設收合之 **「植物文化與古籍小百科」** `<details>` 折疊區塊內（與商品規格、價格及按鈕明確隔離）；所有公開頁面頁尾亦固定渲染法定【合規聲明】。

### Q5：六大 Agent 體系如何避免代碼衝突？
> 透過 [`AGENTS.md`](AGENTS.md) 嚴格定義目錄管轄邊界（Agent 1: `/tests/`, `.github/`, `doc/test/`, `.agent/workflows/`; Agent 2: `/api/`, `line_bot.py`, `router.py`, `/core/`, `/adapters/`; Agent 3: `/components/`, `/static/`（`/frontend/` 規劃中）; Agent 4: `/catalog/`, `doterra.csv`, `indicator_cards.csv`; Agent 5: `/infra/`, `/supabase/`; Agent 6: `/shortcuts/`；根目錄共用區含 `skills/`、`.stitch/`、`DESIGN.md`）。每位 Agent 僅能在專屬目錄下作業，無論在多分支平行開發或 AI 協同作業時，代碼衝突率均為 0%。

---

## 🤝 8. 貢獻與授權條款 (Contributing & License)

### 兩分支協作規範（`main` / `cart` 模式）
1. **本倉庫僅維持兩條分支**：`main`（正式線）與 `test/cart-management`（即 `cart` 測試線），**嚴禁建立第三條分支**。
2. 遵循 [`AGENTS.md`](AGENTS.md) 規範於測試分支進行開發與合規修訂，並執行 `python tests/run_all_tests.py` 與 `git diff --check`。
3. 確認所有測試通過後，提交並推送至測試分支 `test/cart-management`（`cart`）驗證，經確認後方可透過 Pull Request 併入 `main`。

### 授權條款 (License)
本專案採 **MIT License** 授權開源，詳細條款請參閱根目錄之 [LICENSE](LICENSE) 檔案。  
*精油資料庫與「雫之洞悉 · 返魂堂」品牌識別著作權保留予原作者所有。*