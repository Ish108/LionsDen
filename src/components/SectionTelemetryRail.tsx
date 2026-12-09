"use client";

import React, { useEffect, useState } from "react";

interface SectionTelemetryRailProps {
  visible: boolean;
}

const RAIL_SECTIONS = [
  { id: "hero", num: "00", label: "DEN" },
  { id: "academy", num: "01", label: "SANCTUARY" },
  { id: "disciplines", num: "02", label: "DISCIPLINES" },
  { id: "fight-path", num: "03", label: "FIGHT PATH" },
  { id: "lineage", num: "04", label: "LINEAGE" },
  { id: "gallery", num: "05", label: "ARENA" },
  { id: "timetable", num: "06", label: "TIMETABLE" },
  { id: "results", num: "07", label: "RESULTS" },
  { id: "membership", num: "08", label: "MEMBERSHIP" },
  { id: "faq", num: "09", label: "FAQ" },
  { id: "trial", num: "10", label: "FREE TRIAL" },
];

export default function SectionTelemetryRail({ visible }: SectionTelemetryRailProps) {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );

    for (const item of RAIL_SECTIONS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Page Section Telemetry"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1.5 xl:flex"
    >
      {RAIL_SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => jumpTo(sec.id)}
            aria-label={`Jump to ${sec.label}`}
            className="group flex min-h-[28px] cursor-pointer items-center gap-2 px-1"
          >
            <span
              className={`font-mono-tech text-[9px] transition-opacity ${
                isActive
                  ? "text-[#E29A21] opacity-100"
                  : "text-[#888C96] opacity-0 group-hover:opacity-100"
              }`}
            >
              {sec.num} {sec.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-[2px] transition-all duration-200 ${
                isActive
                  ? "w-6 bg-[#E29A21]"
                  : "w-3 bg-[#2D3038] group-hover:w-5 group-hover:bg-[#A6A8B0]"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
