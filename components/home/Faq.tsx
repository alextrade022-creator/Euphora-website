"use client";

import { useState } from "react";
import { Eyebrow, SectionTitle } from "@/components/ui/Heading";
import { FAQS } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="care" className="mx-auto w-full max-w-[960px] scroll-mt-20 px-gutter py-[clamp(56px,8vw,112px)]">
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <Eyebrow>Care &amp; questions</Eyebrow>
        <SectionTitle>Good to know</SectionTitle>
      </div>
      <div className="flex flex-col">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-t border-line-soft">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 border-0 bg-transparent py-6 text-left font-display text-[clamp(19px,2vw,23px)] text-maroon"
              >
                {f.q}
                <span className="flex-none font-sans text-2xl text-rust">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && <p className="m-0 mb-6 max-w-[46em] text-[17px] leading-[1.65] text-cocoa">{f.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
