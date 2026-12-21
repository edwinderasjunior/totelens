import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Check,
  PackagePlus,
  QrCode,
  Quote,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AiVisionPhoneDemo } from "@/components/AiVisionPhoneDemo";
import { DockerDeploySection } from "@/components/DockerDeploySection";
import { BRAND } from "@/lib/brand";
import { SEED_TOTES } from "@/lib/seed";
import { getTotalItemCount, getToteItemCount } from "@/lib/storage";

export default function HomePage() {
  const previewTotes = SEED_TOTES.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6">
          {/* Subtle grid backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.22] dark:opacity-[0.16] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 h-80 w-[680px] rounded-full bg-[#F59E0B]/10 blur-3xl"
          />

          <div className="relative max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] text-ink">
              See{" "}
              <span className="text-[#F59E0B]">what’s inside</span>{" "}
              without opening the lid.
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-ink-muted max-w-2xl mx-auto leading-relaxed">
              {BRAND.subtitle} Snap a bin once, search it from any device on
              your LAN, and print pure black-on-white thermal QR labels for
              free.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/app"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0F14] font-bold text-base transition-colors shadow-lg shadow-[#F59E0B]/20"
              >
                Launch ToteLens App
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#deploy"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl border border-line bg-surface hover:bg-surface-hover text-ink font-semibold text-base transition-colors"
              >
                <Terminal className="h-4 w-4 text-[#14B8A6]" />
                Docker Quick Start
              </Link>
            </div>

            <div className="mt-9 flex justify-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-4 py-1.5 text-xs font-mono font-semibold text-[#14B8A6]">
                <span className="h-2 w-2 rounded-full bg-[#14B8A6] animate-subtle-pulse" />
                <span>SELF-HOSTED · MIT LICENSE · LOCAL-FIRST</span>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          aria-label="How ToteLens Works"
          className="relative overflow-hidden border-t border-line bg-surface py-16 sm:py-24 px-4 sm:px-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F59E0B]/8 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#14B8A6]/8 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">
                It takes five minutes to organize your first tote.
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                Stop unstacking six bins just to find one Cat6 cable or holiday
                ornament. One container is all it takes.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  {
                    icon: PackagePlus,
                    title: "Create your first tote",
                    body: "Assign a location like Garage Rack A or Office Closet. ToteLens generates a crisp mono short code like TL-001 automatically.",
                  },
                  {
                    icon: Sparkles,
                    title: "Snap & let AI Vision tag it",
                    body: "Point your phone camera into the open bin. Local AI Vision detects, names, and tags items so you skip manual data entry.",
                  },
                  {
                    icon: QrCode,
                    title: "Print a thermal QR label",
                    body: "Export pure #000000 on #FFFFFF labels formatted for 4×6″ thermal printers, 2.25×1.25″ rolls, or standard Letter sticker sheets.",
                  },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-9">
                <Link
                  href="/app"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0F14] text-sm font-bold transition-colors shadow-md shadow-[#F59E0B]/20"
                >
                  Open Interactive Workspace
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Dual-Device Product Mockup */}
            <div className="lg:col-span-7 relative pb-8 sm:pb-48 lg:pr-28">
              {/* Desktop Browser Window */}
              <div className="rounded-2xl sm:rounded-3xl border border-line bg-canvas shadow-2xl shadow-black/35 overflow-hidden">
                <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-line bg-surface-alt">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="rounded-md border border-line bg-canvas px-4 py-1 text-[11px] font-mono text-ink-muted">
                    http://{BRAND.domain}/app
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-[#14B8A6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                    synced
                  </div>
                </div>

                {/* Inner dashboard preview */}
                <div className="p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-ink">
                        Storage Inventory
                      </div>
                      <div className="text-[11px] font-mono text-ink-muted">
                        {SEED_TOTES.length} totes · {getTotalItemCount(SEED_TOTES)} indexed items
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[11px] font-mono text-ink-muted">
                        ⌘K Search...
                      </span>
                      <span className="rounded-lg bg-[#F59E0B] px-3 py-1.5 text-[11px] font-bold text-[#0B0F14]">
                        + New Tote
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {previewTotes.map((tote) => (
                      <div
                        key={tote.id}
                        className="rounded-xl border border-line bg-surface overflow-hidden"
                      >
                        <div className="relative aspect-[4/3] bg-black overflow-hidden">
                          {tote.imageUrl && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={tote.imageUrl}
                              alt={tote.name}
                              className="w-full h-full object-cover"
                            />
                          )}
                          <span className="absolute top-2 left-2 rounded bg-[#0B0F14]/90 border border-[#263241] px-1.5 py-0.5 text-[10px] font-mono font-bold text-[#F59E0B]">
                            {tote.code}
                          </span>
                          <span className="absolute bottom-2 right-2 rounded bg-[#0B0F14]/90 border border-[#14B8A6]/40 px-1.5 py-0.5 text-[9px] font-mono text-[#14B8A6]">
                            {getToteItemCount(tote)} items
                          </span>
                        </div>
                        <div className="p-2.5">
                          <div className="text-xs font-bold text-ink truncate">
                            {tote.name}
                          </div>
                          <div className="text-[10px] text-ink-muted truncate mt-0.5">
                            {tote.location}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile Phone — balanced iPhone proportions */}
              <div className="hidden sm:flex flex-col absolute bottom-0 right-0 lg:-right-2 w-[236px] h-[448px] rounded-[2.5rem] border-[9px] border-slate-900 dark:border-[#090D12] bg-canvas shadow-2xl shadow-black/40 dark:shadow-black/75 ring-1 ring-black/10 dark:ring-white/12 overflow-hidden transition-colors">
                {/* Hardware side buttons */}
                <div className="absolute -left-[12px] top-24 h-7 w-[3px] rounded-l bg-slate-700 dark:bg-[#263241]" />
                <div className="absolute -left-[12px] top-36 h-11 w-[3px] rounded-l bg-slate-700 dark:bg-[#263241]" />
                <div className="absolute -right-[12px] top-32 h-14 w-[3px] rounded-r bg-slate-700 dark:bg-[#263241]" />

                {/* iOS Status Bar + Dynamic Island */}
                <div className="px-4 pt-2.5 pb-2 flex items-center justify-between shrink-0">
                  <span className="text-[10px] font-semibold text-ink">9:41</span>
                  <div className="h-5 w-20 rounded-full bg-black flex items-center justify-end pr-2">
                    <span className="h-2 w-2 rounded-full bg-[#14B8A6]/50" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-3 rounded-[2px] border border-ink/70 flex items-center p-[1px]">
                      <span className="h-full w-2/3 bg-ink rounded-[1px]" />
                    </span>
                  </div>
                </div>

                {/* App Header */}
                <div className="px-3.5 py-2 flex items-center justify-between border-b border-line shrink-0">
                  <span className="text-xs font-extrabold tracking-tight text-ink">
                    Tote<span className="text-[#F59E0B]">Lens</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#14B8A6]/12 border border-[#14B8A6]/30 px-2 py-0.5 text-[9px] font-mono text-[#14B8A6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                    online
                  </span>
                </div>

                {/* Phone Search + Filters */}
                <div className="px-3 pt-2.5 pb-1.5 space-y-2 shrink-0">
                  <div className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[10px] font-mono text-ink-muted flex items-center gap-1.5">
                    <Search className="h-3 w-3 text-ink-subtle" />
                    Search TL-001, items...
                  </div>
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <span className="rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/50 px-2 py-0.5 text-[9px] font-medium text-[#F59E0B]">
                      All
                    </span>
                    <span className="rounded-full bg-surface border border-line px-2 py-0.5 text-[9px] text-ink-muted">
                      Garage
                    </span>
                    <span className="rounded-full bg-surface border border-line px-2 py-0.5 text-[9px] text-ink-muted">
                      Office
                    </span>
                  </div>
                </div>

                {/* Tote Cards */}
                <div className="flex-1 px-3 py-1.5 space-y-2.5 overflow-hidden">
                  {previewTotes.map((tote) => (
                    <div
                      key={tote.id}
                      className="flex items-center gap-2.5 rounded-xl border border-line bg-surface p-2"
                    >
                      <div className="h-11 w-11 rounded-lg overflow-hidden bg-black shrink-0 border border-line">
                        {tote.imageUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={tote.imageUrl}
                            alt={tote.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-mono font-bold text-[#F59E0B]">
                            {tote.code}
                          </span>
                          <span className="text-[9px] font-mono text-[#14B8A6]">
                            {getToteItemCount(tote)} items
                          </span>
                        </div>
                        <div className="text-[11px] font-bold text-ink truncate">
                          {tote.name}
                        </div>
                        <div className="text-[9px] text-ink-muted truncate">
                          {tote.location}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Action */}
                <div className="px-3 pt-2 pb-2.5 border-t border-line bg-surface/90 shrink-0">
                  <div className="rounded-xl bg-[#14B8A6] py-2.5 text-center text-xs font-bold text-[#0B0F14] flex items-center justify-center gap-1.5 shadow-sm">
                    <ScanLine className="h-3.5 w-3.5 stroke-[2.5]" />
                    Scan QR Label
                  </div>
                  <div className="mx-auto mt-2.5 h-1 w-20 rounded-full bg-ink/20" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI VISION SECTION */}
        <section className="border-y border-line bg-surface-alt py-16 sm:py-24 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/35 bg-[#14B8A6]/12 px-3 py-1 text-xs font-mono font-semibold text-[#14B8A6] mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                Local AI Vision Scanning
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">
                Instant inventory with AI Vision.
              </h2>
              <p className="mt-4 text-base text-ink-muted leading-relaxed">
                Stop typing spreadsheets. Snap an overhead photo of an open bin
                and let your own Ollama vision model—or any OpenAI-compatible
                endpoint—detect every object, write descriptions, and assign
                searchable tags.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Bounding-box detection with confidence scores",
                  "Runs locally on Ollama (LLaVA, Qwen-VL) or custom API",
                  "One-tap batch approval before saving to SQLite",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ink">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#14B8A6]/30 bg-[#14B8A6]/10 text-[#14B8A6]">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/features/ai-vision"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface hover:border-[#F59E0B]/60 px-5 py-2.5 text-sm font-semibold text-ink transition-colors"
                >
                  Explore AI Vision
                  <ArrowRight className="h-4 w-4 text-[#F59E0B]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AiVisionPhoneDemo />
            </div>
          </div>
        </section>

        {/* FEATURE GRID */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-canvas">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                Smart Storage, Fully Yours
              </h2>
              <p className="mt-3 text-base text-ink-muted">
                Everything needed to turn garages, closets, and homelab shelves
                into a fast, self-hosted, searchable catalog.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Search,
                  title: "Searchable Inventory",
                  desc: "Locate any tool, cable, or seasonal box in milliseconds by name, short code (TL-001), tag, or note.",
                  foot: "Instant match by room & tote code",
                  href: "/features/smart-search",
                },
                {
                  icon: Box,
                  title: "Visual Organization",
                  desc: "See inside every bin with crisp overhead photos and AI-generated descriptions—no unstacking required.",
                  foot: "Photo preview before opening lids",
                  href: "/features/ai-vision",
                },
                {
                  icon: ShieldCheck,
                  title: "Zero-Cloud Privacy",
                  desc: "Your home layout and item list stay strictly on your own disk, NAS, or LAN—never locked in a SaaS.",
                  foot: "SQLite + plain-file JSON exports",
                  href: "/#deploy",
                },
                {
                  icon: QrCode,
                  title: "Thermal QR Labels",
                  desc: "Skip pricey pre-printed stickers. Generate pure #000000-on-#FFFFFF QR labels sized for thermal rolls or Letter sheets.",
                  foot: "4×6″, 2.25×1.25″ & Avery sheets",
                  href: "/features/smart-labels",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B]/60 hover:shadow-xl hover:shadow-black/20"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-[#0B0F14] shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6 stroke-[2.2]" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                      {card.desc}
                    </p>
                    <div className="mt-5 pt-4 border-t border-line flex items-center gap-2 text-xs font-mono text-[#14B8A6]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6] shrink-0" />
                      <span>{card.foot}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL */}
        <section
          aria-label="Community Testimonial"
          className="border-y border-line bg-surface-alt py-16 sm:py-20 px-4 sm:px-6"
        >
          <div className="max-w-2xl mx-auto relative rounded-3xl border border-line bg-surface p-8 sm:p-10 shadow-md">
            <Quote
              aria-hidden="true"
              className="absolute top-6 right-6 h-12 w-12 text-[#F59E0B]/15 fill-[#F59E0B]/10"
            />
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink pr-10 leading-snug">
              “There is nothing worse than buying a duplicate Cat6 crimper because
              you forgot which black bin it lived in.”
            </h3>
            <blockquote className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              “I spun up ToteLens next to Jellyfin on my basement server, pointed
              it at a thermal shipping printer, and indexed 28 garage totes in an
              afternoon. Scanning a QR code from my phone and seeing the photo
              immediately feels like magic.”
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-sm font-mono font-bold text-[#F59E0B]">
                JK
              </div>
              <div>
                <div className="text-sm font-bold text-ink">James K.</div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#14B8A6]/12 border border-[#14B8A6]/30 px-2 py-0.5 text-[10px] font-mono font-semibold text-[#14B8A6] mt-0.5">
                  Self-Hosted · 28 Totes
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SELF-HOSTED / DOCKER DEPLOY */}
        <DockerDeploySection />
      </main>

      <SiteFooter />
    </div>
  );
}
