"use client";
import { useSyncExternalStore } from "react";
import { seedProducts } from "../catalogue";
import { demoMode } from "../config";
import type { Context } from "../orders";
import type { CartLine, StoreData } from "../types";
import { persisted } from "./persisted";

// With demo mode off, nothing is seeded and nothing saved by an earlier demo is read.
export const shopStore = persisted<StoreData>(
  "nodda-demo-store-v2",
  { products: demoMode ? seedProducts : [], movements: [], orders: [] },
  demoMode,
);
export const cartStore = persisted<CartLine[]>("nodda-cart-v1", [], demoMode);
export const codeStore = persisted<string>("nodda-code-v1", "", demoMode);

type Store<T> = ReturnType<typeof persisted<T>>;

export const useStore = <T>(store: Store<T>) =>
  useSyncExternalStore(store.subscribe, store.get, store.server);

const never = () => () => {};
/** False during server rendering and the first client pass, before saved data is readable. */
export const useHydrated = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

export const context = (): Context => ({
  now: new Date().toISOString(),
  newId: () => crypto.randomUUID(),
});
