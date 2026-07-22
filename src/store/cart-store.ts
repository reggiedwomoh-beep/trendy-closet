"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";
import { fetchProductsClient } from "@/lib/data/catalog";

interface CartState {
  items: CartItem[];
  catalog: Product[];
  isOpen: boolean;
  hydrateCatalog: () => Promise<void>;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (productId: string, variantId: string, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  saveForLater: (variantId: string) => void;
  moveToCart: (variantId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      catalog: [],
      isOpen: false,
      hydrateCatalog: async () => {
        if (get().catalog.length > 0) return;
        const catalog = await fetchProductsClient();
        set({ catalog });
      },
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      addItem: (productId, variantId, quantity = 1) => {
        const existing = get().items.find((item) => item.variantId === variantId);
        if (existing) {
          set({
            items: get().items.map((item) =>
              item.variantId === variantId
                ? { ...item, quantity: item.quantity + quantity, savedForLater: false }
                : item
            ),
            isOpen: true,
          });
          return;
        }
        set({
          items: [...get().items, { productId, variantId, quantity, savedForLater: false }],
          isOpen: true,
        });
      },
      removeItem: (variantId) =>
        set({ items: get().items.filter((item) => item.variantId !== variantId) }),
      updateQuantity: (variantId, quantity) =>
        set({
          items: get().items.map((item) =>
            item.variantId === variantId
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          ),
        }),
      saveForLater: (variantId) =>
        set({
          items: get().items.map((item) =>
            item.variantId === variantId ? { ...item, savedForLater: true } : item
          ),
        }),
      moveToCart: (variantId) =>
        set({
          items: get().items.map((item) =>
            item.variantId === variantId ? { ...item, savedForLater: false } : item
          ),
        }),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "trendy-closet-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export function useCartDetails() {
  const items = useCartStore((state) => state.items);
  const catalog = useCartStore((state) => state.catalog);
  const activeItems = items.filter((item) => !item.savedForLater);
  const savedItems = items.filter((item) => item.savedForLater);

  const enriched = activeItems
    .map((item) => {
      const product = catalog.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return { ...item, product, variant, lineTotal: product.price * item.quantity };
    })
    .filter(Boolean) as Array<
    CartItem & {
      product: Product;
      variant: Product["variants"][number];
      lineTotal: number;
    }
  >;

  const subtotal = enriched.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= 500 ? 0 : 35;
  const total = subtotal + shipping;
  const count = activeItems.reduce((sum, item) => sum + item.quantity, 0);

  return { enriched, savedItems, subtotal, shipping, total, count };
}
