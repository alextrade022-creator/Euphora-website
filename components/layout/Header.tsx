"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import { FREE_SHIPPING_AT, formatINR, SHOW_ANNOUNCEMENT } from "@/lib/site";
import logoRust from "@/public/images/brand/logo-rust.png";

const NAV = [
  { href: "/#shop", label: "Shop" },
  { href: "/#promise", label: "Why Euphora" },
  { href: "/#story", label: "Our Story" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#care", label: "Care" },
];

export function Header() {
  const { summary, wishCount, openCart } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {SHOW_ANNOUNCEMENT && (
        <div className="bg-maroon px-4 py-2.5 text-center text-[13px] tracking-[.08em] text-sand">
          Free shipping across India on orders of {formatINR(FREE_SHIPPING_AT)} and above
        </div>
      )}

      <header className="sticky top-0 z-20 border-b border-line bg-cream/92 backdrop-blur-[10px]">
        <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-gutter py-4">
          {/* Desktop links */}
          <nav className="hidden min-w-0 flex-1 gap-[clamp(12px,1.8vw,28px)] whitespace-nowrap text-sm tracking-[.06em] lg:flex">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="text-ink hover:text-rust">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <div className="flex flex-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="-ml-2 flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full hover:bg-blush"
            >
              <span className={`h-px w-5 bg-maroon transition-transform ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-maroon transition-transform ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </button>
          </div>

          <Link href="/" className="block flex-none" onClick={() => setMenuOpen(false)}>
            <Image
              src={logoRust}
              alt="Euphora — Made for everyday"
              width={184}
              height={46}
              className="block h-[38px] w-auto sm:h-[46px]"
              loading="eager"
            />
          </Link>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-[22px] whitespace-nowrap text-sm tracking-[.06em]">
            <span className="hidden cursor-pointer hover:text-rust md:inline">Search</span>
            <span className="hidden cursor-pointer hover:text-rust md:inline">Wishlist ({wishCount})</span>
            <button
              type="button"
              onClick={openCart}
              className="flex select-none items-center gap-2 rounded-full bg-maroon px-4 py-[9px] tracking-[.06em] text-sand"
            >
              Bag
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-flame text-xs font-semibold text-white">
                {summary.count}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <nav
          id="mobile-nav"
          hidden={!menuOpen}
          className="border-t border-line bg-cream px-gutter pb-4 lg:hidden"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-line py-3.5 font-display text-xl text-maroon last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 text-sm tracking-[.06em] text-taupe md:hidden">Wishlist ({wishCount})</div>
        </nav>
      </header>
    </>
  );
}
