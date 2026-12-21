"use client";

import React, { useEffect, useState } from "react";
import { Check, ScanLine, Sparkles, Upload, X } from "lucide-react";
import { AI_SCAN_PRESETS } from "@/lib/seed";
import type { DetectedBox, ToteItem } from "@/lib/types";
import { createId } from "@/lib/storage";

interface AiScanModalProps {
  open: boolean;
  onClose: () => void;
  toteCode: string;
  toteImageUrl?: string;
  onAddItems: (items: ToteItem[], photoUrl?: string) => void;
}

const CUSTOM_UPLOAD_DETECTIONS: DetectedBox[] = [
  {
    id: "custom-1",
    name: "Detected Storage Item #1",
    description: "Identified via simulated local vision model (llava:13b).",
    tags: ["scanned", "auto-tagged"],
    confidence: 0.94,
    quantity: 1,
    box: { left: 18, top: 28, width: 28, height: 34 },
  },
  {
    id: "custom-2",
    name: "Detected Storage Item #2",
    description: "Secondary foreground object grouped from photo.",
    tags: ["scanned", "bin-contents"],
    confidence: 0.89,
    quantity: 1,
    box: { left: 50, top: 32, width: 30, height: 32 },
  },
  {
    id: "custom-3",
    name: "Detected Accessory / Cable",
    description: "Smaller loose accessory detected near container edge.",
    tags: ["accessory", "scanned"],
    confidence: 0.82,
    quantity: 1,
    box: { left: 32, top: 64, width: 24, height: 18 },
  },
];

export function AiScanModal({
  open,
  onClose,
  toteCode,
  toteImageUrl,
  onAddItems,
}: AiScanModalProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>("camping");
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "scanning" | "ready">("idle");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    const matched = toteImageUrl
      ? AI_SCAN_PRESETS.find((p) => p.imageUrl === toteImageUrl)
      : undefined;
    setSelectedPresetId(matched?.id || AI_SCAN_PRESETS[0].id);
    setCustomImage(null);
    setStatus("idle");
    setSelectedIds([]);
  }, [open, toteCode, toteImageUrl]);

  if (!open) return null;

  const activePreset = AI_SCAN_PRESETS.find((p) => p.id === selectedPresetId) || AI_SCAN_PRESETS[0];
  const previewUrl = customImage || activePreset.imageUrl;
  const detections = customImage ? CUSTOM_UPLOAD_DETECTIONS : activePreset.detections;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomImage(reader.result);
        setStatus("idle");
        setSelectedIds([]);
      }
    };
    reader.readAsDataURL(file);
  };

  const runScan = () => {
    setStatus("scanning");
    setTimeout(() => {
      setStatus("ready");
      setSelectedIds(detections.map((d) => d.id));
    }, 1600);
  };

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    const chosen = detections.filter((d) => selectedIds.includes(d.id));
    const newItems: ToteItem[] = chosen.map((d) => ({
      id: createId("item"),
      name: d.name,
      quantity: d.quantity,
      description: d.description,
      tags: d.tags,
      aiDetected: true,
      confidence: d.confidence,
      createdAt: new Date().toISOString(),
    }));
    onAddItems(newItems, customImage ? undefined : activePreset.imageUrl);
    setStatus("idle");
    setCustomImage(null);
    onClose();
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl rounded-2xl border border-line bg-surface shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#14B8A6]/15 text-[#14B8A6]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-bold text-ink">
                AI Vision Scanner ·{" "}
                <span className="font-mono text-[#F59E0B]">{toteCode}</span>
              </h2>
              <p className="text-[11px] font-mono text-ink-muted">
                Simulated local endpoint (ollama/llava:13b) — pick a sample or upload a photo
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-muted hover:text-ink hover:bg-surface-hover cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 flex-1 overflow-y-auto">
          {/* Left: Photo + Scanning Overlay */}
          <div className="md:col-span-6 p-5 border-b md:border-b-0 md:border-r border-line bg-canvas flex flex-col gap-4">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-black border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Tote scan preview"
                className="w-full h-full object-cover"
              />

              {/* Teal reticle corners */}
              <div className="absolute inset-3 pointer-events-none">
                <span className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#14B8A6]" />
                <span className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#14B8A6]" />
                <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#14B8A6]" />
                <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#14B8A6]" />
              </div>

              {status === "scanning" && (
                <>
                  <div className="absolute inset-0 bg-[#14B8A6]/10" />
                  <div className="animate-scan-beam absolute left-3 right-3 h-0.5 bg-[#14B8A6] shadow-[0_0_20px_5px_rgba(20,184,166,0.75)]" />
                  <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-[#0B0F14]/90 border border-[#14B8A6]/50 px-3 py-2 text-xs font-mono text-[#14B8A6] flex items-center gap-2">
                    <ScanLine className="h-3.5 w-3.5 animate-pulse" />
                    Analyzing objects inside container...
                  </div>
                </>
              )}

              {status === "ready" &&
                detections.map((det) => {
                  const active = selectedIds.includes(det.id);
                  return (
                    <button
                      key={det.id}
                      type="button"
                      onClick={() => toggleId(det.id)}
                      style={{
                        left: `${det.box.left}%`,
                        top: `${det.box.top}%`,
                        width: `${det.box.width}%`,
                        height: `${det.box.height}%`,
                      }}
                      className={`absolute border-2 rounded transition-colors cursor-pointer ${
                        active
                          ? "border-[#14B8A6] bg-[#14B8A6]/15"
                          : "border-white/40 bg-black/25"
                      }`}
                    >
                      <span
                        className={`absolute -top-4 left-0 rounded px-1 py-px text-[9px] font-mono font-bold whitespace-nowrap ${
                          active
                            ? "bg-[#14B8A6] text-[#0B0F14]"
                            : "bg-black/80 text-white"
                        }`}
                      >
                        {Math.round(det.confidence * 100)}%
                      </span>
                    </button>
                  );
                })}
            </div>

            <div className="flex flex-wrap gap-2">
              {AI_SCAN_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setCustomImage(null);
                    setSelectedPresetId(p.id);
                    setStatus("idle");
                    setSelectedIds([]);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    !customImage && selectedPresetId === p.id
                      ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                      : "border-line bg-surface text-ink-muted hover:text-ink"
                  }`}
                >
                  {p.title}
                </button>
              ))}
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line-strong bg-surface hover:border-[#14B8A6] px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer">
                <Upload className="h-3.5 w-3.5 text-[#14B8A6]" />
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Right: Scan Action / Results */}
          <div className="md:col-span-6 p-5 flex flex-col">
            {status === "idle" && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#14B8A6]/30 bg-[#14B8A6]/10 text-[#14B8A6] mb-4">
                  <ScanLine className="h-7 w-7" />
                </span>
                <h3 className="text-lg font-bold text-ink">
                  Ready to scan tote contents
                </h3>
                <p className="text-sm text-ink-muted mt-1.5 max-w-xs">
                  Click below to run simulated object detection and generate
                  names, descriptions, and searchable tags.
                </p>
                <button
                  type="button"
                  onClick={runScan}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  Run AI Vision Scan
                </button>
              </div>
            )}

            {status === "scanning" && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <div className="h-12 w-12 rounded-full border-2 border-[#14B8A6] border-t-transparent animate-spin mb-4" />
                <div className="text-sm font-mono text-[#14B8A6]">
                  Detecting items &amp; attributes...
                </div>
                <div className="text-xs text-ink-muted mt-1">
                  Running local vision inference simulation
                </div>
              </div>
            )}

            {status === "ready" && (
              <>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#14B8A6]">
                    {detections.length} objects detected
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIds(
                        selectedIds.length === detections.length
                          ? []
                          : detections.map((d) => d.id)
                      )
                    }
                    className="text-xs font-mono text-ink-muted hover:text-ink cursor-pointer"
                  >
                    {selectedIds.length === detections.length
                      ? "Clear all"
                      : "Select all"}
                  </button>
                </div>

                <div className="flex-1 space-y-2 overflow-y-auto pr-1">
                  {detections.map((det) => {
                    const checked = selectedIds.includes(det.id);
                    return (
                      <button
                        key={det.id}
                        type="button"
                        onClick={() => toggleId(det.id)}
                        className={`w-full text-left flex items-start gap-3 rounded-xl border p-3 transition-colors cursor-pointer ${
                          checked
                            ? "border-[#14B8A6]/60 bg-[#14B8A6]/8"
                            : "border-line bg-canvas hover:bg-surface-hover"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? "border-[#14B8A6] bg-[#14B8A6] text-[#0B0F14]"
                              : "border-line-strong"
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-ink">
                              {det.name}
                            </span>
                            <span className="text-[11px] font-mono text-[#14B8A6] shrink-0">
                              {Math.round(det.confidence * 100)}%
                            </span>
                          </div>
                          <p className="text-xs text-ink-muted mt-0.5">
                            {det.description}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {det.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded bg-[#14B8A6]/12 px-1.5 py-px text-[10px] font-mono text-[#14B8A6]"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 mt-4 border-t border-line flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={runScan}
                    className="rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Rescan
                  </button>
                  <button
                    type="button"
                    disabled={selectedIds.length === 0}
                    onClick={handleConfirm}
                    className="rounded-xl bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-40 px-5 py-2.5 text-sm font-bold text-[#0B0F14] transition-colors cursor-pointer"
                  >
                    Add {selectedIds.length} Item{selectedIds.length === 1 ? "" : "s"} to {toteCode}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
