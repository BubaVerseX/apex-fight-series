import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { NAV_ITEMS } from "@/lib/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_ITEMS.map((item) => ({
    url: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
