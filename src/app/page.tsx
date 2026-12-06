"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FloatingShowcase } from "@/components/FloatingShowcase";
import { SequenceScrub } from "@/components/SequenceScrub";
import { CampaignChapters } from "@/components/CampaignChapters";
import { CollectionCatalog } from "@/components/CollectionCatalog";
import { ProductModal } from "@/components/ProductModal";
import { BagDrawer } from "@/components/BagDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { Footer } from "@/components/Footer";
import type { CollectionId, EyewearProduct } from "@/data/products";

const EyewearCanvas3D = dynamic(
  () =>
    import("@/components/EyewearCanvas3D").then((mod) => mod.EyewearCanvas3D),
  {
    ssr: false,
    loading: () => (
      <section
        id="atelier-3d"
        className="flex min-h-[620px] items-center justify-center border-t border-white/10 bg-[#070709] font-mono text-xs uppercase tracking-[0.22em] text-[#8B92A1]"
      >
        Initializing 3D Optical Studio…
      </section>
    ),
  }
);

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<EyewearProduct | null>(
    null
  );
  const [activeCollection, setActiveCollection] = useState<
    CollectionId | "all"
  >("all");
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <Preloader />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#F2F4F8] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#070709]"
      >
        Skip to main content
      </a>

      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main id="main-content" className="relative">
        <HeroSection onSelectProduct={setSelectedProduct} />

        <FloatingShowcase onSelectProduct={setSelectedProduct} />

        <EyewearCanvas3D onSelectProduct={setSelectedProduct} />

        <CampaignChapters
          onSelectCollection={setActiveCollection}
          onSelectProduct={setSelectedProduct}
        />

        <SequenceScrub />

        <CollectionCatalog
          activeCollection={activeCollection}
          onChangeCollection={setActiveCollection}
          onSelectProduct={setSelectedProduct}
        />
      </main>

      <Footer onSelectCollection={setActiveCollection} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <BagDrawer />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />
    </>
  );
}
