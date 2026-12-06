"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  CAMPAIGN_CHAPTERS,
  PRODUCTS,
  type CollectionId,
  type EyewearProduct,
} from "@/data/products";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface CampaignChaptersProps {
  onSelectCollection: (collection: CollectionId) => void;
  onSelectProduct: (product: EyewearProduct) => void;
}

export function CampaignChapters({
  onSelectCollection,
  onSelectProduct,
}: CampaignChaptersProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>(".campaign-chapter");
      chapters.forEach((chapter) => {
        const bg = chapter.querySelector(".chapter-bg");
        const content = chapter.querySelector(".chapter-content");
        if (bg) {
          gsap.fromTo(
            bg,
            { yPercent: -8, scale: 1.08 },
            {
              yPercent: 8,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: chapter,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
        if (content) {
          gsap.fromTo(
            content,
            { y: 36, opacity: 0.7 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: chapter,
                start: "top 72%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="campaign" ref={wrapperRef} className="relative">
      {CAMPAIGN_CHAPTERS.map((chapter) => {
        const featuredProduct =
          PRODUCTS.find((p) => p.id === chapter.featuredProductId) ??
          PRODUCTS[0];
        const isLight = Boolean(chapter.theme.isLight);

        return (
          <section
            key={chapter.id}
            style={{
              backgroundColor: chapter.theme.bg,
              color: chapter.theme.text,
            }}
            className="campaign-chapter relative flex min-h-[92dvh] w-full items-center overflow-hidden border-t border-white/10 py-24 md:py-32"
          >
            {/* Full-bleed campaign background with GSAP parallax */}
            <div className="chapter-bg pointer-events-none absolute inset-0 will-change-transform">
              <Image
                src={chapter.image}
                alt={`${chapter.title} ${chapter.italicWord} campaign portrait`}
                fill
                sizes="100vw"
                className="object-cover object-[72%_20%]"
              />
              {/* Left-weighted editorial scrim so portrait stays crisp on the right while copy reads cleanly on the left */}
              <div
                className="absolute inset-0"
                style={{
                  background: isLight
                    ? "linear-gradient(90deg, rgba(125,180,216,0.92) 0%, rgba(125,180,216,0.68) 44%, rgba(125,180,216,0.08) 78%)"
                    : `linear-gradient(90deg, ${chapter.theme.bg}F0 0%, ${chapter.theme.bg}B8 46%, ${chapter.theme.bg}20 82%)`,
                }}
              />
            </div>

            <div className="chapter-content relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10">
              <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h2 className="font-editorial text-[clamp(3rem,7.2vw,6.25rem)] leading-[0.92] tracking-[-0.03em]">
                    {chapter.title}{" "}
                    <span
                      className="italic font-normal"
                      style={{
                        color: isLight ? "#091017" : chapter.theme.accent,
                      }}
                    >
                      {chapter.italicWord}
                    </span>
                  </h2>

                  <div
                    className="mt-4 font-mono text-xs uppercase tracking-[0.24em]"
                    style={{ color: chapter.theme.muted }}
                  >
                    {chapter.chapterLabel}
                  </div>

                  <p
                    className="mt-6 max-w-lg text-base leading-relaxed md:text-lg"
                    style={{
                      color: isLight ? "#10202E" : "#E5E7EB",
                    }}
                  >
                    {chapter.description}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <MagneticButton
                      type="button"
                      onClick={() => {
                        onSelectCollection(chapter.collection);
                        const el = document.querySelector("#collection");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      style={{
                        backgroundColor: chapter.theme.text,
                        color: chapter.theme.bg,
                      }}
                      className="inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-xs font-medium uppercase tracking-[0.22em] transition-transform hover:scale-[1.02]"
                    >
                      <span>{chapter.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(featuredProduct)}
                      style={{
                        borderColor: chapter.theme.border,
                        color: chapter.theme.text,
                      }}
                      className="inline-flex h-12 items-center gap-2 rounded-full border px-6 text-xs uppercase tracking-[0.2em] backdrop-blur-sm transition-opacity hover:opacity-80"
                    >
                      Inspect {featuredProduct.name}
                    </button>
                  </div>
                </div>

                {/* Floating Featured Frame Card */}
                <div className="lg:col-span-5 lg:flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(featuredProduct)}
                    style={{
                      backgroundColor: isLight
                        ? "rgba(9, 16, 23, 0.88)"
                        : chapter.theme.surface,
                      borderColor: chapter.theme.border,
                    }}
                    className="group w-full max-w-sm overflow-hidden rounded-2xl border p-4 text-left text-[#F2F4F8] shadow-2xl backdrop-blur-md transition-transform duration-500 hover:-translate-y-1.5"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#070709]">
                      <Image
                        src={featuredProduct.image}
                        alt={featuredProduct.name}
                        fill
                        sizes="(max-width: 768px) 90vw, 380px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <div className="font-editorial text-2xl">
                          {featuredProduct.name}
                        </div>
                        <div className="mt-0.5 text-xs text-[#C8CCD4]">
                          {featuredProduct.subtitle}
                        </div>
                      </div>
                      <div className="font-mono text-sm tabular-nums text-[#F2F4F8]">
                        €{featuredProduct.price}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
