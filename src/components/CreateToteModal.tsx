"use client";

import React, { useEffect, useState } from "react";
import { Upload, X } from "lucide-react";
import { AI_SCAN_PRESETS } from "@/lib/seed";
import type { Tote } from "@/lib/types";

interface CreateToteModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: {
    code: string;
    name: string;
    location: string;
    containerType: string;
    color: string;
    notes: string;
    imageUrl?: string;
  }) => void;
  defaultCode: string;
  editingTote?: Tote | null;
}

const COVER_OPTIONS = [
  { label: "None", url: "" },
  ...AI_SCAN_PRESETS.map((p) => ({ label: p.title, url: p.imageUrl })),
];

function compressImageToDataUrl(file: File, maxSize = 640, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function CreateToteModal({
  open,
  onClose,
  onSave,
  defaultCode,
  editingTote,
}: CreateToteModalProps) {
  const [code, setCode] = useState(defaultCode);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [containerType, setContainerType] = useState("27-gal Heavy Duty");
  const [color, setColor] = useState("Black / Gray");
  const [notes, setNotes] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (editingTote) {
      setCode(editingTote.code);
      setName(editingTote.name);
      setLocation(editingTote.location);
      setContainerType(editingTote.containerType);
      setColor(editingTote.color);
      setNotes(editingTote.notes);
      setImageUrl(editingTote.imageUrl || "");
    } else {
      setCode(defaultCode);
      setName("");
      setLocation("Garage Rack A");
      setContainerType("27-gal Heavy Duty");
      setColor("Black / Gray");
      setNotes("");
      setImageUrl("");
    }
    setUploading(false);
  }, [open, editingTote, defaultCode]);

  if (!open) return null;

  const isCustomImage =
    Boolean(imageUrl) && !COVER_OPTIONS.some((opt) => opt.url === imageUrl);

  const handleUploadPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setImageUrl(dataUrl);
    } catch {
      // Ignore invalid files quietly
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      code: code.trim().toUpperCase() || defaultCode,
      name: name.trim(),
      location: location.trim() || "Unassigned",
      containerType: containerType.trim() || "Storage Tote",
      color: color.trim() || "Standard",
      notes: notes.trim(),
      imageUrl: imageUrl || undefined,
    });
    onClose();
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl border border-line bg-surface shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <h2 className="text-lg font-bold text-ink">
            {editingTote ? `Edit ${editingTote.code}` : "Create New Tote"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-muted hover:text-ink hover:bg-surface-hover cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
                Short Code
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm font-mono font-bold text-[#F59E0B] focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
                Tote Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., 3D Printing Spools"
                required
                className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Garage Rack A"
                className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
                Container Type
              </label>
              <input
                type="text"
                value={containerType}
                onChange={(e) => setContainerType(e.target.value)}
                placeholder="27-gal Heavy Duty"
                className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink focus:outline-none focus:border-[#F59E0B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
              Color / Label Note
            </label>
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="Black / Yellow Lid"
              className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                Overhead Photo (Optional)
              </label>
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#14B8A6]/40 bg-[#14B8A6]/10 hover:bg-[#14B8A6]/20 px-2.5 py-1 text-[11px] font-semibold text-[#14B8A6] transition-colors cursor-pointer">
                <Upload className="h-3 w-3" />
                {uploading ? "Processing..." : "Upload Photo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadPhoto}
                  className="hidden"
                />
              </label>
            </div>

            {isCustomImage && (
              <div className="flex items-center gap-3 rounded-xl border border-[#F59E0B]/60 bg-[#F59E0B]/10 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt="Uploaded tote preview"
                  className="h-14 w-14 rounded-lg object-cover border border-line shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-ink">
                    Custom photo attached
                  </div>
                  <div className="text-[11px] font-mono text-ink-muted">
                    Compressed for localStorage
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setImageUrl("")}
                  className="rounded-lg border border-line bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:text-ink cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {COVER_OPTIONS.map((opt) => (
                <button
                  key={opt.url || "none"}
                  type="button"
                  onClick={() => setImageUrl(opt.url)}
                  className={`rounded-lg border p-1.5 text-[10px] font-medium transition-colors cursor-pointer ${
                    imageUrl === opt.url
                      ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                      : "border-line bg-canvas text-ink-muted hover:text-ink"
                  }`}
                >
                  {opt.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={opt.url}
                      alt={opt.label}
                      className="w-full aspect-square object-cover rounded mb-1"
                    />
                  ) : (
                    <div className="w-full aspect-square rounded bg-surface-alt flex items-center justify-center mb-1 font-mono">
                      —
                    </div>
                  )}
                  <span className="block truncate">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
              Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Fragile warnings, seasonal reminders..."
              className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink focus:outline-none focus:border-[#F59E0B]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink-muted hover:text-ink cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#F59E0B] hover:bg-[#D97706] px-5 py-2 text-sm font-bold text-[#0B0F14] transition-colors cursor-pointer"
            >
              {editingTote ? "Save Changes" : "Create Tote"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
