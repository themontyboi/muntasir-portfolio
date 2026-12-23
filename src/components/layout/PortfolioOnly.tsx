"use client";

import { useSelectedLayoutSegment } from "next/navigation";

export function PortfolioOnly({ children }: { children: React.ReactNode }) {
  return useSelectedLayoutSegment() === "concepts" ? null : children;
}
