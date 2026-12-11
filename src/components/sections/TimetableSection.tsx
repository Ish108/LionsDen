"use client";

import React, { useEffect, useState } from "react";
import { BRANCHES, TIMETABLE_SLOTS, TimetableSlot } from "@/data/lionsden";

const SLOT_WINDOWS: { id: string; startMin: number; endMin: number }[] = [
  { id: "slot-0600", startMin: 360, endMin: 420 },
  { id: "slot-0700", startMin: 420, endMin: 480 },
  { id: "slot-0800", startMin: 480, endMin: 540 },
  { id: "slot-1600", startMin: 960, endMin: 1020 },
  { id: "slot-1700", startMin: 1020, endMin: 1080 },
  { id: "slot-1800", startMin: 1080, endMin: 1140 },
  { id: "slot-1900", startMin: 1140, endMin: 1200 },
  { id: "slot-2000", startMin: 1200, endMin: 1260 },
];

interface IstStatus {
  liveSlotId: string | null;
  headline: string;
  subline: string;
  progressPct: number;
}

function computeIstStatus(): IstStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const rawHour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = parseInt(parts.find((p) => p.type === "minute")?.value ?? "0", 10);
  const nowMin = hour * 60 + minute;

  if (weekday === "Sun") {
    return {
      liveSlotId: null,
      headline: "NEXT SESSION // MON 06:00 AM IST",
      subline: "SUNDAY MAT RECOVERY DAY",
      progressPct: 100,
    };
  }

  const activeWindow = SLOT_WINDOWS.find(
    (w) => nowMin >= w.startMin && nowMin < w.endMin
  );
  if (activeWindow) {
    const slot = TIMETABLE_SLOTS.find((s) => s.id === activeWindow.id);
    const remaining = activeWindow.endMin - nowMin;
    const elapsed = nowMin - activeWindow.startMin;
    return {
      liveSlotId: activeWindow.id,
      headline: `LIVE NOW (IST) // ${slot?.session ?? "ACTIVE BATCH"}`,
      subline: `${remaining}M LEFT IN ROUND`,
      progressPct: Math.round((elapsed / 60) * 100),
    };
  }

  const nextWindow = SLOT_WINDOWS.find((w) => w.startMin > nowMin);
  if (nextWindow) {
    const nextSlot = TIMETABLE_SLOTS.find((s) => s.id === nextWindow.id);
    const diff = nextWindow.startMin - nowMin;
    const hrs = Math.floor(diff / 60);
    const mins = diff % 60;
    const countdown = hrs > 0 ? `${hrs}H ${mins}M` : `${mins}M`;
    return {
      liveSlotId: null,
      headline: `NEXT BATCH IN ${countdown} // ${nextSlot?.timeSlot ?? ""} IST`,
      subline: nextSlot?.session ?? "UPCOMING",
      progressPct: Math.max(8, Math.min(95, 100 - Math.round((diff / 420) * 100))),
    };
  }

  return {
    liveSlotId: null,
    headline: "NEXT SESSION // TOMORROW 06:00 AM IST",
    subline: "MORNING MMA OPENS 06:00 AM",
    progressPct: 100,
  };
}

interface TimetableSectionProps {
  selectedBranchId: string;
  onBranchChange: (branchId: string) => void;
  onBookSlot: (params: { branchId: string; disciplineId: string; slotLabel: string }) => void;
}

const FILTER_TABS = [
  { id: "all", label: "ALL" },
  { id: "mma", label: "MMA" },
  { id: "muay-thai", label: "MUAY THAI" },
  { id: "wrestling", label: "WRESTLING" },
  { id: "jiu-jitsu", label: "BJJ" },
  { id: "boxing", label: "BOXING" },
  { id: "kids", label: "KIDS (6-12)" },
];

export default function TimetableSection({
  selectedBranchId,
  onBranchChange,
  onBookSlot,
}: TimetableSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [focusedSlotId, setFocusedSlotId] = useState("slot-0700");
  const [istStatus, setIstStatus] = useState<IstStatus | null>(null);

  useEffect(() => {
    setIstStatus(computeIstStatus());
    const id = window.setInterval(() => {
      setIstStatus(computeIstStatus());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  const filteredSlots = TIMETABLE_SLOTS.filter((slot) =>
    activeFilter === "all" ? true : slot.disciplineId === activeFilter
  );

  const mapSlotToTrialValue = (slot: TimetableSlot) => {
    if (slot.category === "KIDS") {
      return slot.timeSlot.startsWith("04:00")
        ? "04:00 PM - 05:00 PM (Kids Batch 6-12)"
        : "05:00 PM - 06:00 PM (Kids Batch 6-12)";
    }
    if (slot.category === "MORNING") {
      return `${slot.timeSlot} (Morning Adults)`;
    }
    return `${slot.timeSlot} (Evening Adults)`;
  };

  return (
    <section
      id="timetable"
      data-lion-section="timetable"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-[#1D1F24] py-20 lg:py-24"
    >
      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Column — Static Twin Vertical Iron Chains + Golden Timetable Dial Anchor */}
        <div className="relative flex min-h-[260px] flex-col justify-between sm:min-h-[340px] lg:col-span-5 lg:min-h-[460px]">
          <div className="relative z-30 font-mono-tech text-[10px] text-[#888C96]">
            TIMETABLE // MON–SAT 06:00–21:00
          </div>

          {/* Static Circular Dial & Twin Vertical Suspension Chains (z-10 behind 3D Lion z-20) */}
          <div className="relative z-10 my-4 flex flex-1 items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 360 360"
              className="pointer-events-none h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] lg:h-[340px] lg:w-[340px]"
            >
              <defs>
                <path
                  id="timetableArcText"
                  d="M 180,180 m -145,0 a 145,145 0 1,1 290,0 a 145,145 0 1,1 -290,0"
                />
              </defs>
              {/* Twin Vertical Iron Suspension Chains spanning frame top to bottom */}
              <g stroke="#505662" strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round">
                <line x1="138" y1="0" x2="138" y2="360" />
                <line x1="222" y1="0" x2="222" y2="360" />
              </g>
              {/* Concentric Gold Timetable Halo */}
              <circle
                cx="180"
                cy="180"
                r="156"
                fill="rgba(8,9,10,0.45)"
                stroke="#2D3038"
                strokeWidth="1"
                strokeDasharray="2 5"
              />
              <circle
                cx="180"
                cy="180"
                r="134"
                fill="none"
                stroke="#E29A21"
                strokeOpacity="0.65"
                strokeWidth="2"
                strokeDasharray="260 220"
                transform="rotate(-135 180 180)"
              />
              <text
                fill="#E29A21"
                fontSize="10"
                letterSpacing="3"
                className="font-mono-tech"
              >
                <textPath href="#timetableArcText" startOffset="8%">
                  TIMETABLE // MON–SAT
                </textPath>
              </text>
            </svg>

            <div
              aria-hidden="true"
              data-lion-anchor="timetable"
              data-lion-scale="0.86"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[250px] sm:w-[250px] lg:h-[300px] lg:w-[300px]"
            />
          </div>

          <div className="relative z-30 border-l border-[#2D3038] pl-4">
            <div className="font-mono-tech text-[10px] text-[#E29A21]">
              ACTIVE BRANCH SCHEDULE
            </div>
            <div className="font-display mt-1 text-3xl text-[#F4F2EC]">
              {BRANCHES.find((b) => b.id === selectedBranchId)?.name ?? "AMAR COLONY"}
            </div>
            <p className="mt-1 max-w-xs text-xs text-[#A6A8B0]">
              Unified daily schedule across all 6 branches. Kids batches 4–6 PM; Adults Morning
              (6–9 AM) &amp; Evening (6–9 PM).
            </p>
          </div>
        </div>

        {/* Right Column — Interactive Timetable Grid */}
        <div className="relative z-30 lg:col-span-7">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-[10px] text-[#E29A21]">
                04 / WEEKLY TRAINING TIMETABLE
              </span>
              <h2 className="font-display mt-1 text-4xl text-[#F4F2EC] sm:text-5xl">
                DAILY FIGHT BATCHES
              </h2>
            </div>

            {/* Branch Selector */}
            <div className="flex flex-wrap gap-1.5">
              {BRANCHES.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onBranchChange(branch.id)}
                  className={`font-mono-tech min-h-[40px] cursor-pointer border px-3 py-2 text-[10px] transition-colors sm:min-h-[38px] ${
                    selectedBranchId === branch.id
                      ? "border-[#E29A21] bg-[#E29A21] text-[#08090A]"
                      : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:border-[#E29A21] hover:text-[#F4F2EC]"
                  }`}
                >
                  {branch.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Live IST Arena Clock Banner */}
          <div
            data-ist-live="true"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 border border-[#1D1F24] bg-[#101114] px-4 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  istStatus?.liveSlotId
                    ? "animate-pulse bg-[#E29A21]"
                    : "bg-[#888C96]"
                }`}
              />
              <span className="font-mono-tech text-[10px] text-[#F4F2EC]">
                {istStatus?.headline ?? "LIVE ARENA CLOCK // MON–SAT 06:00–21:00 IST"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[10px] text-[#E29A21]">
                {istStatus?.subline ?? "SYNCING IST..."}
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 -rotate-90">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="#1D1F24"
                  strokeWidth="2.5"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="#E29A21"
                  strokeWidth="2.5"
                  strokeDasharray={56.5}
                  strokeDashoffset={
                    56.5 - (56.5 * (istStatus?.progressPct ?? 0)) / 100
                  }
                />
              </svg>
            </div>
          </div>

          {/* Discipline Filter Tabs matching Reference 6 */}
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`font-mono-tech min-h-[44px] cursor-pointer border px-2 py-3 text-[11px] transition-colors ${
                  activeFilter === tab.id
                    ? "border-[#F4F2EC] bg-[#16181C] text-[#F4F2EC]"
                    : "border-[#1D1F24] bg-[#0B0C0E] text-[#888C96] hover:border-[#2D3038] hover:text-[#F4F2EC]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Timetable Table Header */}
          <div className="mt-6 hidden grid-cols-12 border-b border-[#1D1F24] pb-2.5 sm:grid">
            <div className="font-mono-tech col-span-3 text-[10px] text-[#888C96]">
              DAY / TIME
            </div>
            <div className="font-mono-tech col-span-4 text-[10px] text-[#888C96]">
              SESSION
            </div>
            <div className="font-mono-tech col-span-3 text-[10px] text-[#888C96]">
              COACH
            </div>
            <div className="font-mono-tech col-span-2 text-right text-[10px] text-[#888C96]">
              ACTION
            </div>
          </div>

          {/* Timetable Rows */}
          <div className="mt-2 space-y-2.5">
            {filteredSlots.map((slot) => {
              const isFocused = focusedSlotId === slot.id;
              const isLiveNow = istStatus?.liveSlotId === slot.id;
              return (
                <div
                  key={slot.id}
                  onMouseEnter={() => setFocusedSlotId(slot.id)}
                  onClick={() => setFocusedSlotId(slot.id)}
                  className={`grid cursor-pointer grid-cols-1 items-center gap-3 border transition-colors sm:grid-cols-12 ${
                    isFocused
                      ? "border-[#E29A21] bg-[#141519]"
                      : "border-[#1D1F24] bg-[#0B0C0E] hover:border-[#2D3038]"
                  }`}
                >
                  <div className="px-4 pt-3 sm:col-span-3 sm:py-3.5">
                    <div className="font-mono-tech flex items-center gap-2 text-[10px] text-[#888C96]">
                      <span>{slot.dayRange}</span>
                      {isLiveNow && (
                        <span className="bg-[#E29A21] px-1.5 py-0.5 text-[9px] font-medium text-[#08090A]">
                          LIVE NOW
                        </span>
                      )}
                    </div>
                    <div className="font-mono-tech text-xs text-[#F4F2EC]">
                      {slot.timeSlot}
                    </div>
                  </div>

                  <div className="px-4 sm:col-span-4 sm:py-3.5">
                    <div className="text-xs font-medium tracking-wide text-[#F4F2EC]">
                      {slot.session}
                    </div>
                  </div>

                  <div className="px-4 sm:col-span-3 sm:py-3.5">
                    <div className="text-xs text-[#A6A8B0]">{slot.coach}</div>
                    <div className="font-mono-tech text-[10px] text-[#888C96]">
                      {slot.coachAlias}
                    </div>
                  </div>

                  <div className="px-4 pb-3 sm:col-span-2 sm:p-0 sm:pr-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookSlot({
                          branchId: selectedBranchId,
                          disciplineId:
                            slot.disciplineId === "kids"
                              ? "kids-self-defense"
                              : slot.disciplineId,
                          slotLabel: mapSlotToTrialValue(slot),
                        });
                      }}
                      className={`font-mono-tech flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 py-3.5 text-[11px] font-medium transition-colors ${
                        isFocused
                          ? "bg-[#E29A21] text-[#08090A] hover:bg-[#F2AC33]"
                          : "border-t border-[#1D1F24] bg-[#101114] text-[#A6A8B0] hover:bg-[#E29A21] hover:text-[#08090A] sm:border-l sm:border-t-0"
                      }`}
                    >
                      <span>{isFocused ? "BOOK SLOT →" : slot.status}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
