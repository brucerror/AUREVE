"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CartDrawer } from "./CartDrawer";
import type { CartItem, GiftBuilderConfigInput } from "@/types/builder";

interface CartActionResult {
  ok: boolean;
  error?: string;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalSen: number;
  isOpen: boolean;
  isLoading: boolean;
  openCart: () => void;
  closeCart: () => void;
  refreshCart: () => Promise<void>;
  addCustomGift: (config: GiftBuilderConfigInput) => Promise<CartActionResult>;
  addStandardProduct: (productId: string, quantity?: number) => Promise<CartActionResult>;
  removeItem: (id: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [subtotalSen, setSubtotalSen] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data) {
        setItems(json.data.items ?? []);
        setSubtotalSen(json.data.subtotalSen ?? 0);
      }
    } catch {
      // Keep current state if network fails
    }
  }, []);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  const addCustomGift = useCallback(
    async (config: GiftBuilderConfigInput): Promise<CartActionResult> => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "custom_gift_box", config }),
        });
        const json = await res.json();
        if (!res.ok) {
          return {
            ok: false,
            error: json?.error?.message ?? "Unable to add custom gift box to bag.",
          };
        }
        setItems(json.data.items ?? []);
        setSubtotalSen(json.data.subtotalSen ?? 0);
        setIsOpen(true);
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error while adding custom gift box." };
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const addStandardProduct = useCallback(
    async (productId: string, quantity = 1): Promise<CartActionResult> => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "standard_product", productId, quantity }),
        });
        const json = await res.json();
        if (!res.ok) {
          return {
            ok: false,
            error: json?.error?.message ?? "Unable to add item to bag.",
          };
        }
        setItems(json.data.items ?? []);
        setSubtotalSen(json.data.subtotalSen ?? 0);
        setIsOpen(true);
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error while adding item." };
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const removeItem = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/cart/${encodeURIComponent(id)}`, { method: "DELETE" });
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data) {
        setItems(json.data.items ?? []);
        setSubtotalSen(json.data.subtotalSen ?? 0);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount: items.length,
        subtotalSen,
        isOpen,
        isLoading,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        refreshCart,
        addCustomGift,
        addStandardProduct,
        removeItem,
      }}
    >
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
