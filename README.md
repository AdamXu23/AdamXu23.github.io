# 徐善昭 Adam Xu｜個人履歷

使用 React 與 Vite 開發的靜態履歷網站。

## 本機開發

安裝 Node.js 22.12 以上與 pnpm，然後執行：

```sh
pnpm install
pnpm dev
```

首頁與聯絡連結位於 `src/main.jsx`，個人資料與工作經歷位於 `src/resume.js`，版面樣式位於 `src/styles.css`。

## 建置與預覽

```sh
pnpm build
pnpm preview
```

建置結果位於 `dist/`。部署到 GitHub Pages 時，將此目錄作為網站成品發佈。

## 更新中英文 PDF

下載版沿用網頁樣式，依語言、亮暗模式及桌面或手機版面輸出單頁長版 PDF。列印按鈕則保留 A4 排版。修改履歷或網頁版面後，請在已安裝 Python Playwright、Chromium 與 Noto Sans CJK TC 的環境執行以下指令，並一起提交更新的 `public/*.pdf`。一般建置會直接複製這八份檔案。

```sh
pnpm build
python3 scripts/pdf.py
```
