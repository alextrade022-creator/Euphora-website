"use client";

import { useStore } from "@/components/store/StoreProvider";
import { SectionHeader } from "@/components/ui/Heading";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function Bestsellers() {
  const { category, setCategory } = useStore();
  const products = PRODUCTS.filter((p) => category === "All" || p.cat === category);

  return (
    <section id="shop" className="mx-auto max-w-site scroll-mt-20 px-gutter py-[clamp(56px,8vw,112px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeader eyebrow="The everyday edit" title="Bestsellers" />
        {/* Filters only make sense once there are two or more categories. */}
        {CATEGORIES.length > 2 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => {
              const on = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={on}
                  className={`rounded-full border px-[18px] py-2.5 text-sm font-medium tracking-[.04em] ${
                    on ? "border-maroon bg-maroon text-cream" : "border-stone bg-transparent text-maroon"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,250px),1fr))] gap-x-6 gap-y-10">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
