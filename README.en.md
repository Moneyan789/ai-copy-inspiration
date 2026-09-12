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

> ⚡ **Live Demo**: https://Moneyan789.github.io/ai-copy-inspiration/

<p align="center">
  <img src="public/opengraph.jpg" alt="AI copy inspiration generator preview" width="820" />
</p>

## ✨ Features

- 🎯 Simple: pick an industry → generate → usable copy inspiration
- ✨ Pure front-end demo: built-in sample copy, no key, no server, click & play
- 🚀 Static export: deploy to GitHub Pages / any static host in one step
- 🧩 Clean & standalone: no DB, no payments, no heavy deps
- 🤖 Real AI lives in the commercial edition (see below)

## 🚀 Quick Start

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build a static site (for GitHub Pages or any static host):

```bash
npm run build   # outputs the out/ directory
```

> This is a pure front-end demo — UI and interactions are fully playable, with sample copy.
> Connecting a real AI model and generating by industry is a commercial feature (see below).

## 📁 Structure

```
app/
  page.tsx       # Demo UI (built-in sample copy, single file)
  layout.tsx     # Root layout & SEO metadata
  globals.css    # Global styles
public/
  opengraph.jpg  # Repo / social cover image
.github/
  workflows/     # GitHub Pages auto-deploy
  ISSUE_TEMPLATE/  # Bug / feature request templates
```

## 🧭 Commercial Edition

The open-source edition is just the tip of the iceberg. The **full commercial edition** turns this copy tool into a monetizable digital-human production system:

<p align="center">
  <img src="public/commercial.jpg" alt="Digital-human creation suite commercial capabilities" width="820" />
</p>

- 🧍 **AI Digital Human / Avatar Clone**: clone a digital avatar from a photo/video, batch voice-over videos
- 🗣 **Voice Clone**: clone a unique voice timbre for realistic AI narration
- 🎞 **Batch Video Generation**: copy → persona → voice → video, one pipeline
- 👑 **Complete Membership**: VIP/SVIP, credits, daily quotas, orders and payments
- 🚀 **Private Deployment**: full source-code license + server setup + support, ready to monetize

> **Quote / Demo / Private Deployment**: scan the QR to reach the author (note "Commercial")

<p align="center">
  <img src="public/contact-qr.png" alt="Contact author QR (Commercial)" width="240" />
</p>

> 📩 Or open an Issue / message directly — replies within 24h.

---

MIT License — for learning and sharing only. Commercial use requires authorization.