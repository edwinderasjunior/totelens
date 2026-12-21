# ToteLens

**See what’s inside without opening the lid.**

Self-hosted, AI-powered storage tote & QR inventory web app built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- **Dark & Light Mode** — Dark-first UI (`#0B0F14` canvas, `#F59E0B` Lens Amber, `#14B8A6` Scan Teal) with a persisted Light Mode toggle.
- **Interactive Inventory (`/app`)** — Create, edit, and delete storage totes with `JetBrains Mono` short codes (`TL-001`), live search across codes/items/tags, location filters, and JSON backup/restore persisted in `localStorage`.
- **Simulated AI Vision Scanning** — Built-in photorealistic sample totes (`Camping Gear`, `Homelab & Cables`, `Holiday Decor`, `Power Tools`, `Archived Documents`) with bounding-box detection and batch item approval, plus custom photo upload support.
- **Thermal QR Label Studio (`/app/labels`)** — Pure `#000000` on `#FFFFFF` vector SVG QR labels formatted for **Thermal 4×6″**, **Thermal 2.25×1.25″**, and **Letter Sheet (2-col Grid)** printing with an editable LAN domain (default `totelens.local`).
- **Self-Hosted Marketing Site** — Overview, Local AI Vision, Deep Scan & Search, Thermal QR Labels, FAQ, and Docker Compose Quick Start.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

---

Made with ♥ by **Edwin Jr**
