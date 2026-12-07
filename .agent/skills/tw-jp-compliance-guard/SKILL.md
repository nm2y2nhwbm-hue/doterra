---
name: tw-jp-compliance-guard
description: Enforce a hybrid compliance framework combining Japanese rolling regulatory structure (Pharmaceutical and Medical Device Act practices) with Taiwanese legal standards (TFDA Cosmetic Hygiene and Safety Act & Pharmaceutical Affairs Act) across frontend copy, UI structure, and backend prompts.
---

# 台日雙軌滾動式合規守護規範 v3.0 (TW-JP Rolling Compliance Guard)

## 1. 核心架構原則
- **制度骨架（日本模式）**：採用日本《藥機法》實務中的「資訊分層隔離」與「滾動式詞庫更新（Rolling Update）」機制，嚴格區分「商品物理規格」與「歷史文化文獻」，杜絕任何暗示醫療、診斷、治療或身體機能改變的引導性介面。
- **法律內核（台灣標準）**：嚴格遵守台灣《藥事法》第69條及衛福部食藥署《化粧品標示宣傳廣告涉及虛偽誇大或醫療效能認定準則》，確保非藥品不得宣稱或影射醫療效能，且不得假借醫事人員名義背書。

## 2. 文案與標籤去醫療化規範（Copywriting Rules）
- **禁止詞彙清單**：嚴禁在商品或卡牌介紹中出現「名醫建議」、「醫師推薦」、「處方」、「治療」、「療效」、「緩解病症」、「改善體質」等具備醫療指導或專業背書意味之詞彙。
- **標準替換標籤**：
  - 原標籤：`👨‍⚕️ 名醫建議` / `建議：` / `📜 古籍・本草筆記`
  - 替換為：**`『植物精油』`**（副標題可使用：`傳統文獻記載參考`）
- **語氣規範**：所有傳統本草性味、歸經描述（如「性味甘溫，入脾肺經」），必須維持「客觀歷史文獻摘錄」的第三人稱敘述語氣，不得轉化為對使用者的健康承諾或行為指導。

## 3. 前端 UI 結構隔離規範（Frontend UI Isolation）
- **獨立折疊區塊（Accordion / `<details>`）**：
  - 必須將『植物精油』與傳統五行/經絡文化內容，獨立封裝於名為 **「植物文化與古籍小百科」** 的預設收合（Collapsed）折疊元件中。
  - 該區塊必須與商品名稱、容量規格、價格及操作按鈕保持視覺與結構上的明確區隔，避免被審查認定為商品效能廣告之直接延伸。
- **頁尾法定免責聲明（Mandatory Footer Disclaimer）**：
  - `static/index.html` 與所有公開展示頁面（`static/*.html`）之頁尾，必須固定顯示以下聲明：
    > 「【合規聲明】本網站所載之植物屬性、傳統本草典籍記載與芳療文化筆記，僅供歷史文化與日常香氛知識參考，非指涉任何產品具有醫療效能，亦不作為醫療診斷、治療或預防疾病之依據。」

## 4. 滾動式更新與全端檢查程序（Rolling Audit Workflow · 對齊 AGENTS.md 六大目錄邊界）
1. **資料母體合規（Agent 4 → `/catalog/`、`doterra.csv`、`indicator_cards.csv`）**：新增或修訂精油與卡牌文案時，徹底排除禁止詞彙清單，將本草性味記載轉為客觀第三人稱歷史文獻敘述並執行目錄同步。
2. **前端 UI 隔離與頁尾聲明（Agent 3 → `static/index.html`、`/static/`、`/components/`）**：每次更新 `static/index.html` 或其他公開頁面時，確認『植物精油』與傳統文獻封裝於預設收合之「植物文化與古籍小百科」折疊區塊，套用 `DESIGN.md` 配色與字體規範，並固定渲染頁尾法定免責聲明。
3. **核心後端與捷徑自動化同步（Agent 2 → `/api/`、`/core/`；Agent 6 → `/shortcuts/`）**：Agent 2 確保核心 API 與回傳結構不夾帶違規醫療詞彙；Agent 6 於 GAS 腳本（`shortcuts/JIN.md` 之 `geminiPrompt` 欄位）或 iOS 捷徑說明（`shortcuts/oil_inventory_shortcut_v4.0.3.md`）變動時，比對並套用『植物精油』（`傳統文獻記載參考`）標籤標準。
4. **上線前驗證（Agent 1 → `/tests/`）**：執行 `python tests/run_all_tests.py` 與合規照妖鏡檢查，確認頁面不存在未隔離的敏感醫療詞彙且免責聲明正常渲染後，方可在測試分支驗收並提出併入 `main` 之審查。
