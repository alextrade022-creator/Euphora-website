"use client";

import Link from "next/link";
import { useStore } from "@/components/store/StoreProvider";
import type { Category } from "@/lib/products";

/** Link to the shop grid with one category already selected. */
export function CategoryLink({ category, className }: { category: Category; className?: string }) {
  const { setCategory } = useStore();
  return (
    <Link href="/#shop" onClick={() => setCategory(category)} className={className}>
      {category}
    </Link>
  );
}
