import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Cpu, Eye, Shield, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AiVisionPhoneDemo } from "@/components/AiVisionPhoneDemo";

export default function AiVisionFeaturePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <section className="py-16 sm:py-24 px-4 sm:px-6 border-b border-line">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/35 bg-[#14B8A6]/12 px-3 py-1 text-xs font-mono font-semibold text-[#14B8A6] mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                LOCAL AI VISION
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Stop Typing. <span className="text-[#F59E0B]">Start Snapping.</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                ToteLens sends one overhead photo of your open tote to the vision
                model you choose—running locally via Ollama on your GPU or any
                OpenAI-compatible endpoint—and turns clutter into structured,
                searchable records in seconds.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/app"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors"
                >
                  Try Simulated AI Scan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#deploy"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface hover:bg-surface-hover px-5 py-3 text-sm font-semibold text-ink transition-colors"
                >
                  Ollama Docker Config
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <AiVisionPhoneDemo />
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-surface">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-center mb-10">
              Manual Spreadsheets vs. ToteLens AI Vision
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-line bg-canvas">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-line bg-surface-alt font-mono text-xs uppercase text-ink-muted">
                    <th className="py-4 px-5">Workflow</th>
                    <th className="py-4 px-5">Manual Spreadsheet</th>
                    <th className="py-4 px-5 text-[#F59E0B]">ToteLens Vision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    ["Indexing 12 items", "~10 minutes of typing", "~30 seconds total"],
                    ["Item descriptions & tags", "Often skipped", "Auto-generated"],
                    ["Image privacy", "Third-party cloud", "100% local optional"],
                    ["Model lock-in", "N/A", "Ollama / vLLM / OpenAI"],
                  ].map(([row, oldWay, newWay]) => (
                    <tr key={row}>
                      <td className="py-4 px-5 font-semibold text-ink">{row}</td>
                      <td className="py-4 px-5 text-ink-muted">{oldWay}</td>
                      <td className="py-4 px-5 font-mono text-[#14B8A6] font-semibold">
                        {newWay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  icon: Cpu,
                  title: "Local GPU Friendly",
                  desc: "Connect Ollama with LLaVA, Llama Vision, or Qwen2.5-VL using two env vars.",
                },
                {
                  icon: Eye,
                  title: "Review Before Saving",
                  desc: "Every detected item appears as a checkable row with confidence badges so you stay in control.",
                },
                {
                  icon: Shield,
                  title: "Zero Photo Uploads",
                  desc: "Keep photos of tools, valuables, and documents inside your home network forever.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-line bg-canvas p-6"
                  >
                    <Icon className="h-6 w-6 text-[#F59E0B] mb-3" />
                    <h3 className="font-bold text-ink">{card.title}</h3>
                    <p className="text-sm text-ink-muted mt-1.5">{card.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl border border-[#14B8A6]/30 bg-[#14B8A6]/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Check className="h-5 w-5 text-[#14B8A6] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-ink">
                    Test the interactive scanner right now
                  </div>
                  <div className="text-sm text-ink-muted">
                    Open any tote in the local workspace and run a simulated AI
                    Vision scan on your own photo or our sample totes.
                  </div>
                </div>
              </div>
              <Link
                href="/app"
                className="shrink-0 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-5 py-2.5 text-sm font-bold text-[#0B0F14]"
              >
                Open App
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
