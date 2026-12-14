import { Button } from "@/components/ui/button";

const PILLARS: { n: string; title: string; body: string; bg: string }[] = [
  {
    n: "01",
    title: "NFC is the reader",
    body: "The iQOO phone powers the passive chip in the band and reads it in under a second. No battery on the band, no pairing, no signal.",
    bg: "bg-cobalt",
  },
  {
    n: "02",
    title: "On-device AI",
    body: "Prescription OCR runs on the phone today. Next, a small quantised model on the iQOO 16 writes a 10-second responder brief and translates it, all offline.",
    bg: "bg-pine",
  },
  {
    n: "03",
    title: "Camera as a lab",
    body: "The iQOO camera reads medicine QR codes for MedVerify and fills the medical profile from a photo of a prescription or ID card.",
    bg: "bg-scarlet",
  },
  {
    n: "04",
    title: "Built for speed",
    body: "Responders get a strong haptic pulse on each scan, and DNR and allergies render first. iQOO's performance keeps the whole flow fast enough for an emergency.",
    bg: "bg-plum",
  },
];

/** Home-page section: why the iQOO phone sits at the centre of the build. */
export function IqooSection() {
  return (
    <section id="iqoo" className="scroll-mt-16 pb-28 text-bone md:pb-40">
      <div className="shell">
        <p data-reveal className="label text-lemon">
          iQOO Builders Cup · HealthTech track
        </p>
        <h2 data-reveal className="display mt-5 text-[clamp(3rem,8vw,7rem)]">
          The phone is the hospital ID
        </h2>
        <p
          data-reveal
          className="mt-6 max-w-2xl font-serif text-[clamp(1.1rem,1.5vw,1.35rem)] leading-snug text-bone/65"
        >
          Patient-Tap is mobile-first by design. Every responder already carries the reader: an iQOO
          phone. Its NFC, camera, sensors and on-device AI do the work, and nothing has to reach a
          server for a life-saving read.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <article
              key={p.n}
              data-reveal
              style={{ "--d": i } as React.CSSProperties}
              className={`lift flex min-h-[18rem] flex-col rounded-[18px] p-7 ${p.bg}`}
            >
              <p className="label text-bone/75">{p.n}</p>
              <h3 className="mt-10 font-serif text-3xl leading-tight">{p.title}</h3>
              <p className="mt-4 font-mono text-[13px] leading-relaxed text-bone/85">{p.body}</p>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="mt-5 flex flex-col justify-between gap-6 rounded-[18px] border border-lemon/40 p-7 md:flex-row md:items-center md:p-8"
        >
          <div className="max-w-2xl">
            <p className="font-serif text-2xl">What ships today, and what comes next on the iQOO 16</p>
            <p className="mt-2 text-[15px] leading-relaxed text-bone/60">
              Every feature already in the app, the plan for the 30-hour finale build on the iQOO 16,
              and the future scope after it.
            </p>
          </div>
          <Button href="/roadmap" variant="solid" className="shrink-0">
            Features and roadmap
          </Button>
        </div>
      </div>
    </section>
  );
}
