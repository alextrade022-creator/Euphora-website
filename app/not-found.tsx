import Link from "next/link";
import { Sparkle } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-site flex-col items-center gap-5 px-gutter py-[clamp(80px,12vw,160px)] text-center">
      <Sparkle size={34} className="fill-petal" />
      <h1 className="m-0 font-display text-h2 font-normal text-maroon">This piece has wandered off.</h1>
      <p className="m-0 max-w-[30em] text-lg text-cocoa">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        href="/#shop"
        className="rounded-full bg-rust px-[30px] py-4 text-[15px] font-medium tracking-[.06em] text-cream hover:bg-maroon"
      >
        Shop bestsellers
      </Link>
    </section>
  );
}
