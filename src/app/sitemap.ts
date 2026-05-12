import type { MetadataRoute } from "next";
import { rdr2Guide } from "@/lib/rdr2-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://guide.example.com";

  const chapterPages = rdr2Guide.chapters.map((chapter) => ({
    url: `${baseUrl}/guides/rdr2/${chapter.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const missionPages = rdr2Guide.chapters.flatMap((chapter) =>
    chapter.missions.map((mission) => ({
      url: `${baseUrl}/guides/rdr2/${chapter.slug}/${mission.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/guides/rdr2`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...chapterPages,
    ...missionPages,
  ];
}
