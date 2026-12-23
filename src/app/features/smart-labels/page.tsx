import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Printer, QrCode } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QrCodeSvg } from "@/components/QrCodeSvg";
import { BRAND } from "@/lib/brand";
import { buildToteQrUrl } from "@/lib/storage";

export default function SmartLabelsFeaturePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <section className="py-16 sm:py-24 px-4 sm:px-6 border-b border-line">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/12 px-3 py-1 text-xs font-mono font-semibold text-[#F59E0B] mb-4">
                <QrCode className="h-3.5 w-3.5" />
                THERMAL QR LABELS
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Stop Buying “Dumb” Stickers.{" "}
                <span className="text-[#F59E0B]">Print Thermal QR Labels.</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                Every ToteLens label renders in pure{" "}
                <code className="font-mono text-ink">#000000</code> on{" "}
                <code className="font-mono text-ink">#FFFFFF</code> with crisp
                SVG QR codes and <code className="font-mono">JetBrains Mono</code>{" "}
                short codes—tuned specifically for direct thermal printers and
                standard Letter sticker sheets.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/app/labels"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors"
                >
                  Open Label Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Pure black-on-white thermal label preview */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-sm rounded-2xl bg-white text-black border-2 border-black p-6 shadow-2xl shadow-black/40">
                <div className="flex items-start justify-between border-b-2 border-black pb-3">
                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-widest">
                      {BRAND.name} · {BRAND.liveDemoUrl.replace(/^https?:\/\//i, "")}
                    </div>
                    <div className="text-4xl font-mono font-extrabold tracking-tight leading-none mt-1">
                      TL-001
                    </div>
                  </div>
                  <div className="text-right font-mono text-xs font-bold border border-black px-2 py-1">
                    6 ITEMS
                  </div>
                </div>
                <div className="py-4 flex items-center gap-4">
                  <div className="border-2 border-black p-1.5 shrink-0 bg-white">
                    <QrCodeSvg value={buildToteQrUrl("TL-001")} size={116} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-lg font-extrabold leading-tight">
                      Camping Gear
                    </div>
                    <div className="text-xs font-mono uppercase mt-1">
                      LOC: Garage Rack A
                    </div>
                    <div className="text-[11px] mt-2 leading-snug">
                      Sleeping bag, brass lantern, camp stove, LED flashlight,
                      paracord, steel mug.
                    </div>
                  </div>
                </div>
                <div className="border-t-2 border-black pt-2 flex items-center justify-between text-[10px] font-mono">
                  <span>SCAN TO VIEW CONTENTS</span>
                  <span>27-GAL HEAVY</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-surface">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-canvas p-6">
              <div className="text-xs font-mono uppercase text-ink-subtle mb-2">
                Pre-printed Sticker Packs
              </div>
              <div className="text-2xl font-mono font-bold text-ink-muted mb-4">
                $9.99 – $24.99
              </div>
              <ul className="space-y-2.5 text-sm text-ink-muted">
                <li>• Fixed proprietary URLs tied to vendor cloud</li>
                <li>• Blank stickers with no bin name or room printed</li>
                <li>• Re-order required when you run out</li>
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-[#14B8A6]/60 bg-canvas p-6">
              <div className="text-xs font-mono uppercase text-[#14B8A6] mb-2 flex items-center gap-1.5">
                <Printer className="h-3.5 w-3.5" />
                ToteLens Thermal Labels
              </div>
              <div className="text-2xl font-mono font-bold text-ink mb-4">
                $0.00 forever
              </div>
              <ul className="space-y-2.5 text-sm text-ink">
                {[
                  "Points directly to your LAN domain (totelens.local)",
                  "Crisp pure black #000000 vector SVG QR codes",
                  "Reprint damaged labels anytime from Label Studio",
                ].map((txt) => (
                  <li key={txt} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#14B8A6] shrink-0 mt-0.5" />
                    <span>{txt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
