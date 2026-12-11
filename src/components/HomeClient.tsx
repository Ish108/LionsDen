"use client";

import React, { useState, useCallback, useEffect } from "react";
import IntroPortal from "@/components/IntroPortal";
import Navbar from "@/components/Navbar";
import CursorShaderField from "@/components/CursorShaderField";
import LionStage3D from "@/components/LionStage3D";
import LionClawCursor from "@/components/LionClawCursor";
import SectionTelemetryRail from "@/components/SectionTelemetryRail";
import WhatsAppConcierge from "@/components/WhatsAppConcierge";
import HeroSection from "@/components/sections/HeroSection";
import SanctuarySection from "@/components/sections/SanctuarySection";
import DisciplineSelectorSection from "@/components/sections/DisciplineSelectorSection";
import FightPathSection from "@/components/sections/FightPathSection";
import LineageSection from "@/components/sections/LineageSection";
import ArenaGallerySection from "@/components/sections/ArenaGallerySection";
import TimetableSection from "@/components/sections/TimetableSection";
import ResultsSection from "@/components/sections/ResultsSection";
import MembershipSection from "@/components/sections/MembershipSection";
import FaqSection from "@/components/sections/FaqSection";
import TrialPassSection from "@/components/sections/TrialPassSection";
import AllProgramsModal from "@/components/AllProgramsModal";
import Footer from "@/components/Footer";
import { ALL_TRIAL_SLOTS, BRANCHES, DISCIPLINES } from "@/data/lionsden";

export default function HomeClient() {
  const [introOpen, setIntroOpen] = useState(true);
  const [programsModalOpen, setProgramsModalOpen] = useState(false);

  const [activeDisciplineId, setActiveDisciplineId] = useState("muay-thai");
  const [selectedBranchId, setSelectedBranchId] = useState("amar-colony");
  const [selectedSlot, setSelectedSlot] = useState(ALL_TRIAL_SLOTS[0]);

  // Returning visitors + deep links from /branches/* and /programs/* skip the intro gate
  useEffect(() => {
    let deepLinked = false;
    try {
      const params = new URLSearchParams(window.location.search);
      const branch = params.get("branch");
      const discipline = params.get("discipline");
      if (branch && BRANCHES.some((b) => b.id === branch)) {
        setSelectedBranchId(branch);
        deepLinked = true;
      }
      if (discipline && DISCIPLINES.some((d) => d.id === discipline)) {
        setActiveDisciplineId(discipline);
        deepLinked = true;
      }
      if (params.get("skipIntro") === "1") deepLinked = true;
    } catch {
      // Ignore malformed query strings
    }

    let seen = false;
    try {
      seen = window.sessionStorage.getItem("lionsden_intro_seen") === "1";
    } catch {
      // sessionStorage unavailable
    }

    if (seen || deepLinked) {
      setIntroOpen(false);
      if (deepLinked) {
        window.setTimeout(() => {
          document.querySelector("#trial")?.scrollIntoView({ behavior: "smooth" });
        }, 700);
      }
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

  return (
    <>
      {/* Persistent Fixed Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="arch-grid-lines pointer-events-none fixed inset-0 z-0 opacity-90"
      />

      {/* Global Pointer GLSL Bronze Wake Shader (active once inside the Den) */}
      <CursorShaderField active={!introOpen} />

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
          onBookDiscipline={(id) => scrollToTrialWithSelection({ disciplineId: id })}
        />

        <FightPathSection
          onLockTrack={({ branchId, disciplineId }) =>
            scrollToTrialWithSelection({ branchId, disciplineId })
          }
        />

        <LineageSection />

        <ArenaGallerySection />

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
          onApplyMembership={(branchId) => scrollToTrialWithSelection({ branchId })}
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
        onBookProgram={(disciplineId) => scrollToTrialWithSelection({ disciplineId })}
      />
    </>
  );
}
