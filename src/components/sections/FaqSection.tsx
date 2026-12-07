"use client";

import React, { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";
import { BRAND_INFO } from "@/data/lionsden";

const FAQ_ITEMS = [
  {
    q: "DO I NEED PRIOR FIGHTING EXPERIENCE OR PEAK FITNESS TO JOIN?",
    a: "Zero prior experience is needed. Every coach is an active pro fighter who pairs absolute beginners separately from competition sparring. We teach footwork, guard, bag work, and conditioning step by step at your pace.",
  },
  {
    q: "WHAT DO I BRING FOR MY FREE 1-DAY TRIAL CLASS?",
    a: "Just comfortable athletic wear and a water bottle. Hand wraps, loaner boxing gloves, and sanitized mats are provided free at all 6 branches across Delhi NCR and Bengaluru.",
  },
  {
    q: "IS IT SAFE FOR WOMEN & KIDS (AGES 6–12)?",
    a: "Yes. We run dedicated beginner-friendly batches, Women's Self-Defense classes, and structured Kids Martial Arts batches every Monday–Saturday from 4:00 PM to 6:00 PM under strict coach supervision.",
  },
  {
    q: "HOW MUCH DOES MEMBERSHIP COST AFTER THE FREE TRIAL?",
    a: "Transparent pricing with zero hidden fees: Monthly starts from ₹5,000, 3 Months from ₹11,500, 6 Months (most popular) from ₹21,000, and 1 Year from ₹32,000 depending on branch and category (Male, Female, Couple, or Kids). There is zero obligation to enroll after your trial.",
  },
  {
    q: "WHICH BRANCHES OFFER MORNING & EVENING TIMINGS?",
    a: "All 6 Lion's Den academies (Amar Colony HQ, Chhatarpur, Ghaziabad, Mayur Vihar, Faridabad, and Bengaluru BTM) operate Monday–Saturday from 06:00 AM to 09:00 PM with unified coaching standards.",
  },
];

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
