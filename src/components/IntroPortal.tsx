"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";

interface IntroPortalProps {
  isOpen: boolean;
  onEnterComplete: () => void;
}

export default function IntroPortal({ isOpen, onEnterComplete }: IntroPortalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mouthCtaRef = useRef<HTMLButtonElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  const [mouthReady, setMouthReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isEntering, setIsEntering] = useState(false);

  const playImpactSynth = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(78, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(32, ctx.currentTime + 0.9);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.0);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.05);
    } catch {
      // Audio playback blocked or unavailable — silent fallback
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setMouthReady(false);
    setIsEntering(false);

    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Boolean(conn?.saveData)
    ) {
      onEnterComplete();
      return;
    }

    document.body.style.overflow = "hidden";
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {
        // Fallback: if autoplay stalls, surface Enter button quickly
        setMouthReady(true);
      });
    }

    // Guaranteed fallback so CTA appears even on slow video buffers
    const fallbackTimer = window.setTimeout(() => {
      setMouthReady(true);
    }, 1950);

    return () => {
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = "";
    };
  }, [isOpen, onEnterComplete]);

  useEffect(() => {
    if (!mouthReady || !mouthCtaRef.current) return;
    gsap.fromTo(
      mouthCtaRef.current,
      { opacity: 0, scale: 0.22, y: 10, filter: "blur(6px)" },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.55,
        ease: "back.out(1.4)",
      }
    );
  }, [mouthReady]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.currentTime >= 1.45 && !mouthReady) {
      setMouthReady(true);
    }
    // Hold cleanly on peak wide-open roaring jaws
    if (
      ((Number.isFinite(video.duration) &&
        video.duration > 0.5 &&
        video.currentTime >= video.duration - 0.08) ||
        video.currentTime >= 3.15) &&
      !video.paused
    ) {
      video.pause();
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
      if (video.paused && video.currentTime < 3.05) {
        video.play().catch(() => {});
      }
    }
  };

  const handleEnterDen = () => {
    if (isEntering) return;
    setIsEntering(true);
    playImpactSynth();

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        onEnterComplete();
      },
    });

    // 1. Pulse & dissolve the mouth CTA as we plunge in
    if (mouthCtaRef.current) {
      tl.to(mouthCtaRef.current, {
        scale: 1.45,
        opacity: 0,
        duration: 0.28,
        ease: "power2.in",
      });
    }

    // 2. Smoothly dive straight through the roaring lion's jaws
    if (stageRef.current) {
      tl.to(
        stageRef.current,
        {
          scale: 18,
          duration: 1.05,
          ease: "expo.in",
          transformOrigin: "50% 58%",
        },
        0.04
      );
    }

    // 3. Subtle golden-obsidian portal flare at mid-dive
    if (flashRef.current) {
      tl.to(
        flashRef.current,
        {
          opacity: 0.55,
          duration: 0.42,
          ease: "power2.in",
        },
        0.48
      ).to(
        flashRef.current,
        {
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
        },
        0.9
      );
    }

    // 4. Reveal Hero section seamlessly underneath
    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
        },
        0.82
      );
    }
  };

  const handleSkip = () => {
    if (isEntering) return;
    setIsEntering(true);
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.45,
      ease: "power2.out",
      onComplete: () => {
        document.body.style.overflow = "";
        onEnterComplete();
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Lion's Den Intro Portal"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#060607]"
    >
      {/* Top Bar Telemetry + Sound Toggle */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-8">
        <div className="font-mono-tech flex items-center gap-3 text-[11px] text-[#A6A8B0]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E29A21]" />
          <span>LION&apos;S DEN FIGHT CLUB // EST. 2019</span>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          className="pointer-events-auto font-mono-tech flex items-center gap-2 border border-[#2D3038] bg-[#0B0C0E]/85 px-3 py-1.5 text-[11px] text-[#F4F2EC] backdrop-blur-sm transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
          aria-label={isMuted ? "Unmute intro audio" : "Mute intro audio"}
        >
          {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-[#E29A21]" />}
          <span>{isMuted ? "SOUND OFF" : "SOUND ON"}</span>
        </button>
      </div>

      {/* Scaling Lion Portal Stage */}
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center will-change-transform"
      >
        <div className="relative aspect-video w-full max-w-[1440px] max-h-screen overflow-hidden">
          <video
            ref={videoRef}
            src="/media/lionsden-intro-custom.webm"
            poster="/media/intro-poster.jpg"
            muted={isMuted}
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setMouthReady(true)}
            className="h-full w-full object-cover"
          />

          {/* Edge vignette + clean bottom-right corner dark blend */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, transparent 36%, rgba(6,6,7,0.88) 76%, #060607 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute right-0 bottom-0 h-52 w-72"
            style={{
              background:
                "radial-gradient(circle at 86% 86%, #060607 48%, rgba(6,6,7,0.96) 68%, transparent 100%)",
            }}
          />

          {/* Mouth Portal CTA centered inside the roaring jaws */}
          <div className="pointer-events-none absolute left-1/2 top-[58%] z-20 -translate-x-1/2 -translate-y-1/2">
            <button
              ref={mouthCtaRef}
              type="button"
              onClick={handleEnterDen}
              disabled={!mouthReady || isEntering}
              className={`group cursor-pointer whitespace-nowrap border border-[#E29A21]/90 bg-[#08090A]/88 px-5 py-2.5 backdrop-blur-md transition-colors duration-300 hover:border-[#F2AC33] hover:bg-[#E29A21] hover:text-[#08090A] focus-visible:outline-2 focus-visible:outline-[#E29A21] sm:px-7 sm:py-3 ${
                mouthReady ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
              }`}
              style={{
                boxShadow:
                  "0 0 36px rgba(226, 154, 33, 0.36), inset 0 0 18px rgba(226, 154, 33, 0.18)",
              }}
            >
              <span className="font-mono-tech flex items-center gap-2.5 text-xs font-medium tracking-[0.22em] text-[#F4F2EC] transition-colors group-hover:text-[#08090A] sm:text-sm">
                <span>ENTER THE DEN</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E29A21] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#08090A]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Golden Portal Flash during jaw dive */}
      <div
        ref={flashRef}
        className="pointer-events-none fixed inset-0 z-40 opacity-0"
        style={{
          background:
            "radial-gradient(circle at 50% 54%, rgba(226,154,33,0.95) 0%, rgba(184,125,43,0.5) 35%, rgba(8,9,10,0.98) 78%)",
        }}
      />

      {/* Bottom Controls */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-center justify-between px-5 py-5 sm:px-8">
        <p className="font-mono-tech text-[10px] text-[#888C96] sm:text-[11px]">
          {mouthReady
            ? "JAW PORTAL ARMED // CLICK ENTER THE DEN"
            : "AWAKENING THE PRIDE..."}
        </p>
        <button
          type="button"
          onClick={handleSkip}
          className="pointer-events-auto font-mono-tech inline-flex min-h-[44px] cursor-pointer items-center border border-[#2D3038] bg-[#0B0C0E]/85 px-4 py-2 text-[11px] text-[#A6A8B0] transition-colors hover:border-[#E29A21] hover:text-[#F4F2EC]"
        >
          SKIP INTRO →
        </button>
      </div>
    </div>
  );
}
