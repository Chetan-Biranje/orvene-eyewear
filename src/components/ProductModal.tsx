"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, ShieldCheck, X } from "lucide-react";
import type { EyewearProduct } from "@/data/products";
import { useBag } from "@/context/BagContext";

interface ProductModalProps {
  product: EyewearProduct | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [variantState, setVariantState] = useState<{
    productId: string | undefined;
    idx: number;
  }>({ productId: product?.id, idx: 0 });
  const { addItem } = useBag();

  const variantIdx =
    variantState.productId === product?.id ? variantState.idx : 0;
  const setVariantIdx = (idx: number) =>
    setVariantState({ productId: product?.id, idx });

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  const variant = product ? product.variants[variantIdx] ?? product.variants[0] : null;

  return (
    <AnimatePresence>
      {product && variant && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#040406]/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[90dvh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-2xl border border-white/15 bg-[#101116] shadow-2xl lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#070709]/80 text-[#F2F4F8] transition-colors hover:bg-white hover:text-[#070709]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Visual Column */}
            <div className="flex flex-col gap-3 bg-[#070709] p-5 lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={product.campaignImage}
                  alt={`${product.name} editorial campaign view`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-[50%_22%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070709]/85 to-transparent p-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D8E0]">
                  {product.craftOrigin}
                </div>
              </div>
            </div>

            {/* Detail Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#B5BCC9]">
                  {product.collectionLabel} · {variant.sku}
                </div>

                <h2
                  id="product-modal-title"
                  className="mt-2 font-editorial text-4xl tracking-[-0.02em] text-[#F2F4F8] sm:text-5xl"
                >
                  {product.name}
                </h2>
                <p className="mt-1 font-editorial text-xl italic text-[#D4D8E0]">
                  {product.subtitle}
                </p>

                <div className="mt-4 font-editorial text-3xl tabular-nums text-[#F2F4F8]">
                  €{product.price}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#D4D8E0]">
                  {product.description}
                </p>

                {/* Colorways */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                    <span className="text-[#B5BCC9]">Edition Colorway</span>
                    <span className="text-[#F2F4F8]">{variant.name}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {product.variants.map((v, idx) => {
                      const active = idx === variantIdx;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setVariantIdx(idx)}
                          className={`flex h-11 items-center gap-2.5 rounded-full border px-4 text-xs transition-all ${
                            active
                              ? "border-[#F2F4F8] bg-white/10 text-white"
                              : "border-white/15 text-[#B5BCC9] hover:border-white/40"
                          }`}
                        >
                          <span
                            className="h-4 w-4 rounded-full border border-white/30"
                            style={{
                              background: `linear-gradient(135deg, ${v.frameHex} 50%, ${v.lensHex} 50%)`,
                            }}
                          />
                          <span>{v.lensTint}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Specs & Materials */}
                <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 font-mono text-xs">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.16em] text-[#8B92A1]">
                      Caliber
                    </div>
                    <div className="mt-1 text-[#F2F4F8]">
                      {product.dimensions}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.16em] text-[#8B92A1]">
                      Mass
                    </div>
                    <div className="mt-1 text-[#F2F4F8]">{product.weight}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.16em] text-[#8B92A1]">
                      Protection
                    </div>
                    <div className="mt-1 text-[#F2F4F8]">UV400</div>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {product.materials.map((mat) => (
                    <li
                      key={mat}
                      className="flex items-center gap-2 text-xs text-[#D4D8E0]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#D9A441]"
                        aria-hidden="true"
                      />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    addItem(product, variant);
                    onClose();
                  }}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F2F4F8] text-xs font-medium uppercase tracking-[0.22em] text-[#070709] transition-colors hover:bg-[#D9A441]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Bag — €{product.price}</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] text-[#8B92A1]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Numbered certificate, calfskin case &amp; insured DHL
                    express included
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
