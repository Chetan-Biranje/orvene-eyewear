"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    const start = performance.now();
    const duration = 1150;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.78, ease: [0.77, 0, 0.175, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#070709] px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#D4D8E0]">
            <span>Orvène Optique</span>
            <span className="font-mono tabular-nums text-[#8B92A1]">
              Paris · Milan
            </span>
          </div>

          <div className="my-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-5xl tracking-[-0.03em] text-[#F2F4F8] sm:text-7xl md:text-8xl"
            >
              ORVÈNE
            </motion.div>
            <p className="mt-3 text-xs uppercase tracking-[0.34em] text-[#B5BCC9]">
              Architectural Eyewear Campaign
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono text-xs text-[#D4D8E0]">
              <span>OPTICAL CALIBRATION</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <div className="h-[1px] w-full overflow-hidden bg-white/15">
              <div
                className="h-full bg-[#D4D8E0] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
