"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { useStore } from "@/components/store/StoreProvider";
import { WishButton } from "@/components/ui/WishButton";
import { DropIcon, RingIcon, ShieldIcon, Sparkle } from "@/components/ui/icons";
import { CARE_STEPS, PRODUCT_DETAILS } from "@/lib/content";
import { discountPercent, productImage, type Product } from "@/lib/products";
import { formatINR } from "@/lib/site";

const VIEWS = [
  { label: "Full view", zoom: false },
  { label: "Close‑up", zoom: true },
];

export function ProductView({ product: p, related }: { product: Product; related: Product[] }) {
  const { cart, addToCart, buyNow, toast, setCategory, openCart } = useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState("desc");
  const delivery = useDeliveryWindow();

  const off = `${discountPercent(p)}% OFF`;
  const src = productImage(p.id);
  const focusStyle = { "--fx": p.focus } as React.CSSProperties;
  const inBag = cart[p.id] ?? 0;
  const full = inBag >= p.stock;
  const addToBag = () => {
    if (full) return openCart();
    const n = Math.min(qty, p.stock - inBag);
    addToCart(p.id, n);
    toast(`${n > 1 ? `${n} × ` : ""}${p.name} added to your bag`);
  };
  const bagLabel = full ? "In your bag · view" : "Add to bag";
  const toggleImg = () => setImgIdx((i) => (i ? 0 : 1));

  const accordions = [
    {
      key: "desc",
      title: "Description",
      body: `${p.description}\n\n${PRODUCT_DETAILS.map((d) => `• ${d}`).join("\n")}`,
    },
    {
      key: "delivery",
      title: "Delivery estimate",
      body: `${delivery ? `Order today, delivered between ${delivery}.` : "Order today, delivered in 3–7 days."}\nFree shipping on orders above ₹999 — ₹49 otherwise.\nOrders are confirmed on WhatsApp; cash on delivery available.`,
    },
    { key: "care", title: "How to care", body: CARE_STEPS.join("\n") },
  ];

  return (
    <>
      <section className="mx-auto max-w-site px-gutter pt-6 pb-[140px]">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2.5 text-sm text-taupe">
          <Link href="/" className="text-taupe hover:text-rust">
            Home
          </Link>
          <span>/</span>
          <Link href="/#shop" onClick={() => setCategory(p.cat)} className="text-taupe hover:text-rust">
            {p.cat}
          </Link>
          <span>/</span>
          <span className="text-maroon">{p.name}</span>
        </nav>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-[clamp(28px,5vw,72px)]">
          {/* Gallery */}
          <div className="flex flex-col gap-3.5">
            <div className="relative aspect-square overflow-hidden rounded-md bg-blush" style={focusStyle}>
              <Image
                src={src}
                alt={p.name}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 980px) 100vw, 600px"
                className={`origin-(--fx) object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
                  imgIdx ? "scale-220" : "scale-100"
                }`}
              />
              <GalleryArrow side="left" onClick={toggleImg} />
              <GalleryArrow side="right" onClick={toggleImg} />
              <span className="absolute top-4 left-4 rounded-full bg-flame px-3 py-1.5 text-xs font-semibold tracking-[.08em] text-white">
                {off}
              </span>
            </div>
            <div className="flex justify-center gap-3" style={focusStyle}>
              {VIEWS.map((v, i) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  aria-label={v.label}
                  aria-pressed={imgIdx === i}
                  className={`relative h-[84px] w-[84px] overflow-hidden rounded border-2 bg-blush p-0 ${
                    imgIdx === i ? "border-maroon" : "border-transparent"
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="84px"
                    className={`origin-(--fx) object-cover ${v.zoom ? "scale-220" : ""}`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="sticky top-24 flex flex-col gap-[22px]">
            <div className="flex flex-col gap-2.5">
              <div className="text-[13px] uppercase tracking-[.22em] text-rust">{p.cat}</div>
              <h1 className="m-0 font-display text-[clamp(34px,3.6vw,50px)] leading-[1.05] font-normal text-maroon">
                {p.name}
              </h1>
              <div className="text-[15px] text-taupe">{p.meta}</div>
              <div className="text-[13px] tracking-[.08em] text-mute">Code: {p.code}</div>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-[28px] font-semibold text-maroon">{formatINR(p.price)}</span>
              <span className="text-lg text-mute line-through">{formatINR(p.mrp)}</span>
              <span className="text-sm font-semibold tracking-[.04em] text-flame">{off}</span>
              <span className="basis-full text-[13px] text-taupe">Inclusive of all taxes</span>
            </div>

            <div className="flex items-center gap-2.5 text-[15px] text-cocoa">
              <span className="h-2.5 w-2.5 rounded-full bg-flame shadow-[0_0_0_5px_var(--color-ember)]" />
              Only {p.stock} left in stock
            </div>

            <div className="flex flex-wrap gap-3">
              {p.stock > 1 && (
                <div className="flex items-center rounded-full border border-stone bg-white">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease" className="h-[52px] w-12 border-0 bg-transparent text-xl text-maroon">
                    −
                  </button>
                  <span className="min-w-7 text-center text-base font-semibold text-maroon">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(p.stock, q + 1))} aria-label="Increase" className="h-[52px] w-12 border-0 bg-transparent text-xl text-maroon">
                    +
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={addToBag}
                className="h-[54px] min-w-[200px] flex-1 rounded-full border-0 bg-maroon text-base font-medium tracking-[.06em] text-cream hover:bg-rust"
              >
                {bagLabel}
              </button>
              <WishButton productId={p.id} size={18} className="h-[54px] w-[54px] border border-stone bg-white" />
            </div>

            <button
              type="button"
              onClick={() => buyNow(p.id, qty)}
              className="h-[54px] rounded-full border-[1.5px] border-whatsapp bg-white text-base font-semibold tracking-[.04em] text-whatsapp hover:bg-whatsapp-tint"
            >
              Buy now on WhatsApp
            </button>

            <div className="grid grid-cols-2 gap-x-5 gap-y-3.5 border-y border-line py-5">
              <Feature icon={<ShieldIcon />}>Anti‑tarnish</Feature>
              <Feature icon={<RingIcon />}>316L stainless steel</Feature>
              <Feature icon={<Sparkle size={22} className="fill-none stroke-rust stroke-[1.3]" />}>18K gold PVD</Feature>
              <Feature icon={<DropIcon />}>Waterproof</Feature>
            </div>

            <div className="flex flex-col">
              {accordions.map((ac) => {
                const isOpen = openAcc === ac.key;
                return (
                  <div key={ac.key} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setOpenAcc(isOpen ? "" : ac.key)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between border-0 bg-transparent py-[18px] text-left text-[17px] font-medium text-maroon"
                    >
                      {ac.title}
                      <span className="text-[22px] text-rust">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <p className="m-0 mb-5 whitespace-pre-line text-[15px] leading-[1.7] text-cocoa">{ac.body}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-[clamp(64px,8vw,112px)] flex flex-col gap-7">
          <h2 className="m-0 font-display text-[clamp(30px,3.4vw,46px)] font-normal text-maroon">You may also like</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-6">
            {related.map((r) => (
              <RelatedCard key={r.id} product={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky buy bar (also tells the site-wide WhatsApp button to step aside) */}
      <div
        data-buybar
        className="fixed bottom-4 left-1/2 z-40 flex w-[min(760px,calc(100%-24px))] -translate-x-1/2 items-center gap-3 rounded-[14px] sm:gap-3.5 border border-line bg-sand px-3.5 py-3 shadow-[0_14px_40px_rgba(52,4,4,.16)]"
      >
        <Image src={src} alt="" width={48} height={48} sizes="48px" className="block h-12 w-12 flex-none rounded-lg object-cover" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-display text-[17px] text-maroon">{p.name}</span>
          <span className="flex items-baseline gap-2 whitespace-nowrap text-sm">
            <strong className="text-maroon">{formatINR(p.price)}</strong>
            <span className="text-mute line-through">{formatINR(p.mrp)}</span>
            <span className="hidden font-semibold text-flame sm:inline">{off}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={addToBag}
          className="h-12 flex-none whitespace-nowrap rounded-full border-0 bg-maroon px-5 text-[15px] sm:px-7 font-medium tracking-[.06em] text-cream hover:bg-rust"
        >
          {bagLabel}
        </button>
      </div>

      <WhatsAppFab raised message={`Hi Euphora! I have a question about the ${p.name}.`} />
    </>
  );
}

function GalleryArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={`absolute top-1/2 h-11 w-11 -translate-y-1/2 rounded-full border-0 bg-cream/92 text-lg text-maroon ${
        side === "left" ? "left-3.5" : "right-3.5"
      }`}
    >
      {side === "left" ? "←" : "→"}
    </button>
  );
}

function Feature({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-[15px] text-maroon">
      {icon}
      {children}
    </div>
  );
}

function RelatedCard({ product: r }: { product: Product }) {
  const href = `/products/${r.id}`;
  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden rounded-md bg-blush">
        <Link href={href} className="group block h-full w-full">
          <Image
            src={productImage(r.id)}
            alt={r.name}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 300px"
            className="object-cover transition-transform duration-600 group-hover:scale-104"
          />
        </Link>
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-cream px-2.5 py-1.5 text-xs font-semibold text-flame">
          {discountPercent(r)}% OFF
        </span>
        <WishButton productId={r.id} />
      </div>
      <Link href={href} className="font-display text-[19px] text-maroon">
        {r.name}
      </Link>
      <div className="flex items-baseline gap-2">
        <span className="text-base font-semibold text-maroon">{formatINR(r.price)}</span>
        <span className="text-[13px] text-mute line-through">{formatINR(r.mrp)}</span>
      </div>
    </div>
  );
}

/**
 * "Mon, 3 Mar and Fri, 7 Mar" — computed in the browser only, because the page
 * is prerendered at build time and a build-time date would go stale.
 */
function useDeliveryWindow() {
  return useSyncExternalStore(noopSubscribe, deliveryWindowText, () => null);
}

const noopSubscribe = () => () => {};

function deliveryWindowText() {
  const day = 864e5;
  const now = Date.now();
  const fmt = (t: number) =>
    new Date(t).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  return `${fmt(now + 3 * day)} and ${fmt(now + 7 * day)}`;
}
