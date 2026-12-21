import React from "react";
import Link from "next/link";
import { Code2, HardDrive, Heart, Mail, Terminal } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-line bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
        <div className="md:col-span-2 space-y-4">
          <Link href="/" className="inline-block">
            <BrandLogo />
          </Link>
          <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
            {BRAND.subtitle} Own your inventory data, run AI Vision on your own
            hardware, and print crisp thermal QR labels on demand.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/30 bg-[#14B8A6]/10 px-3 py-1 text-xs font-mono text-[#14B8A6]">
            <span className="h-2 w-2 rounded-full bg-[#14B8A6] animate-subtle-pulse" />
            <span>{BRAND.domain} · MIT Open Source</span>
          </div>
          <div className="flex items-center gap-3 pt-1">
            <Link
              href="/app"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink-muted hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-colors"
              aria-label="Open local workspace"
            >
              <HardDrive className="h-4 w-4" />
            </Link>
            <Link
              href="/#deploy"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink-muted hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-colors"
              aria-label="Docker Compose setup"
            >
              <Terminal className="h-4 w-4" />
            </Link>
            <a
              href={BRAND.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink-muted hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-colors"
              aria-label="ToteLens repository"
            >
              <Code2 className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-ink mb-4">
            Features
          </h4>
          <ul className="space-y-2.5 text-sm text-ink-muted">
            <li>
              <Link href="/features/ai-vision" className="hover:text-ink transition-colors">
                Local AI Vision
              </Link>
            </li>
            <li>
              <Link href="/features/smart-search" className="hover:text-ink transition-colors">
                Deep Scan &amp; Search
              </Link>
            </li>
            <li>
              <Link href="/features/smart-labels" className="hover:text-ink transition-colors">
                Thermal QR Labels
              </Link>
            </li>
            <li>
              <Link href="/app/labels" className="hover:text-ink transition-colors">
                Label Studio
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-ink mb-4">
            Workspace
          </h4>
          <ul className="space-y-2.5 text-sm text-ink-muted">
            <li>
              <Link href="/app" className="hover:text-ink transition-colors">
                Open App Demo
              </Link>
            </li>
            <li>
              <Link href="/#deploy" className="hover:text-ink transition-colors">
                Docker Compose
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-ink transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-ink transition-colors">
                Connect Instance
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-ink mb-4">
            Self-Hosting
          </h4>
          <ul className="space-y-2.5 text-sm text-ink-muted">
            <li className="flex items-center gap-2 font-mono text-xs">
              <Mail className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>{BRAND.email}</span>
            </li>
            <li className="text-xs leading-relaxed">
              Local-first SQLite &amp; file storage. Works completely offline on your
              LAN.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6 px-4 sm:px-6 text-center text-xs text-ink-subtle font-mono space-y-1.5">
        <div>
          © 2026 {BRAND.name}. Self-hosted &amp; open source under the MIT License.
        </div>
        <div className="inline-flex items-center justify-center gap-1.5 text-ink-muted">
          <span>Made with</span>
          <Heart className="h-3.5 w-3.5 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
          <span>by <span className="text-ink font-semibold">Edwin Jr</span></span>
        </div>
      </div>
    </footer>
  );
}
