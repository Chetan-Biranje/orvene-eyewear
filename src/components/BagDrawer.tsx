"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useBag } from "@/context/BagContext";

export function BagDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    totalCount,
    closeBag,
    updateQuantity,
    removeItem,
    clearBag,
  } = useBag();

  const [checkoutDone, setCheckoutDone] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  const handleClose = () => {
    setCheckoutDone(false);
    closeBag();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCheckoutDone(false);
        closeBag();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeBag]);

  const handleCheckout = () => {
    const code = `ORV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(code);
    setCheckoutDone(true);
    clearBag();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
          className="fixed inset-0 z-[90] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#040406]/80 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0D0E12] text-[#F2F4F8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-[#D4D8E0]" aria-hidden="true" />
                <h2 className="font-editorial text-2xl tracking-[-0.01em]">
                  Atelier Bag ({totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#D4D8E0] transition-colors hover:border-white hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkoutDone ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D9A441]/40 bg-[#D9A441]/10 text-[#D9A441]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-editorial text-3xl text-[#F2F4F8]">
                    Allocation Confirmed
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#B5BCC9]">
                    Your numbered Orvène eyewear selection has been reserved for
                    white-glove inspection and courier dispatch.
                  </p>
                  <div className="mt-5 rounded-full border border-white/15 bg-white/5 px-5 py-2 font-mono text-xs tracking-[0.18em] text-[#F2F4F8]">
                    REF · {orderRef}
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-8 h-11 rounded-full bg-[#F2F4F8] px-7 text-xs font-medium uppercase tracking-[0.2em] text-[#070709]"
                  >
                    Return to Atelier
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-editorial text-2xl text-[#D4D8E0]">
                    Your atelier bag is empty.
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#8B92A1]">
                    Explore Nocturne, Aurelia, Bordeaux, or Horizon editions to
                    curate your personal optical selection.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      const el = document.querySelector("#collection");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 h-11 rounded-full border border-white/25 px-6 text-xs uppercase tracking-[0.2em] text-[#F2F4F8] hover:border-white"
                  >
                    Browse Archive
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map(({ product, variant, quantity }) => (
                    <div
                      key={variant.sku}
                      className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-3.5"
                    >
                      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-[#070709]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-editorial text-xl leading-tight text-[#F2F4F8]">
                              {product.name}
                            </div>
                            <div className="mt-0.5 text-xs text-[#B5BCC9]">
                              {variant.name}
                            </div>
                            <div className="mt-0.5 font-mono text-[10px] text-[#8B92A1]">
                              {variant.sku}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(variant.sku)}
                            aria-label={`Remove ${product.name} from bag`}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B92A1] transition-colors hover:bg-white/10 hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-white/15">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(variant.sku, quantity - 1)
                              }
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="flex h-8 w-8 items-center justify-center text-[#D4D8E0] hover:text-white"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center font-mono text-xs tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(variant.sku, quantity + 1)
                              }
                              aria-label={`Increase quantity of ${product.name}`}
                              className="flex h-8 w-8 items-center justify-center text-[#D4D8E0] hover:text-white"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="font-mono text-sm tabular-nums text-[#F2F4F8]">
                            €{product.price * quantity}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkoutDone && (
              <div className="space-y-4 border-t border-white/10 bg-[#0A0B0E] p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#B5BCC9]">
                  <span>Insured DHL Courier</span>
                  <span className="font-mono text-[#D9A441]">Complimentary</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D4D8E0]">
                    Subtotal
                  </span>
                  <span className="font-editorial text-3xl tabular-nums text-[#F2F4F8]">
                    €{subtotal}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="h-12 w-full rounded-full bg-[#5A1221] text-xs font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#7A182D]"
                >
                  Complete Atelier Reservation
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
