"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/store/StoreProvider";
import { WishButton } from "@/components/ui/WishButton";
import { discountPercent, productImage, type Product } from "@/lib/products";
import { formatINR } from "@/lib/site";

export function ProductCard({ product: p }: { product: Product }) {
  const { cart, addToCart, toast, openCart } = useStore();
  const qty = cart[p.id] ?? 0;
  const full = qty >= p.stock;
  const href = `/products/${p.id}`;

  return (
    <div className="flex flex-col gap-3.5">
      <div className="relative aspect-[4/5] overflow-hidden rounded bg-blush">
        <Link href={href} className="group block h-full w-full">
          <Image
            src={productImage(p.id)}
            alt={p.name}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 300px"
            className="object-cover transition-transform duration-600 ease-in-out group-hover:scale-104"
          />
        </Link>
        {p.tag && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-cream px-2.5 py-1.5 text-[11px] uppercase tracking-[.16em] text-rust">
            {p.tag}
          </span>
        )}
        <WishButton productId={p.id} />
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <div className="flex flex-col gap-1">
          <Link href={href} className="font-display text-xl text-maroon hover:text-rust">
            {p.name}
          </Link>
          <div className="text-sm text-taupe">{p.meta}</div>
        </div>
        <div className="flex flex-col items-end gap-[3px] whitespace-nowrap">
          <div className="text-[17px] font-semibold text-maroon">{formatINR(p.price)}</div>
          <div className="flex items-baseline gap-1.5 text-[13px]">
            <span className="text-mute line-through">{formatINR(p.mrp)}</span>
            <span className="font-semibold text-flame">{discountPercent(p)}% OFF</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          if (full) return openCart();
          addToCart(p.id);
          toast(`${p.name} added to your bag`);
        }}
        className={`rounded-full border border-rust p-[13px] text-sm font-medium tracking-[.06em] text-rust transition-colors hover:bg-rust hover:text-cream ${
          qty ? "bg-blush" : "bg-transparent"
        }`}
      >
        {full ? "In your bag · view bag" : qty ? `In bag · ${qty} — add another` : "Add to bag"}
      </button>
    </div>
  );
}
