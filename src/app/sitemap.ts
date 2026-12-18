import type { MetadataRoute } from "next";
import { programs, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...programs.map((p) => ({
      url: `${site.url}/courses/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: p.id === "online" || p.id === "physical" ? 0.9 : 0.7,
    })),
  ];
}
