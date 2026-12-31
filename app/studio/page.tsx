import React from "react";
import type { Metadata } from "next";
import { isOwnerAuthenticated, isVaultConfigured } from "@/lib/auth";
import { StudioShell } from "@/components/studio/StudioShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Vault & CV Studio",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function StudioPage() {
  const configured = await isVaultConfigured();
  const authenticated = configured ? await isOwnerAuthenticated() : false;

  return (
    <StudioShell
      initialConfigured={configured}
      initialAuthenticated={authenticated}
    />
  );
}
