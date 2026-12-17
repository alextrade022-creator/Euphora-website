"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { createPersistedStore, usePersisted } from "@/lib/persisted";
import { isCart, newOrderId, summarizeCart, type Cart } from "@/lib/cart";
import { maxQty, type Category } from "@/lib/products";

export type CheckoutStep = "cart" | "details" | "sent";

const cartStore = createPersistedStore<Cart>("euphora-cart", {}, isCart);

type StoreValue = ReturnType<typeof useStoreState>;

const StoreContext = createContext<StoreValue | null>(null);

function useStoreState() {
  const cart = usePersisted(cartStore);
  const [wish, setWish] = useState<Record<string, boolean>>({});
  const [category, setCategory] = useState<Category>("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [step, setStep] = useState<CheckoutStep>("cart");
  const [orderId, setOrderId] = useState("");
  const [toastState, setToastState] = useState({ key: 0, message: "" });

  const toast = useCallback(
    (message: string) => setToastState((t) => ({ key: t.key + 1, message })),
    [],
  );

  const setQty = useCallback((id: string, qty: number) => {
    cartStore.set((prev) => {
      // Drop pieces that are no longer in the shop (from a bag saved earlier).
      const next = Object.fromEntries(Object.entries(prev).filter(([k]) => maxQty(k) > 0));
      const capped = Math.min(qty, maxQty(id));
      if (capped <= 0) delete next[id];
      else next[id] = capped;
      return next;
    });
  }, []);

  const addToCart = useCallback(
    (id: string, qty = 1) => setQty(id, (cartStore.get()[id] ?? 0) + qty),
    [setQty],
  );

  const toggleWish = useCallback(
    (id: string) => setWish((w) => ({ ...w, [id]: !w[id] })),
    [],
  );

  const summary = useMemo(() => summarizeCart(cart), [cart]);

  return {
    cart,
    summary,
    setQty,
    addToCart,
    wish,
    wishCount: Object.values(wish).filter(Boolean).length,
    toggleWish,
    category,
    setCategory,
    drawerOpen,
    step,
    orderId,
    toastState,
    toast,
    openCart: () => {
      setDrawerOpen(true);
      setStep((s) => (s === "sent" ? "cart" : s));
    },
    closeCart: () => setDrawerOpen(false),
    backToCart: () => setStep("cart"),
    startCheckout: () => {
      setStep("details");
      setOrderId((id) => id || newOrderId());
    },
    buyNow: (id: string, qty: number) => {
      addToCart(id, qty);
      setDrawerOpen(true);
      setStep("details");
      setOrderId(newOrderId());
    },
    markSent: () => setStep("sent"),
    finishOrder: () => {
      cartStore.set({});
      setStep("cart");
      setDrawerOpen(false);
      setOrderId("");
    },
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const value = useStoreState();
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
