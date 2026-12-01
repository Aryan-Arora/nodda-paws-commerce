"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartLine } from "@/lib/types";
import { addLine, updateQuantity } from "@/lib/cart";
type Value = {
  lines: CartLine[];
  count: number;
  add: (line: Omit<CartLine, "key">) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  openCart: () => void;
  cartOpen: boolean;
  closeCart: () => void;
};
const Context = createContext<Value | null>(null);
const KEY = "nodda-cart-v1";
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]),
    [cartOpen, setCartOpen] = useState(false);
  useEffect(() => {
    try {
      setLines(JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartLine[]);
    } catch {
      setLines([]);
    }
  }, []);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
    const c = new BroadcastChannel("nodda-cart");
    c.postMessage(lines);
    c.close();
  }, [lines]);
  useEffect(() => {
    const c = new BroadcastChannel("nodda-cart");
    c.onmessage = (e) => setLines(e.data as CartLine[]);
    return () => c.close();
  }, []);
  const add = useCallback((line: Omit<CartLine, "key">) => {
    setLines((c) => addLine(c, line));
    setCartOpen(true);
  }, []);
  const setQuantity = useCallback(
    (key: string, quantity: number) => setLines((c) => updateQuantity(c, key, quantity)),
    [],
  );
  const remove = useCallback(
    (key: string) => setLines((c) => c.filter((line) => line.key !== key)),
    [],
  );
  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      add,
      setQuantity,
      remove,
      clear: () => setLines([]),
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      cartOpen,
    }),
    [lines, add, setQuantity, remove, cartOpen],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCart() {
  const value = useContext(Context);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
