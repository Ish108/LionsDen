"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { BRAND_INFO } from "@/data/lionsden";

interface WhatsAppConciergeProps {
  visible: boolean;
}

export default function WhatsAppConcierge({ visible }: WhatsAppConciergeProps) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || !scrolledPastHero) return null;

  return (
    <a
      href={`${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
        "Hi Lion's Den! I want to book a Free 1-Day Trial Pass or ask about batch timings."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lion's Den Fight Club on WhatsApp"
      className="font-mono-tech fixed bottom-20 right-5 z-40 inline-flex min-h-[44px] items-center gap-2.5 border border-[#2D3038] bg-[#0B0C0E]/92 px-4 py-2.5 text-[11px] font-medium text-[#F4F2EC] shadow-2xl backdrop-blur-md transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
    >
      <span className="h-2 w-2 rounded-full bg-[#E29A21]" aria-hidden="true" />
      <MessageCircle className="h-4 w-4 text-[#E29A21]" aria-hidden="true" />
      <span className="hidden sm:inline">WHATSAPP CONCIERGE</span>
      <span className="sm:hidden">WHATSAPP</span>
    </a>
  );
}
