<div align="center">

<img src="public/logo.svg" alt="ToteLens Logo" width="84" height="84" />

# Tote<span style="color:#F59E0B">Lens</span>

**See what’s inside without opening the lid.**

Self-hosted, AI-powered storage tote & QR inventory web app built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**.

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Local--First-localStorage-14B8A6?style=for-the-badge" alt="Local-First" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License" />
</p>

<p>
  <a href="#-live-demos">Live Demos</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-sample-storage-totes">Sample Totes</a> •
  <a href="#-design-system">Design System</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-docker-compose-concept">Docker</a>
</p>

<br />

<img src="docs/screenshots/hero-dark.png" alt="ToteLens Hero — See what's inside without opening the lid" width="100%" />

</div>

---

## Why ToteLens?

Stop unstacking six black garage bins just to find one Cat6 cable, brass lantern, or drywall anchor.

**ToteLens** turns closets, basements, garages, and homelab shelves into a fast, visual, searchable catalog—with **pure `#000000` on `#FFFFFF` thermal QR labels** and a **simulated local AI Vision workflow** inspired by Ollama (`llava:13b`, Qwen-VL) self-hosted setups.

- **Zero subscriptions & local-first** — Every tote, item, tag, and custom QR hostname persists in browser `localStorage` with one-click JSON export/import.
- **Snap once, search forever** — Overhead bin photos paired with bounding-box detection, confidence scores, descriptions, and `#tags`.
- **Thermal-printer ready** — Razor-sharp monochrome SVG QR codes sized for `4×6″`, `2.25×1.25″`, and Letter sticker sheets.
- **Dark-first with Light Mode** — Both the app and the marketing device mockups adapt seamlessly between Dark and Light mode.

---

## 🎬 Live Demos

### 1. AI Vision Scanning
Interactive phone demo cycling through **Camping Gear**, **Homelab & Networking**, and **Holiday Decor** with pixel-locked bounding boxes, confidence percentages, and detected-item checklists.

<p align="center">
  <img src="docs/screenshots/ai-vision-demo.gif" alt="ToteLens AI Vision Scanning Demo GIF" width="92%" />
</p>

### 2. Dark & Light Mode (Including Device Mockups)
Every surface—including the overlapping iPhone mockup and the `/app` inventory workspace—switches cleanly between `#0B0F14` Dark Mode and `#F8FAFC` Light Mode.

<p align="center">
  <img src="docs/screenshots/theme-toggle.gif" alt="ToteLens Dark and Light Mode Toggle GIF" width="92%" />
</p>

### 3. Thermal QR Label Studio (`/app/labels`)
Switch live between **Thermal 4×6″ Bin Labels**, **Thermal 2.25×1.25″ Compact Tags**, and **Letter Sheet (2-col Grid)**—every QR code updates instantly when you change your hostname (default `totelens.local`).

<p align="center">
  <img src="docs/screenshots/label-formats.gif" alt="ToteLens Thermal QR Label Studio Formats GIF" width="92%" />
</p>

---

## 📸 Screenshots

| **Storage Inventory (`/app`) — Dark Mode** | **Storage Inventory (`/app`) — Light Mode** |
| :---: | :---: |
| <img src="docs/screenshots/app-inventory-dark.png" alt="Inventory Dashboard Dark Mode" /> | <img src="docs/screenshots/app-inventory-light.png" alt="Inventory Dashboard Light Mode" /> |
| **How ToteLens Works — Dark Mode** | **How ToteLens Works — Light Mode** |
| <img src="docs/screenshots/how-it-works-dark.png" alt="How ToteLens Works Dark Mode" /> | <img src="docs/screenshots/how-it-works-light.png" alt="How ToteLens Works Light Mode" /> |
| **Tote Detail + Live QR (`/app/totes/TL-001`)** | **AI Vision Scanner Modal (`TL-005`)** |
| <img src="docs/screenshots/app-tote-detail.png" alt="Tote Detail Page with QR Code" /> | <img src="docs/screenshots/app-tl005-scan.png" alt="AI Vision Scanner Modal on TL-005" /> |
| **Bottom Inventory Row (`TL-004` & `TL-005`)** | **Thermal 4×6″ QR Labels (`/app/labels`)** |
| <img src="docs/screenshots/app-inventory-bottom.png" alt="TL-004 Power Tools and TL-005 Archived Documents" /> | <img src="docs/screenshots/app-labels-4x6.png" alt="Thermal 4x6 QR Labels" /> |
| **AI Vision Phone — Camera View** | **Self-Hosted & Docker Quick Start** |
| <img src="docs/screenshots/ai-vision-camera.png" alt="AI Vision Camera Bounding Boxes" /> | <img src="docs/screenshots/docker-deploy.png" alt="Self-Hosted Docker Compose Section" /> |

---

## 📦 Sample Storage Totes

The workspace comes pre-seeded with **5 totes** and **29 indexed items**—each matched to a cohesive studio top-down photograph and its own AI Vision detection preset:

| Preview | Code | Name | Location | Items |
| :---: | :---: | :--- | :--- | :---: |
| <img src="public/images/tote-camping.jpg" width="96" alt="Camping Gear" /> | `TL-001` | **Camping Gear** | Garage Rack A | `6` |
| <img src="public/images/tote-homelab.jpg" width="96" alt="Homelab & Cables" /> | `TL-002` | **Homelab & Cables** | Office Closet | `7` |
| <img src="public/images/tote-holiday.jpg" width="96" alt="Holiday Decor" /> | `TL-003` | **Holiday Decor** | Basement Shelf 2 | `6` |
| <img src="public/images/tote-tools.jpg" width="96" alt="Power Tools & Fasteners" /> | `TL-004` | **Power Tools & Fasteners** | Garage Rack A | `5` |
| <img src="public/images/tote-documents.jpg" width="96" alt="Archived Documents" /> | `TL-005` | **Archived Documents** | Office Closet | `5` |

---

## 🎨 Design System

| Role | Token / Value | Usage |
| :--- | :--- | :--- |
| **Dark Canvas** | `#0B0F14` | Default page background |
| **Dark Surface** | `#131A22` | Cards, panels & modals |
| **Dark Border** | `#263241` | Hairline dividers & outlines |
| **Lens Amber** | `#F59E0B` *(hover `#D97706`)* | Primary CTAs, logo accent & `TL-XXX` codes |
| **Scan Teal** | `#14B8A6` | AI tags, scan frames, bounding boxes & sync status |
| **Thermal Print** | `#000000` on `#FFFFFF` | Pure monochrome QR labels (`@media print`) |
| **UI Font** | `Inter` | Headings, body copy & controls |
| **Mono Font** | `JetBrains Mono` | Short codes (`TL-001`), counts, YAML & QR labels |

---

## 🗺️ Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Marketing landing page (Hero, How It Works, AI Vision Demo, Feature Grid, Docker Quick Start) |
| `/app` | Interactive storage inventory dashboard (`localStorage` + search + filters + JSON backup) |
| `/app/totes/[id]` | Tote detail view matching either ID or short code (e.g., `/app/totes/TL-001`) |
| `/app/labels` | Thermal QR Label Studio (`4×6″`, `2.25×1.25″`, Letter sheet + live domain editor) |
| `/features/ai-vision` | Local AI Vision showcase page |
| `/features/smart-search` | Deep Scan & semantic search overview |
| `/features/smart-labels` | Thermal QR vs. pre-printed sticker comparison |
| `/faq` | Categorized expandable FAQ accordions |
| `/login` | Local browser / self-hosted instance connection screen |

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/edwinderasjunior/totelens.git
cd totelens

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** (or jump straight into **[http://localhost:3000/app](http://localhost:3000/app)**).

For a production build:

```bash
npm run build
npm run start
```

---

## 🐳 Docker Compose (Self-Hosted Concept)

ToteLens's marketing page includes a copyable `compose.yaml` quick-start configuration illustrating how a self-hosted deployment pairs with **Ollama** for local vision inference:

```yaml
services:
  totelens:
    image: ghcr.io/totelens/totelens:latest
    container_name: totelens
    ports:
      - "3000:3000"
    environment:
      - PUBLIC_BASE_URL=http://totelens.local
      - VISION_PROVIDER=ollama
      - OLLAMA_HOST=http://ollama:11434
      - OLLAMA_MODEL=llava:13b
    volumes:
      - ./data:/app/data
      - ./uploads:/app/uploads
    restart: unless-stopped
```

> *Note: This repository is a client-side Next.js build using `localStorage` and simulated AI Vision detection presets so it runs anywhere with zero backend setup.*

---

<div align="center">

Made with ❤️ by **Edwin Jr**

Licensed under the **MIT License**.

</div>
