import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.lionsdenfightclub.com";
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-06"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
