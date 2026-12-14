/** Every page of the prototype — feeds the sitemap and keeps nav/footer links honest. */
export const PUBLIC_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/app", priority: 0.9, changeFrequency: "weekly" },
  { path: "/roadmap", priority: 0.9, changeFrequency: "weekly" },
  { path: "/verify", priority: 0.8, changeFrequency: "weekly" },
  { path: "/donate", priority: 0.7, changeFrequency: "monthly" },
] as const;
