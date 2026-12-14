# Patient-Tap: iQOO Builders Cup prototype

**Live prototype:** https://patient-tap-iqoo-prototype.vercel.app

Patient-Tap puts an encrypted emergency medical record on an NFC wristband. A paramedic taps it
with an iQOO phone and reads it in one tap, with no network. Built for the **iQOO Builders Cup,
India Edition**, HealthTech track.

> This is a prototype. Every person, record, medicine and code in it is synthetic. There is no
> database and nothing is stored. It is not a medical device.

## What to try

| Page | What it shows |
| --- | --- |
| `/` | The idea, how it works, why the iQOO phone is central, proposed plans |
| `/app?role=patient` | Patient mode: build a profile and write it to a band (simulated NFC) |
| `/app?role=responder` | Responder mode: scan a band, see DNR and allergies first, log treatment |
| `/verify` | MedVerify: scan or type a medicine pack code and get a verdict from a synthetic registry |
| `/donate` | Blood compatibility explorer and donor eligibility check |
| `/roadmap` | Features today, the iQOO 16 finale plan, future scope, and what is real vs simulated |

MedVerify demo codes (all fictional, GS1 restricted `04x` prefix):

- Genuine: `(01)00400000000015(17)290331(10)PX26A04(21)PTGEN0001`
- Flagged batch: `(01)00400000000022(17)270630(10)AMX2507(21)PTNSQ0001`
- Copied code: `(01)00400000000046(17)280131(10)ST2602(21)PTCLN0001`
- Expired: `(01)00400000000039(17)251031(10)GL2311(21)PTEXP0001`

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

No environment variables are needed. The backend (`lib/server/supabase.ts`) answers every API call
from in-memory synthetic data.

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · deployed on Vercel.

## Team

Team Vishwakarma gng: Viral Dhoka, Tanaya Thorat, Samarth Dhage, Vyanktesh Yeole.
