"use client";

import React, { useState } from "react";
import { ArrowUp, Check } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import type { CollectionId } from "@/data/products";

interface FooterProps {
  onSelectCollection: (col: CollectionId | "all") => void;
}

export function Footer({ onSelectCollection }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid private email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  const scrollToCollection = (col: CollectionId | "all") => {
    onSelectCollection(col);
    const el = document.querySelector("#collection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050507] pt-20 pb-12 text-[#D4D8E0]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-editorial text-5xl tracking-[-0.02em] text-[#F2F4F8] sm:text-6xl">
              ORVÈNE
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B5BCC9]">
              Architectural eyewear sculpted from Grade-5 Japanese titanium and
              aged Italian acetate. Private optical fittings by appointment in
              Paris &amp; Milan.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 max-w-md space-y-2"
            >
              <label
                htmlFor="atelier-dispatch"
                className="block text-xs uppercase tracking-[0.2em] text-[#D4D8E0]"
              >
                Private Salon Dispatch
              </label>
              <div className="flex gap-2">
                <input
                  id="atelier-dispatch"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setSubscribed(false);
                  }}
                  placeholder="client@atelier.com"
                  aria-describedby={error ? "dispatch-error" : undefined}
                  className="h-12 flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm text-[#F2F4F8] placeholder-[#8B92A1] focus:border-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 rounded-full bg-[#F2F4F8] px-6 text-xs font-medium uppercase tracking-[0.2em] text-[#070709] transition-colors hover:bg-[#D9A441]"
                >
                  {subscribed ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Joined
                    </span>
                  ) : (
                    "Request"
                  )}
                </button>
              </div>
              {error && (
                <p id="dispatch-error" role="alert" className="text-xs text-[#E57389]">
                  {error}
                </p>
              )}
              {subscribed && (
                <p aria-live="polite" className="text-xs text-[#D9A441]">
                  You are registered for seasonal Orvène trunk-show previews.
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#8B92A1]">
                Collections
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCollection("obsidian")}
                    className="transition-colors hover:text-white"
                  >
                    Obsidian Nocturne
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCollection("aurelia")}
                    className="transition-colors hover:text-white"
                  >
                    Aurelia Solar
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCollection("bordeaux")}
                    className="transition-colors hover:text-white"
                  >
                    Atelier Bordeaux
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToCollection("horizon")}
                    className="transition-colors hover:text-white"
                  >
                    Horizon Solaris
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#8B92A1]">
                Paris Salon
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#D4D8E0]">
                14 Rue Saint-Honoré
                <br />
                75001 Paris, France
              </p>
              <p className="mt-3 font-mono text-xs text-[#8B92A1]">
                TUE — SAT · 10:30–19:00
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#8B92A1]">
                Milan Studio
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#D4D8E0]">
                Via Brera 28
                <br />
                20121 Milano MI, Italy
              </p>
              <p className="mt-3 font-mono text-xs text-[#8B92A1]">
                PRIVATE FITTINGS ONLY
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B92A1]">
            © {new Date().getFullYear()} Orvène Optique · Architectural Eyewear
          </div>

          <MagneticButton
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll back to top"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-xs uppercase tracking-[0.2em] text-[#D4D8E0] transition-colors hover:border-white hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
