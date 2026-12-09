import {
  BRAND_INFO,
  BRANCHES,
  DISCIPLINES,
  FAQ_ITEMS,
  REVIEWS,
  BranchInfo,
  DisciplineInfo,
} from "@/data/lionsden";

const SITE_URL = "https://www.lionsdenfightclub.com";

export function buildHomeGraphSchema() {
  const branchSchemas = BRANCHES.map((branch) => ({
    "@type": ["SportsActivityLocation", "ExerciseGym"],
    "@id": `${SITE_URL}/branches/${branch.id}#location`,
    name: `Lion's Den Fight Club — ${branch.name}`,
    url: `${SITE_URL}/branches/${branch.id}`,
    image: `${SITE_URL}/images/og-lionsden.jpg`,
    telephone: BRAND_INFO.phonePrimary,
    email: BRAND_INFO.email,
    priceRange: branch.id === "faridabad" ? "₹3,500 - ₹24,000+" : "₹4,000 - ₹36,000+",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      addressLocality: branch.addressLocality,
      addressRegion: branch.addressRegion,
      postalCode: branch.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.lat,
      longitude: branch.lng,
    },
    hasMap: branch.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "06:00",
        closes: "21:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "234",
      bestRating: "5",
      worstRating: "1",
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_INFO.name,
        legalName: BRAND_INFO.entity,
        alternateName: [
          "Lion's Den MMA Academy",
          "Lions Den Fight Club India",
        ],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/logo.png`,
        },
        image: `${SITE_URL}/images/og-lionsden.jpg`,
        foundingDate: "2019",
        founder: {
          "@type": "Person",
          name: "Vijay Saini",
          jobTitle: "Founder & Head Muay Thai / MMA Coach",
        },
        description: BRAND_INFO.philosophy,
        telephone: BRAND_INFO.phonePrimary,
        email: BRAND_INFO.email,
        sameAs: [
          BRAND_INFO.socials.instagram,
          BRAND_INFO.socials.youtube,
          BRAND_INFO.socials.facebook,
          BRAND_INFO.socials.x,
          BRAND_INFO.socials.linkedin,
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-98997-62760",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-70786-07663",
            contactType: "reservations",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
        subOrganization: branchSchemas.map((b) => ({ "@id": b["@id"] })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Lion's Den Fight Club — #1 Mixed Martial Arts School in India",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Lion's Den Fight Club — MMA, Muay Thai, Boxing, Wrestling & BJJ Across India",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        primaryImageOfPage: `${SITE_URL}/images/og-lionsden.jpg`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        "@id": `${SITE_URL}/#programs`,
        name: "Lion's Den Martial Arts & Fitness Programs",
        itemListElement: DISCIPLINES.map((disc, idx) => ({
          "@type": "Offer",
          position: idx + 1,
          itemOffered: {
            "@type": "Course",
            name: disc.name,
            description: disc.summary,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      ...branchSchemas,
      ...REVIEWS.map((rev) => ({
        "@type": "Review",
        "@id": `${SITE_URL}/#review-${rev.id}`,
        itemReviewed: { "@id": `${SITE_URL}/#organization` },
        author: {
          "@type": "Person",
          name: rev.author,
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(rev.rating),
          bestRating: "5",
          worstRating: "1",
        },
        reviewBody: rev.quote,
      })),
    ],
  };
}

export function buildBranchSchema(branch: BranchInfo) {
  const url = `${SITE_URL}/branches/${branch.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["SportsActivityLocation", "ExerciseGym"],
        "@id": `${url}#location`,
        name: `Lion's Den Fight Club — ${branch.name}`,
        description: branch.localSeoSummary,
        url,
        image: `${SITE_URL}/images/og-lionsden.jpg`,
        telephone: BRAND_INFO.phonePrimary,
        email: BRAND_INFO.email,
        priceRange: branch.id === "faridabad" ? "₹3,500 - ₹24,000+" : "₹4,000 - ₹36,000+",
        address: {
          "@type": "PostalAddress",
          streetAddress: branch.address,
          addressLocality: branch.addressLocality,
          addressRegion: branch.addressRegion,
          postalCode: branch.postalCode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: branch.lat,
          longitude: branch.lng,
        },
        hasMap: branch.googleMapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "06:00",
            closes: "21:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          reviewCount: "234",
          bestRating: "5",
          worstRating: "1",
        },
        parentOrganization: {
          "@type": "Organization",
          name: BRAND_INFO.name,
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${branch.name} Branch`,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildProgramSchema(discipline: DisciplineInfo) {
  const url = `${SITE_URL}/programs/${discipline.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: `${discipline.name} Training Program — Lion's Den Fight Club`,
        description: discipline.summary,
        url,
        provider: {
          "@type": "Organization",
          name: BRAND_INFO.name,
          url: SITE_URL,
        },
        educationalLevel: "Beginner to Professional",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
          description: "Free 1-Day Trial Session across all 6 India branches",
          url: `${SITE_URL}/?discipline=${discipline.id}&skipIntro=1#trial`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${discipline.shortName} Program`,
            item: url,
          },
        ],
      },
    ],
  };
}
