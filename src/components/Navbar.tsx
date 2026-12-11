"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Play, Volume2, VolumeX } from "lucide-react";
import {
  isSoundEnabled,
  playHeavyBagThud,
  setSoundEnabled,
  subscribeSoundState,
} from "@/lib/fight-audio";

interface NavbarProps {
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { label: "ACADEMY", href: "#academy" },
  { label: "DISCIPLINES", href: "#disciplines" },
  { label: "TIMETABLE", href: "#timetable" },
  { label: "THE CAGE", href: "#lineage" },
];

export default function Navbar({ onReplayIntro }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fxOn, setFxOn] = useState(false);

  useEffect(() => {
    setFxOn(isSoundEnabled());
    return subscribeSoundState(setFxOn);
  }, []);

  const toggleSound = () => {
    const next = !fxOn;
    setSoundEnabled(next);
    if (next) playHeavyBagThud(true);
  };

  const handleLinkClick = (href: string) => {
    setDrawerOpen(false);
    playHeavyBagThud();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#1D1F24] bg-[#08090A]/82 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#hero");
            }}
            className="font-mono-tech flex min-h-[44px] items-center gap-2.5 text-xs font-medium tracking-[0.16em] text-[#F4F2EC] transition-colors hover:text-[#E29A21]"
          >
            <img
              src="/images/logo.png"
              alt="Lion's Den Fight Club crest"
              className="h-6 w-6 object-contain"
            />
            <span>LION&apos;S DEN FIGHT CLUB</span>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="font-mono-tech inline-flex min-h-[44px] items-center px-1 text-[11px] tracking-[0.16em] text-[#A6A8B0] transition-colors hover:text-[#E29A21]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="#membership"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#membership");
              }}
              className="font-mono-tech hidden min-h-[44px] items-center px-1 text-[11px] tracking-[0.16em] text-[#A6A8B0] transition-colors hover:text-[#E29A21] md:inline-flex"
            >
              MEMBERSHIP
            </a>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={fxOn}
              aria-label="Toggle fight sound effects"
              title={fxOn ? "Fight FX: ON" : "Fight FX: OFF"}
              className={`font-mono-tech inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border px-2.5 py-2 text-[10px] transition-colors sm:min-h-[44px] sm:px-3 ${
                fxOn
                  ? "border-[#E29A21] bg-[#E29A21]/15 text-[#E29A21]"
                  : "border-[#2D3038] bg-[#101114] text-[#888C96] hover:border-[#E29A21] hover:text-[#F4F2EC]"
              }`}
            >
              {fxOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">FX</span>
            </button>

            <a
              href="#trial"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#trial");
              }}
              className="font-mono-tech inline-flex min-h-[40px] items-center gap-1.5 bg-[#E29A21] px-3.5 py-2 text-[10px] font-medium tracking-[0.14em] text-[#08090A] transition-colors hover:bg-[#F2AC33] sm:min-h-[44px] sm:px-4 sm:text-[11px]"
            >
              <span>FREE TRIAL</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#2D3038] bg-[#101114] text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Command Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Menu"
          className="fixed inset-0 z-50 flex justify-end bg-[#08090A]/80 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col justify-between border-l border-[#2D3038] bg-[#0E0F12] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#1D1F24] pb-5">
                <span className="font-mono-tech text-xs text-[#E29A21]">
                  NAVIGATION // THE DEN
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#2D3038] text-[#F4F2EC] hover:border-[#E29A21] hover:text-[#E29A21]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                {[
                  { label: "00 // ENTER THE DEN", href: "#hero" },
                  { label: "01 // THE SANCTUARY", href: "#academy" },
                  { label: "02 // DISCIPLINE SELECTOR", href: "#disciplines" },
                  { label: "03 // CHAMPIONSHIP LINEAGE", href: "#lineage" },
                  { label: "04 // WEEKLY TIMETABLE", href: "#timetable" },
                  { label: "05 // PROVEN IN THE CAGE", href: "#results" },
                  { label: "06 // CLAIM YOUR PLACE", href: "#membership" },
                  { label: "07 // BOOK FREE TRIAL", href: "#trial" },
                ].map((link) => (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleLinkClick(link.href)}
                    className="font-mono-tech border-b border-[#1D1F24] py-3 text-left text-xs text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-[#1D1F24] pt-6">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onReplayIntro();
                }}
                className="font-mono-tech flex w-full items-center justify-center gap-2 border border-[#2D3038] bg-[#16181C] px-4 py-3 text-xs text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
              >
                <Play className="h-3.5 w-3.5 text-[#E29A21]" />
                <span>REPLAY ROAR INTRO</span>
              </button>

              <a
                href="#trial"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#trial");
                }}
                className="font-mono-tech block w-full bg-[#E29A21] px-4 py-3.5 text-center text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
              >
                BOOK FREE TRIAL →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
