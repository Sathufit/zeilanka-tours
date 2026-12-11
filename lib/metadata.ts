import type { Metadata, Viewport } from "next";
import type { Site } from "@/content/site";
import { site as en } from "@/content/site";
import { siteRu as ru } from "@/content/site.ru";

export const sites = { en, ru } as const;

// Every language version of the page, for hreflang links and the sitemap.
// "x-default" tells search engines which page to show everyone else.
export const languageAlternates = {
  en: en.path,
  ru: ru.path,
  "x-default": en.path,
};

// Search-engine ownership checks. Paste the codes from Google Search Console and
// Yandex Webmaster into Vercel's environment variables (see .env.example).
const env = (name: string) => process.env[name]?.trim() || undefined;

export function buildMetadata(site: Site): Metadata {
  const { title, description, keywords, businessName, shareImage } = site.seo;
  const image = { url: "/share.jpg", width: 1200, height: 630, alt: shareImage.alt };
  const others = Object.values(sites).filter((s) => s.locale !== site.locale);
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    keywords,
    applicationName: businessName,
    category: "travel",
    alternates: { canonical: site.path, languages: languageAlternates },
    openGraph: {
      type: "website",
      url: site.path,
      siteName: businessName,
      title,
      description,
      locale: site.ogLocale,
      alternateLocale: others.map((s) => s.ogLocale),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
    verification: {
      google: env("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"),
      yandex: env("NEXT_PUBLIC_YANDEX_VERIFICATION"),
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: "#12352b", viewportFit: "cover" };
