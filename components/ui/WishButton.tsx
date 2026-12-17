"use client";

import { useStore } from "@/components/store/StoreProvider";
import { Sparkle } from "./icons";

/** Sparkle-shaped wishlist toggle shown on product images. */
export function WishButton({
  productId,
  className = "absolute right-2.5 top-2.5 h-9 w-9 border-0 bg-cream",
  size = 16,
}: {
  productId: string;
  className?: string;
  size?: number;
}) {
  const { wish, toggleWish } = useStore();
  const on = !!wish[productId];
  return (
    <button
      type="button"
      onClick={() => toggleWish(productId)}
      aria-label={on ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={on}
      className={`flex items-center justify-center rounded-full ${className}`}
    >
      <Sparkle size={size} className={`stroke-rust stroke-[1.4] ${on ? "fill-rust" : "fill-none"}`} />
    </button>
  );
}
