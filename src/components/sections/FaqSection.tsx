"use client";

import React, { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";
import { BRAND_INFO, FAQ_ITEMS } from "@/data/lionsden";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-30 w-full border-b border-[#1D1F24] bg-[#08090A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              07 / BEFORE YOUR FIRST ROUND
            </span>
            <h2
              id="faq-heading"
              className="font-display mt-3 text-4xl text-[#F4F2EC] sm:text-6xl"
              style={{ lineHeight: 0.92 }}
            >
              FIRST-TIMER
              <br />
              QUESTIONS
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A6A8B0]">
              Stepping onto an MMA mat for the first time should feel welcoming, structured, and
              clear. Here is everything beginners and parents ask before booking their free pass.
            </p>

            <div className="mt-8 border border-[#2D3038] bg-[#101114] p-5">
              <div className="font-mono-tech text-[10px] text-[#888C96]">
                STILL UNSURE WHICH BATCH FITS YOU?
              </div>
              <p className="mt-1.5 text-xs text-[#F4F2EC]">
                Speak directly with our Amar Colony desk &amp; get matched to the right beginner
                batch in under 2 minutes.
              </p>
              <a
                href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
                  "Hi Lion's Den! I have a question before booking my free trial session."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech mt-4 inline-flex min-h-[44px] items-center gap-2 border border-[#E29A21] bg-[#E29A21]/10 px-4 py-2.5 text-xs text-[#E29A21] transition-colors hover:bg-[#E29A21] hover:text-[#08090A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>ASK A COACH ON WHATSAPP →</span>
              </a>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="divide-y divide-[#1D1F24] border-y border-[#1D1F24] lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#E29A21]"
                  >
                    <span className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[#F4F2EC] sm:text-[13px]">
                      <span className="mr-3 text-[#E29A21]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#2D3038] bg-[#101114] text-[#E29A21]"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pl-8 pr-4 text-sm leading-relaxed text-[#A6A8B0]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
