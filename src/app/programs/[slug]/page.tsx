import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BRANCHES,
  BRAND_INFO,
  DISCIPLINES,
  PROGRAM_COMPARISON,
} from "@/data/lionsden";
import { buildProgramSchema } from "@/lib/seo-schema";

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export async function generateStaticParams() {
  return DISCIPLINES.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const discipline = DISCIPLINES.find((d) => d.id === slug);
  if (!discipline) {
    return { title: "Program Not Found | Lion's Den Fight Club" };
  }

  return {
    title: `${discipline.name} Training in Delhi NCR & Bengaluru | Lion's Den Fight Club`,
    description: `${discipline.summary} Beginner to pro fighter batches Mon–Sat at 6 India branches. Free 1-day trial with loaner gear included.`,
    alternates: {
      canonical: `/programs/${discipline.id}`,
    },
    openGraph: {
      title: `${discipline.name} — Lion's Den Fight Club`,
      description: discipline.summary,
      url: `https://www.lionsdenfightclub.com/programs/${discipline.id}`,
      images: [
        {
          url: discipline.image || "/images/og-lionsden.jpg",
          width: 1200,
          height: 630,
          alt: `${discipline.name} training at Lion's Den Fight Club`,
        },
      ],
    },
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const discipline = DISCIPLINES.find((d) => d.id === slug);
  if (!discipline) notFound();

  const schema = buildProgramSchema(discipline);
  const comparison = PROGRAM_COMPARISON.find((c) => c.id === discipline.id);
  const siblingPrograms = DISCIPLINES.filter((d) => d.id !== discipline.id);
  const isKids = discipline.id === "kids-self-defense";

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F4F2EC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-[#1D1F24] bg-[#08090A]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <Link
            href="/?skipIntro=1"
            className="font-mono-tech inline-flex min-h-[44px] items-center gap-2 text-xs text-[#F4F2EC] transition-colors hover:text-[#E29A21]"
          >
            <span className="text-[#E29A21]">←</span> LION&apos;S DEN FIGHT CLUB
          </Link>
          <Link
            href={`/?discipline=${discipline.id}&skipIntro=1#trial`}
            className="font-mono-tech inline-flex min-h-[40px] items-center bg-[#E29A21] px-4 text-[11px] font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
          >
            BOOK FREE {discipline.shortName} TRIAL →
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="font-mono-tech flex flex-wrap items-center gap-2 text-[11px] text-[#888C96]">
            <li>
              <Link href="/?skipIntro=1" className="hover:text-[#F4F2EC]">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>PROGRAMS</li>
            <li aria-hidden="true">/</li>
            <li className="text-[#E29A21]">{discipline.shortName}</li>
          </ol>
        </nav>

        {/* Hero Block */}
        <section className="grid grid-cols-1 gap-8 border-b border-[#1D1F24] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="font-mono-tech flex flex-wrap items-center gap-3 text-[11px] text-[#E29A21]">
              <span>PROGRAM {discipline.index} // ALL 6 INDIA BRANCHES</span>
              <span className="text-[#2D3038]">//</span>
              <span className="text-[#888C96]">BEGINNER TO PRO FIGHTER</span>
            </div>
            <h1
              className="font-display mt-3 text-5xl text-[#F4F2EC] sm:text-7xl"
              style={{ lineHeight: 0.92 }}
            >
              {discipline.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A6A8B0]">
              {discipline.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/?discipline=${discipline.id}&skipIntro=1#trial`}
                className="font-mono-tech inline-flex min-h-[48px] items-center bg-[#E29A21] px-6 text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
              >
                BOOK FREE {discipline.shortName} TRIAL →
              </Link>
              <Link
                href="/?skipIntro=1#fight-path"
                className="font-mono-tech inline-flex min-h-[48px] items-center border border-[#2D3038] bg-[#101114] px-5 text-xs text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
              >
                MATCH YOUR FIGHT PATH
              </Link>
            </div>
          </div>

          {/* Combat Profile Metrics */}
          <aside className="border border-[#1D1F24] bg-[#101114] p-5 lg:col-span-4">
            <div className="font-mono-tech border-b border-[#1D1F24] pb-3 text-[10px] text-[#E29A21]">
              COMBAT INTENSITY PROFILE
            </div>
            <div className="mt-4 space-y-4">
              {discipline.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono-tech flex items-center justify-between text-[11px]">
                    <span className="text-[#A6A8B0]">{m.label}</span>
                    <span className="text-[#F4F2EC]">{m.value}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-[#1D1F24]">
                    <div
                      className="h-full bg-[#E29A21]"
                      style={{ width: `${m.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {comparison && (
              <dl className="mt-5 space-y-2.5 border-t border-[#1D1F24] pt-4 text-xs">
                <div>
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">RECOMMENDED CADENCE</dt>
                  <dd className="mt-0.5 text-[#F4F2EC]">{comparison.cadence}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">COACHING LINEAGE</dt>
                  <dd className="mt-0.5 text-[#A6A8B0]">{comparison.lineage}</dd>
                </div>
              </dl>
            )}
          </aside>
        </section>

        {/* Curriculum Breakdown */}
        <section aria-labelledby="curriculum-heading" className="border-b border-[#1D1F24] py-12">
          <div className="mb-6">
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              01 / STRUCTURED PROGRESSION
            </span>
            <h2 id="curriculum-heading" className="font-display mt-2 text-3xl text-[#F4F2EC] sm:text-5xl">
              BEGINNER TO ADVANCED CURRICULUM
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-[#1D1F24] bg-[#101114] p-6">
              <div className="font-mono-tech text-[10px] text-[#E29A21]">
                TRACK A // FOUNDATIONS & BEGINNERS
              </div>
              <h3 className="font-display mt-2 text-2xl text-[#F4F2EC]">
                ZERO PRIOR EXPERIENCE REQUIRED
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A6A8B0]">
                {discipline.beginnerFocus.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="font-mono-tech mt-0.5 text-xs text-[#E29A21]">01</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#1D1F24] bg-[#101114] p-6">
              <div className="font-mono-tech text-[10px] text-[#E29A21]">
                TRACK B // INTERMEDIATE & FIGHT TEAM
              </div>
              <h3 className="font-display mt-2 text-2xl text-[#F4F2EC]">
                COMPETITION & HIGH-OUTPUT DRILLS
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A6A8B0]">
                {discipline.advancedFocus.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="font-mono-tech mt-0.5 text-xs text-[#E29A21]">02</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {discipline.kidsFocus && discipline.kidsFocus.length > 0 && (
            <div className="mt-4 border border-[#1D1F24] bg-[#101114] p-6">
              <div className="font-mono-tech text-[10px] text-[#E29A21]">
                TRACK C // YOUTH ACADEMY (AGES 6–12)
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#A6A8B0] sm:grid-cols-2">
                {discipline.kidsFocus.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="font-mono-tech mt-0.5 text-xs text-[#E29A21]">+</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Where to Train (6 Branches with Starting Fees) */}
        <section aria-labelledby="locations-heading" className="border-b border-[#1D1F24] py-12">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-[10px] text-[#E29A21]">
                02 / 6 ACTIVE LOCATIONS
              </span>
              <h2 id="locations-heading" className="font-display mt-2 text-3xl text-[#F4F2EC] sm:text-5xl">
                TRAIN {discipline.shortName} NEAR YOU
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A6A8B0]">
              Every branch runs Mon–Sat 06:00 AM–09:00 PM with loaner gloves and wraps available for
              your free 1-day trial session.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BRANCHES.map((branch) => {
              const fee = isKids ? branch.pricing[0].kids : branch.pricing[0].male;
              return (
                <Link
                  key={branch.id}
                  href={`/branches/${branch.id}`}
                  className="group flex flex-col justify-between border border-[#1D1F24] bg-[#101114] p-5 transition-colors hover:border-[#E29A21]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] text-[#888C96]">
                        {branch.city}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#E29A21]">
                        FROM {formatINR(fee)}/MO
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl text-[#F4F2EC] group-hover:text-[#E29A21]">
                      {branch.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A6A8B0]">{branch.address}</p>
                  </div>
                  <span className="font-mono-tech mt-4 text-[10px] text-[#F4F2EC] group-hover:text-[#E29A21]">
                    VIEW BRANCH FEES & MAP →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Explore Other Programs */}
        <section className="pt-12">
          <div className="font-mono-tech mb-4 text-[10px] text-[#888C96]">
            ALL OTHER LION&apos;S DEN PROGRAMS ({BRAND_INFO.googleRating}★ RATED)
          </div>
          <div className="flex flex-wrap gap-2">
            {siblingPrograms.map((sib) => (
              <Link
                key={sib.id}
                href={`/programs/${sib.id}`}
                className="font-mono-tech inline-flex min-h-[40px] items-center border border-[#2D3038] bg-[#101114] px-4 text-[11px] text-[#A6A8B0] transition-colors hover:border-[#E29A21] hover:text-[#F4F2EC]"
              >
                {sib.shortName} →
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
