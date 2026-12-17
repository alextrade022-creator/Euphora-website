# Euphora — Next.js storefront

Anti‑tarnish jewellery storefront built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS 4**, ready for **Vercel**.
Orders are placed over WhatsApp: no payment gateway or server code is needed.

## Run locally

```bash
npm install
cp .env.example .env.local   # then set your WhatsApp number
npm run dev                  # http://localhost:3000
```

`npm run build && npm start` runs the production build locally.

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repo (the 57 MB original HTML export is git-ignored).
2. In Vercel: **Add New → Project → Import** the repo. The framework is detected as Next.js; `vercel.json` sets the rest.
3. In **Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: the number that receives orders (country code + number, digits only, e.g. `919876543210`).
   - `NEXT_PUBLIC_SITE_URL`: your domain, e.g. `https://euphora.in` (optional; defaults to the Vercel production URL).
4. Deploy. You can also deploy with the CLI: `npx vercel` (preview) / `npx vercel --prod`.

### How it's set up for Vercel

- **Fully static:** the home page and every product page (`/products/[id]`) are prerendered at build time (`generateStaticParams` + `ensureStatic = "navigation"`) and served from Vercel's CDN. No serverless function runs on a normal page view.
- **Images:** originals live in `public/images/`, and `next/image` serves resized AVIF/WebP per device through Vercel Image Optimization (cached 31 days).
- **Fonts:** Marcellus and Urbanist are self-hosted by `next/font`, so no runtime request goes to Google.
- **`vercel.json`:** Next.js framework preset, `npm ci` install, Mumbai region (`bom1`), security headers, and cache headers for `/images` and `/videos`.
- **SEO:** per-product titles, descriptions, Open Graph images, Product JSON-LD, `sitemap.xml` and `robots.txt`.

## Project layout

```
app/                    routes: layout, home, products/[id], not-found, sitemap, robots, icon
components/
  layout/               Header, Footer, WhatsApp button, Toast
  home/                 Hero, Bestsellers, ProductCard, Reviews, Faq, Newsletter, Sections
  product/ProductView   product page (gallery, accordions, related, sticky buy bar)
  cart/CartDrawer       bag → delivery details → WhatsApp checkout
  store/StoreProvider   cart (saved in localStorage), wishlist, category filter, drawer, toasts
  ui/                   icons, headings, wishlist button
lib/
  products.ts           ← edit products, codes, prices, stock, descriptions here
  content.ts            ← perks, FAQs, care text, Instagram reels
  site.ts               ← WhatsApp number, hero variant, shipping rules
  checkout.ts           checkout fields, validation, WhatsApp order message
app/globals.css         Tailwind theme: brand colours, fonts, spacing (all styling uses these tokens)
public/images/          products/, lifestyle/, brand/
```

**Add a product:** add a `.jpg` to `public/images/products/` and an entry to `PRODUCTS` in `lib/products.ts` with the same `id`. `mrp` is the actual price (shown struck through), `price` is the discounted price, `code` is your product code (shown on the product page and in WhatsApp orders) and `stock` is how many a customer can order. **Remove a product:** delete its entry and its photo. A sold-out piece: remove its entry.
**Add Instagram reels:** put `.mp4` files in `public/videos/` and set `src` on the entries in `REELS` (`lib/content.ts`).
**Switch the hero:** set `HERO_VARIANT` in `lib/site.ts` to `"poster"`.

## Carried over from the design as-is (front-end only)

- **Reviews** are saved in each visitor's own browser, so other visitors don't see them. Sharing them needs a backend (for example a Vercel Function with a database).
- **Newsletter** shows the "welcome" message but doesn't send the email anywhere yet. Connect it to your email provider.
- **Search**, **Wishlist** (count only) and the **Instagram / Pinterest / Contact** links are placeholders.
