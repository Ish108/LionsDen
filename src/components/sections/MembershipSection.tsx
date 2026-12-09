"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRANCHES } from "@/data/lionsden";

interface MembershipSectionProps {
  selectedBranchId: string;
  onBranchChange: (branchId: string) => void;
  onApplyMembership: (branchId: string) => void;
}

type CategoryKey = "male" | "female" | "couple" | "kids";

const CATEGORIES: { id: CategoryKey; label: string }[] = [
  { id: "male", label: "MALE" },
  { id: "female", label: "FEMALE" },
  { id: "couple", label: "COUPLE" },
  { id: "kids", label: "KIDS (6-12)" },
];

export default function MembershipSection({
  selectedBranchId,
  onBranchChange,
  onApplyMembership,
}: MembershipSectionProps) {
  const [category, setCategory] = useState<CategoryKey>("male");

  const activeBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const monthlyTier = activeBranch.pricing[0];
  const threeMonthTier = activeBranch.pricing[1];
  const sixMonthTier = activeBranch.pricing[2];
  const yearlyTier = activeBranch.pricing[3];

  const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

  return (
    <section
      id="membership"
      data-lion-section="membership"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-[#1D1F24] py-20 lg:py-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        {/* Top Row Telemetry */}
        <div className="relative z-30 flex items-center justify-between">
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            06 / MEMBERSHIP PACKAGES
          </span>
          <span className="font-mono-tech text-[10px] text-[#E29A21]">
            BRANCH: {activeBranch.name} ({activeBranch.city})
          </span>
        </div>

        {/* Centered Crown Stage (z-10) Directly Above CLAIM YOUR PLACE */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 mt-4 flex justify-center sm:mt-6"
        >
          <div
            data-lion-anchor="membership"
            data-lion-scale="0.86"
            className="relative -mb-6 flex h-[150px] w-[150px] items-center justify-center sm:-mb-10 sm:h-[200px] sm:w-[200px] lg:-mb-12 lg:h-[235px] lg:w-[235px]"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(244,242,236,0.12) 0%, rgba(226,154,33,0.06) 45%, transparent 72%)",
              }}
            />
          </div>
        </div>

        {/* Monumental Headline */}
        <div className="relative z-10 text-center">
          <h2
            className="font-display select-none text-[#F4F2EC]"
            style={{
              fontSize: "clamp(3.6rem, 12vw, 11rem)",
              lineHeight: 0.88,
            }}
          >
            CLAIM YOUR PLACE
          </h2>
        </div>

        {/* Branch + Category Switchers */}
        <div className="relative z-30 mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 border border-[#1D1F24] bg-[#0B0C0E]/90 p-3 backdrop-blur-sm md:flex-row">
          <div className="flex flex-wrap justify-center gap-1.5">
            {BRANCHES.map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => onBranchChange(branch.id)}
                className={`font-mono-tech min-h-[40px] cursor-pointer border px-3 py-2 text-[10px] transition-colors ${
                  selectedBranchId === branch.id
                    ? "border-[#F4F2EC] bg-[#F4F2EC] text-[#08090A]"
                    : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:border-[#E29A21]"
                }`}
              >
                {branch.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-1.5 border-t border-[#1D1F24] pt-2 md:border-l md:border-t-0 md:pl-4 md:pt-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`font-mono-tech min-h-[40px] cursor-pointer border px-3.5 py-2 text-[10px] transition-colors ${
                  category === cat.id
                    ? "border-[#E29A21] bg-[#E29A21] text-[#08090A]"
                    : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:text-[#F4F2EC]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Architectural Overlapping Tier Cards matching Reference 5 */}
        <div className="relative z-30 mx-auto mt-8 grid max-w-5xl grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {/* Tier 1: 3 Months Foundation */}
          <div className="flex flex-col justify-between border border-[#2D3038] bg-[#101114]/95 p-6">
            <div>
              <h3 className="font-display text-3xl text-[#F4F2EC]">3 MONTHS</h3>
              <div className="font-mono-tech mt-1 text-[10px] text-[#888C96]">
                FOUNDATION // {category.toUpperCase()}
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-[#1D1F24] pt-5 text-xs text-[#A6A8B0]">
                <li>• ACCESS TO ALL DISCIPLINE BATCHES</li>
                <li>• MORNING OR EVENING FLEXIBILITY</li>
                <li>• PRO COACH FORM CORRECTION</li>
                <li>• MONTHLY OPTION: {formatINR(monthlyTier[category])}</li>
              </ul>
            </div>

            <div className="mt-6 border-t border-[#1D1F24] pt-4">
              <div className="font-mono-tech text-[10px] text-[#888C96]">
                TOTAL 3-MONTH FEE
              </div>
              <div className="font-display mt-1 text-3xl text-[#F4F2EC]">
                {formatINR(threeMonthTier[category])}
              </div>
              <button
                type="button"
                onClick={() => onApplyMembership(activeBranch.id)}
                className="font-mono-tech mt-4 min-h-[44px] w-full cursor-pointer border border-[#2D3038] bg-[#0B0C0E] px-4 py-3 text-xs text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
              >
                BOOK FREE TRIAL →
              </button>
            </div>
          </div>

          {/* Tier 2: 6 Months Competitor (Gold Crown Highlighted) */}
          <div className="flex flex-col justify-between border border-[#E29A21] border-t-4 bg-[#16181C] p-6 md:-my-3">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-4xl text-[#E29A21]">6 MONTHS</h3>
                <span className="font-mono-tech bg-[#E29A21]/15 px-2 py-0.5 text-[10px] text-[#E29A21]">
                  POPULAR
                </span>
              </div>
              <div className="font-mono-tech mt-1 text-[10px] text-[#A6A8B0]">
                COMPETITOR // {category.toUpperCase()}
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-[#2D3038] pt-5 text-xs text-[#F4F2EC]">
                <li>• ALL 10 MARTIAL ARTS PROGRAMS</li>
                <li>• FIGHT CAMP &amp; SPARRING PREP</li>
                <li>• 12-WEEK TRANSFORMATION ACCESS</li>
                <li>• BATTLE TIME SHOWCASE ELIGIBILITY</li>
              </ul>
            </div>

            <div className="mt-6 border-t border-[#2D3038] pt-4">
              <div className="font-mono-tech text-[10px] text-[#A6A8B0]">
                TOTAL 6-MONTH FEE
              </div>
              <div className="font-display mt-1 text-4xl text-[#F4F2EC]">
                {formatINR(sixMonthTier[category])}
              </div>
              <button
                type="button"
                onClick={() => onApplyMembership(activeBranch.id)}
                className="font-mono-tech mt-4 min-h-[48px] w-full cursor-pointer bg-[#E29A21] px-4 py-3.5 text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
              >
                APPLY FOR TRIAL →
              </button>
            </div>
          </div>

          {/* Tier 3: 1 Year Apex */}
          <div className="flex flex-col justify-between border border-[#2D3038] bg-[#101114]/95 p-6">
            <div>
              <h3 className="font-display text-3xl text-[#F4F2EC]">1 YEAR APEX</h3>
              <div className="font-mono-tech mt-1 text-[10px] text-[#888C96]">
                FULL LEGACY // {category.toUpperCase()}
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-[#1D1F24] pt-5 text-xs text-[#A6A8B0]">
                <li>• UNLIMITED ALL-BATCH ACCESS</li>
                <li>• DEDICATED FIGHTER BATCH TRACK</li>
                <li>• LOWEST EFFECTIVE MONTHLY RATE</li>
                <li>• ALL DELHI NCR / BENGALURU EVENTS</li>
              </ul>
            </div>

            <div className="mt-6 border-t border-[#1D1F24] pt-4">
              <div className="font-mono-tech text-[10px] text-[#888C96]">
                TOTAL ANNUAL FEE
              </div>
              <div className="font-display mt-1 text-3xl text-[#F4F2EC]">
                {formatINR(yearlyTier[category])}
              </div>
              <button
                type="button"
                onClick={() => onApplyMembership(activeBranch.id)}
                className="font-mono-tech mt-4 min-h-[44px] w-full cursor-pointer border border-[#2D3038] bg-[#0B0C0E] px-4 py-3 text-xs text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
              >
                BOOK FREE TRIAL →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Branch Line */}
        <div className="relative z-30 mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1D1F24] pt-4 sm:flex-row">
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            LION&apos;S DEN FIGHT CLUB // ZERO HIDDEN FEES
          </span>
          <Link
            href={`/branches/${activeBranch.id}`}
            className="font-mono-tech inline-flex min-h-[36px] items-center text-[11px] text-[#E29A21] transition-colors hover:text-[#F4F2EC]"
          >
            VIEW {activeBranch.name} BRANCH PAGE &amp; MAP →
          </Link>
        </div>
      </div>
    </section>
  );
}
