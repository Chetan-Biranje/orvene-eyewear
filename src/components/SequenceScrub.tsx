"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SEQUENCE_FRAMES = [
  {
    src: "/images/seq-01.jpg",
    label: "Front Elevation · 0°",
    title: "Cold-Forged Titanium Bridge",
    detail:
      "Milled from a solid 4mm Grade-5 Japanese beta-titanium bar for zero torsional flex.",
    spec: "52□19—145 · ZERO TORSION",
  },
  {
    src: "/images/seq-02.jpg",
    label: "Sculpted Turn · 35°",
    title: "Hand-Beveled Obsidian Rim",
    detail:
      "6mm cured cellulose acetate chamfered at 35° to catch specular gallery lighting.",
    spec: "96H BEECHWOOD TUMBLE",
  },
  {
    src: "/images/frame-nocturne-alt.jpg",
    label: "Studio Tension · 55°",
    title: "Custom 5-Barrel Hinge",
    detail:
      "Dual-pinned sterling-plated barrel hinges calibrated for fluid, weighted temple closure.",
    spec: "5-BARREL · STERLING CORE",
  },
  {
    src: "/images/frame-nocturne.jpg",
    label: "Mirror Study · 75°",
    title: "Smoked Mineral Optics",
    detail:
      "2mm Carl Zeiss optical mineral glass with six-layer internal anti-reflective coating.",
    spec: "CAT. 3 · 100% UVA/UVB",
  },
];

export function SequenceScrub() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const progressRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);
  const [percent, setPercent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // Draw blended sequence frame onto HTML5 canvas
  const drawFrame = (progress: number) => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || imgs.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.floor(rect.width * dpr));
    const targetH = Math.max(1, Math.floor(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const total = imgs.length - 1;
    const scaled = Math.max(0, Math.min(total, progress * total));
    const idxA = Math.floor(scaled);
    const idxB = Math.min(total, idxA + 1);
    const blend = scaled - idxA;

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.fillStyle = "#070709";
    ctx.fillRect(0, 0, targetW, targetH);

    const drawCover = (img: HTMLImageElement, alpha: number, zoomBoost: number) => {
      if (!img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      const scale =
        Math.max(targetW / img.naturalWidth, targetH / img.naturalHeight) *
        (1 + zoomBoost);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (targetW - dw) / 2;
      const dy = (targetH - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    const imgA = imgs[idxA];
    const imgB = imgs[idxB];
    const subtleZoom = progress * 0.06;

    if (imgA) drawCover(imgA, 1 - blend, subtleZoom);
    if (imgB && idxB !== idxA) drawCover(imgB, blend, subtleZoom);

    // Subtle moving optical light sweep across the dark studio background
    const sweepX = targetW * (0.15 + progress * 0.7);
    const grad = ctx.createRadialGradient(
      sweepX,
      targetH * 0.35,
      10,
      sweepX,
      targetH * 0.35,
      targetW * 0.45
    );
    grad.addColorStop(0, "rgba(212, 216, 224, 0.08)");
    grad.addColorStop(0.5, "rgba(90, 18, 33, 0.06)");
    grad.addColorStop(1, "rgba(7, 7, 9, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, targetW, targetH);
  };

  useEffect(() => {
    let mounted = true;
    const loadedImgs: HTMLImageElement[] = [];
    let readyCount = 0;

    SEQUENCE_FRAMES.forEach((frame, i) => {
      const img = new window.Image();
      img.src = frame.src;
      img.onload = () => {
        readyCount += 1;
        if (mounted && readyCount === 1) {
          setLoaded(true);
          drawFrame(progressRef.current);
        } else if (mounted && i === 0) {
          drawFrame(progressRef.current);
        }
      };
      loadedImgs[i] = img;
    });

    imagesRef.current = loadedImgs;

    const handleResize = () => drawFrame(progressRef.current);
    window.addEventListener("resize", handleResize);
    return () => {
      mounted = false;
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=160%",
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          drawFrame(self.progress);
          const pct = Math.round(self.progress * 100);
          setPercent(pct);
          const stage = Math.min(
            SEQUENCE_FRAMES.length - 1,
            Math.floor(self.progress * SEQUENCE_FRAMES.length)
          );
          setActiveStage(stage);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const jumpToStage = (idx: number) => {
    const p = idx / (SEQUENCE_FRAMES.length - 1);
    progressRef.current = p;
    setActiveStage(idx);
    setPercent(Math.round(p * 100));
    drawFrame(p);
  };

  const currentFrame = SEQUENCE_FRAMES[activeStage];

  return (
    <section
      id="sequence"
      ref={containerRef}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden border-t border-white/10 bg-[#070709] py-20 md:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-editorial text-4xl leading-[0.95] tracking-[-0.025em] text-[#F2F4F8] sm:text-5xl md:text-6xl">
              Optical <span className="italic text-[#D4D8E0]">Dissection</span>
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#B5BCC9]">
              Scroll-calibrated frame study revealing Nocturne 01 tolerances
              across four studio elevations.
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-[#D4D8E0]">
            <span>SEQUENCE SCRUB</span>
            <span className="rounded-full border border-white/15 px-3 py-1 tabular-nums">
              {percent}%
            </span>
          </div>
        </div>

        {/* Center Sequence Canvas */}
        <div className="relative my-6 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#070709] min-h-[340px] md:min-h-[440px]">
          <canvas
            ref={canvasRef}
            aria-label="Scroll-animated eyewear studio sequence"
            className="h-full w-full block"
          />

          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#8B92A1]">
              Calibrating Optics…
            </div>
          )}

          {/* Editorial Callout Overlay */}
          <div className="pointer-events-none absolute inset-x-5 bottom-5 flex flex-col justify-between gap-4 md:inset-x-8 md:bottom-8 md:flex-row md:items-end">
            <div className="max-w-md rounded-xl border border-white/15 bg-[#070709]/80 p-5 backdrop-blur-md">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9A441]">
                {currentFrame.label}
              </div>
              <h3 className="mt-1.5 font-editorial text-2xl text-[#F2F4F8] md:text-3xl">
                {currentFrame.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D4D8E0] md:text-sm">
                {currentFrame.detail}
              </p>
            </div>

            <div className="rounded-full border border-white/15 bg-[#070709]/80 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F8] backdrop-blur-md">
              {currentFrame.spec}
            </div>
          </div>
        </div>

        {/* Accessible manual frame selector + scrub bar */}
        <div className="space-y-3">
          <div className="h-[2px] w-full overflow-hidden bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#5A1221] via-[#D4D8E0] to-[#D9A441] transition-[width] duration-150"
              style={{ width: `${Math.max(4, percent)}%` }}
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SEQUENCE_FRAMES.map((frame, idx) => (
              <button
                key={frame.label}
                type="button"
                onClick={() => jumpToStage(idx)}
                className={`flex h-11 items-center justify-between rounded-lg border px-3 text-left font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  activeStage === idx
                    ? "border-[#F2F4F8] bg-white/10 text-white"
                    : "border-white/10 text-[#8B92A1] hover:border-white/30 hover:text-[#D4D8E0]"
                }`}
              >
                <span className="truncate">{frame.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
