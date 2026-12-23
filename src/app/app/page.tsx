"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Box,
  Download,
  MapPin,
  Plus,
  Printer,
  QrCode,
  RotateCcw,
  Search,
  Sparkles,
  Upload,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CreateToteModal } from "@/components/CreateToteModal";
import { AiScanModal } from "@/components/AiScanModal";
import {
  createId,
  generateNextCode,
  getTotalItemCount,
  getToteItemCount,
  loadQrDomain,
  loadTotes,
  resetTotesToSeed,
  saveTotes,
} from "@/lib/storage";
import { BRAND } from "@/lib/brand";
import type { Tote, ToteItem } from "@/lib/types";

export default function AppDashboardPage() {
  const [totes, setTotes] = useState<Tote[]>([]);
  const [domain, setDomain] = useState<string>(BRAND.liveDemoUrl);
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState<string>("All");
  const [createOpen, setCreateOpen] = useState(false);
  const [scanTarget, setScanTarget] = useState<Tote | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTotes(loadTotes());
    setDomain(loadQrDomain());
    setHydrated(true);
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  };

  const updateTotes = (next: Tote[]) => {
    setTotes(next);
    saveTotes(next);
  };

  const locations = useMemo(() => {
    const set = new Set<string>(totes.map((t) => t.location));
    return ["All", ...Array.from(set).sort()];
  }, [totes]);

  const filteredTotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return totes.filter((tote) => {
      if (locationFilter !== "All" && tote.location !== locationFilter) {
        return false;
      }
      if (!q) return true;
      const toteMatch =
        tote.code.toLowerCase().includes(q) ||
        tote.name.toLowerCase().includes(q) ||
        tote.location.toLowerCase().includes(q) ||
        tote.notes.toLowerCase().includes(q);
      const itemMatch = tote.items.some(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
      return toteMatch || itemMatch;
    });
  }, [totes, query, locationFilter]);

  const handleCreateTote = (data: {
    code: string;
    name: string;
    location: string;
    containerType: string;
    color: string;
    notes: string;
    imageUrl?: string;
  }) => {
    const now = new Date().toISOString();
    const newTote: Tote = {
      id: createId("tote"),
      ...data,
      items: [],
      createdAt: now,
      updatedAt: now,
    };
    updateTotes([newTote, ...totes]);
    flash(`Created ${newTote.code} — ${newTote.name}`);
  };

  const handleAddScannedItems = (items: ToteItem[], photoUrl?: string) => {
    if (!scanTarget) return;
    const next = totes.map((t) =>
      t.id === scanTarget.id
        ? {
            ...t,
            imageUrl: t.imageUrl || photoUrl,
            items: [...items, ...t.items],
            updatedAt: new Date().toISOString(),
          }
        : t
    );
    updateTotes(next);
    flash(`Added ${items.length} AI-detected items to ${scanTarget.code}`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(totes, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `totelens-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash("Exported inventory JSON backup");
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          updateTotes(parsed as Tote[]);
          flash(`Imported ${parsed.length} totes from JSON`);
        } else {
          flash("Invalid backup file format");
        }
      } catch {
        flash("Could not parse JSON file");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    const seeded = resetTotesToSeed();
    setTotes(seeded);
    setLocationFilter("All");
    setQuery("");
    flash("Reset workspace to default sample totes");
  };

  const totalItems = getTotalItemCount(totes);

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Toast notice */}
        {notice && (
          <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#14B8A6]/50 bg-[#0B0F14] px-4 py-2.5 text-xs font-mono text-[#14B8A6] shadow-2xl">
            ✓ {notice}
          </div>
        )}

        {/* Top Header + Stats */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              Storage Inventory
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              Manage totes, run simulated AI Vision scans, and print pure
              black-on-white thermal QR labels.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-4 py-2.5 text-sm font-bold text-[#0B0F14] transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              New Tote
            </button>
            <Link
              href="/app/labels"
              className="inline-flex items-center gap-2 rounded-xl border border-[#14B8A6]/40 bg-[#14B8A6]/12 hover:bg-[#14B8A6]/20 px-4 py-2.5 text-sm font-semibold text-[#14B8A6] transition-colors"
            >
              <Printer className="h-4 w-4" />
              Print QR Labels
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: "Total Totes", value: hydrated ? String(totes.length) : "—", accent: "text-[#F59E0B]" },
            { label: "Indexed Items", value: hydrated ? String(totalItems) : "—", accent: "text-[#14B8A6]" },
            { label: "Locations", value: hydrated ? String(Math.max(0, locations.length - 1)) : "—", accent: "text-ink" },
            { label: "QR Hostname", value: domain.replace(/^https?:\/\//i, ""), accent: "text-ink-muted", small: true },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-line bg-surface p-4"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle">
                {stat.label}
              </div>
              <div
                className={`mt-1 font-mono font-bold truncate ${
                  stat.small ? "text-sm sm:text-base mt-2" : "text-2xl sm:text-3xl"
                } ${stat.accent}`}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Search + Filters + Backup Toolbar */}
        <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-subtle" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search totes, TL-001, items, or #tags..."
                className="w-full rounded-xl border border-line bg-canvas pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas hover:bg-surface-hover px-3 py-2 text-xs font-medium text-ink cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-[#14B8A6]" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas hover:bg-surface-hover px-3 py-2 text-xs font-medium text-ink cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5 text-[#F59E0B]" />
                Import
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                className="hidden"
              />
              <button
                type="button"
                onClick={handleReset}
                title="Reset demo data"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas hover:bg-surface-hover px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {locations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocationFilter(loc)}
                className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                  locationFilter === loc
                    ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                    : "border-line bg-canvas text-ink-muted hover:text-ink"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        {/* Totes Grid */}
        {hydrated && filteredTotes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line-strong bg-surface p-12 text-center">
            <Box className="h-10 w-10 text-ink-subtle mx-auto mb-3" />
            <h3 className="font-bold text-ink">No matching totes</h3>
            <p className="text-sm text-ink-muted mt-1">
              Try clearing your search filter or create a new storage tote.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTotes.map((tote) => {
              const itemCount = getToteItemCount(tote);
              const q = query.trim().toLowerCase();
              const matchedItems = q
                ? tote.items.filter(
                    (it) =>
                      it.name.toLowerCase().includes(q) ||
                      it.tags.some((tg) => tg.toLowerCase().includes(q)) ||
                      it.description.toLowerCase().includes(q)
                  )
                : [];

              return (
                <div
                  key={tote.id}
                  className="group flex flex-col rounded-2xl border border-line bg-surface overflow-hidden transition-all hover:border-[#F59E0B]/60 hover:shadow-lg hover:shadow-black/20"
                >
                  <Link
                    href={`/app/totes/${encodeURIComponent(tote.code)}`}
                    className="relative aspect-[16/10] bg-canvas border-b border-line overflow-hidden block"
                  >
                    {tote.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={tote.imageUrl}
                        alt={tote.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-surface-alt text-ink-subtle gap-2">
                        <Box className="h-10 w-10 opacity-40" />
                        <span className="text-[11px] font-mono">NO PHOTO</span>
                      </div>
                    )}

                    <span className="absolute top-3 left-3 rounded-lg bg-[#0B0F14]/92 border border-[#F59E0B]/60 px-2.5 py-1 text-xs font-mono font-bold text-[#F59E0B]">
                      {tote.code}
                    </span>
                    <span className="absolute top-3 right-3 rounded-lg bg-[#0B0F14]/92 border border-[#14B8A6]/50 px-2 py-1 text-[11px] font-mono font-semibold text-[#14B8A6]">
                      {itemCount} item{itemCount === 1 ? "" : "s"}
                    </span>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col">
                    <Link
                      href={`/app/totes/${encodeURIComponent(tote.code)}`}
                      className="text-base font-bold text-ink hover:text-[#F59E0B] transition-colors"
                    >
                      {tote.name}
                    </Link>

                    <div className="flex items-center gap-1.5 text-xs text-ink-muted mt-1">
                      <MapPin className="h-3.5 w-3.5 text-[#F59E0B] shrink-0" />
                      <span className="truncate">{tote.location}</span>
                      <span className="text-ink-subtle">·</span>
                      <span className="truncate font-mono text-[11px]">
                        {tote.containerType}
                      </span>
                    </div>

                    {/* Matched search items highlight */}
                    {matchedItems.length > 0 && (
                      <div className="mt-3 rounded-lg border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-2.5 py-1.5 text-xs text-[#14B8A6]">
                        <span className="font-mono font-bold">Match:</span>{" "}
                        {matchedItems.map((m) => m.name).slice(0, 2).join(", ")}
                        {matchedItems.length > 2 ? ` +${matchedItems.length - 2}` : ""}
                      </div>
                    )}

                    {/* Top item preview */}
                    <div className="mt-3 flex flex-wrap gap-1.5 flex-1 content-start">
                      {tote.items.slice(0, 3).map((item) => (
                        <span
                          key={item.id}
                          className="rounded-md border border-line bg-canvas px-2 py-0.5 text-[11px] text-ink-muted truncate max-w-[180px]"
                        >
                          {item.quantity > 1 ? `${item.quantity}× ` : ""}
                          {item.name}
                        </span>
                      ))}
                      {tote.items.length > 3 && (
                        <span className="rounded-md px-1.5 py-0.5 text-[11px] font-mono text-ink-subtle">
                          +{tote.items.length - 3} more
                        </span>
                      )}
                      {tote.items.length === 0 && (
                        <span className="text-xs italic text-ink-subtle">
                          Empty tote — add items or scan a photo
                        </span>
                      )}
                    </div>

                    {/* Actions row */}
                    <div className="mt-4 pt-3 border-t border-line flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setScanTarget(tote)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#14B8A6]/40 bg-[#14B8A6]/10 hover:bg-[#14B8A6]/20 py-1.5 text-xs font-semibold text-[#14B8A6] transition-colors cursor-pointer"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        AI Scan
                      </button>
                      <Link
                        href={`/app/labels?select=${encodeURIComponent(tote.code)}`}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-line bg-canvas hover:bg-surface-hover px-2.5 py-1.5 text-xs font-medium text-ink transition-colors"
                        title="Print QR label"
                      >
                        <QrCode className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/app/totes/${encodeURIComponent(tote.code)}`}
                        className="inline-flex items-center justify-center rounded-lg bg-[#F59E0B] hover:bg-[#D97706] px-3 py-1.5 text-xs font-bold text-[#0B0F14] transition-colors"
                      >
                        Open
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <CreateToteModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={handleCreateTote}
        defaultCode={generateNextCode(totes)}
      />

      <AiScanModal
        open={Boolean(scanTarget)}
        onClose={() => setScanTarget(null)}
        toteCode={scanTarget?.code || ""}
        toteImageUrl={scanTarget?.imageUrl}
        onAddItems={handleAddScannedItems}
      />
    </AppShell>
  );
}
