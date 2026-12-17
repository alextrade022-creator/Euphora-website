export type Product = {
  /** URL slug: /products/<id>. Also the photo name: public/images/products/<id>.jpg */
  id: string;
  /** Euphora's own product code, shown on the page and in WhatsApp orders. */
  code: string;
  name: string;
  meta: string;
  /** Selling price (after discount). */
  price: number;
  /** Actual price (shown struck through). */
  mrp: number;
  cat: string;
  /** How many are available. One order can't take more than this. */
  stock: number;
  tag?: string;
  /** Focus point for the close-up zoom on the product page. */
  focus: string;
  description: string;
};

export const PRODUCTS: Product[] = [
  { id: "red-tulip-necklace", code: "EU04", name: "Red Tulip Necklace", price: 179, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 70%", meta: "Necklace · red & green stones", description: "A tiny tulip of red and green stones on a fine gold chain — a little pop of colour for every day." },
  { id: "heart-b-stone-necklace", code: "EU031", name: "Heart B Stone Necklace", price: 239, mrp: 399, stock: 1, cat: "Necklaces", focus: "54% 71%", meta: "Necklace · stone‑set heart", description: "A geometric, stepped heart of polished gold bars with rows of sparkling stones." },
  { id: "floral-pattern-necklace", code: "EU030", name: "Floral Pattern Necklace", price: 239, mrp: 399, stock: 1, cat: "Necklaces", focus: "54% 66%", meta: "Necklace · five gold flowers", description: "Five little gold flowers, each with a sparkling stone at its centre, across a fine cable chain." },
  { id: "tiny-flower-plant-chain", code: "EU014", name: "Tiny Flower Plant Chain", price: 239, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 71%", meta: "Necklace · pink & clear stones", description: "A small flower on a curved stem, its petals set with pink and clear pear‑cut stones." },
  { id: "white-heart-hanging-chain", code: "EU015", name: "White Heart Hanging Chain", price: 249, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 70%", meta: "Necklace · pearly white heart", description: "A soft white heart hanging from a stone‑lined bail — simple, sweet and easy to wear every day." },
  { id: "bricks-necklace", code: "EU029", name: "Bricks Necklace", price: 239, mrp: 299, stock: 1, cat: "Necklaces", focus: "53% 69%", meta: "Necklace · twin bar pendants", description: "Two slim bars side by side: one with a pearly white inlay, one lined with sparkling stones." },
  { id: "blue-squared-snake-chain", code: "EU001", name: "Blue Squared Snake Chain", price: 239, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 70%", meta: "Necklace · turquoise‑blue stone", description: "A square turquoise‑blue stone in a clean gold frame, on a smooth snake chain." },
  { id: "oval-stone-necklace", code: "EU021", name: "Oval Stone Necklace", price: 199, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 71%", meta: "Necklace · oval clear stone", description: "A single oval stone in a slim gold bezel — quiet sparkle that goes with everything." },
  { id: "hanging-hearts", code: "EU028", name: "Hanging Hearts", price: 239, mrp: 299, stock: 1, cat: "Necklaces", focus: "56% 68%", meta: "Necklace · two heart charms", description: "A pearly white heart framed in tiny stones, with a little gold heart hanging beside it." },
  { id: "pink-round-stone-necklace", code: "EU005", name: "Pink Round Stone Necklace", price: 219, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 70%", meta: "Necklace · beaded chain", description: "A soft pink round stone in a beaded gold medallion, on a chain dotted with gold beads." },
  { id: "rounded-stones-chain", code: "EU023", name: "Rounded Stones Chain", price: 199, mrp: 299, stock: 1, cat: "Necklaces", focus: "53% 70%", meta: "Necklace · pavé drop", description: "A smooth gold drop paved with tiny sparkling stones, on a fine chain." },
  { id: "squared-stones-necklace", code: "EU022", name: "Squared Stones Necklace", price: 199, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 72%", meta: "Necklace · halo pendant", description: "A square‑cut stone set on its point and circled by a halo of smaller stones." },
  { id: "double-tulips-necklace", code: "EU024", name: "Double Tulips Necklace", price: 249, mrp: 399, stock: 1, cat: "Necklaces", focus: "52% 77%", meta: "Necklace · slider chain", description: "Two red‑and‑green tulips hanging from a gold slider bead — wear it long or short." },
  { id: "message-pendant-chain", code: "EU002", name: "Message Pendant Chain", price: 229, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 69%", meta: "Necklace · envelope pendant", description: "A little envelope with a gold flap and a single stone, on a beaded chain — made for sending love." },
  { id: "heart-stone-necklace", code: "EU016", name: "Heart Stone Necklace", price: 239, mrp: 399, stock: 1, cat: "Necklaces", focus: "53% 68%", meta: "Necklace · open pavé heart", description: "An open, tilted heart outlined in sparkling stones, on a fine cable chain." },
  { id: "pink-tulip-chain", code: "EU006", name: "Pink Tulip Chain", price: 179, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 69%", meta: "Necklace · pink & green stones", description: "A tiny tulip with a soft pink stone and green leaves, on a fine gold chain." },
  { id: "square-necklace", code: "EU020", name: "Square Necklace", price: 199, mrp: 299, stock: 1, cat: "Necklaces", focus: "54% 69%", meta: "Necklace · emerald‑cut stone", description: "A rectangular emerald‑cut stone set sideways in a sleek gold bezel." },
];

/** "All" plus every category that has products, in first‑seen order. */
export const CATEGORIES = ["All", ...new Set(PRODUCTS.map((p) => p.cat))];

export type Category = string;

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function productImage(id: string) {
  return `/images/products/${id}.jpg`;
}

export function discountPercent(p: Pick<Product, "price" | "mrp">) {
  return Math.round((1 - p.price / p.mrp) * 100);
}

/** Same category first, then everything else — starting after this product, so each page shows different pieces. */
export function relatedProducts(p: Product, count = 4) {
  const i = PRODUCTS.indexOf(p);
  const rest = [...PRODUCTS.slice(i + 1), ...PRODUCTS.slice(0, i)];
  return [...rest.filter((x) => x.cat === p.cat), ...rest.filter((x) => x.cat !== p.cat)].slice(0, count);
}

/** The most of this product one order can take (its stock). */
export function maxQty(id: string) {
  return getProduct(id)?.stock ?? 0;
}
