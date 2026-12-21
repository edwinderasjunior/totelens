"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Moon,
  QrCode,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";

const FEATURE_LINKS = [
  {
    href: "/features/ai-vision",
    label: "Local AI Vision",
    desc: "Ollama, OpenAI-compatible & mock demo",
    icon: Sparkles,
  },
  {
    href: "/features/smart-search",
    label: "Deep Scan & Search",
    desc: "Instant tag, OCR & semantic lookup",
    icon: Search,
  },
  {
    href: "/features/smart-labels",
    label: "Thermal QR Labels",
    desc: "Pure black-on-white printable sheets",
    icon: QrCode,
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="no-print sticky top-0 z-50 w-full border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 focus:outline-none">
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
              aria-expanded={dropdownOpen}
            >
              Why ToteLens
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-[#F59E0B]" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full mt-3 w-80 rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/25">
                {FEATURE_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-start gap-3 rounded-xl p-3 hover:bg-surface-hover transition-colors group"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-[#F59E0B] group-hover:border-[#F59E0B]/50">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-ink">
                          {item.label}
                        </span>
                        <span className="block text-xs text-ink-muted mt-0.5">
                          {item.desc}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/#deploy"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
          >
            Self-Host
          </Link>
          <Link
            href="/faq"
            className={`text-sm font-medium transition-colors whitespace-nowrap ${
              pathname === "/faq" ? "text-[#F59E0B]" : "text-ink-muted hover:text-ink"
            }`}
          >
            FAQ
          </Link>
          <Link
            href="/app/labels"
            className={`text-sm font-medium transition-colors whitespace-nowrap ${
              pathname?.startsWith("/app/labels")
                ? "text-[#F59E0B]"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            QR Labels
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light mode"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#F59E0B]" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/login"
            className="px-3.5 py-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
          >
            Connect Instance
          </Link>
          <Link
            href="/app"
            className="inline-flex items-center justify-center rounded-lg bg-[#F59E0B] hover:bg-[#D97706] px-4 py-2 text-sm font-semibold text-[#0B0F14] transition-colors shadow-sm whitespace-nowrap"
          >
            Open App
          </Link>
        </div>

        {/* Mobile / Tablet Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light mode"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[#F59E0B]" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <Link
            href="/app"
            className="inline-flex items-center justify-center rounded-lg bg-[#F59E0B] px-3 py-1.5 text-xs font-semibold text-[#0B0F14]"
          >
            App
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-surface px-4 py-4 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle px-2 pb-1">
            Features
          </div>
          {FEATURE_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-surface-hover"
            >
              {item.label}
            </Link>
          ))}
          <div className="h-px bg-line my-2" />
          <Link
            href="/#deploy"
            className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-surface-hover"
          >
            Docker Quick Start
          </Link>
          <Link
            href="/faq"
            className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-surface-hover"
          >
            FAQ
          </Link>
          <Link
            href="/app/labels"
            className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-surface-hover"
          >
            Thermal QR Labels
          </Link>
          <Link
            href="/login"
            className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:bg-surface-hover"
          >
            Connect Instance
          </Link>
        </div>
      )}
    </header>
  );
}
