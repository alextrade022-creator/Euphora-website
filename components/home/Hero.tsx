import Image from "next/image";
import Link from "next/link";
import { Sparkle } from "@/components/ui/icons";
import { HERO_VARIANT } from "@/lib/site";
import billboard from "@/public/images/lifestyle/hero-billboard.jpg";
import tote from "@/public/images/lifestyle/tote-bag.jpg";

const pill =
  "whitespace-nowrap rounded-full px-[30px] py-4 text-[15px] font-medium tracking-[.06em] transition-colors";

export function Hero() {
  return HERO_VARIANT === "poster" ? <PosterHero /> : <SplitHero />;
}

function SplitHero() {
  return (
    <section className="mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-[clamp(32px,5vw,72px)] px-gutter py-[clamp(40px,6vw,88px)]">
      <div className="flex flex-col gap-7">
        <div className="flex items-center gap-2.5 text-[13px] uppercase tracking-[.22em] text-rust">
          <Sparkle />
          Anti‑tarnish fine jewellery
        </div>
        <h1 className="m-0 font-display text-[clamp(44px,6.4vw,92px)] leading-none font-normal tracking-[-.01em] text-balance text-maroon">
          Gold that stays gold.
        </h1>
        <p className="m-0 max-w-[30em] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-pretty text-cocoa">
          Shower in it. Sweat in it. Sleep in it. Euphora pieces are sealed against water, perfume and time — so the
          shine you buy is the shine you keep.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Link href="/#shop" className={`${pill} bg-rust text-cream hover:bg-maroon`}>
            Shop bestsellers
          </Link>
          <Link href="/#promise" className={`${pill} border border-rust text-rust hover:bg-blush`}>
            How it stays bright
          </Link>
        </div>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded">
        <Image
          src={billboard}
          alt="Euphora billboard"
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(max-width: 900px) 100vw, 600px"
          className="object-cover"
        />
      </div>
    </section>
  );
}

function PosterHero() {
  return (
    <section className="relative flex min-h-[min(88vh,820px)] items-end overflow-hidden bg-maroon">
      <Image
        src={tote}
        alt="Euphora tote"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-85"
      />
      <div className="absolute inset-0 bg-linear-to-b from-maroon/0 from-35% to-maroon/88" />
      <div className="relative mx-auto flex w-full max-w-site flex-wrap items-end justify-between gap-8 px-gutter py-[clamp(32px,5vw,72px)]">
        <h1 className="m-0 max-w-[9em] font-display text-[clamp(48px,8vw,120px)] leading-[.95] font-normal text-cream">
          Gold that stays gold.
        </h1>
        <div className="flex max-w-[360px] flex-col gap-5">
          <p className="m-0 text-lg leading-relaxed text-sand">
            Waterproof, sweat‑proof, anti‑tarnish jewellery — made for everyday.
          </p>
          <Link href="/#shop" className={`${pill} self-start bg-sand text-maroon hover:bg-white`}>
            Shop bestsellers
          </Link>
        </div>
      </div>
    </section>
  );
}
