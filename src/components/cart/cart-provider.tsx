"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/context";
import { localizeProduct } from "@/i18n/helpers";
import { type Product, getProduct } from "@/lib/products";
import { site } from "@/lib/site";

export interface CartLine {
  slug: string;
  qty: number;
}

export interface CartDetailedLine extends CartLine {
  product: Product;
  lineTotal: number;
}

interface CartContextValue {
  lines: CartDetailedLine[];
  count: number;
  subtotal: number;
  iva: number;
  total: number;
  hydrated: boolean;
  drawerOpen: boolean;
  bumpKey: number;
  setDrawerOpen: (open: boolean) => void;
  add: (slug: string, qty?: number, opts?: { openDrawer?: boolean }) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "codelaris-cart-v1";
const MAX_QTY = 20;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const [raw, setRaw] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);

  // load
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CartLine[];
        if (Array.isArray(parsed)) {
          setRaw(
            parsed.filter(
              (l) => l && typeof l.slug === "string" && getProduct(l.slug),
            ),
          );
        }
      }
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  // persist
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
    } catch {
      // storage may be unavailable in some iframes
    }
  }, [raw, hydrated]);

  const add = useCallback<CartContextValue["add"]>(
    (slug, qty = 1, opts) => {
      const product = getProduct(slug);
      if (!product) return;
      setRaw((prev) => {
        const existing = prev.find((l) => l.slug === slug);
        if (existing) {
          return prev.map((l) =>
            l.slug === slug
              ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) }
              : l,
          );
        }
        return [...prev, { slug, qty: Math.min(MAX_QTY, qty) }];
      });
      setBumpKey((k) => k + 1);
      if (opts?.openDrawer !== false) {
        setDrawerOpen(true);
      } else {
        toast.success(t.cart.addedToast, {
          description: localizeProduct(product, t).name,
        });
      }
    },
    [t],
  );

  const remove = useCallback((slug: string) => {
    setRaw((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setRaw((prev) =>
      qty <= 0
        ? prev.filter((l) => l.slug !== slug)
        : prev.map((l) =>
            l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, qty) } : l,
          ),
    );
  }, []);

  const clear = useCallback(() => setRaw([]), []);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartDetailedLine[] = raw
      .map((l) => {
        const product = getProduct(l.slug);
        if (!product) return null;
        return {
          ...l,
          product: localizeProduct(product, t),
          lineTotal: product.price * l.qty,
        };
      })
      .filter((l): l is CartDetailedLine => l !== null);
    const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
    const iva = Math.round(subtotal * site.ivaRate * 100) / 100;
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      iva,
      total: subtotal + iva,
      hydrated,
      drawerOpen,
      bumpKey,
      setDrawerOpen,
      add,
      remove,
      setQty,
      clear,
    };
  }, [raw, hydrated, drawerOpen, bumpKey, add, remove, setQty, clear, t]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}