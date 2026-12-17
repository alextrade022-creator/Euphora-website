import type { Category } from "./products";

export const PERKS = [
  "Waterproof & sweat‑proof",
  "Won’t tarnish or fade",
  "Hypoallergenic, nickel‑free",
  "18K gold PVD finish",
];

export const LAYERS = [
  { n: "01", title: "316L stainless steel core", body: "Surgical‑grade steel that doesn’t rust, react or turn your skin green." },
  { n: "02", title: "18K gold, vapour‑bonded", body: "PVD fuses gold to the steel in a vacuum chamber — far harder than ordinary plating." },
  { n: "03", title: "Clear anti‑tarnish seal", body: "A final invisible layer that shields the finish from water, sweat and perfume." },
];

export const EVERYDAY_TEST = ["Shower ✓", "Gym ✓", "Sea ✓", "Perfume ✓", "Sleep ✓"];

export const COLLECTIONS: { label: Exclude<Category, "All">; img: string }[] = [
  { label: "Earrings", img: "bow-earrings" },
  { label: "Rings", img: "chevron-ring" },
  { label: "Necklaces", img: "citrine-pendant" },
  { label: "Bracelets", img: "lattice-bracelet" },
];

/**
 * Instagram reels for the "Worn in real life" section.
 * Drop .mp4 files into public/videos/ and set `src` (and an optional
 * `poster` image) — empty slots show a "coming soon" card.
 */
export const REELS: { label: string; src?: string; poster?: string }[] = [
  { label: "Reel 1" },
  { label: "Reel 2" },
  { label: "Reel 3" },
  { label: "Reel 4" },
];

export const FAQS = [
  { q: "How do I place an order?", a: "Add pieces to your bag, tap Checkout and fill in your delivery details. We open WhatsApp with your full order pre‑filled — send it, and we confirm availability and payment (COD or UPI) right there." },
  { q: "Will it really not tarnish?", a: "Yes. Our pieces are 316L stainless steel with an 18K gold PVD finish and a clear protective seal. They are made to keep their colour through daily wear, water and sweat — and they are covered by our 6‑month shine guarantee." },
  { q: "Can I shower and swim with it?", a: "Absolutely. Fresh water, sea water and chlorinated pools are all fine. Just rinse with clean water and pat dry when you can." },
  { q: "Is it safe for sensitive skin?", a: "Every piece is nickel‑free and hypoallergenic, so it is gentle enough to wear all day, every day." },
  { q: "What is your return policy?", a: "Unworn pieces can be returned within 7 days of delivery. Earrings are non‑returnable for hygiene reasons." },
];

export const PRODUCT_DETAILS = [
  "316L stainless steel base",
  "18K gold PVD finish with anti‑tarnish seal",
  "Nickel‑free & hypoallergenic",
  "Waterproof — shower, gym and sea safe",
];

export const CARE_STEPS = [
  "Wipe with a soft, dry cloth after wearing.",
  "Rinse with fresh water after the sea or pool and pat dry.",
  "Store in the Euphora pouch, away from other pieces, to avoid scratches.",
  "No polishing liquids needed — ever.",
];
