"use client";

import React from "react";
import { DISCIPLINES } from "@/data/lionsden";
import { X } from "lucide-react";

interface AllProgramsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookProgram: (disciplineId: string) => void;
}

export default function AllProgramsModal({
  isOpen,
  onClose,
  onBookProgram,
}: AllProgramsModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All 10 Martial Arts & Fitness Programs"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090A]/88 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-[#2D3038] bg-[#101114] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1D1F24] pb-5">
          <div>
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              COMPLETE ACADEMY CURRICULUM // 10 PROGRAMS
            </span>
            <h3 className="font-display mt-1 text-3xl text-[#F4F2EC] sm:text-4xl">
              FACILITY &amp; COMBAT PROGRAMS
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close programs modal"
            className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#2D3038] text-[#F4F2EC] hover:border-[#E29A21] hover:text-[#E29A21]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DISCIPLINES.map((prog) => (
            <article
              key={prog.id}
              className="flex flex-col justify-between border border-[#2D3038] bg-[#0B0C0E]"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden border-b border-[#1D1F24]">
                  <img
                    src={prog.image}
                    alt={prog.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale contrast-125"
                  />
                  <span className="font-mono-tech absolute left-3 top-3 bg-[#08090A]/90 px-2.5 py-1 text-[10px] text-[#E29A21]">
                    {prog.index} // {prog.shortName}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-display text-2xl text-[#F4F2EC]">{prog.name}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#A6A8B0]">
                    {prog.summary}
                  </p>
                  <ul className="mt-3 space-y-1 text-[11px] text-[#F4F2EC]">
                    <li>• {prog.beginnerFocus[0]}</li>
                    <li>• {prog.advancedFocus[0]}</li>
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookProgram(prog.id);
                }}
                className="font-mono-tech w-full cursor-pointer border-t border-[#1D1F24] bg-[#16181C] px-4 py-3 text-[11px] text-[#E29A21] transition-colors hover:bg-[#E29A21] hover:text-[#08090A]"
              >
                BOOK FREE TRIAL IN {prog.shortName} →
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
