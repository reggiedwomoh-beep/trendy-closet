"use client";

import { useEffect } from "react";
import { Toaster } from "sonner";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { useCartStore } from "@/store/cart-store";

export function Providers({ children }: { children: React.ReactNode }) {
  const hydrateCatalog = useCartStore((state) => state.hydrateCatalog);

  useEffect(() => {
    void hydrateCatalog();
  }, [hydrateCatalog]);

  return (
    <>
      {children}
      <CartDrawer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#111111",
            color: "#FAF7F2",
            border: "1px solid rgba(200,155,60,0.35)",
            borderRadius: 0,
          },
        }}
      />
    </>
  );
}
