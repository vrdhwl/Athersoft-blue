import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.athersoft.com",
      lastModified: "2026-12-24",
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://www.athersoft.com/contact",
      lastModified: "2026-12-24",
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: "https://www.athersoft.com/faq",
      lastModified: "2026-12-24",
      changeFrequency: "daily",
      priority: 0.6,
    },
    {
      url: "https://www.athersoft.com/privacy",
      lastModified: "2026-12-24",
      changeFrequency: "daily",
      priority: 0.3,
    },
    {
      url: "https://www.athersoft.com/terms",
      lastModified: "2026-12-24",
      changeFrequency: "daily",
      priority: 0.3,
    },
    {
      url: "https://www.athersoft.com/work",
      lastModified: "2026-12-24",
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];
}