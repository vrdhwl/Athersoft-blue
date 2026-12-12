import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://athersoft.vercel.app",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://athersoft.vercel.app/contact",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://athersoft.vercel.app/faq",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://athersoft.vercel.app/privacy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://athersoft.vercel.app/terms",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://athersoft.vercel.app/work",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
