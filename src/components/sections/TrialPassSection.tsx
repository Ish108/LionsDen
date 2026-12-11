"use client";

import React, { useEffect, useState } from "react";
import { ALL_TRIAL_SLOTS, BRANCHES, BRAND_INFO, DISCIPLINES } from "@/data/lionsden";
import { CheckCircle2, Download, MessageCircle } from "lucide-react";
import { playRoundBell } from "@/lib/fight-audio";

interface TrialPassSectionProps {
  selectedBranchId: string;
  selectedDisciplineId: string;
  selectedSlot: string;
  onBranchChange: (branchId: string) => void;
  onDisciplineChange: (disciplineId: string) => void;
  onSlotChange: (slot: string) => void;
}

interface BookingResponse {
  ok: boolean;
  passId?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
  booking?: {
    fullName: string;
    phone: string;
    email: string;
    branchName: string;
    disciplineName: string;
    slot: string;
    preferredDate: string;
  };
}

function getNextTrainingDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) {
    // Skip Sunday (academy closed)
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split("T")[0];
}

export default function TrialPassSection({
  selectedBranchId,
  selectedDisciplineId,
  selectedSlot,
  onBranchChange,
  onDisciplineChange,
  onSlotChange,
}: TrialPassSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedPass, setConfirmedPass] = useState<BookingResponse | null>(null);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [burstActive, setBurstActive] = useState(false);

  useEffect(() => {
    setPreferredDate(getNextTrainingDate());
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const activeBranch = BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];
  const activeDiscipline =
    DISCIPLINES.find((d) => d.id === selectedDisciplineId) ?? DISCIPLINES[0];
  const liveAthleteName = (confirmedPass?.booking?.fullName || fullName).trim();
  const [slotTime, slotCategoryRaw] = selectedSlot.split(" (");
  const slotCategory = slotCategoryRaw ? slotCategoryRaw.replace(")", "") : "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);

    // Client-side validation guard prevents unnecessary 400 network console errors
    const localErrors: Record<string, string> = {};
    const cleanName = fullName.trim();
    const digits = phone.replace(/\D/g, "");
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      localErrors.fullName = "Enter your full name (at least 2 characters).";
    }
    if (digits.length < 10) {
      localErrors.phone = "Enter a valid 10-digit WhatsApp mobile number.";
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      localErrors.email = "Enter a valid email address.";
    }
    if (!preferredDate) {
      localErrors.preferredDate = "Pick a preferred trial date (Mon–Sat).";
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setFormError("Please fix the highlighted fields before confirming your pass.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/trial-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          branchId: selectedBranchId,
          disciplineId: selectedDisciplineId,
          slot: selectedSlot,
          preferredDate,
        }),
      });

      const data: BookingResponse = await response.json();
      if (!response.ok || !data.ok) {
        setFieldErrors(data.fieldErrors ?? {});
        setFormError(data.error ?? "Please verify your details and try again.");
      } else {
        setConfirmedPass(data);
        playRoundBell();
        setBurstActive(true);
        window.setTimeout(() => setBurstActive(false), 1400);
      }
    } catch {
      setFormError("Network error while issuing pass. Call +91 98997 62760 directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setCardTilt({
      rx: Number(((0.5 - py) * 10).toFixed(2)),
      ry: Number(((px - 0.5) * 12).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      hovering: true,
    });
  };

  const resetCardTilt = () => {
    setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  };

  const downloadPassPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 1120;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background obsidian card
    ctx.fillStyle = "#08090A";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#111216";
    ctx.fillRect(36, 36, 728, 1048);
    ctx.strokeStyle = "#E29A21";
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 728, 1048);

    // Top banner
    ctx.fillStyle = "#E29A21";
    ctx.fillRect(36, 36, 728, 12);

    ctx.fillStyle = "#F4F2EC";
    ctx.font = "bold 44px sans-serif";
    ctx.fillText("LION'S DEN FIGHT CLUB", 76, 122);
    ctx.fillStyle = "#E29A21";
    ctx.font = "bold 24px monospace";
    ctx.fillText("TRIAL ACCESS PASS // FREE 1-DAY", 76, 166);

    ctx.fillStyle = "#F4F2EC";
    ctx.font = "bold 76px sans-serif";
    ctx.fillText(confirmedPass?.passId ?? "LD-2019-PASS", 76, 290);

    // Details box
    ctx.strokeStyle = "#2D3038";
    ctx.lineWidth = 2;
    ctx.strokeRect(76, 360, 648, 420);

    const rows = [
      ["ATHLETE", (liveAthleteName || "GUEST FIGHTER").toUpperCase()],
      ["BRANCH", activeBranch.name],
      ["DISCIPLINE", activeDiscipline.name],
      ["DATE", preferredDate || "MON–SAT"],
      ["TIME SLOT", selectedSlot],
    ];
    rows.forEach(([label, val], idx) => {
      const y = 430 + idx * 72;
      ctx.fillStyle = "#888C96";
      ctx.font = "bold 18px monospace";
      ctx.fillText(label, 108, y);
      ctx.fillStyle = idx === 0 ? "#E29A21" : "#F4F2EC";
      ctx.font = "bold 24px monospace";
      ctx.fillText(String(val).slice(0, 34), 270, y);
    });

    // Stylized barcode strip
    ctx.fillStyle = "#F4F2EC";
    for (let x = 140; x < 660; x += 14) {
      ctx.fillRect(x, 860, (x % 28 === 0 ? 7 : 3), 92);
    }

    ctx.fillStyle = "#A6A8B0";
    ctx.font = "18px monospace";
    ctx.fillText("LOANER GLOVES & WRAPS PROVIDED • +91 98997 62760", 120, 1020);

    const link = document.createElement("a");
    link.download = `lionsden-trial-pass-${(confirmedPass?.passId || "pass").toLowerCase()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const whatsappSummary = encodeURIComponent(
    `Hi Lion's Den! I booked Free Trial Pass ${
      confirmedPass?.passId ?? ""
    } for ${activeBranch.name} (${activeDiscipline.shortName}) on ${preferredDate} at ${selectedSlot}.`
  );

  return (
    <section
      id="trial"
      data-lion-section="trial"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-[#1D1F24] py-20 lg:py-28"
    >
      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left Column: Tilted 3D Foil TRIAL ACCESS PASS Card (z-10 so 3D Lion z-20 docks flush inside socket!) */}
        <div className="relative z-10 flex justify-center lg:col-span-5">
          <div
            onPointerMove={handleCardPointerMove}
            onPointerLeave={resetCardTilt}
            className="relative flex min-h-[450px] w-full max-w-[330px] flex-col justify-between overflow-hidden rounded-xl border border-[#2D3038] bg-[#111216] p-6 shadow-2xl transition-transform duration-200 ease-out will-change-transform sm:min-h-[480px]"
            style={{
              transform: reducedMotion
                ? "rotate(-3.5deg)"
                : `perspective(900px) rotate(-3.5deg) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
              boxShadow: burstActive
                ? "0 0 65px rgba(226,154,33,0.45), 0 24px 60px rgba(0,0,0,0.65)"
                : "0 24px 60px rgba(0,0,0,0.65)",
            }}
          >
            {/* Dynamic Gold-Foil Specular Sheen */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                cardTilt.hovering ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: `radial-gradient(circle 220px at ${cardTilt.gx}% ${cardTilt.gy}%, rgba(226,154,33,0.22), rgba(244,242,236,0.06) 42%, transparent 72%)`,
              }}
            />
            {/* Top Pass Header */}
            <div className="flex items-start justify-between">
              <div
                className="font-display text-2xl leading-none tracking-tight text-[#F4F2EC]"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                TRIAL ACCESS
              </div>
              <div className="text-right">
                <div className="font-display text-5xl leading-none text-[#F4F2EC]">PASS</div>
                <div className="font-mono-tech mt-1 text-[10px] text-[#E29A21]">
                  {confirmedPass?.passId ?? "PENDING // FREE 1-DAY"}
                </div>
              </div>
            </div>

            {/* Recessed Brushed-Steel Octagon Socket + Chains (3D Lion docks flush here) */}
            <div className="relative my-4 flex h-44 items-center justify-center">
              <div
                data-lion-anchor="trial"
                data-lion-scale="0.92"
                className="pointer-events-none relative flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 220"
                  className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
                >
                  <defs>
                    <linearGradient id="passSocketSteel" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#585E69" />
                      <stop offset="50%" stopColor="#262A30" />
                      <stop offset="100%" stopColor="#121418" />
                    </linearGradient>
                  </defs>
                  <g stroke="#4B505A" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round">
                    <line x1="56" y1="26" x2="88" y2="66" />
                    <line x1="164" y1="26" x2="132" y2="66" />
                    <line x1="56" y1="194" x2="88" y2="154" />
                    <line x1="164" y1="194" x2="132" y2="154" />
                  </g>
                  <polygon
                    points="70,14 150,14 206,70 206,150 150,206 70,206 14,150 14,70"
                    fill="rgba(8,9,10,0.88)"
                    stroke="url(#passSocketSteel)"
                    strokeWidth="12"
                  />
                  <polygon
                    points="73,22 147,22 198,73 198,147 147,198 73,198 22,147 22,73"
                    fill="none"
                    stroke="#6B727E"
                    strokeOpacity="0.4"
                    strokeWidth="1"
                  />
                </svg>
                <img
                  src="/images/logo.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute h-16 w-16 object-contain opacity-15"
                />
              </div>
            </div>

            {/* Pass Metadata & Barcode */}
            <div className="space-y-1.5 border-t border-[#1D1F24] pt-4 text-center">
              <div
                className="font-mono-tech truncate text-[11px] font-medium text-[#E29A21]"
                title={liveAthleteName ? liveAthleteName.toUpperCase() : undefined}
              >
                {liveAthleteName
                  ? `ATHLETE: ${liveAthleteName.toUpperCase()}`
                  : "ATHLETE: YOUR NAME"}
              </div>
              <div className="font-mono-tech text-[11px] font-medium text-[#F4F2EC]">
                {activeBranch.name} // {activeDiscipline.shortName}
              </div>
              <div className="font-mono-tech text-[10px] text-[#A6A8B0]">
                {preferredDate || "MON–SAT"} • {slotTime}
                {slotCategory ? ` (${slotCategory.toUpperCase()})` : ""}
              </div>
              <div className="font-mono-tech text-[9px] text-[#888C96]">
                VALID FOR 1 DAY FREE TRIAL
              </div>

              {/* Crisp SVG Barcode */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 28"
                className="mx-auto mt-2 h-7 w-44 text-[#F4F2EC]"
              >
                {[
                  2, 6, 11, 14, 19, 24, 27, 32, 36, 40, 46, 49, 54, 59, 62, 68, 71, 77,
                  82, 86, 91, 95, 101, 105, 110, 115, 118, 124, 129, 133, 138, 142, 148,
                  152, 158, 162, 168, 173,
                ].map((x, idx) => (
                  <rect
                    key={x}
                    x={x}
                    y="0"
                    width={idx % 3 === 0 ? 3 : 1.5}
                    height="24"
                    fill="currentColor"
                  />
                ))}
              </svg>
              <div className="font-mono-tech text-[9px] text-[#888C96]">
                {confirmedPass?.passId ?? "LD-2019-TRIAL-ACCESS"}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3-Step Trial Pass Builder */}
        <div className="relative z-30 lg:col-span-7">
          <h2
            className="font-display text-[#F4F2EC]"
            style={{ fontSize: "clamp(3.2rem, 6.8vw, 6rem)", lineHeight: 0.92 }}
          >
            BOOK YOUR TRIAL
          </h2>
          <p className="font-mono-tech mt-2 text-xs text-[#A6A8B0]">
            STEP INSIDE THE CAGE — ZERO OBLIGATION FIRST SESSION
          </p>

          {confirmedPass?.ok && confirmedPass.booking ? (
            <div className="mt-8 border border-[#E29A21] bg-[#101114] p-6 sm:p-8">
              <div className="flex items-center gap-3 text-[#E29A21]">
                <CheckCircle2 className="h-6 w-6" />
                <span className="font-mono-tech text-xs font-medium">
                  TRIAL PASS ISSUED // {confirmedPass.passId}
                </span>
              </div>
              <h3 className="font-display mt-3 text-3xl text-[#F4F2EC]">
                WELCOME TO THE DEN, {confirmedPass.booking.fullName.toUpperCase()}
              </h3>
              <p className="mt-2 text-sm text-[#A6A8B0]">
                Your 1-day trial pass for{" "}
                <strong className="text-[#F4F2EC]">
                  {confirmedPass.booking.branchName}
                </strong>{" "}
                ({confirmedPass.booking.disciplineName}) is reserved for{" "}
                <strong className="text-[#F4F2EC]">
                  {confirmedPass.booking.preferredDate}
                </strong>{" "}
                at{" "}
                <strong className="text-[#F4F2EC]">{confirmedPass.booking.slot}</strong>.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`${BRAND_INFO.whatsappUrl}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech inline-flex min-h-[44px] items-center gap-2 bg-[#E29A21] px-5 py-3.5 text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>SEND PASS TO WHATSAPP →</span>
                </a>
                <button
                  type="button"
                  onClick={downloadPassPng}
                  className="font-mono-tech inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#E29A21] bg-[#0B0C0E] px-5 py-3.5 text-xs text-[#E29A21] transition-colors hover:bg-[#E29A21] hover:text-[#08090A]"
                >
                  <Download className="h-4 w-4" />
                  <span>DOWNLOAD PASS (PNG)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmedPass(null)}
                  className="font-mono-tech min-h-[44px] cursor-pointer border border-[#2D3038] bg-[#0B0C0E] px-5 py-3.5 text-xs text-[#A6A8B0] hover:border-[#E29A21] hover:text-[#F4F2EC]"
                >
                  BOOK ANOTHER PASS
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              {/* Step 01: Select Branch */}
              <div>
                <div className="font-mono-tech mb-2.5 text-[11px] text-[#A6A8B0]">
                  01 / SELECT BRANCH
                </div>
                <div className="flex flex-wrap gap-2">
                  {BRANCHES.map((branch) => (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => onBranchChange(branch.id)}
                      className={`font-mono-tech min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[11px] transition-colors ${
                        selectedBranchId === branch.id
                          ? "border-[#F4F2EC] bg-[#F4F2EC] text-[#08090A]"
                          : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:border-[#E29A21] hover:text-[#F4F2EC]"
                      }`}
                    >
                      {branch.shortLabel}
                    </button>
                  ))}
                </div>
                {fieldErrors.branchId && (
                  <p className="mt-1.5 text-xs text-[#EF4444]">{fieldErrors.branchId}</p>
                )}
              </div>

              {/* Step 02: Select Discipline */}
              <div>
                <div className="font-mono-tech mb-2.5 text-[11px] text-[#A6A8B0]">
                  02 / SELECT DISCIPLINE
                </div>
                <div className="flex flex-wrap gap-2">
                  {DISCIPLINES.slice(0, 7).map((disc) => (
                    <button
                      key={disc.id}
                      type="button"
                      onClick={() => onDisciplineChange(disc.id)}
                      className={`font-mono-tech min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-[11px] transition-colors ${
                        selectedDisciplineId === disc.id
                          ? "border-[#E29A21] bg-[#E29A21] text-[#08090A]"
                          : "border-[#2D3038] bg-[#101114] text-[#A6A8B0] hover:border-[#E29A21] hover:text-[#F4F2EC]"
                      }`}
                    >
                      {disc.shortName}
                    </button>
                  ))}
                </div>
                {fieldErrors.disciplineId && (
                  <p className="mt-1.5 text-xs text-[#EF4444]">
                    {fieldErrors.disciplineId}
                  </p>
                )}
              </div>

              {/* Step 03: Athlete Contact & Slot */}
              <div className="space-y-3">
                <div className="font-mono-tech text-[11px] text-[#A6A8B0]">
                  03 / ATHLETE DETAILS, WHATSAPP &amp; BATCH SLOT
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="trial-name" className="sr-only">
                      Full Name
                    </label>
                    <input
                      id="trial-name"
                      name="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="FULL NAME *"
                      required
                      className="font-mono-tech min-h-[46px] w-full border border-[#2D3038] bg-[#101114] px-4 py-3.5 text-xs text-[#F4F2EC] placeholder:text-[#888C96] focus:border-[#E29A21] focus:outline-none"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-[#EF4444]">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="trial-email" className="sr-only">
                      Email Address (Optional)
                    </label>
                    <input
                      id="trial-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="EMAIL ADDRESS (OPTIONAL)"
                      className="font-mono-tech min-h-[46px] w-full border border-[#2D3038] bg-[#101114] px-4 py-3.5 text-xs text-[#F4F2EC] placeholder:text-[#888C96] focus:border-[#E29A21] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-[#EF4444]">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="trial-phone" className="sr-only">
                    WhatsApp Mobile Number
                  </label>
                  <input
                    id="trial-phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="ENTER WHATSAPP NUMBER (+91) *"
                    required
                    className="font-mono-tech min-h-[46px] w-full border border-[#2D3038] bg-[#101114] px-4 py-3.5 text-xs text-[#F4F2EC] placeholder:text-[#888C96] focus:border-[#E29A21] focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-xs text-[#EF4444]">{fieldErrors.phone}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label htmlFor="trial-date" className="sr-only">
                      Preferred Date
                    </label>
                    <input
                      id="trial-date"
                      name="preferredDate"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      required
                      className="font-mono-tech w-full border border-[#2D3038] bg-[#101114] px-3 py-3.5 text-xs text-[#F4F2EC] focus:border-[#E29A21] focus:outline-none"
                    />
                    {fieldErrors.preferredDate && (
                      <p className="mt-1 text-xs text-[#EF4444]">
                        {fieldErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <label htmlFor="trial-slot" className="sr-only">
                      Select Time Slot
                    </label>
                    <select
                      id="trial-slot"
                      name="slot"
                      value={selectedSlot}
                      onChange={(e) => onSlotChange(e.target.value)}
                      className="font-mono-tech w-full border border-[#2D3038] bg-[#101114] px-3 py-3.5 text-xs text-[#F4F2EC] focus:border-[#E29A21] focus:outline-none"
                    >
                      {ALL_TRIAL_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="font-mono-tech h-full min-h-[48px] w-full cursor-pointer bg-[#E29A21] px-4 py-3.5 text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33] disabled:opacity-60"
                    >
                      {submitting ? "ISSUING PASS..." : "CONFIRM TRIAL PASS →"}
                    </button>
                  </div>
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="border border-[#EF4444]/60 bg-[#EF4444]/10 px-4 py-3 text-xs text-[#FCA5A5]"
                >
                  {formError}
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
