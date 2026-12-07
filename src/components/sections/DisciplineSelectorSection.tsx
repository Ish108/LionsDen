"use client";

import React from "react";
import { DISCIPLINES, DisciplineInfo } from "@/data/lionsden";

interface DisciplineSelectorSectionProps {
  activeDisciplineId: string;
  onSelectDiscipline: (id: string) => void;
  onOpenAllPrograms: () => void;
  onBookDiscipline: (id: string) => void;
}

export default function DisciplineSelectorSection({
  activeDisciplineId,
  onSelectDiscipline,
  onOpenAllPrograms,
  onBookDiscipline,
}: DisciplineSelectorSectionProps) {
  const primaryDisciplines = DISCIPLINES.filter((d) => d.isPrimaryDial);
  const active: DisciplineInfo =
    DISCIPLINES.find((d) => d.id === activeDisciplineId) ?? primaryDisciplines[0];

  return (
    <section
      id="disciplines"
      data-lion-section="disciplines"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden border-b border-[#1D1F24] py-20 lg:py-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <h2 className="sr-only">Combat Disciplines Selector</h2>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left + Center: Radial Combat Dial Surrounding 3D Lion */}
          <div className="relative flex min-h-[390px] items-center justify-center sm:min-h-[470px] lg:col-span-8">
            {/* Subtle Radial Dial SVG Rings + Amber Beam Behind 3D Lion (z-10) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 420"
              className="pointer-events-none relative z-10 h-[320px] w-[320px] opacity-90 sm:h-[430px] sm:w-[430px]"
            >
              <defs>
                <linearGradient id="radarBeamGrad" x1="50%" y1="50%" x2="88%" y2="18%">
                  <stop offset="0%" stopColor="#E29A21" stopOpacity="0.48" />
                  <stop offset="70%" stopColor="#E29A21" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#E29A21" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="210"
                cy="210"
                r="195"
                fill="none"
                stroke="#32353E"
                strokeWidth="1.5"
                strokeDasharray="2 5"
              />
              <circle cx="210" cy="210" r="165" fill="none" stroke="#1D1F24" strokeWidth="1" />
              {/* Rotating active radar sector wedge + bright golden pointer */}
              <g
                style={{
                  transform: `rotate(${active.dialAngleDeg}deg)`,
                  transformOrigin: "210px 210px",
                  transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <path
                  d="M 210 210 L 146 66 A 160 160 0 0 1 274 66 Z"
                  fill="url(#radarBeamGrad)"
                />
                <line
                  x1="210"
                  y1="210"
                  x2="210"
                  y2="46"
                  stroke="#E29A21"
                  strokeWidth="2"
                  strokeOpacity="0.85"
                />
                <circle
                  cx="210"
                  cy="210"
                  r="142"
                  fill="none"
                  stroke="#E29A21"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  strokeDasharray="110 340"
                />
              </g>
              <circle cx="210" cy="210" r="108" fill="none" stroke="#1D1F24" strokeWidth="1" />
            </svg>

            {/* Centered 3D Lion Anchor inside the Combat Compass */}
            <div
              aria-hidden="true"
              data-lion-anchor="disciplines"
              data-lion-scale="0.84"
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[175px] w-[175px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[225px] sm:w-[225px] lg:h-[250px] lg:w-[250px]"
            />

            {/* Top-Left: 01 MMA */}
            <button
              type="button"
              onClick={() => onSelectDiscipline("mma")}
              className={`absolute left-0 top-6 z-30 cursor-pointer text-left transition-colors sm:left-6 sm:top-10 ${
                active.id === "mma" ? "text-[#E29A21]" : "text-[#F4F2EC] hover:text-[#E29A21]"
              }`}
            >
              <div className="font-mono-tech text-xs text-[#A6A8B0]">01</div>
              <div className="font-display text-3xl sm:text-5xl">MMA</div>
            </button>

            {/* Top-Right: 02 MUAY THAI */}
            <button
              type="button"
              onClick={() => onSelectDiscipline("muay-thai")}
              className={`absolute right-0 top-6 z-30 cursor-pointer text-right transition-colors sm:right-6 sm:top-10 ${
                active.id === "muay-thai"
                  ? "text-[#E29A21]"
                  : "text-[#F4F2EC] hover:text-[#E29A21]"
              }`}
            >
              <div className="font-mono-tech text-xs text-[#A6A8B0]">02</div>
              <div className="font-display text-3xl sm:text-5xl">MUAY THAI</div>
            </button>

            {/* Bottom-Left: 04 JIU-JITSU */}
            <button
              type="button"
              onClick={() => onSelectDiscipline("jiu-jitsu")}
              className={`absolute bottom-6 left-0 z-30 cursor-pointer text-left transition-colors sm:bottom-10 sm:left-6 ${
                active.id === "jiu-jitsu"
                  ? "text-[#E29A21]"
                  : "text-[#F4F2EC] hover:text-[#E29A21]"
              }`}
            >
              <div className="font-mono-tech text-xs text-[#A6A8B0]">04</div>
              <div className="font-display text-3xl sm:text-5xl">JIU-JITSU</div>
            </button>

            {/* Bottom-Right: 03 WRESTLING */}
            <button
              type="button"
              onClick={() => onSelectDiscipline("wrestling")}
              className={`absolute bottom-6 right-0 z-30 cursor-pointer text-right transition-colors sm:bottom-10 sm:right-6 ${
                active.id === "wrestling"
                  ? "text-[#E29A21]"
                  : "text-[#F4F2EC] hover:text-[#E29A21]"
              }`}
            >
              <div className="font-mono-tech text-xs text-[#A6A8B0]">03</div>
              <div className="font-display text-3xl sm:text-5xl">WRESTLING</div>
            </button>
          </div>

          {/* Right Column: Telemetry Sidebar */}
          <div className="relative z-30 border border-[#2D3038] bg-[#101114]/92 backdrop-blur-md lg:col-span-4">
            <div className="border-b border-[#1D1F24] px-5 py-4">
              <div className="font-mono-tech text-[10px] text-[#E29A21]">
                {active.index} // COMBAT TELEMETRY
              </div>
              <h3 className="font-display mt-1 text-3xl text-[#F4F2EC]">{active.name}</h3>
            </div>

            {/* Metric Bars */}
            <div className="divide-y divide-[#1D1F24] border-b border-[#1D1F24]">
              {active.metrics.map((metric) => (
                <div key={metric.label} className="px-5 py-3.5">
                  <div className="font-mono-tech flex items-center justify-between text-[11px] text-[#A6A8B0]">
                    <span>{metric.label}:</span>
                    <span className="text-[#F4F2EC]">{metric.value}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-[#1D1F24]">
                    <div
                      className="h-full bg-[#E29A21] transition-all duration-500 ease-out"
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Curriculum Summary */}
            <div className="space-y-3 p-5">
              <p className="text-sm leading-relaxed text-[#A6A8B0]">{active.summary}</p>
              <div className="border-l-2 border-[#E29A21] pl-3">
                <div className="font-mono-tech text-[10px] text-[#888C96]">
                  BEGINNER &amp; PRO TRACKS
                </div>
                <p className="mt-1 text-xs text-[#F4F2EC]">{active.beginnerFocus[0]}</p>
              </div>
              <div className="font-mono-tech pt-1 text-[10px] text-[#888C96]">
                EST. 2019 // DELHI NCR &amp; BENGALURU
              </div>
            </div>

            {/* Primary + Secondary CTAs */}
            <div className="grid grid-cols-1 border-t border-[#1D1F24]">
              <button
                type="button"
                onClick={() => onBookDiscipline(active.id)}
                className="font-mono-tech min-h-[48px] w-full cursor-pointer bg-[#E29A21] px-5 py-4 text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
              >
                SELECT DISCIPLINE →
              </button>
              <button
                type="button"
                onClick={onOpenAllPrograms}
                className="font-mono-tech min-h-[44px] w-full cursor-pointer border-t border-[#1D1F24] bg-[#0B0C0E] px-5 py-3 text-[11px] text-[#A6A8B0] transition-colors hover:text-[#E29A21]"
              >
                VIEW ALL 10 PROGRAMS (BOXING, KIDS, WOMEN&apos;S, 12-WK) +
              </button>
            </div>
          </div>
        </div>

        {/* Section Index Footer */}
        <div className="mt-10 flex items-center justify-between border-t border-[#1D1F24] pt-4">
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            02 / DISCIPLINE SELECTOR
          </span>
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            CLICK ANY DISCIPLINE TO ALIGN RADAR
          </span>
        </div>
      </div>
    </section>
  );
}
