import Image from "next/image";
import Link from "next/link";
import { Eyebrow, SectionHeader } from "@/components/ui/Heading";
import { PlayIcon, Sparkle } from "@/components/ui/icons";
import { EVERYDAY_TEST, LAYERS, PERKS, REELS } from "@/lib/content";
import careCard from "@/public/images/lifestyle/care-card.jpg";
import tote from "@/public/images/lifestyle/tote-bag.jpg";

/* Static, server-rendered home sections (no client JavaScript). */

export function Perks() {
  return (
    <section className="border-y border-line bg-sand">
      <div className="mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-8 gap-y-4 px-gutter py-[22px]">
        {PERKS.map((perk) => (
          <div key={perk} className="flex items-center gap-3 text-[15px] tracking-[.04em] text-maroon">
            <Sparkle size={12} className="fill-flame" />
            {perk}
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhyEuphora() {
  return (
    <section id="promise" className="scroll-mt-20 bg-maroon text-sand">
      <div className="mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[clamp(40px,6vw,96px)] px-gutter py-[clamp(64px,9vw,128px)]">
        <div className="flex flex-col gap-6">
          <Eyebrow className="text-peach">The everyday test</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(36px,4.6vw,64px)] leading-[1.05] font-normal text-balance">
            Three layers between you and tarnish.
          </h2>
          <p className="m-0 max-w-[28em] text-lg leading-[1.65] text-mist">
            Plated jewellery fades because the gold is thin and the base metal reacts. We start with a metal that
            doesn&apos;t react, then bond the gold to it at a molecular level.
          </p>
        </div>
        <div className="flex flex-col">
          {LAYERS.map((l) => (
            <div key={l.n} className="grid grid-cols-[56px_1fr] gap-5 border-t border-sand/22 py-7">
              <div className="font-display text-[28px] text-flame">{l.n}</div>
              <div className="flex flex-col gap-2">
                <div className="font-display text-[26px]">{l.title}</div>
                <div className="text-base leading-relaxed text-mist">{l.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-sand/22">
        <div className="mx-auto flex max-w-site flex-wrap justify-between gap-x-10 gap-y-3 px-gutter py-7 font-display text-[clamp(20px,2.2vw,30px)]">
          {EVERYDAY_TEST.map((t) => (
            <span key={t}>{t}</span>
          ))}
          <span className="text-peach">Still shining.</span>
        </div>
      </div>
    </section>
  );
}

export function Social() {
  return (
    <section id="social" className="mx-auto max-w-site scroll-mt-20 px-gutter pb-[clamp(56px,8vw,112px)]">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
        <SectionHeader eyebrow="Seen on social" title="Worn in real life" />
        <Link
          href="/"
          className="whitespace-nowrap rounded-full border border-rust px-6 py-3 text-sm font-medium tracking-[.06em] text-rust hover:bg-blush"
        >
          Follow on Instagram
        </Link>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-5">
        {REELS.map((reel) => (
          <div
            key={reel.label}
            className="relative aspect-[9/16] overflow-hidden rounded border border-dashed border-stone bg-blush"
          >
            {reel.src ? (
              <video
                src={reel.src}
                poster={reel.poster}
                controls
                playsInline
                loop
                preload="none"
                className="block h-full w-full bg-maroon object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center">
                <PlayIcon />
                <span className="font-display text-xl text-maroon">{reel.label}</span>
                <span className="text-[13px] text-taupe">Coming soon</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" className="scroll-mt-20 bg-sand">
      <div className="mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] items-center gap-[clamp(32px,5vw,80px)] px-gutter py-[clamp(56px,8vw,112px)]">
        <div className="grid grid-cols-[1.25fr_1fr] items-end gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded">
            <Image src={careCard} alt="Euphora card on leather" fill placeholder="blur" sizes="(max-width: 900px) 55vw, 340px" className="object-cover" />
          </div>
          <div className="relative mb-12 aspect-[3/4] overflow-hidden rounded">
            <Image src={tote} alt="Euphora tote bag" fill placeholder="blur" sizes="(max-width: 900px) 45vw, 270px" className="object-cover" />
          </div>
        </div>
        <div className="flex flex-col gap-[22px]">
          <Eyebrow>Our story</Eyebrow>
          <h2 className="m-0 font-display text-h2 font-normal text-balance text-maroon">
            Made for everyday, not for the jewellery box.
          </h2>
          <p className="m-0 max-w-[30em] text-lg leading-[1.65] text-cocoa">
            Euphora began with a simple frustration — beautiful pieces that turned green by the second week. So we
            built a line you never have to take off: designed to layer, priced to collect, and finished to last.
          </p>
          <p className="m-0 max-w-[30em] text-lg leading-[1.65] text-cocoa">
            Every piece ships in a reusable cotton tote, with a card that tells you exactly how to care for it.
            (Spoiler: barely at all.)
          </p>
        </div>
      </div>
    </section>
  );
}
