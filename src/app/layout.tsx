import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BagProvider } from "@/context/BagContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORVÈNE — Architectural Luxury Eyewear · Paris · Milan",
  description:
    "Sculpted beta-titanium, hand-beveled Mazzucchelli acetate, and mineral optics. Explore the ORVÈNE seasonal campaign and interactive 3D atelier.",
};

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${jost.variable} ${jetbrainsMono.variable} bg-[#070709] text-[#F2F4F8]`}
    >
      <body className="min-h-dvh bg-[#070709] text-[#F2F4F8] antialiased selection:bg-[#5A1221] selection:text-[#F2F4F8]">
        <BagProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </BagProvider>
      </body>
    </html>
  );
}
