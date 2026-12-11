import type { Site } from "@/content/site";
import { faqAnswer } from "@/components/Faq";
import { socialLinks, telegramLink } from "./links";

// Schema.org data for Google and Yandex, in the page's language.
// The business and guide keep one @id across languages, so search engines see one company.
export function structuredData(site: Site) {
  const { url, seo, guide, contact } = site;
  const pageUrl = new URL(site.path, url).href;
  const businessId = `${url}/#business`;
  const guideId = `${url}/#guide`;
  const absolute = (src: string) => new URL(src, url).href;
  const sriLanka = { "@type": "Country", name: "Sri Lanka" };
  const hasLicence = guide.licenceNumber !== "" && !guide.licenceNumber.includes("XXX");
  const sameAs = [...socialLinks(site).map(([, , href]) => href), telegramLink(site)].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${pageUrl}#website`,
        url: pageUrl,
        name: seo.businessName,
        description: seo.description,
        inLanguage: site.locale,
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: site.locale,
        isPartOf: { "@id": `${pageUrl}#website` },
        about: { "@id": businessId },
        primaryImageOfPage: absolute("/share.jpg"),
      },
      {
        // TravelAgency is a subtype of LocalBusiness, so it covers both.
        "@type": "TravelAgency",
        "@id": businessId,
        name: seo.businessName,
        description: seo.description,
        url: pageUrl,
        logo: absolute("/logo.png"),
        image: absolute("/share.jpg"),
        telephone: contact.phone,
        email: contact.email || undefined,
        address: {
          "@type": "PostalAddress",
          streetAddress: contact.street || undefined,
          addressLocality: contact.town || undefined,
          addressRegion: contact.region || undefined,
          postalCode: contact.postalCode || undefined,
          addressCountry: "LK",
        },
        areaServed: [sriLanka, ...site.pickupAreas.map((name) => ({ "@type": "City", name }))],
        knowsLanguage: guide.languages,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "reservations",
          telephone: contact.whatsapp,
          availableLanguage: ["English", "Russian", "Sinhala"],
          areaServed: "LK",
        },
        founder: { "@id": guideId },
        sameAs: sameAs.length ? sameAs : undefined,
      },
      {
        "@type": "Person",
        "@id": guideId,
        name: guide.name,
        jobTitle: guide.jobTitle,
        image: absolute(site.about.photo.src),
        url: `${pageUrl}#about`,
        knowsLanguage: guide.languages,
        worksFor: { "@id": businessId },
        hasCredential: hasLicence
          ? {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "license",
              identifier: guide.licenceNumber,
              recognizedBy: { "@type": "Organization", name: "Sri Lanka Tourism Development Authority" },
            }
          : undefined,
      },
      ...site.tours.map((tour) => {
        const common = {
          "@id": `${pageUrl}#${tour.id}`,
          name: tour.title,
          description: `${tour.summary} ${tour.highlights.join(". ")}.`,
          url: `${pageUrl}#${tour.id}`,
          image: absolute(tour.photo.src),
          provider: { "@id": businessId },
          inLanguage: site.locale,
        };
        if (tour.kind === "transfer") {
          return { "@type": "Service", serviceType: "Airport transfer", areaServed: sriLanka, ...common };
        }
        return {
          "@type": "TouristTrip",
          ...common,
          touristType: tour.category === "round" ? "Round trip" : "Day trip",
          itinerary: {
            "@type": "ItemList",
            numberOfItems: tour.route.length,
            itemListElement: tour.route.map((place, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "Place", name: place, address: { "@type": "PostalAddress", addressCountry: "LK" } },
            })),
          },
        };
      }),
      ...(site.faq.items.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              inLanguage: site.locale,
              mainEntity: site.faq.items.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: faqAnswer(site, a) },
              })),
            },
          ]
        : []),
    ],
  };
}
