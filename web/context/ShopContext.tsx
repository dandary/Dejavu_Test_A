"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/products";
import { PRODUCTS } from "@/lib/products";

const LS_KEYS = {
  cart: "violistyle_cart_v2",
  wishlist: "violistyle_wish_v2",
  compare: "violistyle_compare_v2",
} as const;

type CartRecord = Record<string, number>;

export type CartLine = Product & { qty: number; lineSum: number };

export type ToggleCompareResult = "added" | "removed" | "full";

export const MAX_COMPARE = 3;

type ShopContextValue = {
  hydrated: boolean;
  cart: CartRecord;
  wishlistIds: string[];
  compareIds: string[];
  addToCart: (id: string) => void;
  decFromCart: (id: string) => void;
  removeLine: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  toggleCompare: (id: string) => ToggleCompareResult;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  totalCount: number;
  totalSum: number;
  cartLines: CartLine[];
};

const ShopCtx = createContext<ShopContextValue | null>(null);

function parseCart(raw: unknown): CartRecord {
  const o: CartRecord = {};
  if (!raw || typeof raw !== "object") return o;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) o[k] = Math.floor(n);
  }
  return o;
}

function parseIdList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const valid = new Set(PRODUCTS.map((p) => p.id));
  return raw.filter((x): x is string => typeof x === "string" && valid.has(x));
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartRecord>({});
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const c = localStorage.getItem(LS_KEYS.cart);
      if (c) setCart(parseCart(JSON.parse(c)));
      const w = localStorage.getItem(LS_KEYS.wishlist);
      if (w) setWishlistIds(parseIdList(JSON.parse(w)));
      const cmp = localStorage.getItem(LS_KEYS.compare);
      if (cmp) setCompareIds(parseIdList(JSON.parse(cmp)).slice(0, MAX_COMPARE));
    } catch {
      /* ignore corrupted */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(LS_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(LS_KEYS.wishlist, JSON.stringify(wishlistIds));
  }, [wishlistIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(LS_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds, hydrated]);

  const addToCart = useCallback((id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }, []);

  const decFromCart = useCallback((id: string) => {
    setCart((c) => {
      const next = { ...c };
      const q = next[id] ?? 0;
      if (q <= 1) delete next[id];
      else next[id] = q - 1;
      return next;
    });
  }, []);

  const removeLine = useCallback((id: string) => {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setCart({}), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlistIds((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );
  }, []);

  const isWishlisted = useCallback(
    (id: string) => wishlistIds.includes(id),
    [wishlistIds],
  );

  const toggleCompare = useCallback((id: string): ToggleCompareResult => {
    let outcome: ToggleCompareResult = "full";
    setCompareIds((list) => {
      if (list.includes(id)) {
        outcome = "removed";
        return list.filter((x) => x !== id);
      }
      if (list.length >= MAX_COMPARE) {
        outcome = "full";
        return list;
      }
      outcome = "added";
      return [...list, id];
    });
    return outcome;
  }, []);

  const removeCompare = useCallback((id: string) => {
    setCompareIds((list) => list.filter((x) => x !== id));
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const totalCount = useMemo(
    () => Object.values(cart).reduce((a, b) => a + b, 0),
    [cart],
  );

  const totalSum = useMemo(
    () => PRODUCTS.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0),
    [cart],
  );

  const cartLines = useMemo((): CartLine[] => {
    return PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => {
      const qty = cart[p.id] ?? 0;
      return {
        ...p,
        qty,
        lineSum: qty * p.price,
      };
    });
  }, [cart]);

  const value = useMemo(
    (): ShopContextValue => ({
      hydrated,
      cart,
      wishlistIds,
      compareIds,
      addToCart,
      decFromCart,
      removeLine,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleCompare,
      removeCompare,
      clearCompare,
      totalCount,
      totalSum,
      cartLines,
    }),
    [
      hydrated,
      cart,
      wishlistIds,
      compareIds,
      addToCart,
      decFromCart,
      removeLine,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleCompare,
      removeCompare,
      clearCompare,
      totalCount,
      totalSum,
      cartLines,
    ],
  );

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopCtx);
  if (!ctx) throw new Error("useShop must be inside ShopProvider");
  return ctx;
}
