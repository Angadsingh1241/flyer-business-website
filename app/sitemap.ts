import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/metadata";
import { siteContent } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...siteContent.navigation.main, { href: "/contact", label: "Contact" }].map((item) => ({
    url: absoluteUrl(item.href),
    changeFrequency: ["/", "/magazine"].includes(item.href) ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
