# AGENTS.md

## 適用範圍

本檔案適用於整個 `nm2y2nhwbm-hue/doterra` repository。開始工作前先閱讀本檔案；若未來子目錄另有 `AGENTS.md` 或 `AGENTS.override.md`，以較接近工作檔案的規則為優先。

## 六大 Agent 職責與目錄邊界（六星專業分工架構 · 全端自動化編制）

依據專案團隊升級規劃，專案劃分為六大獨立邊界目錄，落實「測試先行、後端接力、前端收斂、自動化串接」之專業分工，各 Agent 嚴禁越權跨目錄修改：

1. **Agent 1 → `/tests/`、`.github/`、`doc/test/`（品管與測試工程師，第一順位品質守護）**
   - **專屬負責目錄**：`/tests/`、CI/CD 管線 (`.github/workflows/`)、測試案例規格文檔 (`doc/test/`) 與測試工作流 (`.agent/workflows/`)。
   - **外部標準基準庫 (Reference Benchmark)**：
     - **對標體系**：林鼎淵（Dean Lin）《Vibe Coding Testing Practice》自動化測試防禦規範。
     - **官方線上倉庫**：[deancourse/vibe-coding-testing-practice README.md](https://github.com/deancourse/vibe-coding-testing-practice/blob/main/README.md)
     - **專案內部收錄規範**：[`doc/test/reference-vibe-testing/README.md`](file:///D:/01_Project/GitHub/doterra/doc/test/reference-vibe-testing/README.md)（含完整 Prompt 規範、10 大測試情境、MSW Mock 規格）。
     - **架構參考程式庫**：[`tests/reference/vibe-testing-practice/`](file:///D:/01_Project/GitHub/doterra/tests/reference/vibe-testing-practice)（收錄 MSW Mock 伺服器、DevPanel 測試面板、路由守衛與 Test Setup 模組）。
     - **克隆指令備忘**：`gh repo clone deancourse/vibe-coding-testing-practice`  
       *(本機沙盒兼容指令：`git clone https://github.com/deancourse/vibe-coding-testing-practice.git D:/00_Sandbox/vibe-coding-testing-practice`)*
   - **核心職責與防呆五大工序 (Poka-Yoke Testing SOP)**：
     1. **STEP 1 先規格後程式（Test-First Spec）**：建立 `doc/test/`，撰寫 Markdown 格式測試案例（【測試類型】測試說明、範例輸入、期待輸出），經 Review 確認邊界後才允許撰寫測試程式。
     2. **STEP 2 測試結構嚴格對齊**：測試程式第二層 `describe()` 必須為「測試類型」，每個測試案例直接採用 Markdown 原文描述，不任意轉譯或改名。
     3. **STEP 3 執行全量驗證與打勾標記**：執行全站 12 大深度測試矩陣（`python tests/run_all_tests.py`，100% 綠燈）；測試成功後將 `doc/test/` 之狀態由 `[ ]` 更新為 `[x]`。
     4. **STEP 4 防回歸自我修復迴圈（Anti-Regression）**：若測試紅燈未符預期，最多重複修復 5 次，仍失敗則強制中斷並報告原因，杜絕 AI「越改越爛、按下葫蘆浮起瓢」。
     5. **STEP 5 品質門神與分支保護（Branch Protection）**：全站資安掃描（XSS / 金流防刷 / 雙寫持久化）、API 整合端點測試、精油母體稽核。未通過 CI 綠燈嚴禁合入 `main` 正式分支。
   - **嚴格守則**：專注於撰寫、維護測試套件與產出驗收報告，**嚴禁跨目錄修改業務邏輯**。

2. **Agent 2 → `/api/`、`line_bot.py`、`router.py`、`/core/`、`/adapters/`（後端工程師，依約實作核心邏輯）**
   - **專屬負責目錄**：`/api/`、進入點 `line_bot.py`、`router.py`、`/core/` 與 `/adapters/`。
   - **職責**：Flask API 端點（`/health`, `/api/oils`, `/api/indicators`, `/api/draws`, `/api/payments/create`）、LINE Webhook 簽章校驗與防回音分發、Supabase RPC 安全互動、安全 Token 防刷指紋與後端金流訂單持久化。
   - **嚴格守則**：專注後端邏輯與後端目錄，**嚴禁修改前端 UI 元件 (`/components/`)、靜態切版 (`/static/`) 與測試 (`/tests/`)**。

3. **Agent 3 → `/components/`、`/static/`（`/frontend/` 為規劃中目錄，目前暫不建立無效空殼）**
   - **專屬負責目錄**：`/components/`、`/static/`；`/frontend/` 目前列為「功能／規劃中」目錄，尚未建立實碼。
   - **職責**：
     - 對接已通過 Agent 1 驗收與 Agent 2 實作之穩定 API。
     - 維護現有日式美學 UI 元件（購物車 Cart Drawer、調息選品卡片、精油圖鑑彈窗、導覽列）、HTML5 頁面切版與 `DESIGN.md` 配色字體規範。
     - **React 架構演進（規劃中）**：未來演進至 `/frontend/` 時，規劃採用元件化現代架構（`<CartDrawer />`、`<OracleModal />`、`<OilCard />`、`<BookingForm />`、`<AdminPortal />`），目前嚴禁先建立空殼目錄。
     - 全站 XSS `escapeHtml` 實體轉義防護與前端資料合約收斂。
   - **嚴格守則**：不修改後端伺服器邏輯 (`/api/`)、自動化測試 (`/tests/`) 與商品定價母體 (`/catalog/`)。

4. **Agent 4 → `/catalog/`、`doterra.csv`、`indicator_cards.csv`（商品與文案主編，資料母體合規把關）**
   - **專屬負責目錄**：`/catalog/` 與商品資料母體（`doterra.csv`, `indicator_cards.csv`）。
   - **職責**：131 款精油資料庫維護、官方單一建議零售價審定、官方標準容量（15ml / 5ml / 10ml 滾珠 / 115ml）、台日雙軌 v3.0 去醫療化合規文案把關（徹底排除「名醫建議、醫師推薦、處方、治療、療效、緩解病症、改善體質」等詞彙，統一採客觀第三人稱歷史文獻記載語氣）、商品圖鑑同步腳本（`sync_catalog.py`）。
   - **嚴格守則**：不更動前後端程式碼與測試套件，僅專注於資料母體與文案合規。

5. **Agent 5 → `/infra/`、`/supabase/`（維運與金流工程師，雲端基建與邊緣安全）**
   - **專屬負責目錄**：`/infra/` 與 `/supabase/`。
   - **職責**：自訂獨立品牌頂級網域 DNS 解析配置、Vercel 邊緣 CDN 與 Render 伺服器規格、LINE Pay v3 Sandbox 金流閘道器架構規格（綠界 ECPay 已封存）、Supabase RLS 與憑證安全管理、外部 Ingress 活躍保溫探測。
   - **嚴格守則**：不修改核心業務 API 與前端樣式，任何金流密鑰嚴禁硬編碼。

6. **Agent 6 → `/shortcuts/`（iOS 捷徑與自動化工程師 · Shortcut & Automation Agent）**
   - **專屬負責目錄**：`/shortcuts/`。
   - **職責**：
     - 負責維護 `/shortcuts/oil_inventory_shortcut_v4.0.3.md` 的精油庫存管理 iOS 捷徑規格與自動化腳本。
     - 當前端 (`doterra-two.vercel.app`) 或 GAS 後端（Google Apps Script）的 API 欄位與資料結構有變動時，負責比對並確保 iOS 捷徑參數與字典設定保持同步。
     - 與現有 Agent 1~5 協同作業，確保全端自動化流程的一致性。
   - **嚴格守則**：專注於 iOS 捷徑規格手冊、字典設定與自動化流程，嚴禁越權跨目錄修改核心業務 API、前端切版與測試程式碼。

7. **根目錄全域共用區（Shared Root Boundaries）**
   - **保留於根目錄之專案核心檔與共用目錄**：`AGENTS.md`、`README.md`、`DESIGN.md`（單一設計準據，已併入原 `.stitch/DESIGN.md`）、`requirements.txt`、`.gitignore`、`LICENSE`、`skills/`、`.stitch/`。
   - **共用目錄用途、負責方式與修改權限（誰可以改）**：
     - **`skills/`**：專案單一正式技能目錄（已併入並清理原 `scales/`，收錄 Stitch 設計作業流與 TW-JP v3.0 合規守護規範）。屬全域共用資產，僅可由對應規範負責人（合規規則由 Agent 1 / Agent 4 提出、設計作業流由 Agent 3 提出）或主控經使用者核准後更新，單一 Agent 不得擅自修改或刪除跨團隊技能；異動後須同步更新 `.agent/skills/` 鏡像。
     - **`.stitch/`**：存放 Stitch MCP 專案中繼資料（`metadata.json`、`SITE.md`、`next-prompt.md`、`style-guide.json`）與畫面快照／備份（`designs/`）；原 `.stitch/DESIGN.md` 已併入根目錄 `DESIGN.md` 並維持移除。僅由 Agent 3（或主控執行 Stitch Loop 時）維護設計同步資訊，嚴禁於此重設獨立 `DESIGN.md` 或夾帶程式邏輯修改。
     - **`.agent/`**：Antigravity IDE 工作區探索目錄。其中 `.agent/workflows/` 專屬 **Agent 1** 維護測試工作流；`.agent/skills/` 為 IDE 自動載入用鏡像（與根目錄 `skills/` 一致），非個別 Agent 私有區，禁止只改鏡像未同步 `skills/`。
     - **`.agents/`**：工作區全域技能路徑索引檔（`.agents/skills.json`），僅於技能搜尋環境異動時由主控或維運調整，各業務 Agent 不可擅改。
     - **`agents/`**：子代理（Subagent）技能載入組態檔（`agents/config.json`），僅於子代理權限／路徑調整時由主控維護，各業務 Agent 不可擅改。
   - **防呆鐵律**：資料母體 `doterra.csv`、`indicator_cards.csv` 與後端進入點 `line_bot.py` 維持現有根目錄路徑參照，嚴禁搬移破壞 Production 行為。


## 規劃中區域（Planned / Pending Decisions · 目前暫不異動實碼）

以下項目已納入正式規劃，在未獲得明確啟動指示或條件確認前，**各 Agent 不得自行建立實碼、空殼或替換現有流程**：

1. **`/frontend/` 前端現代化目錄（尚未建立）**：
   - 保留給 Agent 3 未來導入 React + Vite + TypeScript 元件化架構（`<CartDrawer />`、`<OracleModal />`、`<OilCard />`、`<BookingForm />`、`<AdminPortal />`），目前標明為「規劃中、尚未建立」，嚴禁先建空殼目錄。
2. **商品圖與圖鑑卡片圖來源／版權授權核實**：
   - 目前沿用既有本地圖檔（`static/images/`）；未確認版權與官方授權來源前，嚴禁自行替換外部圖片。
3. **首頁版面節奏與用詞微調**：
   - 包含「首頁簡易聯絡表單（`#quick-lead`）往下移」、「精簡全站介面 emoji」、「購物入口用詞調整」三項，現階段維持現狀，待後續整體版面排期時一併執行。
4. **購物清單與購物車系統整體**：
   - **現況**：已存在 `components/cart/cart.js`、`components/cart/cart.css`、`static/cart.js`、`static/cart.css`、`static/cart.html`（含 `6e91ba3` 既已併入之 `is-cart-page` 隱藏重複浮動按鈕與空清單 CTA 樣式），並已於 `test/cart-management` 解除 LINE Pay 沙盒結帳跳轉凍結：統一由 `ModernOilCart.checkoutWithLinePay` 串接側邊抽屜與 `cart.html` 全頁結帳、自動偵測本機 Flask／線上 Render (`/api/payments/create`)、處理沙盒模擬確認與 `booking.js` 回跳提示。
   - **已知問題**：電腦版與窄版手機端之跨視窗視覺互動尚待完整實機驗收；LINE Pay 仍運作於 Sandbox 沙盒測試模式（`LINE_PAY_STAGE=true`）；購物入口用詞（「加入清單／調息購物清單／購物車管理」）與多頁購買動線尚未最終統一。
   - **待決事項**：待決定是否保留全頁 `cart.html` 管理面板或簡化購買路徑、確認 LINE Pay 正式特店上線時程與無障礙細部互動規格後再排程調整；**除已解凍之 LINE Pay 沙盒結帳跳轉串接外，其餘外觀樣式與文案用詞暫維持現狀，待後續整體排期統一調整**。


## 專案目標與正式環境

- 品牌名稱：`現代精油心靈指引卡`。
- 英文副標：`MODERN OIL ORACLE`。
- GitHub repository：`nm2y2nhwbm-hue/doterra`。
- `main` 是唯一正式分支與 production source of truth。
- Vercel 前端：`https://doterra-two.vercel.app`。
- 正式預約頁：`https://doterra-two.vercel.app/booking.html`。
- Render 後端：`https://doterra-73pv.onrender.com`。
- Supabase 負責抽卡紀錄、預約、管理員權限、庫存與後台資料。
- LINE OA / LIFF 已接入既有流程；不要任意更換 ID、入口或 redirect 行為。

## 不可破壞的產品行為

1. 所有主要頁面維持「現代精油心靈指引卡」品牌名稱，並保留 `MODERN OIL ORACLE`。
2. 首頁「卡牌說明」必須直接在首頁開啟 modal，不可先導向 `cards.html`。
3. 網站有兩條正式抽卡入口，兩者都必須保留並分開驗證：
   - 瀏覽器介面入口：由 Vercel 首頁／一般瀏覽器進入 `cards.html`。
   - LINE OA 直達入口：由 LINE OA 的訊息或選單經 LIFF／LINE MINI App 直接進入 `cards.html` 與指定牌陣。
4. 一般瀏覽器完成抽卡後，不可直接顯示 `INSIGHT-...` 體驗碼；應先顯示 LINE / LIFF 入口，只有在 LINE / LIFF 驗證後才能顯示該次體驗碼。瀏覽器轉入 LINE 時必須維持同一次抽卡結果，不可默默要求重新抽卡，也不可把體驗碼直接放進 query parameter。
5. `booking.html` 完整預約表單與首頁簡易聯絡表單都必須透過 `OracleSupabase.createBooking()` → Supabase `create_booking` → `bookings` 儲存。
6. `admin.html` 是管理功能入口首頁，可顯示統計與模組入口，但不可重新放入詳細預約列表。
7. `reception.html` 專門呈現受付編號、預約名單、搜尋、狀態與抽牌結果。
8. `admin-home.js` 負責後台首頁登入、管理員權限檢查與統計；`admin.js` 負責 reception 詳細列表與狀態操作。
9. 抽卡分類「鏡子／河流／岔路」保持同一層並排；切換分類只更新下方子選單。
10. Reception 的單筆刪除只刪除預約並保留對應抽牌；「全部歸零」必須經確認文字與第二次確認，並清除 `bookings`、`draws`、`booking_counters`。
11. 全站遵守《台日雙軌滾動式合規守護規範 v3.0》：`static/index.html` 與所有公開展示頁面頁尾固定渲染法定【合規聲明】；『植物精油』（`傳統文獻記載參考`）與傳統五行／經絡文化內容必須獨立封裝於預設收合之「植物文化與古籍小百科」`<details>` 折疊區塊，與商品規格、價格及按鈕明確隔離，且嚴格套用 `DESIGN.md` 配色與字體規範。

## 主要程式邊界

- `static/index.html`、`static/home.js`：首頁、分類入口與簡易聯絡表單。
- `static/cards.html`、`static/script.js`：抽卡主流程、LIFF 初始化、抽牌結果與體驗碼流程。
- `static/guide-modal.js`：首頁與抽卡頁共用的卡牌說明內容、dialog 語意、鍵盤與焦點管理。
- `static/site-fixes.js`：只負責在首頁初始化共用卡牌說明 modal。體驗碼 gate 應由 `static/script.js` 的單一流程負責，不要再加入 MutationObserver 或 query-parameter 解鎖補丁。
- `static/mode-catalog.js`：首頁與抽卡頁共用的分類／模式資料。
- `static/booking.html`、`static/booking.js`：正式預約表單。
- `static/supabase-client.js`：瀏覽器端 Supabase client、Render 抽牌交接 API 與 `create_booking` RPC 包裝；抽牌不可再由瀏覽器直接呼叫匿名 `save_draw`。
- `static/admin.html`、`static/admin-home.js`：管理入口、登入、權限與統計。
- `static/reception.html`、`static/admin.js`：受付與抽牌紀錄管理。
- `static/inventory.html`、`static/inventory.js`：庫存管理。
- `static/sites.html`、`static/sites.js`：production 與供應商狀態監測。
- `line_bot.py`：Flask / LINE webhook、Render health 與資料 API。
- `router.py`、`adapters/line_adapter.py`：LINE 文字路由與 LIFF 導流訊息。
- `core/`：卡片資料、資料庫讀取與抽牌記錄等核心模組。
- `supabase/`：目前的 SQL 建置腳本；不是完整 migration history。
- `shortcuts/`：iOS 捷徑規格、精油庫存自動化手冊（`oil_inventory_shortcut_v4.0.3.md`）與 GAS API 參數對應。

## 工作前檢查

在修改前先執行並回報：

```powershell
git status --short --branch
git branch -a -vv
git log --oneline --decorate -n 10
```

- 確認目前 checkout、`main`、`origin/main` 與使用者指定的工作範圍。
- 保留使用者既有修改；不要覆蓋、回退或清理不屬於本次任務的變更。
- 先搜尋既有實作，尤其注意 `script.js` 與 `site-fixes.js` 的重複常數、資料與事件流程。
- 修改 production 行為前，先說明預計影響的頁面、資料流程與外部服務。

## 安全與外部服務限制

- 未經使用者明確授權，不得刪除 production 資料或建立測試預約／抽卡／管理員紀錄。
- 未經明確授權，不得修改 Supabase schema、RLS、grants、Auth 設定或執行 SQL migration。
- 不得把 Supabase `service_role`、LINE channel secret/access token 或其他秘密寫入前端、Git、log 或回覆。
- 未經明確授權，不得修改 LINE OA、LIFF ID、Render service、Vercel project 或 Supabase project。
- production smoke test 優先使用唯讀 GET；任何會建立資料、登入帳號、傳送 LINE 訊息或改變狀態的測試都要先取得授權。
- **核心後端穩定性守則**：維持 **Python 3.13 Flask (Render) + PostgreSQL (Supabase)** 為專案核心運算與金流中樞，**嚴禁以 Google Apps Script (GAS) 替換核心後端**，以避免 GAS 固有之 302 轉址 CORS 阻擋、1 秒 Webhook 超時重試死循環與缺乏 ACID 行級鎖庫存超賣風險。GAS 僅限作為外部非同步營運通知（Google 試算表/日曆同步）外掛。

## 驗證規則

專案已全面導入 **Testing Depth 2.0 深度自動化測試矩陣**（由 Agent 1 專責統籌），涵蓋 L1 語法層至 L6 統一調度層。提交前依規範執行檢查：

- **一鍵全量深度測試**：執行 `python tests/run_all_tests.py`，驗收全量 12 大深度測試套件（100% 綠燈）。
- **Git 完整性檢查**：所有變更執行 `git diff --check` 並檢視 `git diff --stat` 與完整 diff。
- **JavaScript 語法檢查**：`node tests/test_js_syntax.js`（遞迴掃描全站 18 個 JS 腳本 AST 語法）。
- **資安與法規邊界檢查**：`python -m unittest tests/test_security_audit.py`（XSS 轉義、雙寫持久化與台日雙軌 v3.0 合規掃描）。
- **Python 後端與金流檢查**：`python -m unittest tests/test_api_endpoints.py` 與 `python -m unittest tests/test_payment_api.py`。
- **HTML/CSS/瀏覽器流程修改後**：至少檢查首頁、`cards.html`、`booking.html`、`oils.html` 及受影響後台頁。
- **LINE／LIFF 修改**：必須分別驗證一般瀏覽器與 LINE App 雙環境，確認防回音攔截與自動回傳順暢。
- **Admin / reception / inventory 修改**：驗證未登入不顯示資料，登入後資料完全經由 `escapeHtml` 轉義防範 Stored XSS。
- **Production URL 或監測設定修改後**：確認 `static/sites.js` 以 `https://doterra-two.vercel.app/booking.html` 作為正式 booking URL。

## Git 與發布規則（GitHub 兩分支防呆模式：`main` / `cart`）

1. **1. 主支（`main` · 生產保護主幹）**：
   - 專案唯一的 Production Source of Truth。
   - **嚴禁任何 Agent 或人員直接在 `main` 進行 commit 或 push**。
   - 僅接受通過 GitHub Actions CI 與全量測試綠燈檢驗的 Pull Request (PR) 合併。

2. **2. 測試工作分支（`test/cart-management` · 即 `cart` 分支）**：
   - 本專案維持 **GitHub 兩分支模式（`main` 與 `cart`）**，**嚴禁建立第三條分支**。
   - 任何改動（包含合規更新、業務邏輯開發、修復與 TDD 測試）**一律在既有測試分支 `test/cart-management`（`cart`）內部進行**，並執行 `python tests/run_all_tests.py` 100% 跑通。

3. **操作授權守則**：
   - 不得自行 commit、push、merge、force-push、刪 branch 或直接改 GitHub 設定。
   - 需要 Git 操作時，先向使用者列出預計執行的命令、分支、commit 範圍與 production 影響，取得確認後再執行。
   - 發布前回報變更檔案、diff 摘要、已執行檢查、未驗證項目及 rollback 方式。
   - 不得建立新的 Vercel project 或 Render service；沿用現有 production 資源。

## 目前已知待處理事項

以下是 2026-09-10 稽核與整改結果，開始工作前應重新確認現況：

- **LINE OA 抽卡防回音死循環**：已由 Agent 1 在 `router.py` 最前置攔截 `DRAW_RESULT_KEYWORDS`（體驗碼、INSIGHT-、牌陣結果）直接靜默返回 `None`；Agent 2 於 `script.js` 實現自動回傳與防手震；Agent 3 建立正反向控制整合測試（`test_line_webhook_echo_loop_prevention`）。
- **金流訂單 Supabase 雙寫持久化**：Agent 1 於 `core/payment_manager.py` 實裝 `_sync_order_to_supabase` 與 `_fetch_order_from_supabase`，訂單建立與付款狀態自動雙寫遠端 PostgreSQL，根除 Render 免費實例容器休眠臨時磁碟清空導致之掉單問題。
- **全站 XSS 實體轉義完備**：Agent 2 於 `static/inventory.js`、`components/cart/cart.js`、`static/cart.js` 全面導入 `escapeHtml` 與 `sanitizeUrl`；Agent 3 於 `test_security_audit.py` 實施永久強制斷言。
- **外部 Ingress 活躍保溫**：Agent 1 將 `core/keep_warm.py` 探測 fallback 提升為 Render 外部 Ingress 網址（`https://doterra-73pv.onrender.com/health`），真實穿透負載平衡器消除 15 分鐘冷啟動。
- **Testing Depth 2.0 全面落實**：全站具備 12 大深度自動化測試套件（78+ 項斷言）、統一調度器 `tests/run_all_tests.py` 與 GitHub Actions CI/CD 雙環境自動化管線。
