"use client";

import React from "react";
import { BRAND_INFO } from "@/data/lionsden";

interface SanctuarySectionProps {
  onExploreFacility: () => void;
}

export default function SanctuarySection({ onExploreFacility }: SanctuarySectionProps) {
  return (
    <section
      id="academy"
      data-lion-section="academy"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-[#1D1F24] py-20 lg:py-28"
    >
      {/* Right-aligned overhead spotlight complementing the 3D Lion forge pose */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-full lg:w-1/2"
        style={{
          background:
            "radial-gradient(ellipse 65% 65% at 68% 45%, rgba(226,154,33,0.14) 0%, rgba(244,242,236,0.06) 35%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Column — Editorial Manifesto */}
        <div className="relative z-30 lg:col-span-7">
          <div className="font-mono-tech inline-block bg-[#8B909B] px-3 py-1.5 text-[11px] font-medium text-[#08090A]">
            01 / THE SANCTUARY
          </div>

          <h2
            className="font-display mt-6 text-[#F4F2EC]"
            style={{
              fontSize: "clamp(3.2rem, 7.2vw, 6.4rem)",
              lineHeight: 0.92,
            }}
          >
            FORGED IN IRON.
            <br />
            CROWNED IN GOLD.
          </h2>

          <p className="mt-7 max-w-[54ch] text-base leading-relaxed text-[#A6A8B0] sm:text-lg">
            Since 2019, Lion&apos;s Den MMA Academy has stood against commercial gym culture.
            Founded by Muay Thai &amp; MFN veteran Vijay Saini, every coach here is an active
            professional fighter. Whether you step onto the mats at 6 AM for fitness or prepare
            for your first cage bout, you receive personal attention in every round.
          </p>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-y border-[#1D1F24] py-5">
            <div>
              <div className="font-mono-tech text-[10px] text-[#888C96]">FOUNDED</div>
              <div className="font-display mt-1 text-2xl text-[#F4F2EC]">2019</div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] text-[#888C96]">LINEAGE</div>
              <div className="font-display mt-1 text-2xl text-[#E29A21]">21+ YRS</div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] text-[#888C96]">COACHES</div>
              <div className="font-display mt-1 text-2xl text-[#F4F2EC]">PRO FIGHTERS</div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onExploreFacility}
              className="font-mono-tech group inline-flex min-h-[44px] cursor-pointer items-center gap-3 border border-[#2D3038] bg-[#101114] px-6 py-3.5 text-xs font-medium text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
            >
              <span>EXPLORE THE FACILITY &amp; 10 PROGRAMS</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <span className="font-mono-tech text-[10px] text-[#888C96]">
              {BRAND_INFO.hours}
            </span>
          </div>
        </div>

        {/* Right Column — Static 3D-Tilted Forged Octagon & Molten Gold Forge Socket */}
        <div className="relative z-10 flex min-h-[250px] items-center justify-center sm:min-h-[340px] lg:col-span-5 lg:min-h-[420px]">
          <div
            aria-hidden="true"
            data-lion-anchor="academy"
            data-lion-scale="0.88"
            className="pointer-events-none relative flex h-[220px] w-[220px] items-center justify-center sm:h-[300px] sm:w-[300px] lg:h-[370px] lg:w-[370px]"
            style={{
              transform: "perspective(950px) rotateY(-24deg) rotateX(6deg)",
            }}
          >
            {/* Molten Forge Glow Aura */}
            <div
              className="absolute inset-8 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,148,28,0.42) 0%, rgba(226,154,33,0.16) 50%, transparent 74%)",
              }}
            />
            <svg viewBox="0 0 360 360" className="relative h-full w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.9)]">
              <defs>
                <linearGradient id="steelSanctuary" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#656B76" />
                  <stop offset="50%" stopColor="#2A2E35" />
                  <stop offset="100%" stopColor="#121417" />
                </linearGradient>
                <linearGradient id="moltenEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFD27D" />
                  <stop offset="55%" stopColor="#E29A21" />
                  <stop offset="100%" stopColor="#7C3F08" />
                </linearGradient>
              </defs>
              {/* Suspension Chains */}
              <g stroke="#4E5460" strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round">
                <line x1="255" y1="30" x2="340" y2="-10" />
                <line x1="240" y1="322" x2="305" y2="355" />
                <line x1="115" y1="26" x2="88" y2="-10" />
              </g>
              {/* Outer Beveled Steel Octagon */}
              <polygon
                points="114,22 246,22 338,114 338,246 246,338 114,338 22,246 22,114"
                fill="rgba(10,11,13,0.62)"
                stroke="url(#steelSanctuary)"
                strokeWidth="16"
              />
              {/* Inner Molten Gold Forge Backing Collar */}
              <circle
                cx="180"
                cy="180"
                r="102"
                fill="none"
                stroke="url(#moltenEdge)"
                strokeWidth="12"
                strokeDasharray="240 160"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Corner Telemetry */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <span className="font-mono-tech text-[10px] text-[#888C96]">
          SECTION 01 // RESPECT • INTEGRITY • PERSEVERANCE
        </span>
        <span className="font-mono-tech text-[10px] text-[#888C96]">
          DELHI NCR • BENGALURU
        </span>
      </div>
    </section>
  );
}
