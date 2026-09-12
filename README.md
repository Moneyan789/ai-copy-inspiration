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

> ⚡ **在线 Demo**：👇（部署后填入地址）

<p align="center">
  <img src="public/opengraph.jpg" alt="AI 文案灵感生成器效果图" width="820" />
</p>

## ✨ 特性

- 🎯 简单：选定行业 → 点击生成 → 得到可用的口播灵感
- 🤖 AI 驱动：接入任意 DeepSeek / OpenAI 兼容接口
- ⚡ 开箱即用：不配置 Key 也能跑（内置示例数据兜底）
- 🧩 干净独立：前端 + 单一 API，无数据库、无支付、无复杂依赖

## 🚀 快速开始

```bash
# 1. 安装依赖
npm install

# 2.（可选）配置模型 Key，复制环境变量示例
cp .env.example .env.local
#   在 .env.local 填入 COPY_AI_KEY 即可（留空则使用内置示例）

# 3. 启动
npm run dev
# 打开 http://localhost:3000
```

## 🔧 配置

| 变量 | 必填 | 说明 |
|------|------|------|
| `COPY_AI_KEY` | 否 | 模型 API Key（DeepSeek/OpenAI 兼容）。留空走内置示例 |
| `COPY_AI_BASE_URL` | 否 | 模型接口地址，默认 `https://api.deepseek.com` |
| `COPY_AI_MODEL` | 否 | 模型名，默认 `deepseek-chat` |

## 📁 结构

```
app/
  page.tsx              # 演示界面
  api/generate/route.ts # AI 灵感生成 API（单文件，可独立复用）
```

## 🧭 商业版

开源版专注展示「AI 文案灵感」能力。**数字人创作全链路商业版**支持：

- **AI 数字人 / 形象克隆**：上传照片或视频克隆数字分身，批量口播视频
- **声音克隆**：克隆专属音色，AI 配音
- **完整会员体系**：VIP / SVIP、积分、每日额度、订单与支付
- **私有化部署**：提供整套源码授权 + 服务器部署 + 技术支持，适合直接商用变现

如需商业授权、私有化部署源码、定制开发，欢迎联系作者（见下方联系方式 / 提 Issue）。

---

MIT License · 仅供学习交流使用，商用请联系授权。