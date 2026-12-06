"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { EyewearProduct, ProductVariant } from "@/data/products";

export interface BagItem {
  product: EyewearProduct;
  variant: ProductVariant;
  quantity: number;
}

interface BagContextValue {
  items: BagItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  openBag: () => void;
  closeBag: () => void;
  toggleBag: () => void;
  addItem: (product: EyewearProduct, variant: ProductVariant) => void;
  removeItem: (sku: string) => void;
  updateQuantity: (sku: string, quantity: number) => void;
  clearBag: () => void;
}

const BagContext = createContext<BagContextValue | undefined>(undefined);

const STORAGE_KEY = "orvene_atelier_bag_v1";

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as BagItem[];
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);
  const toggleBag = useCallback(() => setIsOpen((prev) => !prev), []);

  const addItem = useCallback((product: EyewearProduct, variant: ProductVariant) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.variant.sku === variant.sku);
      if (existing) {
        return prev.map((item) =>
          item.variant.sku === variant.sku
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, variant, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((sku: string) => {
    setItems((prev) => prev.filter((item) => item.variant.sku !== sku));
  }, []);

  const updateQuantity = useCallback((sku: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.variant.sku !== sku));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.variant.sku === sku ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearBag = useCallback(() => setItems([]), []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <BagContext.Provider
      value={{
        items,
        isOpen,
        totalCount,
        subtotal,
        openBag,
        closeBag,
        toggleBag,
        addItem,
        removeItem,
        updateQuantity,
        clearBag,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error("useBag must be used within a BagProvider");
  }
  return ctx;
}
