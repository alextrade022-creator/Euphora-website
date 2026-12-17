import { FREE_SHIPPING_AT, SHIPPING_FEE } from "./site";
import { PRODUCTS, type Product } from "./products";

export type Cart = Record<string, number>;

export type CartLine = Product & { qty: number; total: number; mrpTotal: number };

export function isCart(value: unknown): value is Cart {
  return (
    !!value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.values(value).every((q) => typeof q === "number" && q > 0)
  );
}

export function summarizeCart(cart: Cart) {
  // Capped at stock, so a bag saved before stock changed can't over-order.
  const lines: CartLine[] = PRODUCTS.filter((p) => cart[p.id] && p.stock > 0).map((p) => {
    const qty = Math.min(cart[p.id], p.stock);
    return { ...p, qty, total: p.price * qty, mrpTotal: p.mrp * qty };
  });
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const saved = lines.reduce((a, l) => a + l.mrpTotal - l.total, 0);
  const shipping = subtotal >= FREE_SHIPPING_AT || subtotal === 0 ? 0 : SHIPPING_FEE;
  return { lines, count, subtotal, saved, shipping, total: subtotal + shipping };
}

export type CartSummary = ReturnType<typeof summarizeCart>;

export function newOrderId() {
  return "EU" + String(Date.now()).slice(-6);
}
