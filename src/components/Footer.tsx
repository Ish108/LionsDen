"use client";

import React from "react";
import Link from "next/link";
import { BRANCHES, BRAND_INFO, DISCIPLINES } from "@/data/lionsden";
import { Play } from "lucide-react";

interface FooterProps {
  onReplayIntro: () => void;
}

export default function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="relative z-30 bg-[#08090A] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#1D1F24] pb-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Lion's Den Fight Club"
                loading="lazy"
                decoding="async"
                className="h-9 w-9 object-contain"
              />
              <div>
                <div className="font-display text-2xl text-[#F4F2EC]">
                  LION&apos;S DEN FIGHT CLUB
                </div>
                <div className="font-mono-tech text-[10px] text-[#E29A21]">
                  {BRAND_INFO.tagline}
                </div>
              </div>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#A6A8B0]">
              {BRAND_INFO.philosophy}
            </p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="font-mono-tech inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#2D3038] bg-[#101114] px-4 py-2.5 text-[10px] text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
            >
              <Play className="h-3 w-3 text-[#E29A21]" />
              <span>REPLAY ROAR INTRO</span>
            </button>
          </div>

          {/* 6 Active Branches */}
          <div className="lg:col-span-5">
            <div className="font-mono-tech mb-4 text-[10px] text-[#E29A21]">
              ACTIVE BRANCHES (MON–SAT // 06:00 AM – 09:00 PM)
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BRANCHES.map((branch) => (
                <div key={branch.id} className="border-l border-[#2D3038] pl-3">
                  <Link
                    href={`/branches/${branch.id}`}
                    className="font-mono-tech inline-flex min-h-[36px] items-center text-[11px] text-[#F4F2EC] transition-colors hover:text-[#E29A21]"
                  >
                    {branch.name} →
                  </Link>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#888C96]">
                    {branch.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact & Socials */}
          <div className="space-y-4 lg:col-span-3">
            <div className="font-mono-tech text-[10px] text-[#E29A21]">
              DIRECT COMMAND &amp; SOCIALS
            </div>
            <div className="space-y-1 text-xs">
              <div>
                <a
                  href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, "")}`}
                  className="font-mono-tech inline-flex min-h-[36px] items-center text-[#F4F2EC] hover:text-[#E29A21]"
                >
                  {BRAND_INFO.phonePrimary}
                </a>
              </div>
              <div>
                <a
                  href={`tel:${BRAND_INFO.phoneSecondary.replace(/\s+/g, "")}`}
                  className="font-mono-tech inline-flex min-h-[36px] items-center text-[#A6A8B0] hover:text-[#E29A21]"
                >
                  {BRAND_INFO.phoneSecondary}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="inline-flex min-h-[36px] items-center text-xs text-[#A6A8B0] hover:text-[#E29A21]"
                >
                  {BRAND_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { label: "INSTAGRAM", href: BRAND_INFO.socials.instagram },
                { label: "YOUTUBE", href: BRAND_INFO.socials.youtube },
                { label: "FACEBOOK", href: BRAND_INFO.socials.facebook },
                { label: "X", href: BRAND_INFO.socials.x },
                { label: "LINKEDIN", href: BRAND_INFO.socials.linkedin },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#2D3038] px-3 py-1.5 text-[10px] text-[#A6A8B0] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Internal Program Links for SEO & Direct Navigation */}
        <div className="border-b border-[#1D1F24] py-6">
          <div className="font-mono-tech mb-3 text-[10px] text-[#888C96]">
            TRAINING PROGRAMS
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {DISCIPLINES.map((disc) => (
              <Link
                key={disc.id}
                href={`/programs/${disc.id}`}
                className="font-mono-tech inline-flex min-h-[36px] items-center text-[11px] text-[#A6A8B0] transition-colors hover:text-[#E29A21]"
              >
                {disc.shortName}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row">
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            © 2026 {BRAND_INFO.entity.toUpperCase()} — ALL RIGHTS RESERVED
          </span>
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            #JOINTHEPRIDE • #TRAINLIKEALION
          </span>
        </div>
      </div>
    </footer>
  );
}
