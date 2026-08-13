import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://1ailab.com",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
