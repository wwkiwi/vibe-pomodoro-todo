# 🍅 極簡番茄鐘待辦清單

> **Focus on one thing. Finish one thing.**

一款以「極簡」為核心的番茄鐘 × 待辦清單 Web App。  
沒有複雜設定、沒有多餘功能——只有 **25 分鐘專注**、**5 分鐘休息**，以及一張乾淨的待辦清單。  
所有資料持久化於瀏覽器 `LocalStorage`，無需後端、無需登入，開箱即用。

---

## ✨ 功能一覽

| 模組 | 能力 |
|------|------|
| **番茄鐘** | 25 分鐘專注 / 5 分鐘休息、開始 / 暫停 / 重置、圓環進度視覺化 |
| **待辦清單** | 新增、編輯、刪除、完成切換、設為番茄鐘焦點任務 |
| **持久化** | 待辦與焦點狀態自動寫入 `LocalStorage`，重新整理不遺失 |

---

## 🛠 技術棧

| 類別 | 技術 | 版本 |
|------|------|------|
| 框架 | [Next.js](https://nextjs.org/) (App Router) | 15.x |
| 語言 | [TypeScript](https://www.typescriptlang.org/) | 5.x |
| 樣式 | [Tailwind CSS](https://tailwindcss.com/) | 4.x |
| UI 函式庫 | [React](https://react.dev/) | 19.x |
| 程式碼品質 | ESLint + eslint-config-next | 9.x |

---

## 🏗 系統核心架構

### 目錄結構

```
pomodoro-todo/
├── app/
│   ├── layout.tsx          # 根布局、Metadata、Noto Sans TC 字體
│   ├── page.tsx            # 入口頁面，渲染 App 元件
│   └── globals.css         # Tailwind v4 主題變數與全域樣式
├── components/
│   ├── App.tsx             # 狀態協調層（CRUD + LocalStorage 綁定）
│   ├── PomodoroTimer.tsx   # 番茄鐘計時邏輯與 UI
│   └── TodoList.tsx        # 待辦清單 CRUD 與互動 UI
├── hooks/
│   └── useLocalStorage.ts  # SSR-safe 的 LocalStorage 同步 Hook
└── lib/
    ├── types.ts            # Todo、AppState、TimerMode 型別定義
    └── utils.ts            # formatTime、generateId 工具函式
```

### 資料流架構

```mermaid
graph TD
    A[app/page.tsx] --> B[components/App.tsx]
    B --> C[useLocalStorage Hook]
    C --> D[(LocalStorage<br/>pomodoro-todo-state)]
    B --> E[PomodoroTimer]
    B --> F[TodoList]
    E -->|activeTodo| B
    F -->|CRUD callbacks| B
    B -->|setState| C
```

### 設計要點

**1. 單一狀態來源（Single Source of Truth）**

`App.tsx` 作為唯一的狀態協調層，管理 `todos[]` 與 `activeTodoId`。子元件透過 props 接收資料與 callback，不直接操作 storage。

**2. SSR-safe LocalStorage**

Next.js App Router 預設在伺服器端渲染。`useLocalStorage` Hook 在 `useEffect` 中讀取 storage，並以 `isHydrated` 旗標避免 hydration mismatch——在資料載入完成前顯示「載入中…」。

**3. 關注點分離**

| 元件 | 職責 |
|------|------|
| `PomodoroTimer` | 計時邏輯（`setInterval`）、模式切換、進度環渲染 |
| `TodoList` | 表單提交、inline 編輯、完成切換、焦點指派 |
| `App` | 業務邏輯聚合、持久化、子元件協調 |

**4. 零後端架構**

純前端 SPA 模式，所有狀態存於瀏覽器 `localStorage`，key 為 `pomodoro-todo-state`。無 API、無資料庫、無認證——部署至任意靜態 hosting 即可運行。

---

## 📝 Vibe Coding / Prompt Engineering 日誌

> 紀錄本專案從零到一的 AI 協作開發歷程。

### 🗓 Session 1 — 2026/06/27

#### 起點：一句話啟動專案

**Prompt：**
> 請直接在當前目錄下，幫我初始化一個 Next.js (App Router) + TypeScript + Tailwind CSS 的全新專案，並直接生成主頁面（包含番茄鐘計時、Todo 清單增刪查改、與 LocalStorage 儲存功能）。

**Agent 行動：**
1. 建立專案目錄 `pomodoro-todo` 並切換工作區
2. 嘗試執行 `npx create-next-app@latest` 自動腳手架

#### 🚧 遇到的問題

| # | 問題 | 現象 | 根因 |
|---|------|------|------|
| 1 | **PowerShell 語法** | `&&` 運算子報錯 | Windows PowerShell 5.x 不支援 `&&` 鏈式指令 |
| 2 | **Node.js 未安裝** | `npx` / `node` / `npm` 均找不到 | 系統 PATH 中無 Node.js 執行環境 |
| 3 | **Git 初始化失敗** | `spawn /bin/sh ENOENT` | MCP 工具在 Windows 環境下嘗試使用 Unix shell |

#### ✅ 解決方案

**問題 1 → 改用 PowerShell 原生語法**
```powershell
# ❌ 失敗
cd pomodoro-todo && npx create-next-app ...

# ✅ 成功
Set-Location pomodoro-todo; npx create-next-app ...
```

**問題 2 → 手動建立完整專案結構**

因 `create-next-app` 無法執行，Agent 改為**手動撰寫所有配置檔與原始碼**：
- `package.json`、`tsconfig.json`、`next.config.ts`
- `postcss.config.mjs`（Tailwind v4 新語法）
- 完整的 `app/`、`components/`、`hooks/`、`lib/` 目錄

**問題 3 → 略過，由使用者本地端自行 `git init`**

#### 🎯 結果

- ✅ 15 個檔案完整建立
- ✅ 番茄鐘 + 待辦 CRUD + LocalStorage 功能就緒
- ✅ 使用者安裝 Node.js 後，`npm install && npm run dev` 即可運行
- ✅ **專案成功啟動並正常運作**

#### 💡 Prompt Engineering 心得

| 技巧 | 說明 |
|------|------|
| **明確指定技術棧** | 直接寫出 `Next.js App Router + TypeScript + Tailwind CSS`，避免 Agent 選錯架構 |
| **一次列出所有功能** | 「番茄鐘 + CRUD + LocalStorage」在同一個 prompt 中，減少來回確認 |
| **指定輸出位置** | 「直接在當前目錄下」讓 Agent 知道 workspace root |
| **要求啟動指令** | 「完成後告訴我下一步需要在 Terminal 執行什麼指令」確保可立即驗證 |

---

## 🚀 本地端啟動

### 前置需求

- [Node.js](https://nodejs.org/) **18.18+**（建議 LTS 版本）
- npm（隨 Node.js 附帶）

### 步驟

```powershell
# 1. 進入專案目錄
cd C:\Users\happy\pomodoro-todo

# 2. 安裝依賴
npm install

# 3. 啟動開發伺服器
npm run dev
```

開啟瀏覽器，前往 **http://localhost:3000** 🎉

### 其他指令

```powershell
npm run build    # 建置正式版
npm run start    # 啟動正式版伺服器
npm run lint     # 執行 ESLint 檢查
```

---

## 📄 License

MIT — 自由使用、修改、分發。

---

<p align="center">
  <sub>Built with 🍅 and AI pair programming</sub>
</p>
