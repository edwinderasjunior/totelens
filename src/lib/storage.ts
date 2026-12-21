import { BRAND } from "./brand";
import { SEED_TOTES } from "./seed";
import type { Tote } from "./types";

const TOTES_KEY = "totelens-totes-v1";
const SEED_VERSION_KEY = "totelens-seed-version";
const CURRENT_SEED_VERSION = "2";
const DOMAIN_KEY = "totelens-domain-v1";

export function loadTotes(): Tote[] {
  if (typeof window === "undefined") return SEED_TOTES;
  try {
    const raw = window.localStorage.getItem(TOTES_KEY);
    if (!raw) {
      window.localStorage.setItem(TOTES_KEY, JSON.stringify(SEED_TOTES));
      window.localStorage.setItem(SEED_VERSION_KEY, CURRENT_SEED_VERSION);
      return SEED_TOTES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const savedVersion = window.localStorage.getItem(SEED_VERSION_KEY);
      let changed = false;
      const migrated = (parsed as Tote[]).map((tote) => {
        const seedMatch = SEED_TOTES.find((s) => s.id === tote.id);
        if (!seedMatch) return tote;

        // Always backfill cover photo if missing
        const nextImage = tote.imageUrl || seedMatch.imageUrl;
        if (nextImage !== tote.imageUrl) changed = true;

        // One-time v2 sync for seeded totes so visible item counts match their photos
        if (savedVersion !== CURRENT_SEED_VERSION) {
          changed = true;
          return {
            ...tote,
            imageUrl: nextImage,
            items: seedMatch.items,
          };
        }

        return nextImage !== tote.imageUrl ? { ...tote, imageUrl: nextImage } : tote;
      });
      if (changed || savedVersion !== CURRENT_SEED_VERSION) {
        window.localStorage.setItem(TOTES_KEY, JSON.stringify(migrated));
        window.localStorage.setItem(SEED_VERSION_KEY, CURRENT_SEED_VERSION);
      }
      return migrated;
    }
    return SEED_TOTES;
  } catch {
    return SEED_TOTES;
  }
}

export function saveTotes(totes: Tote[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TOTES_KEY, JSON.stringify(totes));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetTotesToSeed(): Tote[] {
  saveTotes(SEED_TOTES);
  return SEED_TOTES;
}

export function loadQrDomain(): string {
  if (typeof window === "undefined") return BRAND.domain;
  try {
    return window.localStorage.getItem(DOMAIN_KEY) || BRAND.domain;
  } catch {
    return BRAND.domain;
  }
}

export function saveQrDomain(domain: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DOMAIN_KEY, domain.trim() || BRAND.domain);
  } catch {
    // ignore
  }
}

export function generateNextCode(totes: Tote[]): string {
  const maxNum = totes.reduce((max, tote) => {
    const match = tote.code.match(/TL-(\d+)/i);
    if (!match) return max;
    const n = Number.parseInt(match[1], 10);
    return Number.isFinite(n) && n > max ? n : max;
  }, 0);
  return `TL-${String(maxNum + 1).padStart(3, "0")}`;
}

export function buildToteQrUrl(code: string, domain: string = BRAND.domain): string {
  const cleanDomain = domain
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
  return `http://${cleanDomain || BRAND.domain}/app/totes/${encodeURIComponent(code)}`;
}

export function getTotalItemCount(totes: Tote[]): number {
  return totes.reduce(
    (sum, tote) =>
      sum + tote.items.reduce((itemSum, item) => itemSum + (item.quantity || 1), 0),
    0
  );
}

export function getToteItemCount(tote: Tote): number {
  return tote.items.reduce((sum, item) => sum + (item.quantity || 1), 0);
}

export function createId(prefix = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
