"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { ARENA_GALLERY, GalleryItem } from "@/data/lionsden";

const FILTERS: { id: "ALL" | GalleryItem["category"]; label: string }[] = [
  { id: "ALL", label: "ALL" },
  { id: "FACILITY", label: "THE ARENA" },
  { id: "STRIKING", label: "STRIKING" },
  { id: "GRAPPLING & KIDS", label: "GRAPPLING & KIDS" },
];

export default function ArenaGallerySection() {
  const [filter, setFilter] = useState<"ALL" | GalleryItem["category"]>("ALL");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items = ARENA_GALLERY.filter((g) => filter === "ALL" || g.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative z-30 w-full border-b border-[#1D1F24] bg-[#08090A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#1D1F24] pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              05 / INSIDE THE DEN
            </span>
            <h2
              id="gallery-heading"
              className="font-display mt-3 text-4xl text-[#F4F2EC] sm:text-6xl"
              style={{ lineHeight: 0.92 }}
            >
              THE FLOOR
              <br />
              WHERE IT HAPPENS
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`font-mono-tech min-h-[44px] cursor-pointer border px-4 py-2 text-[11px] transition-colors ${
                  filter === f.id
                    ? "border-[#E29A21] bg-[#E29A21] text-[#08090A]"
                    : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:border-[#E29A21] hover:text-[#F4F2EC]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActive(item)}
                aria-label={`Enlarge photo: ${item.title}`}
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden border border-[#1D1F24] bg-[#101114] text-left transition-colors hover:border-[#E29A21]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale contrast-125 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090A] via-[#08090A]/80 to-transparent px-4 pb-4 pt-12"
                >
                  <span className="font-mono-tech block text-[10px] text-[#E29A21]">
                    {item.category}
                  </span>
                  <span className="font-display mt-1 block text-lg text-[#F4F2EC]">
                    {item.title}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090A]/92 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl border border-[#2D3038] bg-[#101114]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#2D3038] bg-[#08090A]/90 text-[#F4F2EC] hover:border-[#E29A21] hover:text-[#E29A21]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[72vh] w-full object-contain"
            />
            <div className="flex flex-col justify-between gap-3 border-t border-[#1D1F24] p-4 sm:flex-row sm:items-center">
              <div>
                <div className="font-mono-tech text-[10px] text-[#E29A21]">{active.category}</div>
                <div className="font-display text-2xl text-[#F4F2EC]">{active.title}</div>
              </div>
              <Link
                href={`/programs/${active.disciplineId}`}
                className="font-mono-tech inline-flex min-h-[44px] items-center justify-center border border-[#E29A21] bg-[#E29A21]/10 px-4 py-2.5 text-xs text-[#E29A21] transition-colors hover:bg-[#E29A21] hover:text-[#08090A]"
              >
                EXPLORE THIS PROGRAM →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
