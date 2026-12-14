import Link from "next/link";
import { Parallax } from "@/components/ui/parallax";
import { site } from "@/lib/site";

const COLS = [
  {
    title: "Prototype",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "Compare", href: "/#compare" },
      { label: "Why iQOO", href: "/#iqoo" },
      { label: "Proposed plans", href: "/#plans" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Try it",
    links: [
      { label: "Patient mode", href: "/app?role=patient" },
      { label: "Responder mode", href: "/app?role=responder" },
      { label: "MedVerify", href: "/verify" },
      { label: "Blood and organ donation", href: "/donate" },
    ],
  },
  {
    title: "Roadmap",
    links: [
      { label: "Features today", href: "/roadmap#today" },
      { label: "On the iQOO 16", href: "/roadmap#iqoo16" },
      { label: "Future scope", href: "/roadmap#future" },
      { label: "Real vs simulated", href: "/roadmap#status" },
    ],
  },
];

const linkCls = "line-link text-[15px] text-bone/65 hover:text-bone";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-canvas pt-16 text-bone">
      <div className="shell">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="max-w-xs font-serif text-lg leading-snug text-bone/80">
              An encrypted medical record on your wristband, read in one tap by an iQOO phone.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-lemon/40 px-3 py-1 font-mono text-xs uppercase tracking-wide text-lemon">
              {site.build} · {site.track} track
            </p>
          </div>
          {COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="label text-bone/45">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 grid gap-6 border-t border-bone/10 pt-8 md:grid-cols-2">
          <p className="border-l-4 border-scarlet pl-4 font-serif text-[17px] leading-snug text-bone/80">
            <strong className="font-medium text-bone">This is a hackathon prototype.</strong> Every name,
            record, medicine and code on this site is synthetic. It is not a medical device. In a real
            emergency, call 112 (or 108 for an ambulance).
          </p>
          <p className="font-mono text-xs leading-relaxed text-bone/50 md:text-right">
            Built by {site.operator.name} for the {site.event}:
            <br />
            {site.team.map((m) => m.name).join(", ")}.
          </p>
        </div>
      </div>

      <Parallax speed={-0.06} className="mt-12 select-none overflow-hidden">
        <p aria-hidden className="display whitespace-nowrap text-center text-[17.4vw] leading-[0.8] text-bone">
          Patient-Tap
        </p>
      </Parallax>

      <div className="shell flex flex-col gap-2 py-6 font-mono text-xs text-bone/45 md:flex-row md:justify-between">
        <p>
          {site.build} · {site.event}
        </p>
        <p>Built mobile-first for the iQOO 16.</p>
      </div>
    </footer>
  );
}
