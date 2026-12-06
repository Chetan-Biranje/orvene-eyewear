"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PRODUCTS, type EyewearProduct } from "@/data/products";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: EyewearProduct) => void;
}

export function SearchOverlay({
  isOpen,
  onClose,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.subtitle.toLowerCase().includes(normalized) ||
          p.collectionLabel.toLowerCase().includes(normalized) ||
          p.materials.some((m) => m.toLowerCase().includes(normalized)) ||
          p.variants.some((v) => v.name.toLowerCase().includes(normalized))
      )
    : PRODUCTS;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search eyewear catalog"
          className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-20 sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#040406]/88 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#101116] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 text-[#B5BCC9]" aria-hidden="true" />
              <label htmlFor="orvene-search" className="sr-only">
                Search silhouettes, materials, or tints
              </label>
              <input
                id="orvene-search"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search titanium, bordeaux, sky-blue, Nocturne..."
                className="w-full bg-transparent text-sm text-[#F2F4F8] placeholder-[#8B92A1] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#B5BCC9] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60dvh] divide-y divide-white/10 overflow-y-auto p-3">
              {matches.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#8B92A1]">
                  No silhouettes matched “{query}”. Try searching titanium,
                  amber, obsidian, or burgundy.
                </div>
              ) : (
                matches.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      handleClose();
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-xl p-3 text-left transition-colors hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-[#070709]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-editorial text-xl text-[#F2F4F8]">
                          {product.name}
                        </div>
                        <div className="text-xs text-[#B5BCC9]">
                          {product.collectionLabel} · {product.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#F2F4F8]">
                        €{product.price}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#B5BCC9]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
