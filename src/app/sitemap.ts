import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { publishedLocations } from "@/content/locations";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/free-consultation/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/service-areas/",
    "/resources/buying-guide/",
    "/resources/faq/",
    "/resources/blog/",
    "/resources/hurricane-preparedness/",
  ];

  const servicePaths = services
    .filter((service) => service.path !== "/resources/hurricane-preparedness/")
    .map((service) => service.path);

  const locationPaths = publishedLocations().map((location) => `/service-areas/${location.slug}/`);
  const articlePaths = articles.map((article) => `/resources/blog/${article.slug}/`);

  return [...staticPaths, ...servicePaths, ...locationPaths, ...articlePaths].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
