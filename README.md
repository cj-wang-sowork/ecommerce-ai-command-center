# E-commerce AI Command Center｜電商行銷 AI 指揮中心

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Gemini API](https://img.shields.io/badge/Google-Gemini_API-4285F4?logo=google&logoColor=white)

給電商行銷人員用的手機優先 AI 工作台：每天給你品牌行動建議，幾秒鐘生出社群貼文，還能發想檔期活動、追蹤銷售、回覆粉絲留言。

A mobile-first AI command center for e-commerce marketers: daily brand actions, AI-written social posts, campaign ideas and sales tracking. Built with React, Vite, Tailwind CSS and Google Gemini. [English below ↓](#english)

**🔗 線上示範 Live demo：<https://cj-wang-sowork.github.io/ecommerce-ai-command-center/>**
（示範站沒有設定 API key，可以瀏覽完整介面；AI 生成功能請在本機填入自己的 key）

<p align="center">
  <img src="docs/screenshot-home.png" width="260" alt="品牌戰情室">
  <img src="docs/screenshot-post.png" width="260" alt="作品產製">
  <img src="docs/screenshot-engage.png" width="260" alt="社群客情">
</p>

## 功能模組

| 模組 | 用途 |
|---|---|
| 品牌戰情室 Brand Command | 每日戰略焦點：根據天氣、搜尋趨勢與競品動態，推薦今天該主打什麼 |
| 作品產製 Quick Post | 選商品、設定賣點與消費者關鍵時刻，一鍵生成 3 款社群文案 |
| 檔期策展 Campaign Studio | 活動企劃與檔期發想、進度追蹤 |
| 賣點定位室 Unique Selling Lab | 提煉商品核心賣點（USP） |
| 社群客情 Social Engage | 集中處理 IG / Facebook 留言，標記高潛在轉換客戶 |
| 營收大盤 Sales Tracker | 銷售成效追蹤 |
| 商品中心 Product Hub | 商品庫存與曝光節奏監控，提醒太久沒曝光的商品 |
| 品牌同步 Brand Sync | 串接電商平台與社群帳號 |

內建三個虛構的示範品牌（保養、服飾、3C 配件），打開就能切換體驗，介面支援繁體中文與英文。

## 快速開始

需要 Node.js 18 以上版本。

```bash
git clone https://github.com/cj-wang-sowork/ecommerce-ai-command-center.git
cd ecommerce-ai-command-center
npm install
cp .env.example .env.local   # 填入你的 GEMINI_API_KEY
npm run dev                  # 開啟 http://localhost:3000
```

沒有填 API key 也能打開介面瀏覽，只是 AI 生成功能不會動。

## ⚠️ 關於 API key

這是純前端專案，`GEMINI_API_KEY` 會在 build 時被打包進瀏覽器端的 JavaScript。請只在本機或內部環境使用；如果要公開部署，請改成透過自己的後端代理呼叫 Gemini API，避免金鑰外洩。

## 技術架構

- React 19 + TypeScript + Vite
- Tailwind CSS
- Google Gemini API（`@google/genai`）
- Recharts、lucide-react

```
├── components/   各功能頁面與共用元件
├── contexts/     品牌、語系、新手引導等狀態
├── services/     Gemini API 呼叫
└── utils/        多語系字串
```

## 說明

專案中的品牌、商品、留言與銷售數字都是虛構的示範資料。

---

## English

**E-commerce AI Command Center** is a mobile-first prototype that helps e-commerce marketers decide what to do each day and get it done fast.

- **Brand Command**: daily focus cards that combine weather, search trends and competitor moves into one recommended action
- **Quick Post**: pick a product, set its USP and moment of truth, and generate three social post variants
- **Campaign Studio**, **Unique Selling Lab**, **Social Engage**, **Sales Tracker**, **Product Hub** and **Brand Sync**
- Three fictional demo brands (skincare, fashion, phone accessories); UI in Traditional Chinese and English

**Quick start:** `npm install`, copy `.env.example` to `.env.local`, add your `GEMINI_API_KEY`, then run `npm run dev`.

> The Gemini API key is bundled into the client at build time. Use it locally only, or put the API calls behind your own backend before deploying publicly.

## 關於 About

由 [CJ Wang](https://www.linkedin.com/in/cjwang-sowork) 與 [SoWork.ai](https://www.sowork.ai) 團隊開發。歡迎開 Issue 交流或提出 PR。

Built by [CJ Wang](https://www.linkedin.com/in/cjwang-sowork) and the [SoWork.ai](https://www.sowork.ai) team. Issues and PRs are welcome.

## License

[MIT](./LICENSE)
