"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { addLine, reviewCart, updateQuantity } from "@/lib/cart";
import { cartStore, shopStore, useStore } from "@/lib/store";
import type { CartLine } from "@/lib/types";

type Value = {
  lines: CartLine[];
  count: number;
  /** Returns how many were actually added. */
  add: (productId: string, variantId: string, quantity: number) => number;
  setQuantity: (key: string, quantity: number) => void;
  acceptPrice: (key: string, paise: number) => void;
  remove: (key: string) => void;
  undo: () => void;
  removed: string | null;
  clear: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const Context = createContext<Value | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useStore(cartStore);
  const { products } = useStore(shopStore);
  const [cartOpen, setCartOpen] = useState(false);
  const [last, setLast] = useState<{ line: CartLine; index: number; name: string } | null>(null);

  const add = useCallback((productId: string, variantId: string, quantity: number) => {
    const result = addLine(
      cartStore.get(),
      shopStore.get().products,
      productId,
      variantId,
      quantity,
    );
    cartStore.set(() => result.lines);
    if (result.added) setCartOpen(true);
    return result.added;
  }, []);

  const setQuantity = useCallback(
    (key: string, quantity: number) =>
      cartStore.set((current) => updateQuantity(current, key, quantity)),
    [],
  );

  const acceptPrice = useCallback(
    (key: string, paise: number) =>
      cartStore.set((current) =>
        current.map((line) => (line.key === key ? { ...line, addedPricePaise: paise } : line)),
      ),
    [],
  );

  const remove = useCallback((key: string) => {
    const current = cartStore.get();
    const index = current.findIndex((line) => line.key === key);
    if (index < 0) return;
    const line = current[index];
    const name =
      shopStore.get().products.find((product) => product.id === line.productId)?.name ?? "Item";
    setLast({ line, index, name });
    cartStore.set(() => current.filter((item) => item.key !== key));
  }, []);

  const undo = useCallback(() => {
    if (!last) return;
    cartStore.set((current) => {
      if (current.some((line) => line.key === last.line.key)) return current;
      const next = [...current];
      next.splice(last.index, 0, last.line);
      return next;
    });
    setLast(null);
  }, [last]);

  const value = useMemo<Value>(
    () => ({
      lines,
      // Unavailable lines stay listed for review but are not counted.
      count: reviewCart(lines, products).lines.reduce(
        (sum, item) => sum + (item.issue?.type === "unavailable" ? 0 : item.line.quantity),
        0,
      ),
      add,
      setQuantity,
      acceptPrice,
      remove,
      undo,
      removed: last?.name ?? null,
      clear: () => {
        setLast(null);
        cartStore.set(() => []);
      },
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
    }),
    [lines, products, add, setQuantity, acceptPrice, remove, undo, last, cartOpen],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useCart() {
  const value = useContext(Context);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
