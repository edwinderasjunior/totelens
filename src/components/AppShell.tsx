"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Boxes, Moon, Printer, Sun } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";

function AppNavLinks() {
  const pathname = usePathname();
  const isInventory = pathname === "/app" || pathname?.startsWith("/app/totes");
  const isLabels = pathname?.startsWith("/app/labels");

  return (
    <nav className="hidden sm:flex items-center gap-1 rounded-xl border border-line bg-canvas p-1">
      <Link
        href="/app"
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
          isInventory
            ? "bg-surface text-ink border border-line shadow-xs"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <Boxes className="h-3.5 w-3.5 text-[#F59E0B]" />
        Inventory
      </Link>
      <Link
        href="/app/labels"
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
          isLabels
            ? "bg-surface text-ink border border-line shadow-xs"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <Printer className="h-3.5 w-3.5 text-[#14B8A6]" />
        QR Labels
      </Link>
    </nav>
  );
}

function MobileAppNavLinks() {
  const pathname = usePathname();
  const isInventory = pathname === "/app" || pathname?.startsWith("/app/totes");
  const isLabels = pathname?.startsWith("/app/labels");

  return (
    <div className="sm:hidden flex items-center gap-2 border-t border-line px-4 py-2 bg-surface-alt">
      <Link
        href="/app"
        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold ${
          isInventory
            ? "bg-[#F59E0B] text-[#0B0F14]"
            : "border border-line bg-surface text-ink-muted"
        }`}
      >
        <Boxes className="h-3.5 w-3.5" />
        Inventory
      </Link>
      <Link
        href="/app/labels"
        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold ${
          isLabels
            ? "bg-[#14B8A6] text-[#0B0F14]"
            : "border border-line bg-surface text-ink-muted"
        }`}
      >
        <Printer className="h-3.5 w-3.5" />
        QR Labels
      </Link>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <header className="no-print sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/" className="shrink-0" aria-label="ToteLens home">
              <BrandLogo size="sm" />
            </Link>
            <Suspense fallback={<div className="hidden sm:block h-8 w-40" />}>
              <AppNavLinks />
            </Suspense>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden md:inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/30 bg-[#14B8A6]/10 px-3 py-1 text-[11px] font-mono text-[#14B8A6]">
              <span className="h-2 w-2 rounded-full bg-[#14B8A6] animate-subtle-pulse" />
              localStorage · synced
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light mode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#F59E0B]" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas hover:bg-surface-hover px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Site</span>
            </Link>
          </div>
        </div>

        <Suspense fallback={null}>
          <MobileAppNavLinks />
        </Suspense>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
