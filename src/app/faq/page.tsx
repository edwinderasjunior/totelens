"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const FAQ_GROUPS = [
  {
    category: "Self-Hosting & Docker",
    items: [
      {
        q: "What hardware do I need to run ToteLens?",
        a: "The web app and SQLite database run comfortably on a Raspberry Pi 4/5, home NAS, or lightweight VM. For local AI Vision scanning, pair it with an Ollama container on a machine with a GPU or Apple Silicon.",
      },
      {
        q: "Can I use ToteLens completely offline on my LAN?",
        a: "Yes. QR labels link to your local hostname (like http://totelens.local) so phones connected to your Wi-Fi or WireGuard VPN open tote inventories without touching the public internet.",
      },
      {
        q: "How does this browser demo store my changes?",
        a: "The interactive workspace at /app persists totes, items, and your custom QR domain directly in your browser's localStorage. You can export or import a JSON backup at any time.",
      },
    ],
  },
  {
    category: "Thermal QR Labels",
    items: [
      {
        q: "Which printers work best with Label Studio?",
        a: "Any 4×6″ shipping printer (Rollo, Zebra, Munbyn, Brother QL) or standard inkjet/laser printer using Letter-size sticker sheets. Labels render in pure #000000 black on #FFFFFF white with no anti-aliased gray halftones.",
      },
      {
        q: "Can I change the domain inside the QR codes?",
        a: "Yes! In /app/labels you can edit the domain (defaulting to totelens.local) to match your LAN IP, mDNS name, or Tailscale/WireGuard domain and every QR updates live.",
      },
    ],
  },
  {
    category: "AI Vision & Data Privacy",
    items: [
      {
        q: "Which AI Vision models are supported?",
        a: "In a full self-hosted deployment, ToteLens supports Ollama (LLaVA, Qwen2.5-VL, Llama Vision) as well as any OpenAI-compatible chat/vision endpoint. In this client-side build, AI scanning is simulated with real bounding-box previews on sample totes.",
      },
      {
        q: "How do I back up my inventory?",
        a: "Use the Export JSON button inside /app to download a portable snapshot of every tote, short code, item, tag, and description.",
      },
    ],
  },
];

export default function FaqPage() {
  const [openKey, setOpenKey] = useState<string>("Self-Hosting & Docker-0");

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1 py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3 py-1 text-xs font-mono text-[#F59E0B] mb-3">
              DOCUMENTATION · FAQ
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 text-ink-muted">
              Everything about self-hosting ToteLens, thermal QR labels, and
              local AI Vision.
            </p>
          </div>

          <div className="space-y-8">
            {FAQ_GROUPS.map((group) => (
              <div key={group.category}>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#14B8A6] mb-3 px-1">
                  {group.category}
                </h2>
                <div className="rounded-2xl border border-line bg-surface divide-y divide-line overflow-hidden">
                  {group.items.map((item, idx) => {
                    const key = `${group.category}-${idx}`;
                    const isOpen = openKey === key;
                    return (
                      <div key={key}>
                        <button
                          type="button"
                          onClick={() => setOpenKey(isOpen ? "" : key)}
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-surface-hover transition-colors cursor-pointer"
                        >
                          <span className="text-sm sm:text-base font-semibold text-ink">
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#F59E0B]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-ink-muted leading-relaxed">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-line bg-surface p-6 text-center">
            <h3 className="font-bold text-ink">Ready to try it out?</h3>
            <p className="text-sm text-ink-muted mt-1">
              Jump straight into the interactive local workspace—no account
              required.
            </p>
            <Link
              href="/app"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-5 py-2.5 text-sm font-bold text-[#0B0F14]"
            >
              Launch ToteLens App
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
