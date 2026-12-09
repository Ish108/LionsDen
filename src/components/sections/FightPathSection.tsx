"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BRANCHES, DISCIPLINES } from "@/data/lionsden";

interface FightPathSectionProps {
  onLockTrack: (opts: { branchId: string; disciplineId: string }) => void;
}

type GoalId = "weight" | "defense" | "compete" | "skills" | "kids";
type LevelId = "beginner" | "some" | "competitive";

const GOALS: { id: GoalId; label: string; hint: string }[] = [
  { id: "weight", label: "LOSE FAT & GET FIT", hint: "Measurable body change" },
  { id: "defense", label: "SELF-DEFENCE", hint: "Real-world confidence" },
  { id: "skills", label: "LEARN A FIGHT ART", hint: "Striking or grappling" },
  { id: "compete", label: "COMPETE IN THE CAGE", hint: "Fight-team pathway" },
  { id: "kids", label: "TRAIN MY CHILD (6–12)", hint: "Discipline & safety" },
];

const LEVELS: { id: LevelId; label: string }[] = [
  { id: "beginner", label: "FIRST TIME" },
  { id: "some", label: "SOME EXPERIENCE" },
  { id: "competitive", label: "COMPETITIVE" },
];

const GOAL_TRACKS: Record<GoalId, { primary: string; secondary: string; why: string }> = {
  weight: {
    primary: "fitness",
    secondary: "fitness-kickboxing",
    why: "A structured 12-week combat-strength split with kickboxing cardio gives you measurable fat loss without a boring gym routine.",
  },
  defense: {
    primary: "self-defence",
    secondary: "muay-thai",
    why: "Practical self-defence drills build instincts fast, and Muay Thai adds the striking power and distance control that transfer to real situations.",
  },
  skills: {
    primary: "muay-thai",
    secondary: "boxing",
    why: "Eight-limb Muay Thai from the Sawit Phuket lineage, sharpened by boxing footwork and head movement, is the fastest route to a complete striking base.",
  },
  compete: {
    primary: "mma",
    secondary: "wrestling",
    why: "MMA blends striking, takedowns and submissions, while wrestling gives you the cage control that wins close rounds.",
  },
  kids: {
    primary: "kids-self-defense",
    secondary: "jiu-jitsu",
    why: "Age-safe drills teach focus, respect and anti-bullying skills, and jiu-jitsu builds confidence through controlled, low-impact technique.",
  },
};

const CADENCE: Record<LevelId, string> = {
  beginner: "3 sessions / week",
  some: "4 sessions / week",
  competitive: "5–6 sessions / week",
};

const COACH_BY_DISCIPLINE: Record<string, string> = {
  mma: "Vijay Saini — MFN 1, 9-3-0 pro record",
  "muay-thai": "Vijay Saini — Sawit Muay Thai (Phuket) lineage",
  boxing: "Vikas Saini — National boxing gold, 8-4-0 record",
  wrestling: "Shivam Prajapati — 10+ pro cage fights",
  "kids-self-defense": "Vineet Saini — Certified youth specialist",
  "jiu-jitsu": "Lion's Den pro grappling faculty",
  "self-defence": "Active pro fighter coaches",
  fitness: "Structured combat-strength coaching team",
  "fitness-kickboxing": "Active pro fighter coaches",
};

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function FightPathSection({ onLockTrack }: FightPathSectionProps) {
  const [goal, setGoal] = useState<GoalId>("skills");
  const [level, setLevel] = useState<LevelId>("beginner");
  const [branchId, setBranchId] = useState("amar-colony");

  const blueprint = useMemo(() => {
    const track = GOAL_TRACKS[goal];
    const primary = DISCIPLINES.find((d) => d.id === track.primary);
    const secondary = DISCIPLINES.find((d) => d.id === track.secondary);
    const branch = BRANCHES.find((b) => b.id === branchId) ?? BRANCHES[0];
    const monthly = branch.pricing[0];
    const fee = goal === "kids" ? monthly.kids : monthly.male;
    return { track, primary, secondary, branch, fee };
  }, [goal, branchId]);

  const { primary, secondary, branch, fee, track } = blueprint;

  return (
    <section
      id="fight-path"
      aria-labelledby="fight-path-heading"
      className="relative z-30 w-full border-b border-[#1D1F24] bg-[#08090A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1D1F24] pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              03 / FIND YOUR FIGHT PATH
            </span>
            <h2
              id="fight-path-heading"
              className="font-display mt-3 text-4xl text-[#F4F2EC] sm:text-6xl"
              style={{ lineHeight: 0.92 }}
            >
              BUILD YOUR
              <br />
              FIGHTER BLUEPRINT
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6A8B0]">
            Answer three quick questions and get a personalised program, weekly cadence, lead coach
            and starting fee, then lock it straight into your free 1-day trial.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Questions */}
          <div className="space-y-8 lg:col-span-6">
            <fieldset>
              <legend className="font-mono-tech mb-3 text-[11px] text-[#A6A8B0]">
                01 / WHAT IS YOUR GOAL?
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={goal === g.id}
                    onClick={() => setGoal(g.id)}
                    className={`min-h-[56px] cursor-pointer border px-4 py-3 text-left transition-colors ${
                      goal === g.id
                        ? "border-[#E29A21] bg-[#E29A21] text-[#08090A]"
                        : "border-[#2D3038] bg-[#101114] text-[#F4F2EC] hover:border-[#E29A21]"
                    }`}
                  >
                    <span className="font-mono-tech block text-[11px] font-medium">{g.label}</span>
                    <span
                      className={`mt-0.5 block text-[11px] ${
                        goal === g.id ? "text-[#08090A]/75" : "text-[#888C96]"
                      }`}
                    >
                      {g.hint}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-mono-tech mb-3 text-[11px] text-[#A6A8B0]">
                02 / YOUR EXPERIENCE LEVEL
              </legend>
              <div className="flex flex-wrap gap-2">
                {LEVELS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={level === l.id}
                    onClick={() => setLevel(l.id)}
                    className={`font-mono-tech min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[11px] transition-colors ${
                      level === l.id
                        ? "border-[#F4F2EC] bg-[#F4F2EC] text-[#08090A]"
                        : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:border-[#E29A21] hover:text-[#F4F2EC]"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-mono-tech mb-3 text-[11px] text-[#A6A8B0]">
                03 / NEAREST BRANCH
              </legend>
              <div className="flex flex-wrap gap-2">
                {BRANCHES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={branchId === b.id}
                    onClick={() => setBranchId(b.id)}
                    className={`font-mono-tech min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[11px] transition-colors ${
                      branchId === b.id
                        ? "border-[#E29A21] bg-[#E29A21] text-[#08090A]"
                        : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:border-[#E29A21] hover:text-[#F4F2EC]"
                    }`}
                  >
                    {b.shortLabel}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          {/* Blueprint */}
          <div
            className="border border-[#E29A21]/70 bg-[#101114] lg:col-span-6"
            aria-live="polite"
          >
            <div className="flex items-center justify-between border-b border-[#1D1F24] px-5 py-3">
              <span className="font-mono-tech text-[10px] text-[#E29A21]">
                YOUR FIGHTER BLUEPRINT
              </span>
              <span className="font-mono-tech text-[10px] text-[#888C96]">{branch.name}</span>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div>
                <div className="font-mono-tech text-[10px] text-[#888C96]">PRIMARY PROGRAM</div>
                <div className="font-display mt-1 text-3xl text-[#F4F2EC] sm:text-4xl">
                  {primary?.name}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#A6A8B0]">{track.why}</p>
              </div>

              <dl className="grid grid-cols-2 gap-px border border-[#1D1F24] bg-[#1D1F24]">
                <div className="bg-[#0B0C0E] p-3.5">
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">SECONDARY</dt>
                  <dd className="mt-1 text-xs text-[#F4F2EC]">{secondary?.name}</dd>
                </div>
                <div className="bg-[#0B0C0E] p-3.5">
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">WEEKLY CADENCE</dt>
                  <dd className="mt-1 text-xs text-[#F4F2EC]">{CADENCE[level]}</dd>
                </div>
                <div className="bg-[#0B0C0E] p-3.5">
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">LED BY</dt>
                  <dd className="mt-1 text-xs text-[#F4F2EC]">
                    {COACH_BY_DISCIPLINE[track.primary] ?? "Active pro fighter coaches"}
                  </dd>
                </div>
                <div className="bg-[#0B0C0E] p-3.5">
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">MONTHLY FROM</dt>
                  <dd className="font-display mt-1 text-xl text-[#E29A21]">{formatINR(fee)}</dd>
                </div>
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    onLockTrack({ branchId, disciplineId: track.primary })
                  }
                  className="font-mono-tech min-h-[48px] flex-1 cursor-pointer bg-[#E29A21] px-5 py-3.5 text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
                >
                  LOCK THIS TRACK FOR FREE TRIAL →
                </button>
                <Link
                  href={`/programs/${track.primary}`}
                  className="font-mono-tech inline-flex min-h-[48px] items-center justify-center border border-[#2D3038] bg-[#0B0C0E] px-5 py-3 text-xs text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
                >
                  PROGRAM DETAILS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
