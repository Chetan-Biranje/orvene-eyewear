"use client";

import React, { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useBag } from "@/context/BagContext";

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: "Showcase", href: "#showcase" },
  { label: "Atelier 3D", href: "#atelier-3d" },
  { label: "Campaign", href: "#campaign" },
  { label: "Sequence", href: "#sequence" },
  { label: "Collection", href: "#collection" },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const { totalCount, openBag } = useBag();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#070709]/82 py-3.5 backdrop-blur-md"
            : "bg-gradient-to-b from-[#070709]/80 via-[#070709]/35 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#F2F4F8] transition-colors hover:border-white/40 md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="font-editorial text-2xl tracking-[0.06em] text-[#F2F4F8] md:text-[26px]"
            >
              ORVÈNE
            </a>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="relative text-xs uppercase tracking-[0.22em] text-[#D4D8E0] transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#D4D8E0] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search eyewear silhouettes"
              className="flex h-11 items-center gap-2 rounded-full border border-white/15 px-3.5 text-xs uppercase tracking-[0.2em] text-[#D4D8E0] transition-colors hover:border-white/45 hover:text-white"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Open shopping bag, ${totalCount} items`}
              className="flex h-11 items-center gap-2.5 rounded-full border border-[#D4D8E0]/30 bg-white/[0.06] px-4 text-xs uppercase tracking-[0.2em] text-[#F2F4F8] transition-all hover:border-white hover:bg-white hover:text-[#070709]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bag</span>
              <span
                aria-live="polite"
                className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#5A1221] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-white"
              >
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#070709]/95 backdrop-blur-lg md:hidden"
          >
            <div className="flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="font-editorial text-2xl tracking-[0.06em] text-[#F2F4F8]">
                  ORVÈNE
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#F2F4F8]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-5"
              >
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="font-editorial text-4xl tracking-[-0.02em] text-[#F2F4F8] transition-colors hover:text-[#D9A441]"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <div className="border-t border-white/10 pt-5 text-xs uppercase tracking-[0.22em] text-[#B5BCC9]">
                Paris · Milan · Sabae
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
