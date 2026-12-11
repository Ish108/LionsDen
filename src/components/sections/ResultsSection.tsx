"use client";

import React, { useEffect, useRef, useState } from "react";
import { BRAND_INFO, COMMUNITY_ARTICLE, REVIEWS } from "@/data/lionsden";
import { BookOpen, Star, X } from "lucide-react";

export default function ResultsSection() {
  const [articleOpen, setArticleOpen] = useState(false);
  const [splitPct, setSplitPct] = useState(52);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({ years: 21, branches: 6, rating: 4.8 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      hasAnimated.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const duration = 1100;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setCounts({
            years: Math.max(1, Math.round(eased * 21)),
            branches: Math.max(1, Math.round(eased * 6)),
            rating: Number((eased * 4.8).toFixed(1)),
          });
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTrial = () => {
    const el = document.querySelector("#trial");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="results"
      data-lion-section="results"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-[#1D1F24] pt-20"
    >
      {/* Top Crown Architectural Halo Container (z-10) for Roaring 3D Lion (z-20) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-center px-4 pb-2 pt-2 sm:px-8">
        <div
          aria-hidden="true"
          data-lion-anchor="results"
          data-lion-scale="0.84"
          className="pointer-events-none relative flex h-[155px] w-[155px] items-center justify-center sm:h-[205px] sm:w-[205px] lg:h-[240px] lg:w-[240px]"
        >
          <svg
            viewBox="0 0 320 320"
            className="pointer-events-none h-[145%] w-[145%] max-w-none opacity-85"
          >
            <circle cx="160" cy="160" r="148" fill="none" stroke="#1D1F24" strokeWidth="1" />
            <circle
              cx="160"
              cy="160"
              r="128"
              fill="none"
              stroke="#E29A21"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <circle
              cx="160"
              cy="160"
              r="102"
              fill="none"
              stroke="#E29A21"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <line x1="160" y1="6" x2="160" y2="28" stroke="#E29A21" strokeOpacity="0.6" />
            <line x1="160" y1="292" x2="160" y2="314" stroke="#E29A21" strokeOpacity="0.6" />
            <line x1="6" y1="160" x2="28" y2="160" stroke="#E29A21" strokeOpacity="0.6" />
            <line x1="292" y1="160" x2="314" y2="160" stroke="#E29A21" strokeOpacity="0.6" />
          </svg>
        </div>
      </div>

      {/* Metrics & Verified Reviews */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-4 pt-2 sm:px-8">
        <h2 className="sr-only">Proven Results &amp; Athlete Reviews</h2>
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono-tech text-[10px] text-[#888C96]">
            05 / PROVEN IN THE CAGE
          </span>
          <span className="font-mono-tech text-[10px] text-[#E29A21]">
            VERIFIED GOOGLE RATING // {BRAND_INFO.googleRating}★ ({BRAND_INFO.googleReviewCount})
          </span>
        </div>

        {/* 3 Monumental Authentic Metrics matching Reference 7 */}
        <div
          ref={metricsRef}
          className="grid grid-cols-1 gap-8 border-y border-[#1D1F24] py-8 md:grid-cols-3"
        >
          <div className="flex items-baseline gap-4">
            <span
              className="font-display tabular-nums text-[#F4F2EC]"
              style={{ fontSize: "clamp(3.6rem, 6.2vw, 5.8rem)" }}
            >
              {counts.years}+
            </span>
            <div className="font-display text-2xl leading-none text-[#F4F2EC] sm:text-3xl">
              YEARS
              <br />
              LINEAGE
            </div>
          </div>

          <div className="flex items-baseline gap-4 md:border-x md:border-[#1D1F24] md:px-8">
            <span
              className="font-display tabular-nums text-[#F4F2EC]"
              style={{ fontSize: "clamp(3.6rem, 6.2vw, 5.8rem)" }}
            >
              {String(counts.branches).padStart(2, "0")}
            </span>
            <div className="font-display text-2xl leading-none text-[#F4F2EC] sm:text-3xl">
              ACTIVE
              <br />
              BRANCHES
            </div>
          </div>

          <div className="flex items-baseline gap-4 md:pl-4">
            <span
              className="font-display tabular-nums text-[#E29A21]"
              style={{ fontSize: "clamp(3.6rem, 6.2vw, 5.8rem)" }}
            >
              {counts.rating.toFixed(1)}★
            </span>
            <div className="font-display text-2xl leading-none text-[#F4F2EC] sm:text-3xl">
              234+ GOOGLE
              <br />
              REVIEWS
            </div>
          </div>
        </div>

        {/* Verified Community Reviews */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {REVIEWS.slice(0, 2).map((review, index) => (
            <article
              key={review.id}
              className="chamfer-card grid grid-cols-1 border border-[#2D3038] bg-[#101114] sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#08090A] sm:col-span-4 sm:aspect-auto">
                <img
                  src={
                    index === 0
                      ? "/images/facility-training.jpg"
                      : "/images/programs/boxing.jpg"
                  }
                  alt={`Training session at Lion's Den — ${review.program}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale contrast-125"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:col-span-8">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#1D1F24] pb-2.5">
                    <span className="font-mono-tech text-[10px] text-[#E29A21]">
                      {review.program}
                    </span>
                    <span className="flex items-center gap-0.5 text-[#E29A21]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-[#E29A21]" />
                      ))}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F2EC]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] text-[#A6A8B0]">
                    {review.author}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#888C96]">
                    {review.meta}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Remaining verified quotes + Community Essay Trigger */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {REVIEWS.slice(2, 4).map((review) => (
              <article
                key={review.id}
                className="border border-[#1D1F24] bg-[#0B0C0E] p-4"
              >
                <div className="font-mono-tech text-[10px] text-[#E29A21]">
                  {review.program} // {review.meta}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A6A8B0]">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div className="font-mono-tech mt-3 text-[10px] text-[#F4F2EC]">
                  — {review.author}
                </div>
              </article>
            ))}
          </div>

          {/* Ruhi Ahuja Community Essay Card */}
          <div className="flex flex-col justify-between border border-[#2D3038] bg-[#141519] p-5 lg:col-span-4">
            <div>
              <div className="font-mono-tech flex items-center gap-2 text-[10px] text-[#E29A21]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>DEN JOURNAL // {COMMUNITY_ARTICLE.date}</span>
              </div>
              <h3 className="font-display mt-2 text-2xl text-[#F4F2EC]">
                {COMMUNITY_ARTICLE.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A6A8B0]">
                {COMMUNITY_ARTICLE.excerpt}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setArticleOpen(true)}
              className="font-mono-tech mt-4 min-h-[44px] w-full cursor-pointer border border-[#2D3038] bg-[#08090A] px-4 py-2.5 text-[11px] text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
            >
              READ 5-STEP BEGINNER MANIFESTO →
            </button>
          </div>
        </div>

        {/* 12-Week Transformation Interactive Split Slider */}
        <div className="mt-8 grid grid-cols-1 gap-6 border border-[#2D3038] bg-[#101114] p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              12-WEEK TRANSFORMATION SPLIT
            </span>
            <h3 className="font-display mt-2 text-3xl text-[#F4F2EC]">
              WEEK 01 → WEEK 12 EVOLUTION
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#A6A8B0]">
              Drag across the cage lens to compare the structured progression from Week 01
              fundamentals to Week 12 fight-ready conditioning.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#1D1F24] pt-4">
              <div>
                <div className="font-mono-tech text-[10px] text-[#888C96]">WEEK 01 BASELINE</div>
                <div className="font-mono-tech mt-1 text-xs text-[#F4F2EC]">
                  GUARD • FOOTWORK • 2-MIN ROUNDS
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#E29A21]">WEEK 12 FIGHT-READY</div>
                <div className="font-mono-tech mt-1 text-xs text-[#F4F2EC]">
                  3×3 SPARRING • FAT LOSS • POWER
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#2D3038] bg-[#08090A] select-none">
              {/* Right / Base Layer: Week 12 Fight-Ready */}
              <img
                src="/images/programs/transformation.jpg"
                alt="Week 12 combat conditioning and fight-ready athletes"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover contrast-125"
              />
              <span className="font-mono-tech pointer-events-none absolute right-3 top-3 border border-[#E29A21]/60 bg-[#08090A]/85 px-2.5 py-1 text-[10px] text-[#E29A21]">
                WEEK 12 // FIGHT-READY
              </span>

              {/* Left / Clipped Layer: Week 01 Baseline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <img
                  src="/images/facility-training.jpg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale contrast-110"
                />
                <span className="font-mono-tech absolute left-3 top-3 border border-[#2D3038] bg-[#08090A]/85 px-2.5 py-1 text-[10px] text-[#F4F2EC]">
                  WEEK 01 // BASELINE
                </span>
              </div>

              {/* Vertical Gold Divider Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#E29A21]"
                style={{ left: `${splitPct}%` }}
              >
                <div className="font-mono-tech absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E29A21] bg-[#08090A] text-[10px] text-[#E29A21] shadow-lg">
                  ↔
                </div>
              </div>

              {/* Accessible Full-Area Range Control */}
              <input
                type="range"
                min={10}
                max={90}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                aria-label="Compare Week 01 Baseline and Week 12 Fight-Ready conditioning"
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>

        {/* Kinetic Opposing Review Marquee Wall */}
        <div
          aria-label="Verified Member Review Wall"
          className="marquee-group mt-8 space-y-3 overflow-hidden border-y border-[#1D1F24] py-4"
        >
          <div className="marquee-track-left gap-4">
            {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((r, i) => (
              <div
                key={`mq-l-${r.id}-${i}`}
                className="flex shrink-0 items-center gap-3 border border-[#1D1F24] bg-[#0B0C0E] px-4 py-2.5"
              >
                <span className="font-mono-tech text-[10px] text-[#E29A21]">5.0★</span>
                <span className="max-w-xs truncate text-xs text-[#F4F2EC]">
                  &ldquo;{r.quote}&rdquo;
                </span>
                <span className="font-mono-tech text-[10px] text-[#888C96]">
                  — {r.author}
                </span>
              </div>
            ))}
          </div>
          <div className="marquee-track-right gap-4">
            {[...REVIEWS.slice().reverse(), ...REVIEWS, ...REVIEWS].map((r, i) => (
              <div
                key={`mq-r-${r.id}-${i}`}
                className="flex shrink-0 items-center gap-3 border border-[#1D1F24] bg-[#101114] px-4 py-2.5"
              >
                <span className="font-mono-tech text-[10px] text-[#E29A21]">{r.program}</span>
                <span className="max-w-xs truncate text-xs text-[#A6A8B0]">
                  &ldquo;{r.quote}&rdquo;
                </span>
                <span className="font-mono-tech text-[10px] text-[#888C96]">
                  {r.meta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Ticker + CTA matching Reference 7 */}
      <div className="relative z-30 mt-12 w-full">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 border-t border-[#1D1F24] sm:px-8 lg:grid-cols-12">
          <div className="overflow-hidden bg-[#8B909B] py-4 text-[#08090A] lg:col-span-9">
            <div className="animate-ticker font-mono-tech text-xs font-medium tracking-[0.18em]">
              {[...BRAND_INFO.tickerItems, ...BRAND_INFO.tickerItems].map((item, idx) => (
                <span key={`res-${item}-${idx}`} className="flex items-center whitespace-nowrap">
                  <span className="px-4">{item}</span>
                  <span className="text-[#08090A]/50">•</span>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTrial}
            className="font-mono-tech flex cursor-pointer items-center justify-center gap-2 bg-[#E29A21] px-6 py-4 text-xs font-medium tracking-[0.18em] text-[#08090A] transition-colors hover:bg-[#F2AC33] lg:col-span-3"
          >
            <span>ENTER THE DEN</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Community Essay Modal */}
      {articleOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={COMMUNITY_ARTICLE.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090A]/85 p-4 backdrop-blur-sm"
          onClick={() => setArticleOpen(false)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#2D3038] bg-[#101114] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1D1F24] pb-4">
              <div>
                <div className="font-mono-tech text-[10px] text-[#E29A21]">
                  BY {COMMUNITY_ARTICLE.author} // {COMMUNITY_ARTICLE.date}
                </div>
                <h4 className="font-display mt-1 text-3xl text-[#F4F2EC]">
                  {COMMUNITY_ARTICLE.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setArticleOpen(false)}
                aria-label="Close article"
                className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#2D3038] text-[#F4F2EC] hover:border-[#E29A21] hover:text-[#E29A21]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <img
              src={COMMUNITY_ARTICLE.image}
              alt={COMMUNITY_ARTICLE.title}
              loading="lazy"
              decoding="async"
              className="mt-5 h-48 w-full border border-[#1D1F24] object-cover"
            />

            <p className="mt-5 text-sm leading-relaxed text-[#A6A8B0]">
              {COMMUNITY_ARTICLE.excerpt}
            </p>

            <div className="mt-6 space-y-4">
              {COMMUNITY_ARTICLE.steps.map((step) => (
                <div key={step.num} className="border-l-2 border-[#E29A21] pl-4">
                  <div className="font-mono-tech text-xs text-[#F4F2EC]">
                    {step.num} // {step.heading}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A6A8B0]">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
