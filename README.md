# AI 文案灵感生成器 · 短视频口播爆款文案（开源演示版）

> 🎬 一个用 AI 批量产出**短视频口播文案**的开源灵感工具：选行业 → 点生成 → 一次性得到「主标题 + 副标题 + 正文 + 开头钩子 + 行动引导」。面向做抖音 / 小红书 / 视频号口播的创作者，告别从零憋文案。

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
  <img alt="Lang" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge" />
  <img alt="Framework" src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge" />
  <img alt="Model" src="https://img.shields.io/badge/DeepSeek__OpenAI-4F6EF7?style=for-the-badge" />
</p>

> 这是整套数字人创作工具的**开源演示门面**，聚焦展示「AI 爆款文案灵感」这一核心能力。
> 完整商业版（数字人/形象克隆、声音克隆、视频生成、会员订阅、私有化部署）见文末「商业版」。

> ⚡ **在线 Demo**：https://Moneyan789.github.io/ai-copy-inspiration/

<p align="center">
  <img src="public/opengraph.jpg" alt="AI 文案灵感生成器效果图" width="820" />
</p>

## ✨ 特性

- 🎯 简单：选定行业 → 点击生成 → 得到可用的口播灵感
- ✨ 纯前端演示：内置示例文案，无需 Key、无服务端，开箱即点
- 🚀 一键托管：静态导出，可部署到 GitHub Pages / 任意静态托管
- 🧩 干净独立：无数据库、无支付、无复杂依赖，代码极简
- 🤖 商业版接入真实 AI：数字人全链路在文末「商业版」

## 🚀 快速开始

```bash
npm install
npm run dev
# 打开 http://localhost:3000
```

构建为静态站点（可用于 GitHub Pages 等托管）：

```bash
npm run build   # 生成 out/ 目录
```

> 本项目为**纯前端演示**，界面与交互可完整体验，文案为内置示例。
> 接入真实 AI 模型、按行业实时生成属于商业版能力（见文末）。

## 📁 结构

```
app/
  page.tsx     # 演示界面（含内置示例文案，单文件）
  layout.tsx   # 根布局与 SEO 元信息
  globals.css  # 全局样式
public/
  opengraph.jpg # 仓库 / 社交封面图
.github/
  workflows/    # GitHub Pages 自动部署
  ISSUE_TEMPLATE/  # Bug / 功能建议模板
```

## 🧭 商业版 · 数字人创作全链路

> 开源的门面只是冰山一角。**完整商业版**把「文案灵感」装进一套可直接商用的数字人生产系统。

<p align="center">
  <img src="public/commercial.jpg" alt="数字人创作全链路商业版能力概览" width="820" />
</p>

- 🧍 **AI 数字人 / 形象克隆**：上传照片或视频克隆数字分身，批量生成口播视频
- 🗣 **声音克隆**：克隆专属音色，真人感 AI 配音
- 🎞 **批量视频生成**：文案 → 人设 → 语音 → 出片，一条流水线
- 👑 **完整会员体系**：VIP / SVIP、积分、每日额度、订单与支付
- 🚀 **私有化部署**：整站源码授权 + 服务器搭建 + 技术支持，适合直接商用变现

> **询价 / 演示 / 私有化部署**：扫码加作者，备注「商业版」

<p align="center">
  <img src="public/contact-qr.png" alt="联系作者二维码（备注商业版）" width="240" />
</p>

> 📩 或直接提 Issue / 私信，24 小时内回复。

---

MIT License · 仅供学习交流使用，商用请联系授权。