import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://capsa.com";

  const staticPages = [
    "",
    "/solutions",
    "/solutions/isotherme",
    "/solutions/standard",
    "/solutions/premium",
    "/catalogue",
    "/impact-marketing",
    "/calculateur",
    "/studio",
    "/operations/logistique",
    "/operations/conformite",
    "/contact",
  ];

  return staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/contact" ? 0.9 : 0.8,
  }));
}
