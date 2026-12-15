<div align="center">

<a href="https://patient-tap-iqoo-prototype.vercel.app">
  <img src="docs/banner.svg" alt="Patient-Tap: medical ID on your wrist, read in one tap by any smartphone" width="100%"/>
</a>

<br/>

<a href="https://patient-tap-iqoo-prototype.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=2600&pause=900&color=FFE927&center=true&vCenter=true&width=720&lines=Tap+a+wristband.+Read+a+life-saving+record.;No+signal.+No+login.+No+battery+on+the+band.;AES-256-GCM+sealed+on+an+NTAG215+chip.;Works+on+any+smartphone." alt="Tap a wristband. Read a life-saving record."/>
</a>

<br/><br/>

<a href="https://patient-tap-iqoo-prototype.vercel.app"><img src="https://img.shields.io/badge/▶%20LIVE%20PROTOTYPE-open%20the%20site-FFE927?style=for-the-badge&labelColor=191919" alt="Live prototype"/></a>
<a href="https://youtu.be/LXj4BS2ulY8"><img src="https://img.shields.io/badge/▶%20DEMO%20VIDEO-watch%20on%20YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white&labelColor=191919" alt="Watch the demo video"/></a>
<a href="https://patient-tap-iqoo-prototype.vercel.app/app?role=responder"><img src="https://img.shields.io/badge/TRY-responder%20mode-1E4BD7?style=for-the-badge&labelColor=191919" alt="Try responder mode"/></a>
<a href="https://patient-tap-iqoo-prototype.vercel.app/roadmap"><img src="https://img.shields.io/badge/READ-roadmap-D71E1E?style=for-the-badge&labelColor=191919" alt="Roadmap"/></a>

<br/>

<img src="https://img.shields.io/badge/iQOO%20Builders%20Cup-India%20Edition-FFE927?style=flat-square&labelColor=191919"/>
<img src="https://img.shields.io/badge/track-HealthTech-0C7866?style=flat-square&labelColor=191919"/>
<img src="https://img.shields.io/badge/data-100%25%20synthetic-581E70?style=flat-square&labelColor=191919"/>
<img src="https://img.shields.io/badge/Next.js-16-FBF8F3?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=191919"/>
<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=61DAFB&labelColor=191919"/>
<img src="https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=38BDF8&labelColor=191919"/>
<img src="https://img.shields.io/badge/deployed%20on-Vercel-FBF8F3?style=flat-square&logo=vercel&logoColor=white&labelColor=191919"/>

</div>

<img src="docs/divider.svg" width="100%" alt=""/>

## 🩺 The problem

Someone collapses on a railway platform. They can't speak. The paramedic doesn't know they are
**allergic to penicillin**, take **blood thinners**, or have a **DNR wish**. Their phone is locked
and there's no signal underground.

**Patient-Tap** puts that record on an NFC wristband, encrypted. A responder taps it with **any
smartphone** and the critical facts open in under a second, fully offline. DNR and allergies come first.

<div align="center">
  <img src="docs/tap-flow.svg" alt="Animated: wristband, phone tap over NFC, decrypted record with DNR and allergies first" width="100%"/>
</div>

> [!IMPORTANT]
> This is a **hackathon prototype**. Every person, record, medicine and code in it is synthetic.
> There is no database and nothing is stored. It is not a medical device. In an emergency, call 112.

<img src="docs/divider.svg" width="100%" alt=""/>

## 🎬 Demo video

<div align="center">
  <a href="https://youtu.be/LXj4BS2ulY8">
    <img src="https://img.youtube.com/vi/LXj4BS2ulY8/hqdefault.jpg" width="640" alt="Patient-Tap demo video on YouTube"/>
  </a>
  <br/>
  <sub>Click the thumbnail to watch on YouTube.</sub>
</div>

<img src="docs/divider.svg" width="100%" alt=""/>

## 📱 See it running

<table>
  <tr>
    <td width="33%" align="center"><b>1 · Responder taps</b></td>
    <td width="33%" align="center"><b>2 · Record decrypts</b></td>
    <td width="33%" align="center"><b>3 · Patient's own view</b></td>
  </tr>
  <tr>
    <td><a href="https://patient-tap-iqoo-prototype.vercel.app/app?role=responder"><img src="docs/screens/scan.jpg" alt="Responder scan screen"/></a></td>
    <td><a href="https://patient-tap-iqoo-prototype.vercel.app/app?role=responder"><img src="docs/screens/record.jpg" alt="Decrypted patient record with DNR banner and allergies"/></a></td>
    <td><a href="https://patient-tap-iqoo-prototype.vercel.app/app?role=patient"><img src="docs/screens/patient.jpg" alt="Patient dashboard with on-tag storage gauge"/></a></td>
  </tr>
  <tr>
    <td><sub>"Hold near a wristband". No network required.</sub></td>
    <td><sub>Verified decrypt. DNR in red, allergies next, then blood group and medicines.</sub></td>
    <td><sub>Donor flags, and how much of the 504-byte NTAG215 the record uses.</sub></td>
  </tr>
</table>

<details>
<summary><b>🖥️ The website (click to expand)</b></summary>
<br/>

**Home:** the idea, how it works, why the phone is central, proposed plans.

<a href="https://patient-tap-iqoo-prototype.vercel.app"><img src="docs/screens/home.png" alt="Home page"/></a>

**MedVerify:** scan a medicine pack's QR code to check it is genuine.

<a href="https://patient-tap-iqoo-prototype.vercel.app/verify"><img src="docs/screens/verify.png" alt="MedVerify page"/></a>

**Roadmap:** features today, the finale plan, future scope, and what is real vs simulated.

<a href="https://patient-tap-iqoo-prototype.vercel.app/roadmap"><img src="docs/screens/roadmap.png" alt="Roadmap page"/></a>

</details>

<img src="docs/divider.svg" width="100%" alt=""/>

## 💊 MedVerify: is this medicine genuine?

India has a real counterfeit-medicine problem. MedVerify reads the GS1 code on a strip or box with
the phone camera and checks product, batch, expiry and serial against a registry. It can return
seven different results:

<div align="center">
  <img src="docs/verdicts.svg" alt="Animated: the seven MedVerify verdicts cycling" width="100%"/>
</div>

<details>
<summary><b>🧪 Try these synthetic pack codes</b> (paste into <i>Type code</i> on <a href="https://patient-tap-iqoo-prototype.vercel.app/verify">/verify</a>)</summary>
<br/>

| Scenario | Code | Expected |
| --- | --- | --- |
| Genuine pack | `(01)00400000000015(17)290331(10)PX26A04(21)PTGEN0001` | ✅ Genuine |
| Flagged batch | `(01)00400000000022(17)270630(10)AMX2507(21)PTNSQ0001` | 🚫 Batch flagged (NSQ) |
| Copied code | `(01)00400000000046(17)280131(10)ST2602(21)PTCLN0001` | 🚫 Possible copied code |
| Counterfeit batch | `(01)00400000000053(17)280430(10)AZ9931(21)PTFAKE0001` | ⚠️ Suspicious |
| Expired | `(01)00400000000039(17)251031(10)GL2311(21)PTEXP0001` | 🚫 Expired |
| Unregistered | `(01)00400000000091(17)281231(10)ZZ0001(21)PTUNK0001` | ❔ Not in registry |

All GTINs use the GS1 restricted `04x` prefix, so they can never match a real medicine.

</details>

<img src="docs/divider.svg" width="100%" alt=""/>

## ⚡ Why the phone sits at the centre

Patient-Tap works on any smartphone with NFC, and we plan a QR fallback for phones without it. We are building and testing on iQOO phones for the iQOO Builders Cup.

| | |
| :-- | :-- |
| 📡 **NFC is the reader** | The phone powers the passive chip in the band and reads it in under a second. No battery on the band, no pairing, no signal. |
| 🧠 **On-device AI** | Prescription OCR runs on the phone today. In the finale, a small quantised model on the phone writes a 10-second responder brief, offline. |
| 📷 **Camera as a lab** | The phone camera reads medicine QR codes for MedVerify and fills the profile from a photo of a prescription. |
| 📳 **Built for speed** | A strong haptic pulse confirms every scan, and DNR and allergies render first. Fast enough for an emergency. |

### 🏁 The finale plan: code it there, run it on an iQOO phone

```mermaid
flowchart LR
    A["🧩 Pick model<br/><sub>1B to 3B open model</sub>"] --> B["🗜️ Quantise<br/><sub>4-bit, fits in phone memory</sub>"]
    B --> C["📲 adb install<br/><sub>ships inside the app</sub>"]
    C --> D["📊 Profile<br/><sub>tap-to-brief time, battery</sub>"]
    D --> E["🎤 Demo<br/><sub>airplane mode, spoken brief</sub>"]
    style A fill:#1E4BD7,stroke:#1E4BD7,color:#FBF8F3
    style B fill:#0C7866,stroke:#0C7866,color:#FBF8F3
    style C fill:#581E70,stroke:#581E70,color:#FBF8F3
    style D fill:#D71E1E,stroke:#D71E1E,color:#FBF8F3
    style E fill:#FFE927,stroke:#FFE927,color:#191919
```

<img src="docs/divider.svg" width="100%" alt=""/>

## ✅ Features today

<details open>
<summary><b>🔵 Patient mode</b></summary>

- 🔐 **Encrypted medical profile**: blood group, allergies, medicines, contacts, sealed with AES-256-GCM
- 📡 **Write to an NFC band**: NTAG213/215/216 wristbands, cards and stickers (504 bytes on NTAG215)
- 🫀 **DNR and donor flags**: DNR wish, blood and organ donor pledges, shown as information only
- 🪪 **Prescription and ID auto-fill**: on-device OCR fills the profile from a photo, nothing uploaded
- ⚠️ **Drug conflict checker**: flags a medicine that clashes with an allergy, or a repeat dose given too soon
- ⏰ **Medicine reminders**: scheduled locally, work fully offline
- 🔒 **Biometric and PIN lock**

</details>

<details open>
<summary><b>🟢 Responder mode</b></summary>

- 👆 **Tap to read**: no account, no network
- 🚨 **Critical info first**: DNR, allergies and blood group lead, in a warning-red layout
- 🛡️ **Tamper detection**: altered bytes refuse to open instead of showing wrong data
- 📝 **Treatment log on the band**: each treatment written back with time and responder ID
- 📳 **Scan feedback**: haptics and sound on every read
- ⌨️ **Offline entry**: type a record by hand if a band is damaged

</details>

<details>
<summary><b>🔴 MedVerify</b></summary>

- 📷 Scan a GS1 QR or DataMatrix code, decoded on the device
- 🧾 Seven verdicts, including copied-code (clone) detection
- 💊 Uses, side effects, warnings, interactions and storage for every listed medicine
- 🚩 Report a suspicious pack

</details>

<details>
<summary><b>🟣 Cloud and family</b> (built, switched off in this prototype)</summary>

- Google sign-in on Supabase with row-level security
- End-to-end encrypted backup and multi-device sync
- Emergency SMS or email to family with location when the band is scanned
- Secure time-limited share link and a full scan audit log
- Free, Premium and Family plans with Razorpay checkout
- Blood compatibility explorer and donor eligibility check

</details>

<img src="docs/divider.svg" width="100%" alt=""/>

## 🔭 Future scope

| When | Feature | How it uses the phone |
| :--: | --- | --- |
| 🟡 Finale | **AI responder brief, offline** | Runs locally on the phone with no signal |
| 🟡 Finale | **Voice-first treatment log** | Offline speech recognition, confirmed with a haptic tick |
| 🟡 Finale | **Record in your language** | On-device translation: Hindi, Marathi, Tamil, Bengali… |
| ⚪ 3 months | **Handwritten prescription reader** | Phone camera with an on-device vision model |
| ⚪ 3 months | **MedVerify that looks at the pack** | Spots fake print, fonts and holograms with the camera |
| ⚪ 3 months | **Crash and fall detection** | Motion sensors trigger an SOS with the record |
| ⚪ 3 months | **The phone as the band** | Host card emulation: a locked phone answers the tap |
| ⚫ 6–12 months | **ABHA and ABDM link** | Consent approved on the phone with biometrics |
| ⚫ 6–12 months | **Offline SOS relay** | Bluetooth mesh between nearby phones |
| ⚫ 6–12 months | **ER pre-arrival dashboard** | Responder's phone is the uplink from the ambulance |
| ⚫ 6–12 months | **Smart wearables and vitals** | The phone stays the hub for read and write |
| ⚫ 6–12 months | **Pharma track-and-trace** | Any smartphone becomes a free fake-medicine scanner |

<details>
<summary><b>🔍 What is real vs simulated in this prototype</b></summary>
<br/>

| Part | In this web prototype | In the full app |
| --- | --- | --- |
| NFC read and write | Simulated in the browser | Real in the Android app |
| AES-256-GCM encryption | Simulated latency | Real in the Android app |
| Patient and responder records | Synthetic people | Real data, stored on the band and phone |
| MedVerify verdict logic | **Real logic**, synthetic registry | Manufacturer and regulator registries |
| Camera QR scanning | **Real**, in the browser | Real, in the app |
| Prescription OCR | Not in the web prototype | Real (on-device ML Kit) |
| Emergency SMS alerts | Simulated toast | Supabase Edge Function, switched off |
| Payments | Disabled | Razorpay, switched off |
| On-device AI brief | Planned | Finale build on an iQOO phone |

</details>

<img src="docs/divider.svg" width="100%" alt=""/>

## 🏗️ How it's built

```mermaid
flowchart TB
    subgraph Phone["📱 Any smartphone (offline)"]
        P["Patient app<br/>profile + encrypt"] -- "NFC write" --> T[("🏷️ NTAG215 band<br/>AES-256-GCM blob")]
        T -- "NFC tap" --> R["Responder app<br/>decrypt + verify"]
        R -- "log entry" --> T
        AI["🧠 On-device AI<br/>OCR · brief · translate"] -.-> P
        AI -.-> R
    end
    subgraph Web["🌐 This prototype (Vercel)"]
        UI["Next.js 16 pages"] --> API["/api/medverify/*"]
        API --> REG[("Synthetic registry<br/>in memory")]
    end
    R -. "when online" .-> SMS["📨 Family alert"]
```

```
app/                 pages: home, /app, /verify, /donate, /roadmap
components/app/      patient + responder screens
components/home/     landing sections (incl. "Why iQOO")
components/medverify/ scanner, verdict card, report form
lib/server/          synthetic backend (no database)
lib/medverify/       GS1 parsing and verdict types
docs/                animated SVGs and screenshots for this README
```

## 🚀 Run it locally

```bash
git clone https://github.com/viralala/IQOO-Hackathon.git
cd IQOO-Hackathon
npm install
npm run dev        # → http://localhost:3000
```

No environment variables needed. Every push to `main` redeploys
[the live site](https://patient-tap-iqoo-prototype.vercel.app) on Vercel.

<img src="docs/divider.svg" width="100%" alt=""/>

<div align="center">

### 👥 Team Vishwakarma gng

**Viral Dhoka** · **Tanaya Thorat** · **Samarth Dhage** · **Vyanktesh Yeole**

<sub>Built for the <b>iQOO Builders Cup, India Edition</b> · HealthTech track</sub>

<br/><br/>

<a href="https://patient-tap-iqoo-prototype.vercel.app"><img src="https://img.shields.io/badge/Tap%20to%20open%20the%20prototype-→-FFE927?style=for-the-badge&labelColor=191919" alt="Open the prototype"/></a>

</div>
