import type { MetadataRoute } from "next";
import { INITIATIVES_DIRECTORY } from "@/data/initiatives";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://interactup.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/initiatives",
    ...INITIATIVES_DIRECTORY.map((initiative) => `/initiatives/${initiative.slug}`),
    "/practice",
    "/campuses",
    "/partners",
    "/launchpad",
    "/governance",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
