import type { MetadataRoute } from "next";
import { SERVICES } from "@/content/services";
import { ARTICLES } from "@/content/articles";
import { absUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, lastModified: Date | string = now) => ({ url: absUrl(path), lastModified, priority });
  return [
    page("/", 1),
    page("/about/", 0.8),
    page("/services/", 0.9),
    ...SERVICES.map((s) => page(`/services/${s.slug}/`, 0.8)),
    page("/articles/", 0.7),
    ...ARTICLES.map((a) => page(`/articles/${a.slug}/`, 0.6, a.date)),
    page("/contact/", 0.8),
    page("/privacy-policy/", 0.3),
    page("/terms-and-conditions/", 0.3),
    page("/cookie-policy/", 0.3),
    page("/cancellation-and-refund-policy/", 0.3),
  ];
}
