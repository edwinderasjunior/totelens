"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, HardDrive, Server } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND } from "@/lib/brand";
import { saveQrDomain } from "@/lib/storage";

export default function LoginPage() {
  const router = useRouter();
  const [host, setHost] = useState<string>(BRAND.domain);
  const [mode, setMode] = useState<"local" | "remote">("local");

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    saveQrDomain(host);
    router.push("/app");
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-line bg-surface p-7 sm:p-8 shadow-xl shadow-black/20">
          <div className="flex justify-center mb-5">
            <BrandLogo size="lg" />
          </div>
          <p className="text-center text-sm text-ink-muted mb-6">
            Connect to your self-hosted instance or open the local browser
            workspace.
          </p>

          <div className="grid grid-cols-2 rounded-xl border border-line bg-canvas p-1 mb-6">
            <button
              type="button"
              onClick={() => setMode("local")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === "local"
                  ? "bg-surface text-ink shadow-sm border border-line"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <HardDrive className="h-3.5 w-3.5 text-[#14B8A6]" />
              Local Browser
            </button>
            <button
              type="button"
              onClick={() => setMode("remote")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === "remote"
                  ? "bg-surface text-ink shadow-sm border border-line"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <Server className="h-3.5 w-3.5 text-[#F59E0B]" />
              LAN Instance
            </button>
          </div>

          <form onSubmit={handleConnect} className="space-y-4">
            <div>
              <label
                htmlFor="instance-host"
                className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
              >
                {mode === "local" ? "Default QR Base Domain" : "Server Hostname / IP"}
              </label>
              <input
                id="instance-host"
                type="text"
                value={host}
                onChange={(e) => setHost(e.target.value)}
                placeholder="totelens.local"
                className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-mono text-ink placeholder:text-ink-subtle focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            {mode === "remote" && (
              <div className="rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-3 text-xs text-ink-muted">
                This frontend build runs in local-first browser mode. Your
                configured hostname will be saved for QR code generation when
                opening the workspace.
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] py-3 text-sm font-bold text-[#0B0F14] transition-colors cursor-pointer"
            >
              Open Workspace
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-ink-subtle">
            New to self-hosting?{" "}
            <Link href="/#deploy" className="text-[#14B8A6] hover:underline">
              View Docker Compose quick start
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
