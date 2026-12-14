import Link from "next/link";
import { site } from "@/lib/site";

/** Always-on marker: this is a hackathon prototype running on synthetic data. */
export function PrototypeBadge() {
  return (
    <Link
      href="/roadmap"
      className="fixed bottom-3 left-3 z-[60] hidden items-center gap-2 rounded-full border border-lemon/40 bg-canvas/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-bone/80 backdrop-blur-md transition-colors hover:text-lemon sm:inline-flex"
    >
      <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-lemon" />
      {site.build} · synthetic data · iQOO Builders Cup
    </Link>
  );
}
