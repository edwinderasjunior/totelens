"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Box,
  MapPin,
  Minus,
  Pencil,
  Plus,
  Printer,
  Sparkles,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { QrCodeSvg } from "@/components/QrCodeSvg";
import { CreateToteModal } from "@/components/CreateToteModal";
import { AiScanModal } from "@/components/AiScanModal";
import {
  buildToteQrUrl,
  createId,
  getToteItemCount,
  loadQrDomain,
  loadTotes,
  saveTotes,
} from "@/lib/storage";
import { BRAND } from "@/lib/brand";
import type { Tote, ToteItem } from "@/lib/types";

function ToteDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [routeId, setRouteId] = useState<string>(
    decodeURIComponent(params.id || "")
  );

  const [totes, setTotes] = useState<Tote[]>([]);
  const [domain, setDomain] = useState<string>(BRAND.liveDemoUrl);
  const [hydrated, setHydrated] = useState(false);

  const [editOpen, setEditOpen] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newQty, setNewQty] = useState(1);
  const [newDesc, setNewDesc] = useState("");
  const [newTags, setNewTags] = useState("");

  useEffect(() => {
    // Prefer the real browser pathname so static-host .htaccess rewrites work for custom codes (e.g., TL-006)
    const match = window.location.pathname.match(/\/app\/totes\/([^/]+)/i);
    if (match?.[1]) {
      setRouteId(decodeURIComponent(match[1]));
    } else if (params.id) {
      setRouteId(decodeURIComponent(params.id));
    }
    setTotes(loadTotes());
    setDomain(loadQrDomain());
    setHydrated(true);
  }, [params.id]);

  const tote = totes.find(
    (t) =>
      t.id === routeId || t.code.toLowerCase() === routeId.toLowerCase()
  );

  const persist = (next: Tote[]) => {
    setTotes(next);
    saveTotes(next);
  };

  const handleUpdateMeta = (data: {
    code: string;
    name: string;
    location: string;
    containerType: string;
    color: string;
    notes: string;
    imageUrl?: string;
  }) => {
    if (!tote) return;
    const next = totes.map((t) =>
      t.id === tote.id
        ? { ...t, ...data, updatedAt: new Date().toISOString() }
        : t
    );
    persist(next);
    if (data.code !== tote.code) {
      setRouteId(data.code);
      router.replace(`/app/totes/${encodeURIComponent(data.code)}`);
    }
  };

  const handleDeleteTote = () => {
    if (!tote) return;
    if (!window.confirm(`Delete ${tote.code} (${tote.name}) and all its items?`)) {
      return;
    }
    persist(totes.filter((t) => t.id !== tote.id));
    router.push("/app");
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tote || !newName.trim()) return;
    const tags = newTags
      .split(",")
      .map((s) => s.trim().replace(/^#/, "").toLowerCase())
      .filter(Boolean);
    const item: ToteItem = {
      id: createId("item"),
      name: newName.trim(),
      quantity: Math.max(1, newQty),
      description: newDesc.trim(),
      tags,
      createdAt: new Date().toISOString(),
    };
    const next = totes.map((t) =>
      t.id === tote.id
        ? { ...t, items: [item, ...t.items], updatedAt: new Date().toISOString() }
        : t
    );
    persist(next);
    setNewName("");
    setNewQty(1);
    setNewDesc("");
    setNewTags("");
  };

  const handleAddScanned = (items: ToteItem[], photoUrl?: string) => {
    if (!tote) return;
    const next = totes.map((t) =>
      t.id === tote.id
        ? {
            ...t,
            imageUrl: t.imageUrl || photoUrl,
            items: [...items, ...t.items],
            updatedAt: new Date().toISOString(),
          }
        : t
    );
    persist(next);
  };

  const handleQty = (itemId: string, delta: number) => {
    if (!tote) return;
    const next = totes.map((t) =>
      t.id === tote.id
        ? {
            ...t,
            items: t.items.map((it) =>
              it.id === itemId
                ? { ...it, quantity: Math.max(1, it.quantity + delta) }
                : it
            ),
            updatedAt: new Date().toISOString(),
          }
        : t
    );
    persist(next);
  };

  const handleDeleteItem = (itemId: string) => {
    if (!tote) return;
    const next = totes.map((t) =>
      t.id === tote.id
        ? {
            ...t,
            items: t.items.filter((it) => it.id !== itemId),
            updatedAt: new Date().toISOString(),
          }
        : t
    );
    persist(next);
  };

  if (!hydrated) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center font-mono text-sm text-ink-muted">
        Loading tote...
      </div>
    );
  }

  if (!tote) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <Box className="h-12 w-12 text-ink-subtle mx-auto" />
        <h1 className="text-2xl font-bold text-ink">Tote not found</h1>
        <p className="text-sm text-ink-muted">
          No tote matching <code className="font-mono">{routeId}</code> exists
          in this browser&apos;s local storage.
        </p>
        <Link
          href="/app"
          className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#0B0F14]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Inventory
        </Link>
      </div>
    );
  }

  const qrUrl = buildToteQrUrl(tote.code, domain);

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Inventory
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setScanOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] px-4 py-2 text-xs font-bold text-[#0B0F14] transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI Vision Scan
            </button>
            <Link
              href={`/app/labels?select=${encodeURIComponent(tote.code)}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface hover:bg-surface-hover px-3.5 py-2 text-xs font-semibold text-ink transition-colors"
            >
              <Printer className="h-3.5 w-3.5 text-[#F59E0B]" />
              Print QR Label
            </Link>
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface hover:bg-surface-hover px-3 py-2 text-xs font-medium text-ink cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={handleDeleteTote}
              className="inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 p-2 text-rose-400 cursor-pointer"
              aria-label="Delete tote"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Overview Header Card */}
        <div className="rounded-3xl border border-line bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-4 bg-black relative min-h-[220px]">
            {tote.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={tote.imageUrl}
                alt={tote.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center bg-surface-alt text-ink-subtle gap-2">
                <Box className="h-10 w-10 opacity-40" />
                <span className="text-xs font-mono">NO PHOTO</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-2.5 py-0.5 text-sm font-mono font-bold text-[#F59E0B]">
                  {tote.code}
                </span>
                <span className="rounded-lg bg-[#14B8A6]/12 border border-[#14B8A6]/30 px-2.5 py-0.5 text-xs font-mono text-[#14B8A6]">
                  {getToteItemCount(tote)} items
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                {tote.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#F59E0B]" />
                  {tote.location}
                </span>
                <span className="font-mono text-xs">{tote.containerType}</span>
                <span className="font-mono text-xs">{tote.color}</span>
              </div>
              {tote.notes && (
                <p className="mt-3 text-sm text-ink-muted rounded-xl border border-line bg-canvas p-3">
                  {tote.notes}
                </p>
              )}
            </div>
          </div>

          {/* Pure Black-on-White QR Panel */}
          <div className="lg:col-span-3 p-6 border-t lg:border-t-0 lg:border-l border-line bg-surface-alt flex flex-col items-center justify-center text-center">
            <div className="rounded-xl bg-white p-2.5 border-2 border-black shadow-md">
              <QrCodeSvg value={qrUrl} size={118} />
            </div>
            <div className="mt-3 text-[11px] font-mono text-ink-muted break-all">
              {qrUrl}
            </div>
          </div>
        </div>

        {/* Add Item Manually Form */}
        <form
          onSubmit={handleAddItem}
          className="rounded-2xl border border-line bg-surface p-5 space-y-3"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
            Add Item Manually
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Item name (e.g., Merino Wool Socks)"
              required
              className="sm:col-span-3 rounded-xl border border-line bg-canvas px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-[#F59E0B]"
            />
            <input
              type="number"
              min={1}
              value={newQty}
              onChange={(e) => setNewQty(Number(e.target.value) || 1)}
              className="sm:col-span-2 min-w-[72px] rounded-xl border border-line bg-canvas px-3 py-2 text-sm font-mono text-center text-ink focus:outline-none focus:border-[#F59E0B]"
              aria-label="Quantity"
            />
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Short description..."
              className="sm:col-span-4 rounded-xl border border-line bg-canvas px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-[#F59E0B]"
            />
            <input
              type="text"
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="Tags: winter, wool"
              className="sm:col-span-2 rounded-xl border border-line bg-canvas px-3 py-2 text-sm font-mono text-ink focus:outline-none focus:border-[#F59E0B]"
            />
            <button
              type="submit"
              className="sm:col-span-1 inline-flex items-center justify-center rounded-xl bg-[#F59E0B] hover:bg-[#D97706] py-2 text-sm font-bold text-[#0B0F14] cursor-pointer"
              aria-label="Add item"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
            </button>
          </div>
        </form>

        {/* Items List */}
        <div className="space-y-2.5">
          <h2 className="text-sm font-mono uppercase tracking-wider text-ink-muted px-1">
            Contents ({tote.items.length} entries · {getToteItemCount(tote)} total)
          </h2>

          {tote.items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line-strong bg-surface p-10 text-center">
              <p className="text-sm text-ink-muted">
                This tote is empty. Add an item above or launch AI Vision Scan.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-line rounded-2xl border border-line bg-surface overflow-hidden">
              {tote.items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-hover transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-ink">
                        {item.name}
                      </span>
                      {item.aiDetected && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#14B8A6]/12 border border-[#14B8A6]/30 px-1.5 py-0.5 text-[10px] font-mono text-[#14B8A6]">
                          <Sparkles className="h-2.5 w-2.5" />
                          AI
                          {item.confidence
                            ? ` ${Math.round(item.confidence * 100)}%`
                            : ""}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-xs text-ink-muted mt-0.5">
                        {item.description}
                      </p>
                    )}
                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-[#14B8A6]/10 px-1.5 py-0.5 text-[10px] font-mono text-[#14B8A6]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="inline-flex items-center rounded-lg border border-line bg-canvas">
                      <button
                        type="button"
                        onClick={() => handleQty(item.id, -1)}
                        className="p-1.5 text-ink-muted hover:text-ink cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-mono font-bold text-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQty(item.id, 1)}
                        className="p-1.5 text-ink-muted hover:text-ink cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(item.id)}
                      className="rounded-lg p-2 text-ink-subtle hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <CreateToteModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={handleUpdateMeta}
        defaultCode={tote.code}
        editingTote={tote}
      />

      <AiScanModal
        open={scanOpen}
        onClose={() => setScanOpen(false)}
        toteCode={tote.code}
        toteImageUrl={tote.imageUrl}
        onAddItems={handleAddScanned}
      />
    </>
  );
}

export function ToteDetailClient() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="max-w-5xl mx-auto px-4 py-16 text-center font-mono text-sm text-ink-muted">
            Loading tote...
          </div>
        }
      >
        <ToteDetailContent />
      </Suspense>
    </AppShell>
  );
}
