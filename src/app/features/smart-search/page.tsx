import React from "react";
import Link from "next/link";
import { ArrowRight, FileText, Search, Sparkles, Tag } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function SmartSearchFeaturePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <section className="py-16 sm:py-24 px-4 sm:px-6 border-b border-line">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/35 bg-[#14B8A6]/12 px-3 py-1 text-xs font-mono font-semibold text-[#14B8A6] mb-4">
              <Search className="h-3.5 w-3.5" />
              DEEP SCAN &amp; SEARCH
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Search by Meaning.{" "}
              <span className="text-[#F59E0B]">Not Just Exact Words.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted max-w-2xl mx-auto leading-relaxed">
              Query “winter”, “ethernet”, “brass”, or tote short code{" "}
              <code className="font-mono text-[#F59E0B]">TL-002</code> and find
              the exact bin and shelf in milliseconds.
            </p>
            <div className="mt-8">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors"
              >
                Try Instant Search in App
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-surface">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: "Fine-Print OCR",
                desc: "Index label text on cable spools, tool cases, and document binders so part numbers stay searchable.",
              },
              {
                icon: Tag,
                title: "Visual Attributes",
                desc: "Filter naturally by color, material, or category tags like #fragile, #cat6, or #lighting.",
              },
              {
                icon: Sparkles,
                title: "Local Vector Search",
                desc: "Pair SQLite FTS5 with local embeddings so “light for camping” finds your brass lantern and LED flashlight.",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-line bg-canvas p-7"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14B8A6]/12 border border-[#14B8A6]/30 text-[#14B8A6] mb-4">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="text-lg font-bold text-ink">{pillar.title}</h2>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
