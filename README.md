## Mosaic UI 編輯器

一個即時 UI 編輯器（MVP），支援拖曳式元件、所見即所得編輯、模板庫、一鍵匯出與響應式預覽。

### 功能特色

- 元件面板與拖曳新增：支援 Heading、Paragraph、Button、Image 等常用元件
- 模板庫：一鍵插入整組常見區塊（Hero、價格卡、見證、功能網格、三欄卡片等）
- 編輯畫布：垂直堆疊元件，支援點選選取與即時編輯
- 浮動屬性面板：屬性與動畫兩個分頁，隨選中元件顯示對應控制
- 響應式預覽：在桌面與手機寬度間快速切換
- 預覽模式：切換設計/預覽，預覽模式會啟用動畫
- 匯出功能：匯出為獨立 HTML 檔（內含 Tailwind CDN 與基礎樣式）

### 技術棧

- React 18 + Vite
- Tailwind CSS
- Zustand（狀態管理）
- React DnD（拖曳與排序）
- Framer Motion（過場與動態效果）

## 開始使用

### 需求
- Node.js 18 或以上

### 安裝依賴
```bash
npm install
```

### 啟動開發伺服器
```bash
npm run dev
```

### 建置與預覽
```bash
npm run build
npm run preview
```

### 稽核（Lint）
```bash
npm run lint
```

## 使用指南

1. 新增元件：
   - 從左側元件面板拖曳至畫布，或點擊導覽列中的「模板庫」快速插入常見區塊
2. 編輯元件：
   - 點選畫布中的元件會顯示右側浮動面板，於「屬性」分頁修改樣式與內容，於「動畫」分頁設定進場效果
3. 重新排序：
   - 拖曳元件的拖曳手把（左側）即可上下調整順序
4. 響應式預覽：
   - 於導覽列使用「桌面/手機」切換檢視寬度
5. 預覽模式：
   - 點擊導覽列中的按鈕切換預覽/設計模式（預覽模式會啟用動畫）
6. 匯出 HTML：
   - 使用導覽列的「匯出 HTML」按鈕，會下載一份可獨立開啟的 HTML 檔案（含 Tailwind CDN 與字體設定）

### 鍵盤快捷鍵
- 撤銷：Ctrl/Cmd + Z
- 重做：Ctrl/Cmd + Shift + Z 或 Ctrl/Cmd + Y

## 支援的元件類型

### 基本元件
- 標題（heading）：內容、字級、顏色
- 段落（paragraph）：內容、字級、行距
- 按鈕（button）：文字、背景色、文字色、尺寸、圓角
- 圖片（image）：圖片來源、替代文字、寬度

### 銷售頁元件
- Hero Banner（hero-banner）：主/副標題、按鈕文字與連結、背景顏色或圖片、文字與按鈕顏色
- 價格卡片（price-card）：方案標題、價格、週期、功能清單、按鈕文字
- 客戶見證（testimonial）：內容、姓名、職稱/公司、頭像、評分
- 功能網格（feature-grid）：標題、功能項（圖示/標題/描述）
- 行動呼籲（call-to-action）：標題、描述、按鈕文字與連結、顏色
- 三欄式網格（three-column-grid）：標題、卡片（圖片/標題/描述）

## 匯出說明
- 匯出的 HTML 以 Tailwind CDN 方式載入樣式，並包含基本字體設定
- 匯出內容與編輯器框架分離，僅保留畫布中的內容
- 匯出檔可直接以瀏覽器開啟或部署到靜態主機

## 專案結構

```
src/
├── components/
│   ├── NavigationBar.jsx          # 導覽列（預覽/匯出/模板庫/響應式切換）
│   ├── EditorCanvas.jsx           # 編輯畫布與拖放容器、匯出內容容器
│   ├── ComponentDrawer.jsx        # 元件抽屜（桌面/手機）
│   ├── FloatingSidebar.jsx        # 浮動屬性面板（屬性/動畫分頁）
│   ├── SortableComponent.jsx      # 可排序元件容器
│   ├── RenderableComponent.jsx    # 實際將元件資料渲染為 UI
│   ├── TemplateLibrary.jsx        # 模板庫
│   ├── ResponsiveControls.jsx     # 桌面/手機切換
│   ├── AnimationPanel.jsx         # 動畫設定
│   ├── SimpleTextEditor.jsx       # 簡易文字編輯
│   ├── FileUpload.jsx             # 圖片/檔案上傳
│   └── ExportArea.jsx             # 匯出 HTML 按鈕
│
├── store/
│   └── editorStore.js             # Zustand 狀態（元件清單、預覽模式、動畫開關、歷史紀錄等）
├── hooks/
│   └── useHistoryStack.js         # 撤銷/重做與歷史堆疊（含快捷鍵）
├── App.jsx                        # 應用主入口
├── main.jsx                       # Vite 入口
└── index.css                      # 全域樣式（Tailwind）
```

## 架構與狀態
- 以 Zustand 管理狀態：`components`、`selectedComponentId`、`isPreviewMode`、`viewportSize`、`animationsEnabled` 等
- 歷史堆疊由 `useHistoryStack` 提供，限制大小並支援撤銷/重做與鍵盤快捷鍵
- 匯出功能取用隱藏的 `#export-content` 節點以生成純內容 HTML（不含編輯器 UI）

## 已知限制與備註
- 目前僅提供 HTML 匯出
- 預覽模式會啟用動畫，設計模式則關閉，以利編輯
- 若需自定義樣式，建議在匯出後額外引入自有 CSS

## 授權
尚未指定授權條款


