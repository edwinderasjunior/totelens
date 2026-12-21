import React from "react";
import { SEED_TOTES } from "@/lib/seed";
import { ToteDetailClient } from "@/components/ToteDetailClient";

export function generateStaticParams() {
  const params: { id: string }[] = [];
  for (const tote of SEED_TOTES) {
    params.push({ id: tote.code });
    params.push({ id: tote.id });
  }
  return params;
}

export default function ToteDetailPage() {
  return <ToteDetailClient />;
}
