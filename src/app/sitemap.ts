import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { sampleCourses } from "@/lib/data/sample-courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/courses",
    "/learning-areas",
    "/contact",
    "/sign-in",
    "/register",
    "/privacy",
    "/terms",
  ];

  return [
    ...routes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: "2026-12-19",
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...sampleCourses.map((course) => ({
      url: `${siteConfig.url}/courses/${course.slug}`,
      lastModified: "2026-12-19",
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
