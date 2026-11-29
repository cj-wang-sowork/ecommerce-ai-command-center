# E-commerce AI Command Center｜電商行銷 AI 指揮中心

給電商行銷人員用的手機優先 AI 工作台：每天給你品牌行動建議，幾秒鐘生出社群貼文，還能發想活動、追蹤銷售、回覆粉絲留言。

A mobile-first AI command center for e-commerce marketers, built with React, Vite and Google Gemini. Supports Traditional Chinese and English.

## 功能模組

| 模組 | 用途 |
|---|---|
| Brand Command | 每日品牌指令：根據天氣、趨勢與競品動態推薦今天該推什麼 |
| Quick Post | 一鍵生成社群貼文與文案 |
| Campaign Studio | 活動企劃與檔期發想 |
| Unique Selling Lab | 商品賣點（USP）提煉 |
| Product Hub | 商品管理與上架節奏追蹤 |
| Social Engage | 社群留言與私訊回覆、潛在客戶標記 |
| Sales Tracker | 銷售成效追蹤 |
| Brand Insights | 品牌洞察 |
| Brand Sync | 串接電商平台與社群帳號 |
| Success Stories | 成功案例展示 |

內建三個虛構的示範品牌（保養、服飾、3C 配件），可直接切換體驗。

## 快速開始

需要 Node.js 18 以上版本。

```bash
npm install
cp .env.example .env.local   # 填入你的 GEMINI_API_KEY
npm run dev
```

## 技術架構

React、TypeScript、Vite、Google Gemini API（`@google/genai`）。

## 說明

專案中的品牌、商品、留言與銷售數字都是虛構的示範資料。

## 關於

由 [CJ Wang](https://www.linkedin.com/in/cjwang-sowork) 與 [SoWork.ai](https://www.sowork.ai) 團隊開發。歡迎開 Issue 交流。

## License

[MIT](./LICENSE)
