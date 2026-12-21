"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, HardDrive, Server, Sparkles, Terminal } from "lucide-react";
import { BRAND } from "@/lib/brand";

export function DockerDeploySection() {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedYaml, setCopiedYaml] = useState(false);

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 1800);
    } catch {
      // ignore clipboard errors in restricted browsers
    }
  };

  return (
    <section
      id="deploy"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-canvas scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/30 bg-[#14B8A6]/10 px-3 py-1 text-xs font-mono text-[#14B8A6] mb-4">
            <Server className="h-3.5 w-3.5" />
            NO SUBSCRIPTIONS · NO CLOUD LOCK-IN
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            Self-Hosted &amp; Open Source
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Run ToteLens on a Raspberry Pi, Unraid, Proxmox, or home NAS. Your
            photos, item descriptions, and QR links stay on your LAN.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {/* Card 1: Self-Hosted Free / Open Source */}
          <div className="flex flex-col rounded-3xl border border-line bg-surface p-7 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <HardDrive className="h-4 w-4 text-[#F59E0B]" />
                Self-Hosted
              </span>
              <span className="rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/30 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#14B8A6]">
                OPEN SOURCE · MIT
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight text-ink font-mono">
                $0
              </span>
              <span className="text-sm text-ink-muted font-mono">/forever</span>
            </div>
            <p className="mt-2 text-sm text-ink-muted">
              Full source access, unlimited storage bins, and complete ownership
              of your household inventory.
            </p>

            <ul className="mt-7 space-y-3 text-sm text-ink flex-1">
              {[
                { text: "Unlimited totes, locations & items", ai: false },
                { text: "Unlimited thermal & sheet QR labels", ai: false },
                { text: "BYO AI Vision (Ollama, vLLM, or OpenAI API)", ai: true },
                { text: "Local SQLite DB & full ZIP/JSON backups", ai: false },
                { text: "Multi-user LAN sharing with zero seats limit", ai: false },
                { text: "Zero telemetry, zero ads, works offline", ai: false },
              ].map((feat) => (
                <li key={feat.text} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#14B8A6]/15 text-[#14B8A6]">
                    {feat.ai ? (
                      <Sparkles className="h-3.5 w-3.5" />
                    ) : (
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    )}
                  </span>
                  <span>{feat.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/app"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-5 py-3 text-sm font-bold text-[#0B0F14] transition-colors"
              >
                Try Live Browser App
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/app/labels"
                className="inline-flex items-center justify-center rounded-xl border border-line bg-canvas hover:bg-surface-hover px-4 py-3 text-sm font-semibold text-ink transition-colors"
              >
                QR Labels
              </Link>
            </div>
          </div>

          {/* Card 2: Docker Compose Quick Start */}
          <div className="relative flex flex-col rounded-3xl border-2 border-[#F59E0B]/60 bg-[#0D131A] text-[#F1F5F9] p-7 sm:p-8 overflow-hidden shadow-xl shadow-black/30">
            <div className="absolute top-0 right-0 rounded-bl-xl bg-[#F59E0B] px-3 py-1 text-[11px] font-mono font-bold text-[#0B0F14]">
              QUICK START
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-[#F1F5F9] mb-1">
              <Terminal className="h-4 w-4 text-[#F59E0B]" />
              Docker Compose
            </div>
            <p className="text-xs text-[#8B9BB0] mb-4">
              Spin up ToteLens with persistent volumes in under 60 seconds.
            </p>

            {/* Compose YAML */}
            <div className="relative rounded-xl border border-[#263241] bg-[#070A0E] overflow-hidden flex-1 flex flex-col">
              <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#263241] bg-[#0F151C]">
                <span className="text-[11px] font-mono text-[#8B9BB0]">
                  compose.yaml
                </span>
                <button
                  type="button"
                  onClick={() => copyText(BRAND.dockerCompose, setCopiedYaml)}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-[#14B8A6] hover:text-white transition-colors cursor-pointer"
                >
                  {copiedYaml ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 text-[11px] sm:text-[11.5px] font-mono leading-relaxed text-[#CBD5E1] overflow-x-auto flex-1">
                <code>{BRAND.dockerCompose}</code>
              </pre>
            </div>

            {/* One-liner */}
            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#263241] bg-[#070A0E] px-3.5 py-2.5">
              <code className="text-xs font-mono text-[#F59E0B] truncate">
                $ {BRAND.dockerCommand}
              </code>
              <button
                type="button"
                onClick={() => copyText(BRAND.dockerCommand, setCopiedCmd)}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#263241] bg-[#131A22] px-2.5 py-1 text-[11px] font-mono text-[#F1F5F9] hover:border-[#F59E0B]/50 transition-colors cursor-pointer"
              >
                {copiedCmd ? (
                  <>
                    <Check className="h-3 w-3 text-[#14B8A6]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 text-[11px] font-mono text-[#8B9BB0]">
              Then open{" "}
              <span className="text-[#14B8A6]">http://{BRAND.domain}:3000</span>{" "}
              on your phone or desktop. Optional Cloud Relay coming soon for
              remote access without port forwarding.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
