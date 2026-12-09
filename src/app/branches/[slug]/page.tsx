import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BRANCHES,
  BRAND_INFO,
  COACHES,
  DISCIPLINES,
  FAQ_ITEMS,
  TIMETABLE_SLOTS,
} from "@/data/lionsden";
import { buildBranchSchema } from "@/lib/seo-schema";

interface BranchPageProps {
  params: Promise<{ slug: string }>;
}

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export async function generateStaticParams() {
  return BRANCHES.map((branch) => ({ slug: branch.id }));
}

export async function generateMetadata({
  params,
}: BranchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const branch = BRANCHES.find((b) => b.id === slug);
  if (!branch) {
    return { title: "Branch Not Found | Lion's Den Fight Club" };
  }

  const lowestMonthly = Math.min(
    branch.pricing[0].male,
    branch.pricing[0].female,
    branch.pricing[0].kids
  );

  return {
    title: `MMA, Muay Thai & Boxing Classes in ${branch.name} (${branch.city}) | Lion's Den Fight Club`,
    description: `${branch.localSeoSummary} Fees from ${formatINR(lowestMonthly)}/month. Mon–Sat 06:00 AM–09:00 PM. Book a free 1-day trial session.`,
    alternates: {
      canonical: `/branches/${branch.id}`,
    },
    openGraph: {
      title: `Lion's Den Fight Club — ${branch.name}, ${branch.city}`,
      description: branch.localSeoSummary,
      url: `https://www.lionsdenfightclub.com/branches/${branch.id}`,
      images: [
        {
          url: "/images/og-lionsden.jpg",
          width: 1200,
          height: 630,
          alt: `Lion's Den Fight Club ${branch.name} MMA & Muay Thai Academy`,
        },
      ],
    },
  };
}

export default async function BranchPage({ params }: BranchPageProps) {
  const { slug } = await params;
  const branch = BRANCHES.find((b) => b.id === slug);
  if (!branch) notFound();

  const schema = buildBranchSchema(branch);
  const monthly = branch.pricing[0];
  const siblingBranches = BRANCHES.filter((b) => b.id !== branch.id);
  const phoneHref = `tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, "")}`;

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
          <div className="flex items-center gap-3">
            <a
              href={phoneHref}
              className="font-mono-tech hidden min-h-[40px] items-center border border-[#2D3038] px-3.5 text-[11px] text-[#A6A8B0] transition-colors hover:border-[#E29A21] hover:text-[#F4F2EC] sm:inline-flex"
            >
              {BRAND_INFO.phonePrimary}
            </a>
            <Link
              href={`/?branch=${branch.id}&skipIntro=1#trial`}
              className="font-mono-tech inline-flex min-h-[40px] items-center bg-[#E29A21] px-4 text-[11px] font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
            >
              FREE 1-DAY TRIAL →
            </Link>
          </div>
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
            <li>BRANCHES</li>
            <li aria-hidden="true">/</li>
            <li className="text-[#E29A21]">{branch.name}</li>
          </ol>
        </nav>

        {/* Hero Block */}
        <section className="grid grid-cols-1 gap-8 border-b border-[#1D1F24] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="font-mono-tech flex flex-wrap items-center gap-3 text-[11px] text-[#E29A21]">
              <span>{branch.isHQ ? "FLAGSHIP HEADQUARTERS" : "OFFICIAL INDIA BRANCH"}</span>
              <span className="text-[#2D3038]">//</span>
              <span className="text-[#888C96]">{branch.coordinates}</span>
            </div>
            <h1
              className="font-display mt-3 text-5xl text-[#F4F2EC] sm:text-7xl"
              style={{ lineHeight: 0.92 }}
            >
              LION&apos;S DEN — {branch.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A6A8B0]">
              {branch.localSeoSummary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/?branch=${branch.id}&skipIntro=1#trial`}
                className="font-mono-tech inline-flex min-h-[48px] items-center bg-[#E29A21] px-6 text-xs font-medium text-[#08090A] transition-colors hover:bg-[#F2AC33]"
              >
                BOOK FREE 1-DAY TRIAL AT {branch.name} →
              </Link>
              <a
                href={branch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex min-h-[48px] items-center border border-[#2D3038] bg-[#101114] px-5 text-xs text-[#F4F2EC] transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
              >
                OPEN IN GOOGLE MAPS ↗
              </a>
            </div>
          </div>

          {/* Quick Facts Card (GEO-extractable) */}
          <aside className="border border-[#1D1F24] bg-[#101114] p-5 lg:col-span-4">
            <div className="font-mono-tech border-b border-[#1D1F24] pb-3 text-[10px] text-[#E29A21]">
              BRANCH FACTSHEET // {branch.city}
            </div>
            <dl className="mt-4 space-y-3 text-xs">
              <div>
                <dt className="font-mono-tech text-[10px] text-[#888C96]">ADDRESS</dt>
                <dd className="mt-1 text-[#F4F2EC]">{branch.address}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[10px] text-[#888C96]">LANDMARK</dt>
                <dd className="mt-1 text-[#A6A8B0]">{branch.landmark}</dd>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">HOURS</dt>
                  <dd className="mt-1 text-[#F4F2EC]">Mon–Sat, 6 AM – 9 PM</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">RATING</dt>
                  <dd className="mt-1 text-[#E29A21]">
                    {BRAND_INFO.googleRating} ★ ({BRAND_INFO.googleReviewCount} Google)
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-[#1D1F24] pt-3">
                <div>
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">ADULTS FROM</dt>
                  <dd className="font-display mt-0.5 text-2xl text-[#F4F2EC]">
                    {formatINR(monthly.male)}/mo
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] text-[#888C96]">KIDS (6–12)</dt>
                  <dd className="font-display mt-0.5 text-2xl text-[#E29A21]">
                    {formatINR(monthly.kids)}/mo
                  </dd>
                </div>
              </div>
            </dl>
          </aside>
        </section>

        {/* Transparent Fee Matrix */}
        <section aria-labelledby="pricing-heading" className="border-b border-[#1D1F24] py-12">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-[10px] text-[#E29A21]">
                01 / TRANSPARENT INR FEES
              </span>
              <h2 id="pricing-heading" className="font-display mt-2 text-3xl text-[#F4F2EC] sm:text-5xl">
                {branch.name} MEMBERSHIP PRICING
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A6A8B0]">
              All memberships at Lion&apos;s Den {branch.name} include access to MMA, Muay Thai,
              Boxing, Wrestling, BJJ, and Kickboxing batches with active pro fighter coaches.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#1D1F24] bg-[#101114]">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1D1F24] bg-[#0B0C0E] font-mono-tech text-[10px] text-[#888C96]">
                  <th className="px-5 py-3.5">DURATION</th>
                  <th className="px-5 py-3.5">MALE</th>
                  <th className="px-5 py-3.5">FEMALE</th>
                  <th className="px-5 py-3.5">COUPLE (2 MEMBERS)</th>
                  <th className="px-5 py-3.5">KIDS (AGES 6–12)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D1F24] text-sm">
                {branch.pricing.map((tier) => (
                  <tr key={tier.package} className="hover:bg-[#14161A]">
                    <td className="font-mono-tech px-5 py-4 text-xs text-[#F4F2EC]">
                      {tier.package}
                    </td>
                    <td className="font-display px-5 py-4 text-xl text-[#F4F2EC]">
                      {formatINR(tier.male)}
                    </td>
                    <td className="font-display px-5 py-4 text-xl text-[#F4F2EC]">
                      {formatINR(tier.female)}
                    </td>
                    <td className="font-display px-5 py-4 text-xl text-[#E29A21]">
                      {formatINR(tier.couple)}
                    </td>
                    <td className="font-display px-5 py-4 text-xl text-[#F4F2EC]">
                      {formatINR(tier.kids)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Mon-Sat Unified Schedule */}
        <section aria-labelledby="schedule-heading" className="border-b border-[#1D1F24] py-12">
          <div className="mb-6">
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              02 / MONDAY – SATURDAY TIMETABLE
            </span>
            <h2 id="schedule-heading" className="font-display mt-2 text-3xl text-[#F4F2EC] sm:text-5xl">
              DAILY BATCH SCHEDULE
            </h2>
          </div>

          <div className="overflow-x-auto border border-[#1D1F24] bg-[#101114]">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1D1F24] bg-[#0B0C0E] font-mono-tech text-[10px] text-[#888C96]">
                  <th className="px-5 py-3.5">TIME SLOT</th>
                  <th className="px-5 py-3.5">CATEGORY</th>
                  <th className="px-5 py-3.5">SESSION</th>
                  <th className="px-5 py-3.5">LEAD COACH</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D1F24] text-sm">
                {TIMETABLE_SLOTS.map((slot) => (
                  <tr key={slot.id} className="hover:bg-[#14161A]">
                    <td className="font-mono-tech px-5 py-3.5 text-xs text-[#E29A21]">
                      {slot.timeSlot}
                    </td>
                    <td className="font-mono-tech px-5 py-3.5 text-[11px] text-[#888C96]">
                      {slot.category}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-[#F4F2EC]">
                      {slot.session}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#A6A8B0]">
                      {slot.coach} ({slot.coachAlias})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Programs Available at This Branch */}
        <section aria-labelledby="programs-heading" className="border-b border-[#1D1F24] py-12">
          <div className="mb-6">
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              03 / ALL 10 COMBAT PROGRAMS
            </span>
            <h2 id="programs-heading" className="font-display mt-2 text-3xl text-[#F4F2EC] sm:text-5xl">
              DISCIPLINES TAUGHT AT {branch.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {DISCIPLINES.map((disc) => (
              <Link
                key={disc.id}
                href={`/programs/${disc.id}`}
                className="group flex flex-col justify-between border border-[#1D1F24] bg-[#101114] p-4 transition-colors hover:border-[#E29A21]"
              >
                <div>
                  <span className="font-mono-tech text-[10px] text-[#888C96]">
                    {disc.index} // PROGRAM
                  </span>
                  <h3 className="font-display mt-1 text-xl text-[#F4F2EC] group-hover:text-[#E29A21]">
                    {disc.shortName}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A6A8B0]">
                    {disc.summary}
                  </p>
                </div>
                <span className="font-mono-tech mt-4 text-[10px] text-[#E29A21]">
                  VIEW CURRICULUM →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Coaches & FAQ */}
        <section className="grid grid-cols-1 gap-10 border-b border-[#1D1F24] py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              04 / ACTIVE FIGHTER FACULTY
            </span>
            <h2 className="font-display mt-2 text-3xl text-[#F4F2EC]">
              COACHED BY PRO FIGHTERS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A6A8B0]">
              Every Lion&apos;s Den academy follows the curriculum set by Founder Vijay Saini
              (MFN 1 veteran, Sawit Muay Thai Phuket) and our roster of {COACHES.length} active
              competition coaches.
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-[#1D1F24] pt-4 text-xs">
              {COACHES.slice(0, 4).map((coach) => (
                <li key={coach.id} className="flex items-baseline justify-between gap-2">
                  <span className="font-mono-tech text-[#F4F2EC]">
                    {coach.name} <span className="text-[#888C96]">({coach.moniker})</span>
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#E29A21]">
                    {coach.experience}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[10px] text-[#E29A21]">
              05 / FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-display mt-2 text-3xl text-[#F4F2EC]">
              BEFORE YOUR FIRST SESSION
            </h2>
            <dl className="mt-5 divide-y divide-[#1D1F24] border border-[#1D1F24] bg-[#101114]">
              {FAQ_ITEMS.map((item) => (
                <div key={item.q} className="p-4 sm:p-5">
                  <dt className="text-sm font-medium text-[#F4F2EC]">{item.q}</dt>
                  <dd className="mt-2 text-xs leading-relaxed text-[#A6A8B0]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Sibling Branches Cross-Links */}
        <section className="pt-12">
          <div className="font-mono-tech mb-4 text-[10px] text-[#888C96]">
            OTHER LION&apos;S DEN INDIA BRANCHES
          </div>
          <div className="flex flex-wrap gap-2">
            {siblingBranches.map((sib) => (
              <Link
                key={sib.id}
                href={`/branches/${sib.id}`}
                className="font-mono-tech inline-flex min-h-[40px] items-center border border-[#2D3038] bg-[#101114] px-4 text-[11px] text-[#A6A8B0] transition-colors hover:border-[#E29A21] hover:text-[#F4F2EC]"
              >
                {sib.name} ({sib.city}) →
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
