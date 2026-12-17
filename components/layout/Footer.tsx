import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/lib/products";
import logoCream from "@/public/images/brand/logo-cream.png";
import { CategoryLink } from "./CategoryLink";

const COLUMNS = [
  {
    title: "Help",
    links: [
      { href: "/#care", label: "Care guide" },
      { href: "/#care", label: "Shipping & returns" },
      { href: "/", label: "Contact" },
    ],
  },
  {
    title: "Follow",
    links: [
      { href: "/", label: "Instagram" },
      { href: "/", label: "Pinterest" },
      { href: "/", label: "WhatsApp" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-maroon text-mist">
      <div className="mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-10 px-gutter pt-[clamp(48px,6vw,80px)] pb-8">
        <div className="col-span-2 flex min-w-0 flex-col gap-[18px]">
          <Image src={logoCream} alt="Euphora" className="block h-auto w-[min(280px,100%)]" sizes="280px" />
          <p className="m-0 max-w-[26em] text-[15px] leading-relaxed">
            Anti‑tarnish, waterproof jewellery for the days you don&apos;t want to think about it.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-[15px]">
          <div className="mb-1 text-xs uppercase tracking-[.2em] text-peach">Shop</div>
          {CATEGORIES.slice(1).map((c) => (
            <CategoryLink key={c} category={c} className="text-mist hover:text-white" />
          ))}
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title} className="flex flex-col gap-3 text-[15px]">
            <div className="mb-1 text-xs uppercase tracking-[.2em] text-peach">{col.title}</div>
            {col.links.map((l) => (
              <Link key={l.label} href={l.href} className="text-mist hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-site flex-wrap justify-between gap-3 border-t border-sand/18 px-gutter pt-5 pb-7 text-[13px] text-dusk">
        <span>© 2026 Euphora Jewellery</span>
        <span>Made for everyday</span>
      </div>
    </footer>
  );
}
