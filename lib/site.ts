/**
 * Single source of truth for brand, legal and contact details. Legal pages,
 * metadata, JSON-LD, the footer and security.txt all read from here, so a
 * change of domain or contact address is a one-line edit.
 */

function resolveSiteUrl(): string {
  // 1. Explicit override (set this to the custom domain in Vercel).
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  // 2. Vercel's production domain (the custom domain once one is attached).
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;
  // 3. Local development.
  return "http://localhost:3000";
}

export const site = {
  name: "Patient-Tap",
  shortName: "Patient-Tap",
  tagline: "Your medical record, sealed. Read in one tap.",
  description:
    "Patient-Tap prototype for the iQOO Builders Cup: an encrypted emergency medical record on an NFC wristband that an iQOO phone reads in one tap, with no network. Runs on synthetic data.",
  url: resolveSiteUrl(),
  locale: "en_IN",
  themeColor: "#191919",

  operator: {
    name: "Team Vishwakarma gng",
    descriptor: "a student team building Patient-Tap for the iQOO Builders Cup, India Edition",
    country: "India",
    jurisdiction: "Pune, Maharashtra, India",
  },

  /** Add a `role` to any member to show it under their name. */
  team: [
    { name: "Viral Dhoka", role: "" },
    { name: "Tanaya Thorat", role: "" },
    { name: "Samarth Dhage", role: "" },
    { name: "Vyanktesh Yeole", role: "" },
  ],

  event: "iQOO Builders Cup, India Edition",
  track: "HealthTech",
  /** Prototype build label shown in the badge. */
  build: "Prototype v0.1",
} as const;

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

