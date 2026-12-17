"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import { Sparkle, WhatsAppIcon } from "@/components/ui/icons";
import {
  EMPTY_FORM,
  FIELDS,
  PAYMENT_OPTIONS,
  orderMessage,
  validate,
  type CheckoutForm,
  type PaymentMethod,
} from "@/lib/checkout";
import { productImage } from "@/lib/products";
import { FREE_SHIPPING_AT, formatINR, whatsappLink } from "@/lib/site";

const inputClass =
  "w-full rounded-lg border bg-white px-4 py-[13px] text-[15px] text-maroon outline-none focus:border-rust";
const labelText = "text-[13px] font-medium tracking-[.04em] text-maroon";

export function CartDrawer() {
  const store = useStore();
  const { drawerOpen, step, closeCart, summary } = store;
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM);
  const [pay, setPay] = useState<PaymentMethod>("COD");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeCart]);

  const title =
    step === "details" ? "Delivery details" : step === "sent" ? "Order ready" : `Your bag (${summary.count})`;
  const waUrl = whatsappLink(orderMessage({ orderId: store.orderId, summary, form, pay, note }));

  return (
    <>
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`fixed inset-0 z-60 bg-[rgba(32,4,2,.45)] transition-opacity duration-300 ${
          drawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label="Your bag"
        inert={!drawerOpen}
        className={`fixed inset-y-0 right-0 z-61 flex w-[min(460px,100%)] flex-col bg-cream shadow-[-20px_0_60px_rgba(52,4,4,.18)] transition-transform duration-[380ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
          drawerOpen ? "translate-x-0" : "translate-x-[calc(100%+120px)]"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-5">
          <div className="flex items-center gap-3">
            {step === "details" && (
              <button
                type="button"
                onClick={store.backToCart}
                aria-label="Back"
                className="h-[34px] w-[34px] rounded-full border-0 bg-blush text-base text-maroon"
              >
                ←
              </button>
            )}
            <div className="font-display text-2xl text-maroon">{title}</div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close"
            className="border-0 bg-transparent px-1.5 py-1 text-[28px] leading-none text-maroon"
          >
            ×
          </button>
        </div>

        {step !== "sent" && <Steps step={step} />}

        {step === "cart" && <BagStep />}

        {step === "details" && (
          <DetailsStep
            form={form}
            setForm={setForm}
            pay={pay}
            setPay={setPay}
            note={note}
            setNote={setNote}
            tried={tried}
            waUrl={waUrl}
            onPlace={(e) => {
              if (Object.keys(validate(form)).length || !summary.count) {
                e.preventDefault();
                setTried(true);
                store.toast("Please fill in the required details");
                return;
              }
              setTried(false);
              store.markSent();
            }}
          />
        )}

        {step === "sent" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-[30px] text-white">✓</div>
            <div className="font-display text-[28px] text-maroon">Almost there!</div>
            <div className="max-w-[22em] text-[15px] leading-relaxed text-cocoa">
              Order <strong>{store.orderId}</strong> is ready in WhatsApp. Send the message and we&apos;ll confirm
              availability and payment within a few hours.
            </div>
            <a href={waUrl} target="_blank" rel="noopener" className="text-sm text-whatsapp underline">
              WhatsApp didn&apos;t open? Tap here
            </a>
            <button
              type="button"
              onClick={() => {
                setNote("");
                store.finishOrder();
              }}
              className="mt-2 rounded-full border-0 bg-rust px-7 py-3.5 text-[15px] font-medium tracking-[.06em] text-cream"
            >
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

function Steps({ step }: { step: "cart" | "details" }) {
  const onDetails = step === "details";
  return (
    <div className="flex gap-2 px-6 pt-3.5 text-xs uppercase tracking-[.14em]">
      <span className="flex-1 border-b-2 border-rust pb-2.5 text-rust">1 · Bag</span>
      <span className={`flex-1 border-b-2 pb-2.5 ${onDetails ? "border-rust text-rust" : "border-line text-hint"}`}>
        2 · Details
      </span>
      <span className="flex-1 border-b-2 border-line pb-2.5 text-hint">3 · WhatsApp</span>
    </div>
  );
}

function BagStep() {
  const { summary, setQty, closeCart, startCheckout } = useStore();
  const router = useRouter();
  const { lines, subtotal, saved, shipping, total } = summary;

  if (!summary.count) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-[18px] p-10 text-center">
        <Sparkle size={34} className="fill-petal" />
        <div className="font-display text-2xl text-maroon">Your bag is empty</div>
        <div className="text-[15px] text-taupe">Pieces you add will wait for you here.</div>
        <button
          type="button"
          onClick={() => {
            closeCart();
            router.push("/#shop");
          }}
          className="rounded-full border-0 bg-rust px-7 py-3.5 text-[15px] font-medium tracking-[.06em] text-cream"
        >
          Continue shopping
        </button>
      </div>
    );
  }

  const shipPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_AT) * 100));

  return (
    <>
      <div className="flex flex-col gap-2.5 border-b border-line bg-sand px-6 py-4">
        <div className="text-sm text-cocoa">
          {subtotal >= FREE_SHIPPING_AT
            ? "You’ve unlocked free shipping ✦"
            : `Add ${formatINR(FREE_SHIPPING_AT - subtotal)} more for free shipping`}
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full w-(--pct) rounded-full bg-rust transition-[width] duration-400"
            style={{ "--pct": `${shipPct}%` } as React.CSSProperties}
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto px-6 py-2">
        {lines.map((ln) => (
          <div key={ln.id} className="grid grid-cols-[76px_1fr_auto] items-start gap-4 border-b border-line py-[18px]">
            <Image
              src={productImage(ln.id)}
              alt={ln.name}
              width={76}
              height={92}
              sizes="76px"
              className="block h-[92px] w-[76px] rounded bg-blush object-cover"
            />
            <div className="flex min-w-0 flex-col gap-1.5">
              <div className="font-display text-lg text-maroon">{ln.name}</div>
              <div className="text-[13px] text-taupe">
                {ln.code} · {formatINR(ln.price)}{ln.stock > 1 ? " each" : ""}
              </div>
              <div className="mt-1.5 flex items-center gap-3.5">
                {ln.stock > 1 && (
                  <QtyStepper
                    qty={ln.qty}
                    onDec={() => setQty(ln.id, ln.qty - 1)}
                    onInc={() => setQty(ln.id, ln.qty + 1)}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setQty(ln.id, 0)}
                  className="border-0 bg-transparent p-0 text-[13px] text-rust underline"
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="flex flex-col items-end gap-[3px] whitespace-nowrap">
              <div className="text-base font-semibold text-maroon">{formatINR(ln.total)}</div>
              <div className="text-xs text-mute line-through">{formatINR(ln.mrpTotal)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 border-t border-line bg-cream px-6 pt-5 pb-6">
        <Row label="Subtotal" value={formatINR(subtotal)} />
        <Row label="You save" value={<span className="font-semibold text-flame">−{formatINR(saved)}</span>} />
        <Row label="Shipping" value={shipping ? formatINR(shipping) : "Free"} />
        <div className="mt-1 flex justify-between border-t border-dashed border-stone pt-2 font-display text-[22px] text-maroon">
          <span>Total</span>
          <span>{formatINR(total)}</span>
        </div>
        <button
          type="button"
          onClick={startCheckout}
          className="mt-2 rounded-full border-0 bg-maroon p-[17px] text-base font-medium tracking-[.06em] text-cream hover:bg-rust"
        >
          Checkout · {formatINR(total)}
        </button>
        <div className="text-center text-xs text-mute">No online payment needed — confirm your order on WhatsApp.</div>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between text-[15px] text-cocoa">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function QtyStepper({ qty, onDec, onInc }: { qty: number; onDec: () => void; onInc: () => void }) {
  return (
    <div className="flex items-center rounded-full border border-stone">
      <button type="button" onClick={onDec} aria-label="Decrease" className="h-8 w-8 border-0 bg-transparent text-base text-maroon">
        −
      </button>
      <span className="min-w-[22px] text-center text-sm font-semibold text-maroon">{qty}</span>
      <button type="button" onClick={onInc} aria-label="Increase" className="h-8 w-8 border-0 bg-transparent text-base text-maroon">
        +
      </button>
    </div>
  );
}

function DetailsStep({
  form,
  setForm,
  pay,
  setPay,
  note,
  setNote,
  tried,
  waUrl,
  onPlace,
}: {
  form: CheckoutForm;
  setForm: React.Dispatch<React.SetStateAction<CheckoutForm>>;
  pay: PaymentMethod;
  setPay: (p: PaymentMethod) => void;
  note: string;
  setNote: (n: string) => void;
  tried: boolean;
  waUrl: string;
  onPlace: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { summary } = useStore();
  const errors = tried ? validate(form) : {};

  return (
    <form onSubmit={(e) => e.preventDefault()} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-[22px] overflow-auto px-6 py-5">
        <div className="text-sm leading-normal text-cocoa">
          Enter your delivery details. Fields marked <span className="text-flame">*</span> are required.
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-4">
          {FIELDS.map((f) => {
            const err = errors[f.key];
            return (
              <label key={f.key} className={`flex flex-col gap-1.5 ${f.wide ? "col-span-2" : "col-span-1"}`}>
                <span className={labelText}>
                  {f.label}
                  {f.required && <span className="text-flame"> *</span>}
                </span>
                <input
                  type={f.type ?? "text"}
                  inputMode={f.numeric ? "numeric" : f.type === "email" ? "email" : "text"}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  maxLength={f.max}
                  autoComplete={AUTOCOMPLETE[f.key]}
                  onChange={(e) => {
                    const v = f.numeric ? e.target.value.replace(/\D/g, "") : e.target.value;
                    setForm((prev) => ({ ...prev, [f.key]: v }));
                  }}
                  className={`${inputClass} ${err ? "border-alert" : "border-stone"}`}
                />
                {err && <span className="text-xs text-alert">{err}</span>}
              </label>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5">
          <span className={labelText}>
            Payment preference<span className="text-flame">*</span>
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            {PAYMENT_OPTIONS.map((po) => {
              const on = pay === po.key;
              return (
                <button
                  key={po.key}
                  type="button"
                  onClick={() => setPay(po.key)}
                  aria-pressed={on}
                  className={`flex flex-col gap-1 rounded-lg border-[1.5px] p-3.5 text-left ${
                    on ? "border-rust bg-sand" : "border-stone bg-white"
                  }`}
                >
                  <span className="text-[15px] font-semibold text-maroon">{po.label}</span>
                  <span className="text-xs text-taupe">{po.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className={labelText}>Order note (optional)</span>
          <textarea
            rows={2}
            placeholder="Gift wrap, delivery timing…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className={`${inputClass} resize-y border-stone`}
          />
        </label>

        <div className="flex flex-col gap-2 rounded-lg border border-line bg-sand p-4">
          <div className="text-xs uppercase tracking-[.16em] text-rust">Order summary</div>
          {summary.lines.map((ln) => (
            <div key={ln.id} className="flex justify-between gap-3 text-sm text-cocoa">
              <span>
                {ln.name} × {ln.qty}
              </span>
              <span>{formatINR(ln.total)}</span>
            </div>
          ))}
          <div className="flex justify-between text-sm text-cocoa">
            <span>Shipping</span>
            <span>{summary.shipping ? formatINR(summary.shipping) : "Free"}</span>
          </div>
          <div className="flex justify-between border-t border-dashed border-stone pt-1.5 text-base font-semibold text-maroon">
            <span>Total</span>
            <span>{formatINR(summary.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-line px-6 pt-[18px] pb-6">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener"
          onClick={onPlace}
          className="flex items-center justify-center gap-2.5 rounded-full bg-whatsapp p-[17px] text-base font-semibold tracking-[.04em] text-white hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon size={20} />
          Buy on WhatsApp · {formatINR(summary.total)}
        </a>
        <div className="text-center text-xs text-mute">
          Opens WhatsApp with your order and address pre‑filled. Just hit send.
        </div>
      </div>
    </form>
  );
}

const AUTOCOMPLETE: Record<keyof CheckoutForm, string> = {
  name: "name",
  phone: "tel-national",
  email: "email",
  line1: "address-line1",
  line2: "address-line2",
  city: "address-level2",
  state: "address-level1",
  pin: "postal-code",
};
