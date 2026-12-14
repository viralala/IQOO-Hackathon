import type { Metadata } from "next";
import { SiteNav } from "@/components/redesign/site-nav";
import { SiteFooter } from "@/components/redesign/footer";
import { PageHeader } from "@/components/site/page-header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Features and future scope",
  description:
    "Everything Patient-Tap already does, the plan for the iQOO 16 finale build, and the future scope, for the iQOO Builders Cup.",
};

/* ------------------------------------------------------------------------ */
/* Features that already exist in the app (Android app + web build)          */
/* ------------------------------------------------------------------------ */

type Group = { title: string; tag: string; bg: string; items: [string, string][] };

const TODAY: Group[] = [
  {
    title: "Patient mode",
    tag: "On the phone",
    bg: "bg-cobalt",
    items: [
      ["Encrypted medical profile", "Blood group, allergies, medicines, conditions and emergency contacts, sealed with AES-256-GCM on the phone."],
      ["Write to an NFC band", "Writes the record to NTAG213/215/216 wristbands, cards and stickers (504 bytes on an NTAG215)."],
      ["DNR and donor flags", "Records a DNR wish and blood or organ donor pledges, shown to responders as information only."],
      ["Prescription and ID auto-fill", "Photograph a prescription or ID card and on-device OCR (ML Kit) fills the profile. Nothing is uploaded."],
      ["Drug conflict checker", "Flags a medicine that clashes with an allergy, such as amoxicillin for someone allergic to penicillin, or a repeat dose given too soon."],
      ["Medicine reminders", "Local reminders scheduled on the phone that work fully offline."],
      ["Biometric and PIN lock", "Fingerprint, face or PIN unlock guards the app itself."],
    ],
  },
  {
    title: "Responder mode",
    tag: "No login, no signal",
    bg: "bg-pine",
    items: [
      ["Tap to read", "Any responder with the app taps the band and the record decrypts on their phone, with no account and no network."],
      ["Critical info first", "DNR, allergies and blood group render first, with a warning-red layout for critical records."],
      ["Tamper detection", "If the bytes on a tag were changed, the record refuses to open rather than show wrong data."],
      ["Treatment log on the band", "Each treatment is written back to the band with a time and responder ID, so the next hospital sees it."],
      ["Scan feedback", "A strong haptic pulse and sound confirm every read, which matters in a noisy ambulance."],
      ["Offline entry", "Responders can type a record in by hand when a band is damaged or missing."],
    ],
  },
  {
    title: "MedVerify",
    tag: "Fake medicine check",
    bg: "bg-scarlet",
    items: [
      ["Scan a pack", "Reads the GS1 QR or DataMatrix code on a medicine strip with the phone camera, decoded on the device."],
      ["Seven verdicts", "Genuine, expired, flagged batch (NSQ), copied code, suspicious, unknown or invalid."],
      ["Copied-code detection", "A serial that has been scanned far too many times is flagged as a likely clone."],
      ["Medicine facts", "Uses, side effects, warnings, interactions and storage for every listed medicine."],
      ["Report a fake", "Report a suspicious pack with the batch, serial and city."],
    ],
  },
  {
    title: "Cloud and family",
    tag: "Optional, built and switched off here",
    bg: "bg-plum",
    items: [
      ["Google sign-in", "Accounts through Google, backed by Supabase with row-level security."],
      ["Encrypted backup and sync", "The record is encrypted before it leaves the phone and syncs across devices."],
      ["Emergency alerts", "When a band is scanned, family get an SMS or email with the location, as soon as there is signal."],
      ["Secure share link", "A time-limited link to the emergency record for a doctor or relative."],
      ["Audit log", "A chain-of-custody record of every scan of the band."],
      ["Subscriptions", "Free, Premium and Family plans with Razorpay checkout (disabled in this prototype)."],
      ["Donation tools", "Blood compatibility explorer and a donor eligibility check."],
    ],
  },
];

/* ------------------------------------------------------------------------ */
/* The finale build on the iQOO 16                                           */
/* ------------------------------------------------------------------------ */

const IQOO16: { step: string; title: string; body: string }[] = [
  {
    step: "Pick model",
    title: "A small medical language model",
    body: "A 1B to 3B open model, chosen for clinical summarisation and Indian languages.",
  },
  {
    step: "Quantise",
    title: "Make it fit the iQOO 16",
    body: "4-bit quantisation so it loads in phone memory and answers in a couple of seconds on the iQOO 16's on-device AI hardware.",
  },
  {
    step: "adb install",
    title: "Ship it inside Patient-Tap",
    body: "The model ships inside the Android app. Nothing about the patient leaves the phone.",
  },
  {
    step: "Profile",
    title: "Tune it on the iQOO 16",
    body: "Measure tap-to-brief time, memory and battery draw on the real device, then trim the prompt and context.",
  },
  {
    step: "Demo",
    title: "Run it live",
    body: "Tap a band with the iQOO 16 in airplane mode and get a spoken responder brief in Hindi or English.",
  },
];

/* ------------------------------------------------------------------------ */
/* Future scope                                                              */
/* ------------------------------------------------------------------------ */

type Future = { title: string; body: string; iqoo: string; horizon: "Finale" | "Next" | "Later" };

const FUTURE: Future[] = [
  {
    title: "AI responder brief, offline",
    body: "An on-device model turns the raw record into a 10-second brief: what to avoid, what to give, who to call.",
    iqoo: "Runs locally on the iQOO 16, so it works in a basement, lift or train with no signal.",
    horizon: "Finale",
  },
  {
    title: "Voice-first treatment log",
    body: "Responders speak, the phone transcribes and writes the entry to the band. Hands stay on the patient.",
    iqoo: "Offline speech recognition on the iQOO phone, confirmed with a haptic tick.",
    horizon: "Finale",
  },
  {
    title: "Record in your language",
    body: "The responder reads the record in their own language, whatever language the patient wrote it in. Hindi, Marathi, Tamil, Bengali and more.",
    iqoo: "On-device translation on the iQOO phone, so no medical data is sent to a cloud API.",
    horizon: "Finale",
  },
  {
    title: "Handwritten prescription reader",
    body: "Reads doctors' handwriting and lab reports, pulls out medicines and doses, and runs the conflict checker automatically.",
    iqoo: "Uses the iQOO camera with an on-device vision model.",
    horizon: "Next",
  },
  {
    title: "MedVerify that looks at the pack",
    body: "Beyond the code lookup: spot fake packs from print quality, fonts, colours and hologram anomalies.",
    iqoo: "Runs on the iQOO camera with an on-device image model, and stays usable inside a pharmacy with poor signal.",
    horizon: "Next",
  },
  {
    title: "Crash and fall detection",
    body: "Detects a hard fall or road crash, then counts down and shares the emergency record and location with family and 112.",
    iqoo: "Uses the iQOO phone's motion sensors, with a low-power background mode.",
    horizon: "Next",
  },
  {
    title: "The phone as the band",
    body: "Host card emulation lets a locked iQOO phone answer a responder's tap with the same encrypted record, so no separate band is needed.",
    iqoo: "Uses the NFC already in the iQOO phone, plus a lock-screen emergency card.",
    horizon: "Next",
  },
  {
    title: "ABHA and ABDM link",
    body: "Link the band to the patient's Ayushman Bharat Health Account so a hospital can pull the full history with consent.",
    iqoo: "Consent is approved on the patient's iQOO phone with a biometric check.",
    horizon: "Later",
  },
  {
    title: "Offline SOS relay",
    body: "When there is no signal at all, SOS messages hop between nearby phones over Bluetooth until one gets through.",
    iqoo: "Phone-to-phone mesh between iQOO devices at crowded events, campuses and disaster sites.",
    horizon: "Later",
  },
  {
    title: "ER pre-arrival dashboard",
    body: "The ambulance sends the record and treatment log to the receiving hospital before arrival, so the team is ready.",
    iqoo: "The responder's iQOO phone acts as the uplink from the ambulance.",
    horizon: "Later",
  },
  {
    title: "Smart wearables and vitals",
    body: "NFC tags built into watch straps and fitness bands, with heart rate and SpO2 added to the record.",
    iqoo: "Paired to the iQOO phone, which stays the hub for reading and writing.",
    horizon: "Later",
  },
  {
    title: "Pharma track-and-trace registry",
    body: "Connect MedVerify to manufacturers' QR registries, building on India's QR code rule for top-selling drug brands.",
    iqoo: "Any iQOO phone becomes a free fake-medicine scanner for pharmacies and patients.",
    horizon: "Later",
  },
];

/* ------------------------------------------------------------------------ */
/* What is real vs simulated in this prototype                               */
/* ------------------------------------------------------------------------ */

const STATUS: [string, string, string][] = [
  ["NFC read and write", "Simulated in the browser", "Real in the Android app on NFC phones such as iQOO"],
  ["AES-256-GCM encryption", "Simulated latency in the browser", "Real in the Android app"],
  ["Patient and responder records", "Synthetic people (Arjun Mehta, Alex Harmozi)", "Real user data, stored on the band and phone"],
  ["MedVerify verdict logic", "Real logic, synthetic registry of 8 fictional medicines", "Manufacturer and regulator registries"],
  ["Camera QR scanning", "Real, in the browser", "Real, in the app"],
  ["Prescription OCR", "Not in the web prototype", "Real in the Android app (on-device ML Kit)"],
  ["Emergency SMS alerts", "Simulated toast", "Supabase Edge Function, switched off"],
  ["Payments", "Disabled", "Razorpay, switched off"],
  ["On-device AI brief", "Planned", "Finale build on the iQOO 16"],
];

const HORIZON_CLS: Record<Future["horizon"], string> = {
  Finale: "bg-lemon text-canvas",
  Next: "bg-bone text-canvas",
  Later: "border border-bone/30 text-bone/70",
};

export default function RoadmapPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="bg-canvas pb-28 pt-32 text-bone md:pt-40">
        <div className="shell">
          <PageHeader label="iQOO Builders Cup · HealthTech track" title="Features and future scope">
            What Patient-Tap does today, how it becomes an on-device AI app on the iQOO 16 in the
            finale, and where it goes after that. This page is part of a prototype that runs on
            synthetic data.
          </PageHeader>

          <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2">
            {[
              ["#today", "Features today"],
              ["#iqoo16", "On the iQOO 16"],
              ["#future", "Future scope"],
              ["#status", "Real vs simulated"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-bone/20 px-4 py-2 font-mono text-xs uppercase tracking-wide text-bone/75 transition-colors hover:border-lemon hover:text-lemon"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Features today */}
        <section id="today" className="shell scroll-mt-24 pt-24">
          <h2 className="display text-[clamp(2.6rem,6vw,5rem)]">Features today</h2>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-snug text-bone/65">
            Already built across the Android app and the web build. Every one of them runs on an iQOO
            phone with NFC.
          </p>
          <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-5">
            {TODAY.map((g) => (
              <article key={g.title} className={cn("rounded-[18px] p-7 md:p-9", g.bg)}>
                <p className="label flex justify-between text-bone/75">
                  <span>{g.tag}</span>
                  <span>{g.items.length} features</span>
                </p>
                <h3 className="mt-8 font-serif text-[clamp(2rem,3vw,2.6rem)] leading-none">{g.title}</h3>
                <ul className="mt-6 divide-y divide-bone/20 border-y border-bone/20">
                  {g.items.map(([name, desc]) => (
                    <li key={name} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
                      <span className="font-medium">{name}</span>
                      <span className="font-mono text-[12.5px] leading-relaxed text-bone/80">{desc}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* iQOO 16 finale plan */}
        <section id="iqoo16" className="shell scroll-mt-24 pt-28">
          <p className="label text-lemon">Finale · 30 hours on the iQOO 16</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]">Code it there, run it on the iQOO 16</h2>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-snug text-bone/65">
            The finale build adds an offline AI responder brief. Here is how it gets onto the iQOO 16.
          </p>
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {IQOO16.map((s, i) => (
              <li key={s.step} className="flex flex-col rounded-[18px] border border-bone/15 p-6">
                <p className="font-mono text-xs uppercase tracking-wide text-lemon">
                  {String(i + 1).padStart(2, "0")} · {s.step}
                </p>
                <p className="mt-6 font-serif text-xl leading-tight">{s.title}</p>
                <p className="mt-3 font-mono text-[12.5px] leading-relaxed text-bone/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Future scope */}
        <section id="future" className="shell scroll-mt-24 pt-28">
          <h2 className="display text-[clamp(2.6rem,6vw,5rem)]">Future scope</h2>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-snug text-bone/65">
            Each item is buildable with today&apos;s tools, and each one uses the iQOO phone&apos;s
            NFC, camera, sensors or on-device AI.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-wide">
            {(Object.keys(HORIZON_CLS) as Future["horizon"][]).map((h) => (
              <span key={h} className={cn("rounded-full px-3 py-1", HORIZON_CLS[h])}>
                {h === "Finale" ? "Finale build" : h === "Next" ? "Next 3 months" : "6 to 12 months"}
              </span>
            ))}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FUTURE.map((f) => (
              <article key={f.title} className="flex flex-col rounded-[18px] border border-bone/15 p-7">
                <span
                  className={cn(
                    "w-fit rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wide",
                    HORIZON_CLS[f.horizon],
                  )}
                >
                  {f.horizon === "Finale" ? "Finale build" : f.horizon === "Next" ? "Next 3 months" : "6 to 12 months"}
                </span>
                <h3 className="mt-6 font-serif text-2xl leading-tight">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-bone/70">{f.body}</p>
                <p className="mt-auto border-t border-bone/15 pt-4 font-mono text-[12.5px] leading-relaxed text-lemon/90">
                  <span className="text-bone/50">iQOO: </span>
                  {f.iqoo}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Real vs simulated */}
        <section id="status" className="shell scroll-mt-24 pt-28">
          <h2 className="display text-[clamp(2.6rem,6vw,5rem)]">Real vs simulated</h2>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-snug text-bone/65">
            This site is a prototype. Here is exactly what is live and what is stubbed.
          </p>
          <div className="mt-10 overflow-x-auto rounded-[18px] border border-bone/15">
            <table className="w-full min-w-[640px] font-mono text-[13px]">
              <thead>
                <tr className="border-b border-bone/15 text-left text-xs uppercase tracking-wide text-bone/55">
                  <th className="p-4 font-medium">Part</th>
                  <th className="p-4 font-medium">In this web prototype</th>
                  <th className="p-4 font-medium">In the full app</th>
                </tr>
              </thead>
              <tbody>
                {STATUS.map(([part, proto, full]) => (
                  <tr key={part} className="border-b border-bone/10 last:border-0">
                    <th scope="row" className="p-4 text-left font-medium text-bone">
                      {part}
                    </th>
                    <td className="p-4 text-bone/70">{proto}</td>
                    <td className="p-4 text-bone/70">{full}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href="/app?role=patient">Try patient mode</Button>
            <Button href="/app?role=responder" variant="line">
              Try responder mode
            </Button>
            <Button href="/verify" variant="line">
              Try MedVerify
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
