import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { ALL_TRIAL_SLOTS, BRANCHES, DISCIPLINES } from "@/data/lionsden";

const branchIds = BRANCHES.map((b) => b.id) as [string, ...string[]];
const disciplineIds = DISCIPLINES.map((d) => d.id) as [string, ...string[]];

const trialBookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters).")
    .max(80, "Name must be under 80 characters."),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s\-()]/g, ""))
    .refine(
      (val) => /^(\+91|91|0)?[6-9]\d{9}$/.test(val),
      "Enter a valid 10-digit Indian mobile number (e.g. +91 98997 62760)."
    ),
  email: z
    .string()
    .trim()
    .max(120, "Email address is too long.")
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Enter a valid email address."
    )
    .optional()
    .default(""),
  branchId: z.enum(branchIds, {
    errorMap: () => ({ message: "Select one of our 6 active branches." }),
  }),
  disciplineId: z.enum(disciplineIds, {
    errorMap: () => ({ message: "Select a valid combat discipline." }),
  }),
  slot: z
    .string()
    .trim()
    .refine(
      (val) => ALL_TRIAL_SLOTS.includes(val),
      "Select a valid Mon–Sat batch timing."
    ),
  preferredDate: z
    .string()
    .trim()
    .refine((val) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;
      const parsed = new Date(`${val}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) return false;
      // Academy is closed on Sundays (getDay() === 0)
      return parsed.getDay() !== 0;
    }, "Select a valid Monday–Saturday training date."),
});

// Simple sliding-window in-memory rate limiter (10 requests / 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 10;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local-client";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many trial requests. Please wait a few minutes or call +91 98997 62760.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = trialBookingSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields before confirming your pass.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const branch = BRANCHES.find((b) => b.id === data.branchId);
  const discipline = DISCIPLINES.find((d) => d.id === data.disciplineId);

  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const passId = `LD-${data.branchId.slice(0, 3).toUpperCase()}-${randomDigits}`;

  const bookingRecord = {
    passId,
    createdAt: new Date().toISOString(),
    fullName: data.fullName,
    phone: data.phone,
    email: data.email || "",
    branchId: data.branchId,
    branchName: branch?.name ?? data.branchId,
    disciplineId: data.disciplineId,
    disciplineName: discipline?.name ?? data.disciplineId,
    slot: data.slot,
    preferredDate: data.preferredDate,
  };

  // Persist every validated booking locally so no lead is lost if user skips WhatsApp link
  try {
    const leadsDir = path.join(process.cwd(), "data");
    await mkdir(leadsDir, { recursive: true });
    await appendFile(
      path.join(leadsDir, "trial-leads.jsonl"),
      `${JSON.stringify(bookingRecord)}\n`,
      "utf8"
    );
  } catch {
    // Non-fatal in read-only edge/serverless filesystems
  }

  // Optional webhook forwarding (Google Sheets Apps Script / Make.com / CRM)
  const webhookUrl = process.env.TRIAL_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingRecord),
      });
    } catch {
      // Non-fatal webhook timeout
    }
  }

  return NextResponse.json(
    {
      ok: true,
      passId,
      booking: {
        fullName: bookingRecord.fullName,
        phone: bookingRecord.phone,
        email: bookingRecord.email,
        branchName: bookingRecord.branchName,
        disciplineName: bookingRecord.disciplineName,
        slot: bookingRecord.slot,
        preferredDate: bookingRecord.preferredDate,
      },
    },
    { status: 200 }
  );
}
