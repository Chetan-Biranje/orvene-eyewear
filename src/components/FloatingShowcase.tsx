"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { PRODUCTS, type EyewearProduct } from "@/data/products";
import { useBag } from "@/context/BagContext";
import { MagneticButton } from "./MagneticButton";

interface FloatingShowcaseProps {
  onSelectProduct: (product: EyewearProduct) => void;
}

const SHOWCASE_IDS = ["nocturne-01", "aurelia-02", "valmont-03", "celeste-04"];

export function FloatingShowcase({ onSelectProduct }: FloatingShowcaseProps) {
  const showcaseProducts = PRODUCTS.filter((p) => SHOWCASE_IDS.includes(p.id));
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { addItem } = useBag();

  const product = showcaseProducts[activeIndex] ?? PRODUCTS[0];
  const [variantIdx, setVariantIdx] = useState(0);
  const activeVariant = product.variants[variantIdx] ?? product.variants[0];

  const handleProductSwitch = (idx: number) => {
    setActiveIndex(idx);
    setVariantIdx(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 8,
      ry: nx * 10,
      tx: nx * 14,
      ty: ny * 10,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });

  return (
    <section
      id="showcase"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0B0E] py-20 md:py-28"
    >
      {/* Subtle architectural burgundy/silver atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#5A1221]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-[#D4D8E0]/10 blur-[140px]"
      />

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-editorial text-4xl leading-[0.95] tracking-[-0.025em] text-[#F2F4F8] sm:text-5xl md:text-6xl">
              Floating <span className="italic text-[#D4D8E0]">Silhouettes</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#B5BCC9] md:text-base">
              Suspended studio studies highlighting beveled edges, balanced
              temple weights, and signature mineral tints.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Featured silhouette selector"
            className="flex flex-wrap gap-2"
          >
            {showcaseProducts.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleProductSwitch(idx)}
                  className={`h-11 rounded-full border px-5 text-xs uppercase tracking-[0.2em] transition-all ${
                    selected
                      ? "border-[#F2F4F8] bg-[#F2F4F8] text-[#070709]"
                      : "border-white/15 bg-white/[0.03] text-[#D4D8E0] hover:border-white/40"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive floating studio stage */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="relative lg:col-span-7"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070709]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                  style={{
                    transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.tx}px, ${tilt.ty}px, 0)`,
                    transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <Image
                    src={product.image}
                    alt={`${product.name} — ${product.subtitle}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Optical calibration tags positioned cleanly at corners */}
              <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-[#070709]/75 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4D8E0] backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeVariant.metalHex }}
                />
                <span>{activeVariant.sku}</span>
              </div>

              <div className="pointer-events-none absolute bottom-5 right-5 rounded-full border border-white/15 bg-[#070709]/75 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#D4D8E0] backdrop-blur-md">
                {product.dimensions} · {product.weight}
              </div>
            </div>
          </div>

          {/* Editorial product panel */}
          <div className="flex flex-col justify-between space-y-7 lg:col-span-5 lg:pl-6">
            <div>
              <h3 className="font-editorial text-4xl tracking-[-0.02em] text-[#F2F4F8] sm:text-5xl">
                {product.name}
              </h3>
              <p className="mt-1 font-editorial text-xl italic text-[#D4D8E0]">
                {product.subtitle}
              </p>
              <div className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-[#B5BCC9]">
                {product.collectionLabel}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#D4D8E0]/90 md:text-base">
                {product.description}
              </p>
            </div>

            {/* Colorway selection */}
            <div className="space-y-3 border-y border-white/10 py-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                <span className="text-[#B5BCC9]">Finish &amp; Lens</span>
                <span className="text-[#F2F4F8]">{activeVariant.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {product.variants.map((variant, idx) => {
                  const selected = idx === variantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      aria-label={`Select colorway ${variant.name}`}
                      className={`flex h-11 items-center gap-2.5 rounded-full border px-4 text-xs transition-all ${
                        selected
                          ? "border-[#F2F4F8] bg-white/10 text-white"
                          : "border-white/15 text-[#B5BCC9] hover:border-white/40"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/25"
                        style={{
                          background: `linear-gradient(135deg, ${variant.frameHex} 50%, ${variant.lensHex} 50%)`,
                        }}
                      />
                      <span>{variant.lensTint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[#B5BCC9]">
                  Atelier Price
                </div>
                <div className="mt-0.5 font-editorial text-3xl tabular-nums text-[#F2F4F8]">
                  €{product.price}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-xs uppercase tracking-[0.2em] text-[#F2F4F8] transition-colors hover:border-white"
                >
                  <span>Specs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <MagneticButton
                  type="button"
                  onClick={() => addItem(product, activeVariant)}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#5A1221] px-6 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#7A182D]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add to Bag</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
