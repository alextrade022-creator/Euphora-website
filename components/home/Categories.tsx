"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/store/StoreProvider";
import { SectionHeader } from "@/components/ui/Heading";
import { COLLECTIONS } from "@/lib/content";
import { productImage } from "@/lib/products";

export function Categories() {
  const { setCategory } = useStore();

  return (
    <section className="mx-auto max-w-site px-gutter py-[clamp(56px,8vw,112px)]">
      <SectionHeader eyebrow="Shop by category" title="Find your everyday" className="mb-9" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-5">
        {COLLECTIONS.map((co) => (
          <Link
            key={co.label}
            href="/#shop"
            onClick={() => setCategory(co.label)}
            className="relative block aspect-[3/4] overflow-hidden rounded bg-line"
          >
            <Image
              src={productImage(co.img)}
              alt={co.label}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 300px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-b from-maroon/0 to-maroon/75 p-5">
              <span className="font-display text-[28px] text-cream">{co.label}</span>
              <span className="text-[13px] tracking-[.12em] text-sand">SHOP →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
