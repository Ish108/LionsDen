import type { MetadataRoute } from "next";
import { BRANCHES, DISCIPLINES } from "@/data/lionsden";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.lionsdenfightclub.com";
  const lastModified = new Date("2026-12-08");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...BRANCHES.map((branch) => ({
      url: `${baseUrl}/branches/${branch.id}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...DISCIPLINES.map((disc) => ({
      url: `${baseUrl}/programs/${disc.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
