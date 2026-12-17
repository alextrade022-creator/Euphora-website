export const CATEGORIES = [
  "All",
  "Earrings",
  "Rings",
  "Necklaces",
  "Bracelets",
  "Anklets",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  meta: string;
  price: number;
  mrp: number;
  cat: Exclude<Category, "All">;
  tag?: string;
  /** Focus point for the close-up zoom on the product page. */
  focus: string;
  description: string;
};

export const PRODUCTS: Product[] = [
  { id: "bow-earrings", focus: "50% 50%", name: "Perle Bow Studs", meta: "Earrings · pearl & 18K gold", price: 699, mrp: 1199, cat: "Earrings", tag: "Bestseller", description: "A sculpted gold bow cradling a lustrous faux pearl — playful, polished and light enough for all‑day wear." },
  { id: "citrine-pendant", focus: "53% 66%", name: "Soleil Pendant", meta: "Necklace · satellite chain", price: 899, mrp: 1499, cat: "Necklaces", tag: "Bestseller", description: "A softly glowing honey stone in a hand‑finished organic bezel, on a delicate satellite chain." },
  { id: "bypass-ring", focus: "60% 47%", name: "Duo Bypass Ring", meta: "Ring · adjustable", price: 599, mrp: 999, cat: "Rings", description: "Two ends that almost meet: one in mother of pearl, one lined with sparkling stones. Adjustable to fit." },
  { id: "lattice-bracelet", focus: "50% 62%", name: "Lattice Bracelet", meta: "Bracelet · mother of pearl", price: 999, mrp: 1699, cat: "Bracelets", tag: "New", description: "A row of open diamonds framing mother‑of‑pearl inlays — geometric, luminous and easy to stack." },
  { id: "wave-earrings", focus: "55% 58%", name: "Ripple Studs", meta: "Earrings · sculpted gold", price: 649, mrp: 1099, cat: "Earrings", description: "Bold, fluid ridges of polished gold that catch light from every angle." },
  { id: "chevron-ring", focus: "47% 45%", name: "Chevron Pavé Ring", meta: "Ring · adjustable", price: 549, mrp: 899, cat: "Rings", description: "A slim pavé V that flatters every finger and stacks beautifully with plain bands." },
  { id: "marquise-anklet", focus: "50% 52%", name: "Leaf Anklet", meta: "Anklet · marquise stones", price: 749, mrp: 1299, cat: "Anklets", tag: "New", description: "Tiny marquise‑stone leaves and gold beads on a fine chain — made for barefoot days." },
  { id: "bamboo-bangle", focus: "50% 50%", name: "Bamboo Bangle", meta: "Bangle · 18K gold", price: 1099, mrp: 1799, cat: "Bracelets", description: "A sculptural bamboo‑link bangle in high‑shine gold. Minimal, modern, timeless." },
  { id: "shell-pendant", focus: "58% 68%", name: "Coastline Pendant", meta: "Necklace · green enamel", price: 799, mrp: 1299, cat: "Necklaces", description: "A gold seashell set against deep green enamel — a little piece of the coast, every day." },
  { id: "pearl-studs", focus: "54% 62%", name: "Classic Pearl Studs", meta: "Earrings · 8mm pearl", price: 449, mrp: 799, cat: "Earrings", description: "The forever classic: 8mm round faux pearls on hypoallergenic posts." },
  { id: "link-ring", focus: "60% 52%", name: "Paperclip Ring", meta: "Ring · stackable", price: 399, mrp: 699, cat: "Rings", description: "A paperclip‑chain band that’s understated alone and perfect in a stack." },
  { id: "bezel-bracelet", focus: "42% 63%", name: "Bezel Tennis Bracelet", meta: "Bracelet · 18K gold", price: 1199, mrp: 1999, cat: "Bracelets", description: "Bezel‑set stones alternating with polished marquise links — quiet sparkle for every day." },
  { id: "elephant-bracelet", focus: "55% 55%", name: "Gaja Charm Bracelet", meta: "Bracelet · layered chain", price: 849, mrp: 1399, cat: "Bracelets", description: "A layered chain bracelet with a textured elephant charm, pastel enamel beads and a pearl accent." },
  { id: "daisy-cuff", focus: "42% 65%", name: "Noir Daisy Cuff", meta: "Cuff · black enamel", price: 1299, mrp: 2199, cat: "Bracelets", tag: "Statement", description: "An oversized black‑enamel daisy cuff with hammered gold centres. The statement your outfit needs." },
  { id: "confetti-ring", focus: "60% 47%", name: "Confetti Enamel Ring", meta: "Ring · adjustable", price: 449, mrp: 799, cat: "Rings", description: "A cheerful enamel band scattered with hearts and tiny stones. Adjustable." },
  { id: "charm-bracelet", focus: "45% 55%", name: "Garden Charm Bracelet", meta: "Bracelet · double chain", price: 899, mrp: 1499, cat: "Bracelets", description: "Two fine chains strung with enamel garden charms and soft glass beads." },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function productImage(id: string) {
  return `/images/products/${id}.jpg`;
}

export function discountPercent(p: Pick<Product, "price" | "mrp">) {
  return Math.round((1 - p.price / p.mrp) * 100);
}

/** Same category first, then everything else. */
export function relatedProducts(p: Product, count = 4) {
  return [
    ...PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id),
    ...PRODUCTS.filter((x) => x.cat !== p.cat),
  ].slice(0, count);
}

/** A stable, small "only N left" number per product. */
export function stockLeft(p: Product) {
  return (p.id.length % 4) + 2;
}
