import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls = projects.map((p) => ({
    url: `${site.url}/lab/${p.slug}`,
    lastModified: new Date(),
  }));

  return [{ url: site.url, lastModified: new Date() }, ...projectUrls];
}
