import { site } from "@/content/site";
import { socialLinks } from "./links";

const { url, seo, guide, contact } = site;
const businessId = `${url}/#business`;
const guideId = `${url}/#guide`;
const absolute = (src: string) => new URL(src, url).href;
const sriLanka = { "@type": "Country", name: "Sri Lanka" };

// Never tell Google about the placeholder licence number.
const hasLicence = guide.licenceNumber !== "" && !guide.licenceNumber.includes("XXX");

// TravelAgency is a subtype of LocalBusiness, so it covers both.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": businessId,
      name: seo.businessName,
      description: seo.description,
      url,
      image: absolute("/share.jpg"),
      telephone: contact.phone,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.street || undefined,
        addressLocality: contact.town || undefined,
        addressRegion: contact.region || undefined,
        postalCode: contact.postalCode || undefined,
        addressCountry: "LK",
      },
      areaServed: sriLanka,
      founder: { "@id": guideId },
      sameAs: socialLinks.map(([, , href]) => href),
    },
    {
      "@type": "Person",
      "@id": guideId,
      name: guide.name,
      jobTitle: guide.jobTitle,
      image: absolute(site.about.photo.src),
      url,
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
        "@id": `${url}/#${tour.id}`,
        name: tour.title,
        description: `${tour.summary} ${tour.highlights.join(". ")}.`,
        url: `${url}/#${tour.id}`,
        image: absolute(tour.photo.src),
        provider: { "@id": businessId },
      };
      if (tour.kind === "transfer") {
        return { "@type": "Service", serviceType: "Airport transfer", areaServed: sriLanka, ...common };
      }
      return {
        "@type": "TouristTrip",
        ...common,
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
  ],
};
