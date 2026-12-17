"use client";

import { useStore } from "@/components/store/StoreProvider";

export function Toast() {
  const { toastState } = useStore();
  if (!toastState.key) return null;
  return (
    <div
      key={toastState.key}
      role="status"
      className="pointer-events-none fixed bottom-7 left-1/2 z-70 animate-toast whitespace-nowrap rounded-full bg-maroon px-6 py-3.5 text-[15px] tracking-[.03em] text-cream shadow-[0_10px_30px_rgba(52,4,4,.25)]"
    >
      {toastState.message}
    </div>
  );
}
