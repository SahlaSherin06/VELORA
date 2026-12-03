"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "@/types/product";
import { getEffectivePrice } from "@/lib/pricing";

const CART_STORAGE_KEY = "velora_cart";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotalAmount: number;
  totalAmount: number;
  totalSavings: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const hasHydrated = useRef(false);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const saved = window.localStorage.getItem(CART_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as CartItem[];
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
      } catch {
        // Ignore corrupted localStorage payloads
      } finally {
        hasHydrated.current = true;
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hasHydrated.current) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    const safeQty = Math.max(1, Math.floor(quantity));
    if (product.stock <= 0) return;

    setItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + safeQty);
        return prevItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: nextQty } : item
        );
      }
      return [
        ...prevItems,
        { product, quantity: Math.min(product.stock, safeQty) },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    const safeQty = Math.max(1, Math.floor(quantity));

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(item.product.stock, safeQty) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const { totalItems, subtotalAmount, totalAmount, totalSavings } =
    useMemo(() => {
      return items.reduce(
        (acc, item) => {
          const effective = getEffectivePrice(item.product);
          const original = item.product.price;
          acc.totalItems += item.quantity;
          acc.subtotalAmount += original * item.quantity;
          acc.totalAmount += effective * item.quantity;
          acc.totalSavings = acc.subtotalAmount - acc.totalAmount;
          return acc;
        },
        {
          totalItems: 0,
          subtotalAmount: 0,
          totalAmount: 0,
          totalSavings: 0,
        }
      );
    }, [items]);

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotalAmount,
      totalAmount,
      totalSavings,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotalAmount,
      totalAmount,
      totalSavings,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
