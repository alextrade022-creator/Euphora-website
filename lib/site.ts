/**
 * Site-wide settings. The WhatsApp number and public URL come from
 * environment variables so they can be set per deployment in Vercel
 * (Project → Settings → Environment Variables) without a code change.
 */

/** Country code + number, digits only, e.g. 919876543210. */
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918547384218"
).replace(/\D/g, "");

/** Canonical URL used for metadata, sitemap and robots. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Home hero layout: "split" (copy + photo) or "poster" (full-bleed photo). */
export const HERO_VARIANT: "split" | "poster" = "split";

/** Show the thin announcement bar above the header. */
export const SHOW_ANNOUNCEMENT = true;

export const FREE_SHIPPING_AT = 999;
export const SHIPPING_FEE = 49;
export const MAX_QTY = 10;

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}
