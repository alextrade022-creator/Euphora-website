import type { CartSummary } from "./cart";
import { formatINR } from "./site";

export type CheckoutForm = {
  name: string;
  phone: string;
  email: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pin: string;
};

export type PaymentMethod = "COD" | "UPI";

export const EMPTY_FORM: CheckoutForm = {
  name: "",
  phone: "",
  email: "",
  line1: "",
  line2: "",
  city: "",
  state: "Kerala",
  pin: "",
};

export const FIELDS: {
  key: keyof CheckoutForm;
  label: string;
  placeholder: string;
  wide?: boolean;
  required?: boolean;
  type?: "text" | "tel" | "email";
  numeric?: boolean;
  max: number;
}[] = [
  { key: "name", label: "Full name", placeholder: "Your name", wide: true, required: true, max: 60 },
  { key: "phone", label: "WhatsApp number", placeholder: "10‑digit mobile", required: true, type: "tel", numeric: true, max: 10 },
  { key: "email", label: "Email", placeholder: "Optional", type: "email", max: 80 },
  { key: "line1", label: "House / flat, street", placeholder: "House no., building, street", wide: true, required: true, max: 120 },
  { key: "line2", label: "Area / landmark", placeholder: "Optional", wide: true, max: 120 },
  { key: "city", label: "City / town", placeholder: "City", required: true, max: 40 },
  { key: "pin", label: "Pincode", placeholder: "6 digits", required: true, numeric: true, max: 6 },
  { key: "state", label: "State", placeholder: "State", wide: true, required: true, max: 40 },
];

export const PAYMENT_OPTIONS: { key: PaymentMethod; label: string; sub: string }[] = [
  { key: "COD", label: "Cash on delivery", sub: "Pay when it arrives" },
  { key: "UPI", label: "UPI / prepaid", sub: "We send a UPI link on WhatsApp" },
];

export function validate(form: CheckoutForm) {
  const errors: Partial<Record<keyof CheckoutForm, string>> = {};
  for (const f of FIELDS) {
    if (f.required && !form[f.key].trim()) errors[f.key] = "Required";
  }
  if (form.phone && !/^[6-9]\d{9}$/.test(form.phone)) errors.phone = "Enter a valid 10‑digit number";
  if (form.pin && !/^\d{6}$/.test(form.pin)) errors.pin = "Enter a valid 6‑digit pincode";
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid email";
  return errors;
}

export function orderMessage({
  orderId,
  summary,
  form,
  pay,
  note,
}: {
  orderId: string;
  summary: CartSummary;
  form: CheckoutForm;
  pay: PaymentMethod;
  note: string;
}) {
  const { lines, subtotal, shipping, total } = summary;
  return [
    "*New order — Euphora*",
    "Order ID: " + orderId,
    "",
    "*Items*",
    ...lines.map((l, i) => `${i + 1}. ${l.name} (${l.code}) × ${l.qty} — ${formatINR(l.total)}`),
    "",
    "Subtotal: " + formatINR(subtotal),
    "Shipping: " + (shipping ? formatINR(shipping) : "Free"),
    "*Total: " + formatINR(total) + "*",
    "Payment: " + (pay === "COD" ? "Cash on delivery" : "UPI / prepaid"),
    "",
    "*Customer*",
    "Name: " + form.name,
    "WhatsApp: +91 " + form.phone,
    ...(form.email ? ["Email: " + form.email] : []),
    "",
    "*Delivery address*",
    form.line1,
    ...(form.line2 ? [form.line2] : []),
    `${form.city}, ${form.state} – ${form.pin}`,
    ...(note.trim() ? ["", "Note: " + note.trim()] : []),
  ].join("\n");
}
