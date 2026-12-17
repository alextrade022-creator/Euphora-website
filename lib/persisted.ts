"use client";

import { useSyncExternalStore } from "react";

type Updater<T> = T | ((prev: T) => T);

/**
 * A tiny localStorage-backed store. Pages are prerendered on Vercel, so the
 * server (and the first client render) always sees `fallback`; the saved
 * value appears right after hydration without a mismatch warning.
 */
export function createPersistedStore<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
) {
  let value = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
      if (isValid(parsed)) value = parsed;
    } catch {
      /* ignore corrupt or unavailable storage */
    }
  };

  const emit = () => listeners.forEach((l) => l());

  const onStorage = (e: StorageEvent) => {
    if (e.key !== key) return;
    loaded = false;
    value = fallback;
    load();
    emit();
  };

  return {
    get() {
      load();
      return value;
    },
    getServer() {
      return fallback;
    },
    subscribe(listener: () => void) {
      if (listeners.size === 0) window.addEventListener("storage", onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },
    set(next: Updater<T>) {
      load();
      value = typeof next === "function" ? (next as (prev: T) => T)(value) : next;
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        /* storage full or blocked: keep the in-memory value */
      }
      emit();
    },
  };
}

export type PersistedStore<T> = ReturnType<typeof createPersistedStore<T>>;

export function usePersisted<T>(store: PersistedStore<T>) {
  return useSyncExternalStore(store.subscribe, store.get, store.getServer);
}
