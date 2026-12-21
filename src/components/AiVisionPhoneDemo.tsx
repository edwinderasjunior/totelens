"use client";

import React, { useEffect, useState } from "react";
import { Check, ScanLine, Sparkles } from "lucide-react";
import { AI_SCAN_PRESETS } from "@/lib/seed";

export function AiVisionPhoneDemo() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [phase, setPhase] = useState<"scan" | "results">("scan");
  const [paused, setPaused] = useState(false);

  const preset = AI_SCAN_PRESETS[presetIdx];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setPhase((prev) => (prev === "scan" ? "results" : "scan"));
    }, 3600);
    return () => clearInterval(timer);
  }, [paused, presetIdx]);

  const handleSelectPreset = (idx: number) => {
    setPresetIdx(idx);
    setPhase("scan");
  };

  return (
    <div className="flex flex-col items-center">
      {/* Glow orbs */}
      <div className="relative flex justify-center w-full">
        <div
          aria-hidden="true"
          className="absolute -left-6 top-16 h-56 w-56 rounded-full bg-[#F59E0B]/15 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -right-6 bottom-12 h-56 w-56 rounded-full bg-[#14B8A6]/15 blur-3xl pointer-events-none"
        />

        {/* Phone Frame */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative w-[300px] sm:w-[312px] h-[600px] rounded-[2.6rem] border-[12px] border-slate-900 dark:border-[#090D12] bg-canvas shadow-2xl shadow-black/35 dark:shadow-black/50 ring-1 ring-black/10 dark:ring-white/10 overflow-hidden transition-colors"
        >
          {/* Hardware side buttons */}
          <div className="absolute -left-[15px] top-28 h-10 w-[3px] rounded-l bg-slate-700 dark:bg-[#263241]" />
          <div className="absolute -left-[15px] top-42 h-14 w-[3px] rounded-l bg-slate-700 dark:bg-[#263241]" />
          <div className="absolute -right-[15px] top-32 h-16 w-[3px] rounded-r bg-slate-700 dark:bg-[#263241]" />

          {/* Dynamic Island */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 h-6 w-24 rounded-full bg-black flex items-center justify-end pr-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#14B8A6]/40 ring-1 ring-[#14B8A6]/60" />
          </div>

          {/* Screen 1: Camera Scanning View */}
          <div
            className={`absolute inset-0 flex flex-col bg-canvas transition-all duration-500 ${
              phase === "scan"
                ? "opacity-100 visible z-20"
                : "opacity-0 invisible z-0 pointer-events-none"
            }`}
          >
            <div className="pt-11 pb-3 px-4 flex items-center justify-between border-b border-line bg-surface">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#14B8A6]">
                <ScanLine className="h-3.5 w-3.5 animate-pulse" />
                <span>AI_VISION</span>
              </div>
              <span className="text-[11px] font-mono text-ink-muted">
                llava:13b · local
              </span>
            </div>

            {/* Camera viewport — 1:1 inner frame keeps bounding boxes pixel-locked */}
            <div className="flex-1 bg-black flex items-center justify-center p-2 overflow-hidden">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preset.imageUrl}
                  alt={`${preset.title} inside open storage tote`}
                  className="w-full h-full object-cover"
                />

                {/* Scan Teal Corner Frame */}
                <div className="absolute inset-2.5 pointer-events-none">
                  <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#14B8A6]" />
                  <span className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#14B8A6]" />
                  <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#14B8A6]" />
                  <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#14B8A6]" />
                </div>

                {/* Animated Scan Laser */}
                <div className="animate-scan-beam absolute left-2.5 right-2.5 h-0.5 bg-[#14B8A6] shadow-[0_0_16px_4px_rgba(20,184,166,0.65)] pointer-events-none" />

                {/* Bounding boxes */}
                {preset.detections.map((det) => (
                  <div
                    key={det.id}
                    style={{
                      left: `${det.box.left}%`,
                      top: `${det.box.top}%`,
                      width: `${det.box.width}%`,
                      height: `${det.box.height}%`,
                    }}
                    className="absolute border border-[#14B8A6]/90 bg-[#14B8A6]/12 rounded-[3px] pointer-events-none"
                  >
                    <span className="absolute -top-3.5 left-0 whitespace-nowrap rounded bg-[#14B8A6] px-1 py-px text-[7.5px] font-mono font-bold text-[#0B0F14] leading-none">
                      {Math.round(det.confidence * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-surface border-t border-line">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-ink">
                  Scanning {preset.title}...
                </span>
                <span className="text-[11px] font-mono text-[#14B8A6]">
                  {preset.detections.length} found
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-line overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#F59E0B] animate-pulse" />
              </div>
            </div>
          </div>

          {/* Screen 2: Detected Items List */}
          <div
            className={`absolute inset-0 flex flex-col bg-canvas transition-all duration-500 ${
              phase === "results"
                ? "opacity-100 visible z-20"
                : "opacity-0 invisible z-0 pointer-events-none"
            }`}
          >
            <div className="pt-11 pb-3 px-4 border-b border-line bg-surface">
              <div className="flex items-center justify-between">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#14B8A6]">
                    <Sparkles className="h-3 w-3" />
                    Scan Complete · 1.4s
                  </span>
                  <h4 className="text-sm font-bold text-ink mt-0.5">
                    {preset.title}
                  </h4>
                </div>
                <span className="rounded bg-canvas border border-line px-2 py-0.5 text-[10px] font-mono text-[#F59E0B]">
                  TL-00{presetIdx + 1}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {preset.detections.slice(0, 5).map((det) => (
                <div
                  key={det.id}
                  className="flex items-start gap-2.5 rounded-xl border border-line bg-surface p-2.5"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#14B8A6] text-[#0B0F14]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink truncate">
                        {det.name}
                      </span>
                      <span className="text-[10px] font-mono text-[#14B8A6] shrink-0">
                        {Math.round(det.confidence * 100)}%
                      </span>
                    </div>
                    <p className="text-[10px] text-ink-muted line-clamp-1 mt-0.5">
                      {det.description}
                    </p>
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                      {det.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-[#14B8A6]/12 px-1.5 py-px text-[9px] font-mono text-[#14B8A6]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-line bg-surface">
              <div className="w-full rounded-lg bg-[#F59E0B] py-2.5 text-center text-xs font-bold text-[#0B0F14]">
                Add {preset.detections.length} Items to Tote
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Toggle Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {AI_SCAN_PRESETS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectPreset(idx)}
            className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
              presetIdx === idx
                ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                : "border-line bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            {item.title}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPhase((p) => (p === "scan" ? "results" : "scan"))}
          className="rounded-full px-3 py-1 text-xs font-mono border border-[#14B8A6]/40 bg-[#14B8A6]/10 text-[#14B8A6] hover:bg-[#14B8A6]/20 transition-colors cursor-pointer"
        >
          {phase === "scan" ? "Show Results" : "Show Camera"}
        </button>
      </div>
    </div>
  );
}
