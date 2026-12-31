"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FolderLock,
  Lock,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { VaultDocumentsPanel } from "./VaultDocumentsPanel";
import { CVBuilderPanel } from "./CVBuilderPanel";

interface StudioShellProps {
  initialConfigured: boolean;
  initialAuthenticated: boolean;
}

type StudioTab = "vault" | "cv-builder";

export function StudioShell({
  initialConfigured,
  initialAuthenticated,
}: StudioShellProps) {
  const [configured] = useState(initialConfigured);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [activeTab, setActiveTab] = useState<StudioTab>("vault");
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/vault/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { authenticated?: boolean; error?: string };

      if (!res.ok || !data.authenticated) {
        setError(data.error || "Invalid passcode.");
        return;
      }

      setPasscode("");
      setAuthenticated(true);
    } catch {
      setError("Network error while unlocking vault.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/vault/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#f8fafc] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-teal-400">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="mt-5 font-heading text-2xl font-bold text-slate-900">
              Owner Vault &amp; CV Studio
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Enter your owner passcode to retrieve original certificates, download
              protected documents, and generate tailored CVs.
            </p>

            {!configured ? (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Vault Passcode Not Configured</span>
                </div>
                <p className="mt-1">
                  Set <code className="font-mono font-semibold">VAULT_PASSCODE</code>{" "}
                  in <code className="font-mono">.env.local</code> (and in your hosting
                  environment variables) to unlock the vault.
                </p>
              </div>
            ) : null}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="vault-passcode"
                  className="block text-sm font-medium text-slate-800"
                >
                  Owner Passcode
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="vault-passcode"
                    name="passcode"
                    type={showPasscode ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "vault-auth-error" : undefined}
                    className="w-full rounded-xl border border-slate-300 py-2.5 pr-11 pl-3.5 text-base text-slate-900"
                    placeholder="Enter owner passcode"
                  />
                  <button
                    type="button"
                    aria-pressed={showPasscode}
                    aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                    onClick={() => setShowPasscode((prev) => !prev)}
                    className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    {showPasscode ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {error ? (
                  <p id="vault-auth-error" role="alert" className="mt-2 text-xs text-rose-600">
                    {error}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={submitting || !configured}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? "Verifying..." : "Unlock Studio"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Portfolio</span>
            </Link>
            <div className="h-4 w-px bg-slate-200" aria-hidden="true" />
            <h1 className="font-heading text-lg font-bold text-slate-900">
              Wilfred Osozi — Owner Studio
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <div
              role="tablist"
              aria-label="Owner studio sections"
              className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "vault"}
                onClick={() => setActiveTab("vault")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "vault"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Document Vault</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "cv-builder"}
                onClick={() => setActiveTab("cv-builder")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === "cv-builder"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CV Builder</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === "vault" ? <VaultDocumentsPanel /> : <CVBuilderPanel />}
      </main>
    </div>
  );
}
