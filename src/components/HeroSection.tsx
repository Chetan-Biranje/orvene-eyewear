"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Box } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { PRODUCTS, type EyewearProduct } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onSelectProduct: (product: EyewearProduct) => void;
}

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  const flagship = PRODUCTS[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.to(imageWrapRef.current, {
          yPercent: 14,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          yPercent: -12,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-dvh w-full flex-col justify-end overflow-hidden bg-[#070709] pb-12 pt-28 md:pb-16"
    >
      {/* Full-bleed campaign background with parallax */}
      <div
        ref={imageWrapRef}
        className="pointer-events-none absolute inset-0 scale-100 will-change-transform"
      >
        <Image
          src="/images/hero-campaign.jpg"
          alt="Orvène Nocturne 01 campaign portrait in sculpted obsidian and silver eyewear"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_22%] brightness-[0.9] contrast-[1.06]"
        />
        {/* Deep obsidian and subtle burgundy directional editorial vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-[#070709]/55" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 76% 38%, rgba(90,18,33,0.22) 0%, rgba(7,7,9,0) 58%)",
          }}
        />
      </div>

      {/* Foreground editorial grid */}
      <div
        ref={headlineRef}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10"
      >
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-editorial text-[clamp(3.15rem,8.4vw,7.25rem)] leading-[0.9] tracking-[-0.03em] text-[#F2F4F8]">
              Solar{" "}
              <span className="italic font-normal text-[#D4D8E0]">
                Architecture
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D8E0] md:text-lg">
              Grade-5 Japanese beta-titanium, hand-beveled Italian acetate, and
              smoked mineral glass. Crafted in limited numbered runs for Paris &amp;
              Milan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                type="button"
                onClick={() => onSelectProduct(flagship)}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#F2F4F8] px-7 text-xs font-medium uppercase tracking-[0.22em] text-[#070709] transition-colors hover:bg-[#D9A441]"
              >
                <span>Acquire Nocturne 01</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => scrollToSection("#atelier-3d")}
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#D4D8E0]/35 bg-[#070709]/55 px-6 text-xs uppercase tracking-[0.22em] text-[#F2F4F8] backdrop-blur-md transition-colors hover:border-white hover:bg-white/10"
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect 3D Atelier</span>
              </MagneticButton>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 border-t border-white/15 pt-5 lg:col-span-4 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4D8E0]">
              Autumn / Winter Campaign · {flagship.dimensions}
            </div>
            <div className="flex items-center gap-6 font-mono text-xs text-[#B5BCC9]">
              <span>26G TITANIUM</span>
              <span className="h-1 w-1 rounded-full bg-[#5A1221]" />
              <span>€{flagship.price}</span>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection("#showcase")}
              className="mt-1 inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#D4D8E0] transition-colors hover:text-white"
            >
              <span>Scroll to Explore</span>
              <span className="inline-block h-[1px] w-8 bg-[#D4D8E0]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
