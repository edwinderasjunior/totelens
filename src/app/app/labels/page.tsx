"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Printer, QrCode } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { QrCodeSvg } from "@/components/QrCodeSvg";
import {
  buildToteQrUrl,
  getToteItemCount,
  loadQrDomain,
  loadTotes,
  saveQrDomain,
} from "@/lib/storage";
import { BRAND } from "@/lib/brand";
import type { LabelFormat, Tote } from "@/lib/types";

function LabelsStudioContent() {
  const searchParams = useSearchParams();
  const initialSelect = searchParams.get("select");

  const [totes, setTotes] = useState<Tote[]>([]);
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);
  const [domain, setDomain] = useState<string>(BRAND.liveDemoUrl);
  const [format, setFormat] = useState<LabelFormat>("thermal-4x6");
  const [showContents, setShowContents] = useState(true);
  const [showUrl, setShowUrl] = useState(true);
  const [showCount, setShowCount] = useState(true);

  useEffect(() => {
    const loaded = loadTotes();
    setTotes(loaded);
    setDomain(loadQrDomain());
    if (initialSelect) {
      const match = loaded.find(
        (t) => t.code.toLowerCase() === initialSelect.toLowerCase()
      );
      setSelectedCodes(match ? [match.code] : loaded.map((t) => t.code));
    } else {
      setSelectedCodes(loaded.map((t) => t.code));
    }
  }, [initialSelect]);

  const handleDomainChange = (value: string) => {
    setDomain(value);
    saveQrDomain(value);
  };

  const toggleCode = (code: string) => {
    setSelectedCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const selectedTotes = totes.filter((t) => selectedCodes.includes(t.code));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="no-print mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#14B8A6] mb-1">
            <QrCode className="h-3.5 w-3.5" />
            PURE #000000 ON #FFFFFF · THERMAL READY
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
            QR Label Studio
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            High-contrast monochrome SVG labels tuned for direct thermal roll
            printers and Letter sticker sheets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          disabled={selectedTotes.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-40 px-5 py-2.5 text-sm font-bold text-[#0B0F14] transition-colors cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          Print {selectedTotes.length} Label{selectedTotes.length === 1 ? "" : "s"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Controls (hidden on print) */}
        <aside className="no-print lg:col-span-4 space-y-5">
          {/* Hostname */}
          <div className="rounded-2xl border border-line bg-surface p-5 space-y-2.5">
            <label
              htmlFor="qr-domain"
              className="block text-xs font-mono uppercase tracking-wider text-ink-muted"
            >
              QR Base Domain
            </label>
            <input
              id="qr-domain"
              type="text"
              value={domain}
              onChange={(e) => handleDomainChange(e.target.value)}
              placeholder="https://totelens.edwinjr.dev"
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2 text-sm font-mono text-ink focus:outline-none focus:border-[#F59E0B]"
            />
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleDomainChange(BRAND.liveDemoUrl)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-mono border transition-colors cursor-pointer ${
                  domain.includes("totelens.edwinjr.dev")
                    ? "border-[#14B8A6] bg-[#14B8A6]/15 text-[#14B8A6]"
                    : "border-line bg-canvas text-ink-muted hover:text-ink"
                }`}
              >
                Live Demo
              </button>
              <button
                type="button"
                onClick={() => handleDomainChange(`http://${BRAND.domain}`)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-mono border transition-colors cursor-pointer ${
                  domain.includes(BRAND.domain)
                    ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                    : "border-line bg-canvas text-ink-muted hover:text-ink"
                }`}
              >
                Self-Hosted (.local)
              </button>
            </div>
            <p className="text-[11px] font-mono text-ink-subtle truncate">
              Scans to: {buildToteQrUrl("TL-001", domain)}
            </p>
          </div>

          {/* Label Format */}
          <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              Print Format
            </div>
            <div className="space-y-2">
              {[
                {
                  id: "thermal-4x6" as LabelFormat,
                  label: "Thermal 4×6″ Bin Label",
                  desc: "Rollo / Zebra / Munbyn large bin sticker",
                },
                {
                  id: "thermal-2x1" as LabelFormat,
                  label: "Thermal 2.25×1.25″ Compact",
                  desc: "Brother QL / Dymo small side-edge tag",
                },
                {
                  id: "letter-sheet" as LabelFormat,
                  label: "Letter Sheet (2-col Grid)",
                  desc: "Standard 8.5×11″ laser or inkjet paper",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormat(opt.id)}
                  className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                    format === opt.id
                      ? "border-[#F59E0B] bg-[#F59E0B]/12"
                      : "border-line bg-canvas hover:bg-surface-hover"
                  }`}
                >
                  <div className="text-sm font-semibold text-ink">
                    {opt.label}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-line space-y-2 text-xs text-ink">
              {[
                { label: "Show contents preview", value: showContents, set: setShowContents },
                { label: "Show QR target URL", value: showUrl, set: setShowUrl },
                { label: "Show item count badge", value: showCount, set: setShowCount },
              ].map((toggle) => (
                <label
                  key={toggle.label}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <span>{toggle.label}</span>
                  <input
                    type="checkbox"
                    checked={toggle.value}
                    onChange={(e) => toggle.set(e.target.checked)}
                    className="accent-[#14B8A6] h-4 w-4 cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Select Totes */}
          <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                Select Totes ({selectedCodes.length}/{totes.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedCodes(
                    selectedCodes.length === totes.length
                      ? []
                      : totes.map((t) => t.code)
                  )
                }
                className="text-xs font-mono text-[#14B8A6] hover:underline cursor-pointer"
              >
                {selectedCodes.length === totes.length ? "Clear" : "Select all"}
              </button>
            </div>
            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {totes.map((tote) => {
                const active = selectedCodes.includes(tote.code);
                return (
                  <button
                    key={tote.id}
                    type="button"
                    onClick={() => toggleCode(tote.code)}
                    className={`w-full flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#14B8A6]/50 bg-[#14B8A6]/10"
                        : "border-line bg-canvas hover:bg-surface-hover"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        active
                          ? "border-[#14B8A6] bg-[#14B8A6] text-[#0B0F14]"
                          : "border-line-strong"
                      }`}
                    >
                      {active && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#F59E0B] shrink-0">
                      {tote.code}
                    </span>
                    <span className="text-xs text-ink truncate">
                      {tote.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Live Print Preview (strictly pure black on white) */}
        <section className="print-only-area lg:col-span-8">
          <div className="rounded-2xl border border-line bg-surface-alt p-4 sm:p-6 min-h-[420px]">
            {selectedTotes.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-ink-muted text-sm">
                Select at least one tote on the left to preview thermal labels.
              </div>
            ) : format === "thermal-4x6" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
                {selectedTotes.map((tote) => {
                  const qrUrl = buildToteQrUrl(tote.code, domain);
                  const count = getToteItemCount(tote);
                  return (
                    <div
                      key={tote.id}
                      className="thermal-label w-full max-w-[360px] bg-white text-black border-2 border-black p-5 flex flex-col justify-between shadow-lg"
                    >
                      <div>
                        <div className="flex items-start justify-between border-b-2 border-black pb-3 gap-2">
                          <div>
                            <div className="text-[10px] font-mono font-bold uppercase tracking-widest">
                              {BRAND.name} · {(domain || BRAND.liveDemoUrl).replace(/^https?:\/\//i, "")}
                            </div>
                            <div className="text-4xl font-mono font-extrabold tracking-tight leading-none mt-1">
                              {tote.code}
                            </div>
                          </div>
                          {showCount && (
                            <div className="border-2 border-black px-2 py-1 font-mono text-xs font-bold shrink-0">
                              {count} ITEM{count === 1 ? "" : "S"}
                            </div>
                          )}
                        </div>

                        <div className="py-4 flex items-center gap-4">
                          <div className="border-2 border-black p-1 bg-white shrink-0">
                            <QrCodeSvg value={qrUrl} size={112} margin={0} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xl font-extrabold leading-tight break-words">
                              {tote.name}
                            </div>
                            <div className="text-[11px] font-mono font-bold uppercase mt-1.5">
                              LOC: {tote.location}
                            </div>
                            <div className="text-[10px] font-mono mt-0.5">
                              {tote.containerType}
                            </div>
                          </div>
                        </div>

                        {showContents && tote.items.length > 0 && (
                          <div className="border-t border-black pt-2.5 text-[11px] leading-snug">
                            <div className="font-mono font-bold text-[10px] uppercase mb-1">
                              Contents Preview:
                            </div>
                            <p>
                              {tote.items
                                .slice(0, 6)
                                .map((i) =>
                                  i.quantity > 1 ? `${i.quantity}x ${i.name}` : i.name
                                )
                                .join(" • ")}
                              {tote.items.length > 6
                                ? ` • +${tote.items.length - 6} more`
                                : ""}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="border-t-2 border-black mt-4 pt-2 flex items-center justify-between gap-2 text-[9px] font-mono">
                        <span className="truncate">
                          {showUrl ? qrUrl : "SCAN TO VIEW CONTENTS"}
                        </span>
                        <span className="font-bold shrink-0">
                          {BRAND.name.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : format === "thermal-2x1" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedTotes.map((tote) => {
                  const qrUrl = buildToteQrUrl(tote.code, domain);
                  const count = getToteItemCount(tote);
                  return (
                    <div
                      key={tote.id}
                      className="thermal-label bg-white text-black border-2 border-black p-2.5 flex items-center gap-3"
                    >
                      <div className="shrink-0 bg-white">
                        <QrCodeSvg value={qrUrl} size={68} margin={0} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xl font-mono font-extrabold leading-none">
                          {tote.code}
                        </div>
                        <div className="text-xs font-bold leading-tight mt-1 truncate">
                          {tote.name}
                        </div>
                        <div className="text-[9px] font-mono uppercase mt-0.5 truncate">
                          {tote.location}
                        </div>
                        {showCount && (
                          <div className="text-[9px] font-mono font-bold mt-0.5">
                            {count} ITEMS
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 border border-black/20">
                {selectedTotes.map((tote) => {
                  const qrUrl = buildToteQrUrl(tote.code, domain);
                  const count = getToteItemCount(tote);
                  return (
                    <div
                      key={tote.id}
                      className="thermal-label bg-white text-black border border-dashed border-black p-3.5 flex items-center gap-3.5"
                    >
                      <div className="border border-black p-1 bg-white shrink-0">
                        <QrCodeSvg value={qrUrl} size={82} margin={0} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-lg font-mono font-extrabold leading-none">
                            {tote.code}
                          </span>
                          {showCount && (
                            <span className="text-[9px] font-mono font-bold border border-black px-1 py-0.5">
                              {count}
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-bold leading-tight mt-1 truncate">
                          {tote.name}
                        </div>
                        <div className="text-[10px] font-mono uppercase mt-0.5 truncate">
                          {tote.location}
                        </div>
                        {showContents && tote.items.length > 0 && (
                          <div className="text-[10px] mt-1 line-clamp-1">
                            {tote.items.map((i) => i.name).join(", ")}
                          </div>
                        )}
                        {showUrl && (
                          <div className="text-[8px] font-mono mt-1 truncate">
                            {qrUrl}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function LabelsStudioPage() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-16 text-center font-mono text-sm text-ink-muted">
            Loading Label Studio...
          </div>
        }
      >
        <LabelsStudioContent />
      </Suspense>
    </AppShell>
  );
}
