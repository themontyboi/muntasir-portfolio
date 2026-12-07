import type { MetadataRoute } from "next";
import { showcaseApps } from "@/data/app-showcase";
import { siteConfig } from "@/data/portfolio";
import { works } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/projects/desk-ai-tutor`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${siteConfig.url}/apps`, priority: 0.9 },
    ...["work","games","cybersecurity"].map(section=>({url:`${siteConfig.url}/${section}`,priority:0.8})),
    ...works().filter(p=>p.slug!=="desk-ai-tutor").map(p=>({url:`${siteConfig.url}/projects/${p.slug}`,priority:0.7})),
    ...showcaseApps.map(({ slug }) => ({ url: `${siteConfig.url}/apps/${slug}`, priority: 0.7 })),
  ];
}
