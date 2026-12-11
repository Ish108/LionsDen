"use client";

import React, { useEffect, useState } from "react";
import { BRAND_INFO } from "@/data/lionsden";
import { playHeavyBagThud } from "@/lib/fight-audio";

export default function HeroSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 12 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    setTilt({
      rx: Number((-ny * 5.5).toFixed(2)),
      ry: Number((nx * 6.5).toFixed(2)),
      gx: Math.round(50 + nx * 22),
      gy: Math.round(16 + ny * 16),
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 12 });
  };

  const scrollToTrial = () => {
    playHeavyBagThud();
    const el = document.querySelector("#trial");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-lion-section="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-[#1D1F24] pt-14"
    >
      {/* Overhead Volumetric Spotlight Beam — responds subtly to cursor angle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[82vh] transition-[background] duration-300"
        style={{
          background: `radial-gradient(ellipse 38% 64% at ${tilt.gx}% ${tilt.gy}%, rgba(244,242,236,0.18) 0%, rgba(226,154,33,0.1) 38%, transparent 78%)`,
        }}
      />

      {/* Top Corner Telemetry Annotations */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 pt-5 sm:px-8">
        <div className="font-mono-tech text-[10px] text-[#888C96] sm:text-[11px]">
          {BRAND_INFO.hqCoordinates} // HQ AMAR COLONY
        </div>
        <div className="font-mono-tech flex items-center gap-6 text-[10px] text-[#888C96] sm:text-[11px]">
          <span>{BRAND_INFO.established}</span>
          <span className="hidden text-[#A6A8B0] sm:inline">DELHI • NCR • BENGALURU</span>
        </div>
      </div>

      {/* Monumental Background Display Headline + Static Steel Octagon & Chains Placeholder (3D Lion docks at z-20) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-3 py-12 sm:px-8">
        <h1
          aria-label="Lion's Den Fight Club — #1 Mixed Martial Arts School in India"
          className="font-display select-none text-center text-[#F4F2EC]"
          style={{
            fontSize: "clamp(4.8rem, 19.5vw, 18.5rem)",
            lineHeight: 0.86,
            letterSpacing: "-0.02em",
          }}
        >
          LION&apos;S DEN
        </h1>

        {/* Architectural Steel Octagon Cage Frame anchored in Hero */}
        <div
          aria-hidden="true"
          data-lion-anchor="hero"
          data-lion-scale="0.88"
          className="pointer-events-none absolute left-1/2 top-1/2 flex h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px]"
        >
          <svg
            viewBox="0 0 360 360"
            className="h-full w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out will-change-transform"
            style={{
              transform: reducedMotion
                ? undefined
                : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <defs>
              <linearGradient id="steelBevelHero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#606772" />
                <stop offset="48%" stopColor="#2A2E35" />
                <stop offset="100%" stopColor="#14161A" />
              </linearGradient>
            </defs>
            {/* 4 diagonal tension chains anchored from octagon vertices toward core */}
            <g stroke="#4B505A" strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round">
              <line x1="88" y1="38" x2="148" y2="112" />
              <line x1="272" y1="38" x2="212" y2="112" />
              <line x1="88" y1="322" x2="148" y2="248" />
              <line x1="272" y1="322" x2="212" y2="248" />
            </g>
            {/* Outer beveled brushed-steel octagon */}
            <polygon
              points="114,22 246,22 338,114 338,246 246,338 114,338 22,246 22,114"
              fill="rgba(8,9,10,0.38)"
              stroke="url(#steelBevelHero)"
              strokeWidth="18"
              strokeLinejoin="miter"
            />
            {/* Inner recessed steel bevel rim */}
            <polygon
              points="118,32 242,32 328,118 328,242 242,328 118,328 32,242 32,118"
              fill="none"
              stroke="#686F7A"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      {/* Bottom Corner Telemetry + Slate Ticker + Gold CTA */}
      <div className="relative z-30 w-full">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 pb-3 sm:px-8">
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            {BRAND_INFO.established} // 6 BRANCHES
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#F4F2EC] sm:tracking-[0.18em]">
            BEGINNER-TO-PRO MMA • DELHI NCR &amp; BENGALURU • 100% FREE 1-DAY TRIAL
          </span>
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            4.8★ ({BRAND_INFO.googleReviewCount} REVIEWS)
          </span>
        </div>

        {/* Bottom Architectural Ticker Strip + Gold CTA */}
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 border-t border-[#1D1F24] sm:px-8 lg:grid-cols-12">
          <div className="overflow-hidden bg-[#8B909B] py-4 text-[#08090A] lg:col-span-8">
            <div className="animate-ticker font-mono-tech text-xs font-medium tracking-[0.18em]">
              {[...BRAND_INFO.tickerItems, ...BRAND_INFO.tickerItems].map((item, idx) => (
                <span key={`${item}-${idx}`} className="flex items-center whitespace-nowrap">
                  <span className="px-4">{item}</span>
                  <span className="text-[#08090A]/50">•</span>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTrial}
            className="font-mono-tech flex min-h-[48px] cursor-pointer items-center justify-center gap-2 bg-[#E29A21] px-6 py-4 text-xs font-medium tracking-[0.18em] text-[#08090A] transition-colors hover:bg-[#F2AC33] lg:col-span-4"
          >
            <span>BOOK FREE 1-DAY TRIAL</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
