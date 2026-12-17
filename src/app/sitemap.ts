import type { MetadataRoute } from "next";

const languages = {
  ko: "https://1ailab.com",
  en: "https://1ailab.com/en",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://1ailab.com",
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: "https://1ailab.com/en",
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
