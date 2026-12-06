export type CollectionId = "obsidian" | "aurelia" | "bordeaux" | "horizon";

export type FrameShape3D = "architectural" | "aviator" | "octagonal" | "shield";

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  frameHex: string;
  metalHex: string;
  lensHex: string;
  lensOpacity: number;
  frameFinish: string;
  lensTint: string;
}

export interface EyewearProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  collection: CollectionId;
  collectionLabel: string;
  price: number;
  tagline: string;
  description: string;
  dimensions: string;
  weight: string;
  uvRating: string;
  craftOrigin: string;
  materials: string[];
  image: string;
  campaignImage: string;
  shape3D: FrameShape3D;
  featured?: boolean;
  variants: ProductVariant[];
}

export interface CampaignChapter {
  id: string;
  collection: CollectionId;
  chapterLabel: string;
  title: string;
  italicWord: string;
  description: string;
  image: string;
  theme: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    border: string;
    isLight?: boolean;
  };
  ctaLabel: string;
  featuredProductId: string;
}

export const COLLECTIONS: {
  id: CollectionId | "all";
  label: string;
  sublabel: string;
  accent: string;
}[] = [
  { id: "all", label: "All Silhouettes", sublabel: "06 Architectural Editions", accent: "#C8CCD4" },
  { id: "obsidian", label: "Obsidian", sublabel: "Charcoal & Brushed Silver", accent: "#E2E5EC" },
  { id: "aurelia", label: "Aurelia", sublabel: "Molten Gold & Amber", accent: "#D9A441" },
  { id: "bordeaux", label: "Bordeaux", sublabel: "Deep Burgundy Acetate", accent: "#9B233B" },
  { id: "horizon", label: "Horizon", sublabel: "Titanium & Sky Polarized", accent: "#74B4DC" },
];

export const PRODUCTS: EyewearProduct[] = [
  {
    id: "nocturne-01",
    slug: "nocturne-01",
    name: "Nocturne 01",
    subtitle: "Sculpted Obsidian & Titanium",
    collection: "obsidian",
    collectionLabel: "Obsidian Nocturne",
    price: 680,
    tagline: "Monolithic browline precision milled from Japanese beta-titanium and obsidian acetate.",
    description:
      "Conceived in our Paris studio, Nocturne 01 balances architectural sharpness with featherweight equilibrium. A dual-stepped titanium brow bar anchors beveled 6mm charcoal cellulose acetate, fitted with anti-reflective smoked mineral glass.",
    dimensions: "52□19—145",
    weight: "26g",
    uvRating: "CAT. 3 · 100% UVA/UVB",
    craftOrigin: "Hand-finished in Sabae & Milan",
    materials: [
      "Grade-5 Japanese Beta-Titanium",
      "6mm Cured Obsidian Acetate",
      "Zeiss Smoked Mineral Glass",
      "Custom 5-Barrel Silver Hinge",
    ],
    image: "/images/frame-nocturne.jpg",
    campaignImage: "/images/hero-campaign.jpg",
    shape3D: "architectural",
    featured: true,
    variants: [
      {
        id: "nocturne-silver",
        name: "Obsidian / Brushed Silver",
        sku: "ORV-N01-OBS",
        frameHex: "#141519",
        metalHex: "#D2D6DF",
        lensHex: "#15171E",
        lensOpacity: 0.78,
        frameFinish: "Matte Obsidian & Brushed Silver",
        lensTint: "Deep Charcoal Smoke",
      },
      {
        id: "nocturne-burgundy",
        name: "Charcoal / Bordeaux Tint",
        sku: "ORV-N01-BDX",
        frameHex: "#1C1418",
        metalHex: "#B8BFC9",
        lensHex: "#5D1727",
        lensOpacity: 0.72,
        frameFinish: "Satin Charcoal & Gunmetal",
        lensTint: "Oxblood Gradient",
      },
      {
        id: "nocturne-gold",
        name: "Onyx / Champagne Gold",
        sku: "ORV-N01-GLD",
        frameHex: "#121215",
        metalHex: "#D8A94E",
        lensHex: "#694B1C",
        lensOpacity: 0.7,
        frameFinish: "Polished Onyx & 18k Gold Plate",
        lensTint: "Warm Amber Smoke",
      },
    ],
  },
  {
    id: "aurelia-02",
    slug: "aurelia-02",
    name: "Aurelia 02",
    subtitle: "Molten Gold Geometric",
    collection: "aurelia",
    collectionLabel: "Aurelia Solar",
    price: 740,
    tagline: "Fluid molten-gold titanium wire framing luminous amber-washed mineral optics.",
    description:
      "A study in warm chiaroscuro light. Aurelia 02 pairs ultra-thin cold-forged champagne gold titanium rims with suspended double-bridge geometry and custom amber-gold gradient lenses engineered for golden-hour clarity.",
    dimensions: "54□18—148",
    weight: "21g",
    uvRating: "CAT. 2 · SOLAR AMBER",
    craftOrigin: "Hand-forged in Sabae, Japan",
    materials: [
      "18k Champagne Gold Plated Titanium",
      "Suspended Double Nose Bridge",
      "Warm Amber Gradient Mineral Lens",
      "Counter-weighted Temple Tips",
    ],
    image: "/images/frame-aurelia.jpg",
    campaignImage: "/images/campaign-gold.jpg",
    shape3D: "aviator",
    featured: true,
    variants: [
      {
        id: "aurelia-amber",
        name: "Champagne Gold / Amber",
        sku: "ORV-A02-AMB",
        frameHex: "#C99A3E",
        metalHex: "#E6C16C",
        lensHex: "#B56E22",
        lensOpacity: 0.62,
        frameFinish: "Brushed Champagne Gold",
        lensTint: "Molten Amber Gradient",
      },
      {
        id: "aurelia-obsidian",
        name: "Antique Bronze / Obsidian",
        sku: "ORV-A02-ONX",
        frameHex: "#694D26",
        metalHex: "#B88C4A",
        lensHex: "#1B1815",
        lensOpacity: 0.82,
        frameFinish: "Brushed Dark Bronze",
        lensTint: "Espresso Smoke",
      },
      {
        id: "aurelia-sky",
        name: "Pale Gold / Horizon Blue",
        sku: "ORV-A02-SKY",
        frameHex: "#D2B57B",
        metalHex: "#E7CFA0",
        lensHex: "#4E8BB5",
        lensOpacity: 0.64,
        frameFinish: "Satin Pale Gold",
        lensTint: "Cerulean Wash",
      },
    ],
  },
  {
    id: "valmont-03",
    slug: "valmont-03",
    name: "Bordeaux 03",
    subtitle: "Beveled Oxblood Acetate",
    collection: "bordeaux",
    collectionLabel: "Atelier Bordeaux",
    price: 620,
    tagline: "Hand-carved 8mm translucent burgundy acetate with chamfered inner light catchers.",
    description:
      "Milled from aged Italian Mazzucchelli cellulose acetate and tumbled for 96 hours in beechwood chips, Bordeaux 03 catches ambient light along deep wine-red facets while sterling-silver core wires remain visible through the temples.",
    dimensions: "50□21—145",
    weight: "34g",
    uvRating: "CAT. 3 · ANTI-GLARE",
    craftOrigin: "Carved in Cadore, Italy",
    materials: [
      "8mm Aged Mazzucchelli Oxblood Acetate",
      "Engraved Sterling Silver Wire Core",
      "35-Degree Interior Facet Bevel",
      "Rose-Charcoal CR-39 Optics",
    ],
    image: "/images/frame-bordeaux.jpg",
    campaignImage: "/images/campaign-burgundy.jpg",
    shape3D: "octagonal",
    featured: true,
    variants: [
      {
        id: "bordeaux-oxblood",
        name: "Oxblood / Charcoal Rose",
        sku: "ORV-B03-OXB",
        frameHex: "#5A1221",
        metalHex: "#D4D7DF",
        lensHex: "#26151B",
        lensOpacity: 0.78,
        frameFinish: "Translucent Deep Burgundy",
        lensTint: "Smoked Plum Charcoal",
      },
      {
        id: "bordeaux-noir",
        name: "Obsidian / Crimson Flash",
        sku: "ORV-B03-NCR",
        frameHex: "#151214",
        metalHex: "#C4C9D2",
        lensHex: "#6E182B",
        lensOpacity: 0.7,
        frameFinish: "High-Gloss Piano Black",
        lensTint: "Burgundy Mirror Tint",
      },
      {
        id: "bordeaux-amber",
        name: "Claret / Warm Gold",
        sku: "ORV-B03-CLG",
        frameHex: "#47101C",
        metalHex: "#D9A84F",
        lensHex: "#8B5723",
        lensOpacity: 0.66,
        frameFinish: "Satin Claret Acetate",
        lensTint: "Golden Cognac",
      },
    ],
  },
  {
    id: "celeste-04",
    slug: "celeste-04",
    name: "Céleste 04",
    subtitle: "Titanium & Sky Polarized",
    collection: "horizon",
    collectionLabel: "Horizon Solaris",
    price: 790,
    tagline: "High-altitude brushed titanium silhouette paired with optical sky-blue polarized lenses.",
    description:
      "Built for blinding architectural daylight and alpine reflection. Céleste 04 pairs laser-cut titanium brow architecture with cool cerulean polarized nylon optics that strip glare while amplifying architectural contrast.",
    dimensions: "55□17—145",
    weight: "19g",
    uvRating: "CAT. 3 · POLARIZED SKY",
    craftOrigin: "Engineered in Milan & Sabae",
    materials: [
      "Aerospace Brushed Silver Titanium",
      "Polarized Cerulean Nylon Lenses",
      "Screwless Tension Hinge System",
      "Hydrophobic Oleophobic Coating",
    ],
    image: "/images/frame-celeste.jpg",
    campaignImage: "/images/campaign-skyblue.jpg",
    shape3D: "shield",
    featured: true,
    variants: [
      {
        id: "celeste-sky",
        name: "Brushed Silver / Sky Blue",
        sku: "ORV-C04-SKY",
        frameHex: "#BCC4CE",
        metalHex: "#E8ECF2",
        lensHex: "#4D8EBD",
        lensOpacity: 0.65,
        frameFinish: "Raw Brushed Titanium",
        lensTint: "Alpine Sky Polarized",
      },
      {
        id: "celeste-silver",
        name: "Palladium / Ice Mirror",
        sku: "ORV-C04-ICE",
        frameHex: "#9DA4B0",
        metalHex: "#DFE4EC",
        lensHex: "#80ACC9",
        lensOpacity: 0.72,
        frameFinish: "Mirror Palladium",
        lensTint: "Glacier Silver Flash",
      },
      {
        id: "celeste-obsidian",
        name: "Gunmetal / Deep Cobalt",
        sku: "ORV-C04-COB",
        frameHex: "#2B303A",
        metalHex: "#7A8494",
        lensHex: "#1E4266",
        lensOpacity: 0.8,
        frameFinish: "Anodized Gunmetal",
        lensTint: "Midnight Cobalt",
      },
    ],
  },
  {
    id: "monolith-05",
    slug: "monolith-05",
    name: "Monolith 05",
    subtitle: "Charcoal Octagonal Horn",
    collection: "obsidian",
    collectionLabel: "Obsidian Nocturne",
    price: 710,
    tagline: "Faceted octagonal charcoal frame anchored by a sculpted gunmetal bridge.",
    description:
      "Architectural geometry distilled into a bold unisex silhouette. Monolith 05 features sharply chamfered outer temples, custom-cast titanium nose pads, and deep neutral-grey mineral optics for zero color distortion.",
    dimensions: "49□22—146",
    weight: "31g",
    uvRating: "CAT. 3 · NEUTRAL GREY",
    craftOrigin: "Handcrafted in Paris & Cadore",
    materials: [
      "High-Density Charcoal Acetate",
      "Cast Titanium Saddle Bridge",
      "True-Neutral Mineral Optics",
      "Diamond-Faceted Rim Edges",
    ],
    image: "/images/frame-monolith.jpg",
    campaignImage: "/images/hero-campaign.jpg",
    shape3D: "octagonal",
    variants: [
      {
        id: "monolith-charcoal",
        name: "Charcoal / Gunmetal",
        sku: "ORV-M05-CHR",
        frameHex: "#1F2127",
        metalHex: "#949BA8",
        lensHex: "#191B21",
        lensOpacity: 0.82,
        frameFinish: "Brushed Horn Charcoal",
        lensTint: "Neutral Slate",
      },
      {
        id: "monolith-silver",
        name: "Obsidian / Silver Core",
        sku: "ORV-M05-SLV",
        frameHex: "#0E0F12",
        metalHex: "#DCDFE6",
        lensHex: "#20232B",
        lensOpacity: 0.78,
        frameFinish: "Obsidian Matte",
        lensTint: "Graphite Wash",
      },
    ],
  },
  {
    id: "solaris-06",
    slug: "solaris-06",
    name: "Solaris 06",
    subtitle: "Rimless Amber Shield",
    collection: "aurelia",
    collectionLabel: "Aurelia Solar",
    price: 830,
    tagline: "Continuous curved amber-gold optical shield suspended on sculpted rose-gold temples.",
    description:
      "Our most radical expression of lightness. Solaris 06 eliminates the exterior chassis entirely, allowing a single toric-curved amber-gold optical shield to float across the face via tension-mounted titanium temples.",
    dimensions: "136□0—140",
    weight: "17g",
    uvRating: "CAT. 2 · TORIC GOLD",
    craftOrigin: "Precision-cut in Sabae, Japan",
    materials: [
      "Single-Piece Toric Shield Lens",
      "18k Rose-Gold Titanium Temples",
      "Invisible Flush Pin Mounts",
      "Internal Anti-Reflective Coat",
    ],
    image: "/images/frame-solaris.jpg",
    campaignImage: "/images/campaign-gold.jpg",
    shape3D: "shield",
    variants: [
      {
        id: "solaris-gold",
        name: "Rose Gold / Amber Shield",
        sku: "ORV-S06-GLD",
        frameHex: "#D19E4B",
        metalHex: "#E7BE73",
        lensHex: "#C78028",
        lensOpacity: 0.62,
        frameFinish: "18k Rose Gold Titanium",
        lensTint: "Solar Amber Flash",
      },
      {
        id: "solaris-burgundy",
        name: "Silver / Bordeaux Shield",
        sku: "ORV-S06-BDX",
        frameHex: "#C4C9D4",
        metalHex: "#E2E6EE",
        lensHex: "#7A1F33",
        lensOpacity: 0.68,
        frameFinish: "Brushed Silver Titanium",
        lensTint: "Burgundy Horizon",
      },
      {
        id: "solaris-sky",
        name: "Titanium / Azure Shield",
        sku: "ORV-S06-AZR",
        frameHex: "#BAC3CF",
        metalHex: "#DFE5EE",
        lensHex: "#5594C4",
        lensOpacity: 0.64,
        frameFinish: "Satin Titanium",
        lensTint: "Azure Sky Tint",
      },
    ],
  },
];

export const CAMPAIGN_CHAPTERS: CampaignChapter[] = [
  {
    id: "chapter-gold",
    collection: "aurelia",
    chapterLabel: "Campaign Chapter I · Aurelia Solar",
    title: "Molten Light &",
    italicWord: "Amber",
    description:
      "Cold-forged champagne gold titanium suspended in warm chiaroscuro. Engineered to filter harsh zenith glare into honeyed architectural contrast.",
    image: "/images/campaign-gold.jpg",
    theme: {
      bg: "#120D06",
      surface: "#1C140A",
      text: "#F7EFE0",
      muted: "#C7AF82",
      accent: "#E3AF4A",
      border: "rgba(227, 175, 74, 0.24)",
    },
    ctaLabel: "Explore Aurelia",
    featuredProductId: "aurelia-02",
  },
  {
    id: "chapter-burgundy",
    collection: "bordeaux",
    chapterLabel: "Campaign Chapter II · Atelier Bordeaux",
    title: "Carved in",
    italicWord: "Oxblood",
    description:
      "Eight-millimeter Italian Mazzucchelli cellulose acetate, hand-beveled along interior planes so deep burgundy light catches every movement.",
    image: "/images/campaign-burgundy.jpg",
    theme: {
      bg: "#16070B",
      surface: "#240B12",
      text: "#F8ECEE",
      muted: "#C998A3",
      accent: "#B8304F",
      border: "rgba(184, 48, 79, 0.28)",
    },
    ctaLabel: "Explore Bordeaux",
    featuredProductId: "valmont-03",
  },
  {
    id: "chapter-skyblue",
    collection: "horizon",
    chapterLabel: "Campaign Chapter III · Horizon Solaris",
    title: "High-Altitude",
    italicWord: "Cerulean",
    description:
      "Inspired by crisp alpine sky-lines and brushed palladium. Featherweight polarized nylon lenses calibrate intense daylight with crystalline stillness.",
    image: "/images/campaign-skyblue.jpg",
    theme: {
      bg: "#7DB4D8",
      surface: "#6BA3C8",
      text: "#091017",
      muted: "#1A2E3F",
      accent: "#0A0B0E",
      border: "rgba(9, 16, 23, 0.2)",
      isLight: true,
    },
    ctaLabel: "Explore Horizon",
    featuredProductId: "celeste-04",
  },
];
