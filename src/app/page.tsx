"use client";

import React, { useState, useCallback, useEffect } from "react";
import IntroPortal from "@/components/IntroPortal";
import Navbar from "@/components/Navbar";
import LionStage3D from "@/components/LionStage3D";
import LionClawCursor from "@/components/LionClawCursor";
import SectionTelemetryRail from "@/components/SectionTelemetryRail";
import WhatsAppConcierge from "@/components/WhatsAppConcierge";
import HeroSection from "@/components/sections/HeroSection";
import SanctuarySection from "@/components/sections/SanctuarySection";
import DisciplineSelectorSection from "@/components/sections/DisciplineSelectorSection";
import LineageSection from "@/components/sections/LineageSection";
import TimetableSection from "@/components/sections/TimetableSection";
import ResultsSection from "@/components/sections/ResultsSection";
import MembershipSection from "@/components/sections/MembershipSection";
import FaqSection from "@/components/sections/FaqSection";
import TrialPassSection from "@/components/sections/TrialPassSection";
import AllProgramsModal from "@/components/AllProgramsModal";
import Footer from "@/components/Footer";
import { ALL_TRIAL_SLOTS, BRAND_INFO, DISCIPLINES } from "@/data/lionsden";

export default function HomePage() {
  const [introOpen, setIntroOpen] = useState(true);
  const [programsModalOpen, setProgramsModalOpen] = useState(false);

  const [activeDisciplineId, setActiveDisciplineId] = useState("muay-thai");
  const [selectedBranchId, setSelectedBranchId] = useState("amar-colony");
  const [selectedSlot, setSelectedSlot] = useState(ALL_TRIAL_SLOTS[0]);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("lionsden_intro_seen") === "1") {
        setIntroOpen(false);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  const activeDiscipline =
    DISCIPLINES.find((d) => d.id === activeDisciplineId) ?? DISCIPLINES[1];

  const handleEnterComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem("lionsden_intro_seen", "1");
    } catch {
      // Ignore storage failures
    }
    setIntroOpen(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      window.sessionStorage.removeItem("lionsden_intro_seen");
    } catch {
      // Ignore storage failures
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setIntroOpen(true);
  }, []);

  const scrollToTrialWithSelection = useCallback(
    (opts: { branchId?: string; disciplineId?: string; slotLabel?: string }) => {
      if (opts.branchId) setSelectedBranchId(opts.branchId);
      if (opts.disciplineId) setActiveDisciplineId(opts.disciplineId);
      if (opts.slotLabel) setSelectedSlot(opts.slotLabel);
      const el = document.querySelector("#trial");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    },
    []
  );

  // Valid Schema.org JSON-LD for SEO / AEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: BRAND_INFO.name,
    url: "https://www.lionsdenfightclub.com",
    telephone: BRAND_INFO.phonePrimary,
    email: BRAND_INFO.email,
    foundingDate: "2019",
    address: {
      "@type": "PostalAddress",
      streetAddress: "E-32A Basement, Amar Colony, Lajpat Nagar",
      addressLocality: "New Delhi",
      addressRegion: "DL",
      postalCode: "110024",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "234",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Persistent Fixed Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="arch-grid-lines pointer-events-none fixed inset-0 z-0 opacity-90"
      />

      {/* Cinematic Video Roar -> Jaw Portal Intro */}
      <IntroPortal isOpen={introOpen} onEnterComplete={handleEnterComplete} />

      {/* Custom Sculpted Gold Lion Claw Desktop Cursor */}
      <LionClawCursor />

      {/* Persistent Scroll-Choreographed 3D Lion Stage */}
      <LionStage3D
        activeDisciplineAngleDeg={activeDiscipline.dialAngleDeg}
        introActive={introOpen}
      />

      {/* Wayfinding Telemetry Rail & Direct WhatsApp Concierge */}
      <SectionTelemetryRail visible={!introOpen} />
      <WhatsAppConcierge visible={!introOpen} />

      {/* Fixed Minimalist Navbar */}
      <Navbar onReplayIntro={handleReplayIntro} />

      <main className="relative">
        <HeroSection />

        <SanctuarySection onExploreFacility={() => setProgramsModalOpen(true)} />

        <DisciplineSelectorSection
          activeDisciplineId={activeDisciplineId}
          onSelectDiscipline={(id) => setActiveDisciplineId(id)}
          onOpenAllPrograms={() => setProgramsModalOpen(true)}
          onBookDiscipline={(id) =>
            scrollToTrialWithSelection({ disciplineId: id })
          }
        />

        <LineageSection />

        <TimetableSection
          selectedBranchId={selectedBranchId}
          onBranchChange={(branchId) => setSelectedBranchId(branchId)}
          onBookSlot={({ branchId, disciplineId, slotLabel }) =>
            scrollToTrialWithSelection({ branchId, disciplineId, slotLabel })
          }
        />

        <ResultsSection />

        <MembershipSection
          selectedBranchId={selectedBranchId}
          onBranchChange={(branchId) => setSelectedBranchId(branchId)}
          onApplyMembership={(branchId) =>
            scrollToTrialWithSelection({ branchId })
          }
        />

        <FaqSection />

        <TrialPassSection
          selectedBranchId={selectedBranchId}
          selectedDisciplineId={activeDisciplineId}
          selectedSlot={selectedSlot}
          onBranchChange={(branchId) => setSelectedBranchId(branchId)}
          onDisciplineChange={(disciplineId) => setActiveDisciplineId(disciplineId)}
          onSlotChange={(slot) => setSelectedSlot(slot)}
        />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />

      <AllProgramsModal
        isOpen={programsModalOpen}
        onClose={() => setProgramsModalOpen(false)}
        onBookProgram={(disciplineId) =>
          scrollToTrialWithSelection({ disciplineId })
        }
      />
    </>
  );
}
