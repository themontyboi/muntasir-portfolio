import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function StudioLink({ className }: { className?: string }) {
  return (
    <a
      href={siteConfig.studioUrl}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit Greeneyed Studios (opens in a new tab)"
    >
      Visit studio <ArrowUpRight size={18} aria-hidden />
    </a>
  );
}
