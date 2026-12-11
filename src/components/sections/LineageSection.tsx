"use client";

import React, { useEffect, useState } from "react";
import { COACHES, CoachInfo } from "@/data/lionsden";
import { X, Instagram } from "lucide-react";

function HolographicCoachCard({
  coach,
  reducedMotion,
  onSelect,
}: {
  coach: CoachInfo;
  reducedMotion: boolean;
  onSelect: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: Number(((0.5 - py) * 12).toFixed(2)),
      ry: Number(((px - 0.5) * 12).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden border border-[#1D1F24] bg-[#0B0C0E] p-3.5 text-left transition-[transform,border-color] duration-200 ease-out will-change-transform hover:border-[#E29A21]"
    >
      {/* Brushed-Bronze Holographic Foil Glare */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          tilt.active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(circle 160px at ${tilt.gx}% ${tilt.gy}%, rgba(226,154,33,0.16), rgba(244,242,236,0.04) 45%, transparent 72%)`,
        }}
      />

      <div className="relative flex items-center gap-3.5">
        <div className="h-16 w-16 shrink-0 overflow-hidden border border-[#2D3038] bg-[#16181C] transition-colors group-hover:border-[#E29A21]">
          <img
            src={coach.image}
            alt={coach.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top grayscale transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
          />
        </div>
        <div className="min-w-0">
          <div className="font-mono-tech truncate text-[10px] text-[#E29A21]">
            {coach.badge}
          </div>
          <div className="font-display truncate text-lg text-[#F4F2EC]">
            {coach.name}
          </div>
          <div className="font-mono-tech truncate text-[10px] text-[#A6A8B0]">
            &ldquo;{coach.moniker}&rdquo;
          </div>
        </div>
      </div>

      {/* Interactive Stat-Reel Footer */}
      <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-[#1D1F24] pt-2.5">
        <span className="font-mono-tech truncate text-[9px] text-[#888C96] group-hover:text-[#F4F2EC]">
          {coach.experience} • {coach.specialties[0]}
        </span>
        <span className="font-mono-tech shrink-0 text-[9px] text-[#E29A21]">
          DOSSIER →
        </span>
      </div>
    </button>
  );
}

export default function LineageSection() {
  const [selectedCoach, setSelectedCoach] = useState<CoachInfo | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section
      id="lineage"
      data-lion-section="lineage"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden border-b border-[#1D1F24] py-24 lg:py-28"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        {/* Eyebrow */}
        <div className="relative z-30 mb-3 flex items-center justify-between">
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            03 / CHAMPIONSHIP LINEAGE
          </span>
          <span className="font-mono-tech text-[11px] text-[#F4F2EC]">
            THE WAR COUNCIL &amp; ARENA
          </span>
          <span className="font-mono-tech text-[10px] text-[#888C96]">EST. 2019</span>
        </div>

        {/* Monumental Background Headline (3D Half-Wireframe Lion aligns centered over this) */}
        <div className="relative z-10 mt-6 py-8 sm:mt-8 sm:py-12">
          <h2
            className="font-display select-none text-center text-[#F4F2EC] md:whitespace-nowrap"
            style={{
              fontSize: "clamp(2.4rem, 8.2vw, 8.8rem)",
              lineHeight: 0.9,
            }}
          >
            CHAMPIONSHIP LINEAGE
          </h2>

          {/* Crown Anchor Slot & Architectural Connector Traces to 3 Pillars */}
          <div
            aria-hidden="true"
            data-lion-anchor="lineage"
            data-lion-scale="0.88"
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-[240px] sm:w-[240px] lg:h-[290px] lg:w-[290px]"
          >
            <div className="h-3/4 w-px bg-gradient-to-b from-transparent via-[#E29A21]/45 to-transparent" />
          </div>
        </div>

        {/* Stepped Architectural Circuit Hairlines connecting Center Lion to the 3 Pillar Cards */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 36"
          className="pointer-events-none relative z-10 hidden h-8 w-full md:block"
          preserveAspectRatio="none"
        >
          <path
            d="M 520 4 L 460 18 L 200 18 L 200 34 M 680 4 L 740 18 L 1000 18 L 1000 34 M 600 12 L 600 34"
            fill="none"
            stroke="#E29A21"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </svg>

        {/* 3 Architectural Pillars matching Reference 4 */}
        <div className="relative z-30 mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 01 */}
          <article className="border border-[#2D3038] border-t-2 border-t-[#E29A21] bg-[#101114]">
            <div className="flex items-center justify-between border-b border-[#1D1F24] px-4 py-3">
              <span className="font-mono-tech text-xs text-[#F4F2EC]">
                01 // PRO OCTAGON &amp; RING
              </span>
              <span className="font-mono-tech text-[10px] text-[#888C96]">CAGE READY</span>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090A]">
              <img
                src="/images/facility-ring.jpg"
                alt="Lion's Den training ring and heavy bags"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-85 grayscale contrast-125 transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="space-y-1 border-t border-[#1D1F24] px-4 py-3.5">
              <div className="font-mono-tech text-[10px] text-[#E29A21]">
                SPECS: BOXING RING + SPARRING MATS
              </div>
              <p className="text-xs text-[#A6A8B0]">
                Dedicated competition floor, heavy bags, and safety-first sparring zones.
              </p>
            </div>
          </article>

          {/* Card 02 */}
          <article className="border border-[#2D3038] border-t-2 border-t-[#E29A21] bg-[#101114]">
            <div className="flex items-center justify-between border-b border-[#1D1F24] px-4 py-3">
              <span className="font-mono-tech text-xs text-[#F4F2EC]">
                02 // 6 INDIA BRANCHES
              </span>
              <span className="font-mono-tech text-[10px] text-[#888C96]">MON–SAT 06–21H</span>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090A]">
              <img
                src="/images/facility-about.jpg"
                alt="Lion's Den Fight Club spacious training floor"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-85 grayscale contrast-125 transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="space-y-1 border-t border-[#1D1F24] px-4 py-3.5">
              <div className="font-mono-tech text-[10px] text-[#E29A21]">
                AMAR COLONY • CHHATARPUR • GHAZIABAD
              </div>
              <p className="text-xs text-[#A6A8B0]">
                Plus Mayur Vihar, Faridabad &amp; Bengaluru — unified curriculum across India.
              </p>
            </div>
          </article>

          {/* Card 03 */}
          <article className="border border-[#2D3038] border-t-2 border-t-[#E29A21] bg-[#101114]">
            <div className="flex items-center justify-between border-b border-[#1D1F24] px-4 py-3">
              <span className="font-mono-tech text-xs text-[#F4F2EC]">
                03 // ACTIVE PRO COACHES
              </span>
              <span className="font-mono-tech text-[10px] text-[#888C96]">8 CHAMPIONS</span>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090A]">
              <img
                src="/images/coaches/vijay-saini.jpg"
                alt="Founder Vijay Saini coaching inside Lion's Den"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top opacity-90 grayscale contrast-125 transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="space-y-1 border-t border-[#1D1F24] px-4 py-3.5">
              <div className="font-mono-tech text-[10px] text-[#E29A21]">
                MFN 1 • AIMMAA BEST COACH • 9-3-0 PROS
              </div>
              <p className="text-xs text-[#A6A8B0]">
                All instruction comes directly from active professional fighters.
              </p>
            </div>
          </article>
        </div>

        {/* Complete 8-Coach War Council Roster */}
        <div className="mt-10 border border-[#2D3038] bg-[#101114]/90 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 border-b border-[#1D1F24] pb-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono-tech text-[10px] text-[#E29A21]">
                ACTIVE FIGHTER ROSTER
              </span>
              <h3 className="font-display mt-1 text-2xl text-[#F4F2EC] sm:text-3xl">
                THE WAR COUNCIL — 8 EXPERT COACHES
              </h3>
            </div>
            <span className="font-mono-tech text-[10px] text-[#888C96]">
              SELECT ANY COACH FOR FULL DOSSIER
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COACHES.map((coach) => (
              <HolographicCoachCard
                key={coach.id}
                coach={coach}
                reducedMotion={reducedMotion}
                onSelect={() => setSelectedCoach(coach)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Coach Dossier Modal */}
      {selectedCoach && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCoach.name} coach profile`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090A]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCoach(null)}
        >
          <div
            className="w-full max-w-xl border border-[#2D3038] bg-[#101114] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1D1F24] pb-5">
              <div className="flex items-center gap-4">
                <img
                  src={selectedCoach.image}
                  alt={selectedCoach.name}
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-20 border border-[#E29A21] object-cover object-top"
                />
                <div>
                  <div className="font-mono-tech text-[10px] text-[#E29A21]">
                    {selectedCoach.badge}
                  </div>
                  <h4 className="font-display mt-1 text-3xl text-[#F4F2EC]">
                    {selectedCoach.name}
                  </h4>
                  <p className="font-mono-tech text-[11px] text-[#A6A8B0]">
                    {selectedCoach.role} • &ldquo;{selectedCoach.moniker}&rdquo;
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCoach(null)}
                aria-label="Close coach dossier"
                className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#2D3038] text-[#F4F2EC] hover:border-[#E29A21] hover:text-[#E29A21]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {selectedCoach.motto && (
                <blockquote className="border-l-2 border-[#E29A21] bg-[#08090A] px-4 py-3 text-sm italic text-[#F4F2EC]">
                  &ldquo;{selectedCoach.motto}&rdquo;
                </blockquote>
              )}

              <p className="text-sm leading-relaxed text-[#A6A8B0]">{selectedCoach.bio}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                {selectedCoach.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="font-mono-tech border border-[#2D3038] bg-[#16181C] px-2.5 py-1 text-[10px] text-[#F4F2EC]"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#1D1F24] pt-4">
                <span className="font-mono-tech text-[10px] text-[#888C96]">
                  EXPERIENCE: {selectedCoach.experience}
                </span>
                {selectedCoach.instagram && (
                  <a
                    href={selectedCoach.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] text-[#E29A21] hover:text-[#F2AC33]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>INSTAGRAM</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
