"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  COLLECTIONS,
  PRODUCTS,
  type CollectionId,
  type EyewearProduct,
} from "@/data/products";
import { useBag } from "@/context/BagContext";

interface CollectionCatalogProps {
  activeCollection: CollectionId | "all";
  onChangeCollection: (col: CollectionId | "all") => void;
  onSelectProduct: (product: EyewearProduct) => void;
}

export function CollectionCatalog({
  activeCollection,
  onChangeCollection,
  onSelectProduct,
}: CollectionCatalogProps) {
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, number>
  >({});
  const { addItem } = useBag();

  const filteredProducts =
    activeCollection === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.collection === activeCollection);

  const handleVariantPick = (productId: string, idx: number) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: idx }));
  };

  return (
    <section
      id="collection"
      className="relative border-t border-white/10 bg-[#0A0B0E] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-editorial text-4xl leading-[0.95] tracking-[-0.025em] text-[#F2F4F8] sm:text-5xl md:text-6xl">
              Curated <span className="italic text-[#D4D8E0]">Archive</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#B5BCC9] md:text-base">
              Numbered seasonal editions milled in Sabae and Cadore. Select a
              chromatic chapter to filter frames and preview lens finishes.
            </p>
          </div>

          {/* Seamless Collection Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter eyewear by collection"
            className="flex flex-wrap gap-2"
          >
            {COLLECTIONS.map((col) => {
              const isActive = activeCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeCollection(col.id)}
                  className={`relative flex h-11 items-center gap-2 rounded-full border px-5 text-xs uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "border-transparent text-[#070709]"
                      : "border-white/15 bg-white/[0.02] text-[#D4D8E0] hover:border-white/40"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="collection-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F2F4F8]"
                    />
                  )}
                  <span
                    className="relative z-10 h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: isActive ? "#5A1221" : col.accent,
                    }}
                  />
                  <span className="relative z-10">{col.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const vIdx = selectedVariants[product.id] ?? 0;
              const activeVariant = product.variants[vIdx] ?? product.variants[0];

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#111217] transition-colors duration-300 hover:border-white/30"
                >
                  {/* Image Stage */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070709]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`Inspect ${product.name}`}
                      className="block h-full w-full text-left"
                    >
                      <Image
                        src={product.image}
                        alt={`${product.name} — ${activeVariant.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </button>

                    <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-[#070709]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D8E0] backdrop-blur-md">
                      {product.collectionLabel}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#070709]/75 text-[#F2F4F8] opacity-90 backdrop-blur-md transition-all hover:border-white hover:bg-[#F2F4F8] hover:text-[#070709]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-editorial text-3xl tracking-[-0.02em] text-[#F2F4F8]">
                          {product.name}
                        </h3>
                        <span className="font-mono text-sm tabular-nums text-[#F2F4F8]">
                          €{product.price}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-[#B5BCC9]">
                        {product.subtitle}
                      </p>

                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#8B92A1]">
                        {product.tagline}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                      {/* Swatches */}
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="flex items-center gap-2"
                          role="group"
                          aria-label={`Colorways for ${product.name}`}
                        >
                          {product.variants.map((variant, idx) => {
                            const selected = idx === vIdx;
                            return (
                              <button
                                key={variant.id}
                                type="button"
                                onClick={() => handleVariantPick(product.id, idx)}
                                aria-label={variant.name}
                                aria-pressed={selected}
                                title={variant.name}
                                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-transform ${
                                  selected
                                    ? "scale-105 border-[#F2F4F8]"
                                    : "border-white/20 hover:border-white/50"
                                }`}
                              >
                                <span
                                  className="h-5 w-5 rounded-full"
                                  style={{
                                    background: `linear-gradient(135deg, ${variant.frameHex} 50%, ${variant.lensHex} 50%)`,
                                  }}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <span className="truncate font-mono text-[11px] text-[#B5BCC9]">
                          {activeVariant.lensTint}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => addItem(product, activeVariant)}
                          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#F2F4F8] text-xs font-medium uppercase tracking-[0.18em] text-[#070709] transition-colors hover:bg-[#D9A441]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="h-11 rounded-full border border-white/18 px-4 text-xs uppercase tracking-[0.18em] text-[#D4D8E0] transition-colors hover:border-white hover:text-white"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
