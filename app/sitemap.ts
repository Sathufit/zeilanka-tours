import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { languageAlternates, sites } from "@/lib/metadata";

export const dynamic = "force-static";

// One entry per language, each pointing at the others (hreflang), for Google and Yandex.
export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => new URL(path, site.url).href;
  const languages = Object.fromEntries(Object.entries(languageAlternates).map(([lang, path]) => [lang, absolute(path)]));
  return Object.values(sites).map((s) => ({
    url: absolute(s.path),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: s.locale === "en" ? 1 : 0.9,
    alternates: { languages },
    images: [absolute("/share.jpg"), ...s.tours.map((t) => absolute(t.photo.src))],
  }));
}
