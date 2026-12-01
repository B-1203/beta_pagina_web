import type { MetadataRoute } from "next";
import { cabinas } from "./data/sitio";
import { siteConfig } from "./config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.officialUrl;

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/cabinas`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...cabinas.map((cabina) => ({
      url: `${baseUrl}/cabinas/${cabina.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
