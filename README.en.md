# AI Short-Video Copy Inspiration Generator (Open Source Demo)

> 🎬 An AI tool that batch-produces **short-video voice-over copy** in open source: pick an industry → hit generate → get a complete hook + title + subtitle + body + call-to-action. Built for creators posting Douyin / Xiaohongshu / short-form voice-over content.

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
  <img alt="Lang" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge" />
  <img alt="Framework" src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge" />
  <img alt="Model" src="https://img.shields.io/badge/DeepSeek__OpenAI-4F6EF7?style=for-the-badge" />
</p>

> This is the **open-source showcase** of a full digital-human creation suite, focusing on the "AI viral-copy inspiration" capability.
> The complete commercial edition (digital human / avatar cloning, voice cloning, video generation, membership, private deployment) — see "Commercial Edition" below.

> ⚡ **Live Demo**: 👇 (fill in after deploy)

<p align="center">
  <img src="public/opengraph.jpg" alt="AI copy inspiration generator preview" width="820" />
</p>

## ✨ Features

- 🎯 Simple: pick an industry → generate → usable copy inspiration
- 🤖 AI-powered: plug any DeepSeek / OpenAI-compatible endpoint
- ⚡ Zero-config: runs out of the box even without an API key (built-in sample fallback)
- 🧩 Clean & standalone: a single page + one API route. No DB, no payments, no heavy deps

## 🚀 Quick Start

```bash
npm install

# optional: configure your model key
cp .env.example .env.local   # fill COPY_AI_KEY (leave empty to use built-in samples)

npm run dev
# open http://localhost:3000
```

## ⚙️ Config

| Variable | Required | Description |
|----------|----------|-------------|
| `COPY_AI_KEY` | No | Model API Key (DeepSeek/OpenAI compatible). Empty → sample fallback |
| `COPY_AI_BASE_URL` | No | API base, default `https://api.deepseek.com` |
| `COPY_AI_MODEL` | No | Model name, default `deepseek-chat` |

## 📁 Structure

```
app/
  page.tsx              # Demo UI
  api/generate/route.ts # AI generation API (single file, reusable)
```

## 🧭 Commercial Edition

The open-source edition showcases the "AI copy inspiration" capability. The full **digital-human creation suite** includes:

- **AI Digital Human / Avatar Clone**: clone a digital avatar from a photo/video, batch voice-over videos
- **Voice Clone**: clone a unique voice timbre for AI narration
- **Complete Membership**: VIP/SVIP, credits, daily quotas, orders and payments
- **Private Deployment**: full source-code license + server setup + support, ready to monetize

For commercial licensing, private-deployment source code, or custom development, contact the author (see below / open an Issue).

---

MIT License — for learning and sharing only. Commercial use requires authorization.