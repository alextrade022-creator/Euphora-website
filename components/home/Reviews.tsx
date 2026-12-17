"use client";

import { useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import { SectionHeader } from "@/components/ui/Heading";
import { Sparkle } from "@/components/ui/icons";
import { createPersistedStore, usePersisted } from "@/lib/persisted";

type Review = {
  id: string;
  name: string;
  piece: string;
  text: string;
  rating: number;
  photo: string;
  date: number;
};

/*
 * Reviews are kept in the visitor's own browser (localStorage), exactly as in
 * the original design. To share reviews between visitors you'll need a
 * backend (e.g. a Vercel Function + database) — see README.
 */
const reviewStore = createPersistedStore<Review[]>(
  "euphora-reviews",
  [],
  (v): v is Review[] => Array.isArray(v),
);

const EMPTY = { name: "", piece: "", text: "", rating: 5, photo: "" };

const inputClass =
  "w-full rounded-lg border border-stone bg-white px-4 py-[13px] text-[15px] text-maroon outline-none focus:border-rust";
const labelText = "text-[13px] font-medium tracking-[.04em] text-maroon";

export function Reviews() {
  const reviews = usePersisted(reviewStore);
  const { toast } = useStore();
  const [rv, setRv] = useState(EMPTY);
  const [tried, setTried] = useState(false);

  const n = reviews.length;
  const avg = n ? reviews.reduce((a, r) => a + r.rating, 0) / n : 0;
  const missing = !rv.name.trim() || !rv.text.trim();
  const patch = (p: Partial<typeof EMPTY>) => setRv((prev) => ({ ...prev, ...p }));

  return (
    <section id="reviews" className="mx-auto w-full max-w-site scroll-mt-20 px-gutter pt-[clamp(56px,8vw,112px)]">
      <SectionHeader eyebrow="Client reviews" title="Worn and loved" className="mb-9">
        <div className="text-base text-cocoa">
          {n ? `${avg.toFixed(1)} out of 5 · ${n} review${n > 1 ? "s" : ""}` : "No reviews yet — be the first."}
        </div>
      </SectionHeader>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-[clamp(28px,4vw,56px)]">
        <div className="flex flex-col gap-4">
          {!n && (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-stone px-6 py-10 text-center">
              <Sparkle size={28} className="fill-petal" />
              <div className="font-display text-[22px] text-maroon">No reviews yet</div>
              <div className="text-[15px] text-taupe">Wearing Euphora? Share how it&apos;s holding up.</div>
            </div>
          )}
          {reviews.map((r) => (
            <div key={r.id} className="flex flex-col gap-3 rounded-lg border border-line bg-white p-[22px]">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span aria-label={`Rated ${r.rating} out of 5`} className="text-lg tracking-[.1em] text-alert">
                  {"★".repeat(r.rating) + "☆".repeat(5 - r.rating)}
                </span>
                <span className="text-[13px] text-taupe">
                  {new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
              </div>
              <p className="m-0 whitespace-pre-line text-base leading-relaxed text-maroon">{r.text}</p>
              {r.photo && (
                // User-uploaded data URL: next/image optimisation doesn't apply.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.photo} alt={`Photo from ${r.name}`} className="block h-[120px] w-[120px] rounded object-cover" />
              )}
              <div className="text-sm font-medium text-cocoa">
                {r.name}
                {r.piece && ` · ${r.piece}`}
              </div>
            </div>
          ))}
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (missing) {
              setTried(true);
              return;
            }
            const review: Review = {
              id: "r" + Date.now(),
              name: rv.name.trim(),
              piece: rv.piece.trim(),
              text: rv.text.trim(),
              rating: rv.rating,
              photo: rv.photo,
              date: Date.now(),
            };
            reviewStore.set((prev) => [review, ...prev]);
            setRv(EMPTY);
            setTried(false);
            toast("Thank you — your review is posted");
          }}
          className="flex flex-col gap-[18px] rounded-lg border border-line bg-sand p-[clamp(22px,3vw,32px)]"
        >
          <div className="font-display text-[26px] text-maroon">Write a review</div>

          <div className="flex flex-col gap-1.5">
            <span className={labelText}>Your rating</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => patch({ rating: k })}
                  aria-label={`Rate ${k} out of 5`}
                  aria-pressed={k === rv.rating}
                  className="border-0 bg-transparent px-1 py-0.5 text-[28px] leading-none text-alert"
                >
                  {k <= rv.rating ? "★" : "☆"}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className={labelText}>
              Name<span className="text-flame"> *</span>
            </span>
            <input type="text" placeholder="Your name" maxLength={60} value={rv.name} onChange={(e) => patch({ name: e.target.value })} className={inputClass} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className={labelText}>Piece you bought (optional)</span>
            <input type="text" placeholder="e.g. Soleil Pendant" maxLength={60} value={rv.piece} onChange={(e) => patch({ piece: e.target.value })} className={inputClass} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className={labelText}>
              Your review<span className="text-flame"> *</span>
            </span>
            <textarea rows={4} placeholder="How has it held up?" maxLength={600} value={rv.text} onChange={(e) => patch({ text: e.target.value })} className={`${inputClass} resize-y`} />
          </label>

          <div className="flex flex-wrap items-center gap-3.5">
            {rv.photo ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={rv.photo} alt="Your photo" className="block h-16 w-16 rounded object-cover" />
                <button type="button" onClick={() => patch({ photo: "" })} className="border-0 bg-transparent p-0 text-[13px] text-rust underline">
                  Remove photo
                </button>
              </>
            ) : (
              <label className="relative cursor-pointer rounded-full border border-rust px-5 py-[11px] text-sm font-medium tracking-[.04em] text-rust">
                Add a photo (optional)
                <input
                  type="file"
                  accept="image/*"
                  className="absolute top-0 left-0 h-px w-px opacity-0"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    if (!file) return;
                    if (file.size > 3 * 1024 * 1024) {
                      toast("Please choose a photo under 3 MB");
                      return;
                    }
                    const reader = new FileReader();
                    reader.onload = () => patch({ photo: String(reader.result) });
                    reader.readAsDataURL(file);
                  }}
                />
              </label>
            )}
          </div>

          {tried && missing && (
            <span className="text-[13px] text-alert">Please add your name and a few words about your piece.</span>
          )}

          <button
            type="submit"
            className="rounded-full border-0 bg-maroon px-7 py-4 text-[15px] font-medium tracking-[.06em] text-cream hover:bg-rust"
          >
            Post review
          </button>
        </form>
      </div>
    </section>
  );
}
