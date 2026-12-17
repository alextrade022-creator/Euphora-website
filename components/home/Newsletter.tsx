"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section className="px-gutter pb-[clamp(56px,8vw,112px)]">
      <div className="mx-auto grid max-w-[1184px] grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-center gap-8 rounded bg-rust p-[clamp(36px,5vw,64px)] text-cream">
        <div className="flex flex-col gap-3">
          <h2 className="m-0 font-display text-[clamp(30px,3.4vw,46px)] leading-[1.1] font-normal">
            10% off your first piece.
          </h2>
          <p className="m-0 text-[17px] leading-relaxed text-rose">
            New drops, restocks and styling notes — once a fortnight, never more.
          </p>
        </div>

        {subscribed ? (
          <div className="font-display text-2xl">
            Welcome in. Your code{" "}
            <span className="rounded bg-cream px-2.5 py-0.5 font-sans font-semibold tracking-[.1em] text-rust">
              EVERYDAY10
            </span>{" "}
            is on its way.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
            className="flex flex-wrap gap-2.5"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              aria-label="Your email address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-[220px] flex-1 rounded-full border-0 bg-cream px-[22px] py-4 text-base text-maroon outline-none"
            />
            <button
              type="submit"
              className="rounded-full border-0 bg-maroon px-7 py-4 text-[15px] font-medium tracking-[.06em] text-cream hover:bg-maroon-deep"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
