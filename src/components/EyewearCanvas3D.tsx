"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { Plus, RotateCcw, Sparkles } from "lucide-react";
import {
  PRODUCTS,
  type EyewearProduct,
  type FrameShape3D,
  type ProductVariant,
} from "@/data/products";
import { useBag } from "@/context/BagContext";
import { MagneticButton } from "./MagneticButton";

type LightingMood = "obsidian" | "gold" | "sky";

interface EyewearModelProps {
  shapeType: FrameShape3D;
  variant: ProductVariant;
  autoRotate: boolean;
}

function createLensContour(shapeType: FrameShape3D, width: number, height: number) {
  const path = new THREE.Path();
  const hw = width / 2;
  const hh = height / 2;

  if (shapeType === "aviator") {
    path.moveTo(-hw * 0.85, hh * 0.85);
    path.quadraticCurveTo(0, hh * 1.05, hw * 0.92, hh * 0.72);
    path.quadraticCurveTo(hw * 1.05, -hh * 0.15, hw * 0.65, -hh * 0.95);
    path.quadraticCurveTo(0, -hh * 1.15, -hw * 0.68, -hh * 0.65);
    path.quadraticCurveTo(-hw * 1.0, 0.05, -hw * 0.85, hh * 0.85);
  } else if (shapeType === "octagonal") {
    path.moveTo(-hw * 0.68, hh);
    path.lineTo(hw * 0.68, hh);
    path.lineTo(hw, hh * 0.45);
    path.lineTo(hw * 0.92, -hh * 0.52);
    path.lineTo(hw * 0.55, -hh);
    path.lineTo(-hw * 0.55, -hh);
    path.lineTo(-hw * 0.92, -hh * 0.52);
    path.lineTo(-hw, hh * 0.45);
    path.closePath();
  } else {
    // Architectural squared contour with beveled corner radius
    const r = Math.min(hw, hh) * 0.28;
    path.moveTo(-hw + r, hh);
    path.lineTo(hw - r, hh);
    path.quadraticCurveTo(hw, hh, hw, hh - r);
    path.lineTo(hw * 0.94, -hh + r * 1.2);
    path.quadraticCurveTo(hw * 0.9, -hh, hw * 0.62, -hh);
    path.lineTo(-hw * 0.62, -hh);
    path.quadraticCurveTo(-hw * 0.9, -hh, -hw * 0.94, -hh + r * 1.2);
    path.lineTo(-hw, hh - r);
    path.quadraticCurveTo(-hw, hh, -hw + r, hh);
  }

  return path;
}

function createRimShape(
  shapeType: FrameShape3D,
  outerW: number,
  outerH: number,
  rimThickness: number
) {
  const outer = new THREE.Shape();
  const hw = outerW / 2;
  const hh = outerH / 2;

  if (shapeType === "aviator") {
    outer.moveTo(-hw * 0.88, hh * 0.88);
    outer.quadraticCurveTo(0, hh * 1.08, hw * 0.94, hh * 0.74);
    outer.quadraticCurveTo(hw * 1.08, -hh * 0.16, hw * 0.67, -hh * 0.98);
    outer.quadraticCurveTo(0, -hh * 1.18, -hw * 0.7, -hh * 0.68);
    outer.quadraticCurveTo(-hw * 1.03, 0.05, -hw * 0.88, hh * 0.88);
  } else if (shapeType === "octagonal") {
    outer.moveTo(-hw * 0.7, hh);
    outer.lineTo(hw * 0.7, hh);
    outer.lineTo(hw, hh * 0.46);
    outer.lineTo(hw * 0.94, -hh * 0.54);
    outer.lineTo(hw * 0.56, -hh);
    outer.lineTo(-hw * 0.56, -hh);
    outer.lineTo(-hw * 0.94, -hh * 0.54);
    outer.lineTo(-hw, hh * 0.46);
    outer.closePath();
  } else {
    const r = Math.min(hw, hh) * 0.3;
    outer.moveTo(-hw + r, hh);
    outer.lineTo(hw - r, hh);
    outer.quadraticCurveTo(hw, hh, hw, hh - r);
    outer.lineTo(hw * 0.95, -hh + r * 1.2);
    outer.quadraticCurveTo(hw * 0.92, -hh, hw * 0.64, -hh);
    outer.lineTo(-hw * 0.64, -hh);
    outer.quadraticCurveTo(-hw * 0.92, -hh, -hw * 0.95, -hh + r * 1.2);
    outer.lineTo(-hw, hh - r);
    outer.quadraticCurveTo(-hw, hh, -hw + r, hh);
  }

  const hole = createLensContour(
    shapeType,
    outerW - rimThickness * 2,
    outerH - rimThickness * 2
  );
  outer.holes.push(hole);

  const lensShape = new THREE.Shape();
  const lensPts = hole.getPoints(36);
  if (lensPts.length > 0) {
    lensShape.moveTo(lensPts[0].x, lensPts[0].y);
    for (let i = 1; i < lensPts.length; i++) {
      lensShape.lineTo(lensPts[i].x, lensPts[i].y);
    }
    lensShape.closePath();
  }

  return { outer, lensShape };
}

function EyewearSculpture({
  shapeType,
  variant,
  autoRotate,
}: EyewearModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const isShield = shapeType === "shield";
    const isAviator = shapeType === "aviator";
    const rimW = isAviator ? 1.18 : 1.14;
    const rimH = isAviator ? 0.92 : 0.88;
    const rimThick = isAviator ? 0.055 : shapeType === "octagonal" ? 0.115 : 0.095;

    const { outer, lensShape } = createRimShape(
      shapeType,
      rimW,
      rimH,
      rimThick
    );

    const rimGeo = new THREE.ExtrudeGeometry(outer, {
      depth: shapeType === "octagonal" ? 0.12 : 0.085,
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.018,
      bevelSegments: 5,
      curveSegments: 28,
    });
    rimGeo.center();

    const lensGeo = new THREE.ExtrudeGeometry(lensShape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2,
      curveSegments: 28,
    });
    lensGeo.center();

    // Panoramic toric shield geometry
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(-1.42, 0.44);
    shieldShape.quadraticCurveTo(0, 0.56, 1.42, 0.44);
    shieldShape.lineTo(1.34, -0.34);
    shieldShape.quadraticCurveTo(0.45, -0.46, 0.16, -0.2);
    shieldShape.quadraticCurveTo(0, -0.08, -0.16, -0.2);
    shieldShape.quadraticCurveTo(-0.45, -0.46, -1.34, -0.34);
    shieldShape.closePath();

    const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.012,
      bevelSegments: 4,
      curveSegments: 32,
    });
    shieldGeo.center();

    // Sculpted curved temple arm
    const templeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.14, 0),
      new THREE.Vector3(0.02, 0.14, -1.05),
      new THREE.Vector3(0.01, 0.09, -1.9),
      new THREE.Vector3(0, -0.16, -2.35),
    ]);
    const templeGeo = new THREE.TubeGeometry(templeCurve, 32, 0.036, 12, false);

    return { rimGeo, lensGeo, shieldGeo, templeGeo, isShield, isAviator };
  }, [shapeType]);

  useEffect(() => {
    return () => {
      geometries.rimGeo.dispose();
      geometries.lensGeo.dispose();
      geometries.shieldGeo.dispose();
      geometries.templeGeo.dispose();
    };
  }, [geometries]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (autoRotate) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  const frameMaterialProps = useMemo(
    () => ({
      color: variant.frameHex,
      metalness: shapeType === "aviator" || shapeType === "shield" ? 0.88 : 0.25,
      roughness: shapeType === "aviator" || shapeType === "shield" ? 0.18 : 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
    }),
    [variant.frameHex, shapeType]
  );

  const metalMaterialProps = useMemo(
    () => ({
      color: variant.metalHex,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.6,
    }),
    [variant.metalHex]
  );

  const lensMaterialProps = useMemo(
    () => ({
      color: variant.lensHex,
      metalness: 0.22,
      roughness: 0.04,
      transmission: 0.42,
      transparent: true,
      opacity: Math.max(0.65, variant.lensOpacity),
      ior: 1.54,
      thickness: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      reflectivity: 0.92,
    }),
    [variant.lensHex, variant.lensOpacity]
  );

  const eyeOffset = 0.72;

  return (
    <Float speed={1.5} rotationIntensity={0.14} floatIntensity={0.25}>
      <group
        ref={groupRef}
        position={[0, 0.05, 0.55]}
        rotation={[0.08, -0.32, 0]}
      >
        {geometries.isShield ? (
          <>
            {/* Panoramic Shield Lens */}
            <mesh geometry={geometries.shieldGeo} castShadow receiveShadow>
              <meshPhysicalMaterial {...lensMaterialProps} />
            </mesh>
            {/* Top Sculpted Titanium Brow Bar */}
            <mesh position={[0, 0.47, 0.01]} castShadow>
              <boxGeometry args={[2.82, 0.065, 0.075]} />
              <meshPhysicalMaterial {...metalMaterialProps} />
            </mesh>
          </>
        ) : (
          <>
            {/* Left & Right Sculpted Rims + Lenses */}
            <group position={[-eyeOffset, 0, 0]} rotation={[0, 0.07, 0]}>
              <mesh geometry={geometries.rimGeo} castShadow receiveShadow>
                <meshPhysicalMaterial {...frameMaterialProps} />
              </mesh>
              <mesh geometry={geometries.lensGeo} position={[0, 0, 0.01]}>
                <meshPhysicalMaterial {...lensMaterialProps} />
              </mesh>
            </group>

            <group position={[eyeOffset, 0, 0]} rotation={[0, -0.07, 0]}>
              <mesh geometry={geometries.rimGeo} castShadow receiveShadow>
                <meshPhysicalMaterial {...frameMaterialProps} />
              </mesh>
              <mesh geometry={geometries.lensGeo} position={[0, 0, 0.01]}>
                <meshPhysicalMaterial {...lensMaterialProps} />
              </mesh>
            </group>

            {/* Primary Metallic Saddle Bridge */}
            <mesh position={[0, 0.16, 0.02]} castShadow>
              <boxGeometry args={[0.38, 0.075, 0.075]} />
              <meshPhysicalMaterial {...metalMaterialProps} />
            </mesh>

            {/* Double Aviator Brow Bar */}
            {geometries.isAviator && (
              <mesh position={[0, 0.41, 0.02]} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 1.38, 16]} />
                <meshPhysicalMaterial {...metalMaterialProps} />
              </mesh>
            )}
          </>
        )}

        {/* Nose Pads */}
        <mesh position={[-0.18, -0.02, -0.07]} rotation={[0, 0.3, 0]}>
          <capsuleGeometry args={[0.022, 0.06, 6, 12]} />
          <meshPhysicalMaterial {...metalMaterialProps} />
        </mesh>
        <mesh position={[0.18, -0.02, -0.07]} rotation={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.022, 0.06, 6, 12]} />
          <meshPhysicalMaterial {...metalMaterialProps} />
        </mesh>

        {/* Left & Right 5-Barrel Hinges + Temples */}
        {[-1, 1].map((side) => {
          const xPos = side * (geometries.isShield ? 1.38 : 1.28);
          return (
            <group key={side} position={[xPos, 0.08, -0.05]}>
              {/* Hinge lug */}
              <mesh position={[-side * 0.03, 0.14, 0.03]} castShadow>
                <boxGeometry args={[0.12, 0.075, 0.085]} />
                <meshPhysicalMaterial {...metalMaterialProps} />
              </mesh>
              {/* 5-barrel pin detail */}
              <mesh
                position={[0, 0.14, -0.02]}
                rotation={[0, 0, 0]}
                castShadow
              >
                <cylinderGeometry args={[0.024, 0.024, 0.085, 16]} />
                <meshPhysicalMaterial {...metalMaterialProps} />
              </mesh>
              {/* Curved temple arm */}
              <mesh
                geometry={geometries.templeGeo}
                scale={[side, 1, 1]}
                castShadow
              >
                <meshPhysicalMaterial
                  color={
                    shapeType === "aviator" || shapeType === "shield"
                      ? variant.metalHex
                      : variant.frameHex
                  }
                  metalness={0.68}
                  roughness={0.22}
                  clearcoat={0.7}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface EyewearCanvas3DProps {
  onSelectProduct: (product: EyewearProduct) => void;
}

export function EyewearCanvas3D({ onSelectProduct }: EyewearCanvas3DProps) {
  const studioModels = PRODUCTS.slice(0, 4);
  const [selectedProductId, setSelectedProductId] = useState(
    studioModels[0].id
  );
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [mood, setMood] = useState<LightingMood>("obsidian");
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglReady] = useState(() => {
    if (typeof document === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        canvas.getContext("webgl2") || canvas.getContext("webgl")
      );
    } catch {
      return false;
    }
  });
  const { addItem } = useBag();

  const product =
    studioModels.find((p) => p.id === selectedProductId) ?? studioModels[0];
  const variant =
    product.variants[selectedVariantIdx] ?? product.variants[0];

  const handleModelChange = (id: string) => {
    setSelectedProductId(id);
    setSelectedVariantIdx(0);
  };

  const moodAccent =
    mood === "gold" ? "#E3AF4A" : mood === "sky" ? "#7DB4D8" : "#9B233B";

  const fallbackView = (
    <div className="relative flex h-full w-full items-center justify-center bg-[#090A0D]">
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes="(max-width: 1024px) 100vw, 65vw"
        className="object-cover"
      />
    </div>
  );

  return (
    <section
      id="atelier-3d"
      className="relative overflow-hidden border-t border-white/10 bg-[#070709] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-editorial text-4xl leading-[0.95] tracking-[-0.025em] text-[#F2F4F8] sm:text-5xl md:text-6xl">
              Three-Dimensional{" "}
              <span className="italic text-[#D4D8E0]">Atelier</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B5BCC9] md:text-base">
              Drag to orbit the sculpted titanium chassis, inspect bevel
              geometry, and preview mineral lens reflections under studio light.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "obsidian", label: "Obsidian Studio" },
                { id: "gold", label: "Molten Amber" },
                { id: "sky", label: "Alpine Sky" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMood(item.id)}
                className={`h-10 rounded-full border px-4 text-xs uppercase tracking-[0.18em] transition-all ${
                  mood === item.id
                    ? "border-[#F2F4F8] bg-white/12 text-white"
                    : "border-white/15 text-[#B5BCC9] hover:border-white/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 3D Viewport */}
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0B0C10] lg:col-span-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-700"
              style={{
                background: `radial-gradient(circle at 50% 42%, ${moodAccent}26 0%, rgba(7,7,9,0.92) 72%)`,
              }}
            />

            {webglReady ? (
              <CanvasErrorBoundary fallback={fallbackView}>
                <Canvas
                  shadows
                  dpr={[1, 2]}
                  camera={{ position: [0.3, 0.35, 3.8], fov: 36 }}
                  className="h-full w-full touch-pan-y"
                >
                  <Suspense fallback={null}>
                    <ambientLight intensity={0.45} />
                    <directionalLight
                      position={[4, 5, 4]}
                      intensity={1.5}
                      castShadow
                      color={mood === "gold" ? "#FFE4B5" : "#FFFFFF"}
                    />
                    <directionalLight
                      position={[-4, 2, -3]}
                      intensity={1.1}
                      color={moodAccent}
                    />
                    <Environment resolution={256}>
                      <Lightformer
                        form="rect"
                        intensity={3}
                        position={[0, 4, 2]}
                        scale={[6, 1.4, 1]}
                        color="#FFFFFF"
                      />
                      <Lightformer
                        form="rect"
                        intensity={2.2}
                        position={[-4, 1, 2]}
                        scale={[2, 4, 1]}
                        color={moodAccent}
                      />
                      <Lightformer
                        form="rect"
                        intensity={1.8}
                        position={[4, -1, 3]}
                        scale={[3, 2, 1]}
                        color="#E2E6EE"
                      />
                    </Environment>

                    <EyewearSculpture
                      shapeType={product.shape3D}
                      variant={variant}
                      autoRotate={autoRotate}
                    />

                    <ContactShadows
                      position={[0, -0.82, 0]}
                      opacity={0.55}
                      scale={7}
                      blur={2.4}
                      far={3}
                    />

                    <OrbitControls
                      enableZoom={false}
                      enablePan={false}
                      minPolarAngle={Math.PI / 3.2}
                      maxPolarAngle={Math.PI / 1.72}
                    />
                  </Suspense>
                </Canvas>
              </CanvasErrorBoundary>
            ) : (
              fallbackView
            )}

            {/* Studio Overlay Controls */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
              <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/15 bg-[#070709]/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D8E0] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#D9A441]" aria-hidden="true" />
                <span>Drag to Orbit · {variant.sku}</span>
              </div>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-pressed={autoRotate}
                className="pointer-events-auto inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-[#070709]/80 px-4 text-xs uppercase tracking-[0.18em] text-[#D4D8E0] backdrop-blur-md transition-colors hover:border-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{autoRotate ? "Pause Orbit" : "Auto Orbit"}</span>
              </button>
            </div>
          </div>

          {/* 3D Configuration Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#101116] p-6 md:p-8 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-[#B5BCC9]">
                  Silhouette Architecture
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {studioModels.map((item) => {
                    const active = item.id === product.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleModelChange(item.id)}
                        className={`flex h-11 items-center justify-between rounded-xl border px-3.5 text-left text-xs transition-all ${
                          active
                            ? "border-[#F2F4F8] bg-white/10 text-white"
                            : "border-white/12 bg-white/[0.02] text-[#B5BCC9] hover:border-white/35"
                        }`}
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="font-mono text-[10px] opacity-75">
                          €{item.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em]">
                  <span className="text-[#B5BCC9]">Material &amp; Tint</span>
                  <span className="font-mono text-[#F2F4F8]">{variant.name}</span>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {product.variants.map((v, idx) => {
                    const active = idx === selectedVariantIdx;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`flex h-12 items-center justify-between rounded-xl border px-3.5 text-xs transition-all ${
                          active
                            ? "border-[#F2F4F8] bg-white/10 text-white"
                            : "border-white/10 text-[#B5BCC9] hover:border-white/30"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="h-4 w-4 rounded-full border border-white/30"
                            style={{
                              background: `linear-gradient(135deg, ${v.frameHex} 50%, ${v.lensHex} 50%)`,
                            }}
                          />
                          <span>{v.frameFinish}</span>
                        </span>
                        <span className="font-mono text-[11px] opacity-80">
                          {v.lensTint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5 font-mono text-xs">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#8B92A1]">
                    Caliber
                  </div>
                  <div className="mt-1 text-[#F2F4F8]">{product.dimensions}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#8B92A1]">
                    Optics
                  </div>
                  <div className="mt-1 text-[#F2F4F8]">{product.uvRating}</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6">
              <MagneticButton
                type="button"
                onClick={() => addItem(product, variant)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F2F4F8] text-xs font-medium uppercase tracking-[0.22em] text-[#070709] transition-colors hover:bg-[#D9A441]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Acquire Edition — €{product.price}</span>
              </MagneticButton>
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="h-11 w-full rounded-full border border-white/15 text-xs uppercase tracking-[0.2em] text-[#D4D8E0] transition-colors hover:border-white/45 hover:text-white"
              >
                Full Specifications
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
