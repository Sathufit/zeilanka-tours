import type { Site, Tour } from "@/content/site";

const digits = (n: string) => n.replace(/\D/g, "");

export const telLink = (n: string) => `tel:+${digits(n)}`;

export const whatsappLink = (site: Site, message: string = site.hero.whatsappMessage) =>
  `https://wa.me/${digits(site.contact.whatsapp)}?text=${encodeURIComponent(message)}`;

export const telegramLink = (site: Site) => (site.contact.telegram ? `https://t.me/${site.contact.telegram.replace(/^@/, "")}` : "");

export const tourEnquiryLink = (site: Site, tour: Tour) =>
  whatsappLink(
    site,
    site.toursSection.whatsappMessage.replaceAll("{tour}", tour.title).replaceAll("{duration}", tour.duration),
  );

export const socialLinks = (site: Site) =>
  (
    [
      ["facebook", "Facebook", site.social.facebook],
      ["instagram", "Instagram", site.social.instagram],
      ["google", "Google", site.social.google],
      ["tripadvisor", "TripAdvisor", site.social.tripadvisor],
    ] as const
  ).filter(([, , url]) => url);

// Experiences are the day tours; round tours and the transfer have their own sections.
export const experiencesOf = (site: Site) => site.tours.filter((t) => !["round", "transfer"].includes(t.category));

// "Galle, Unawatuna and Hikkaduwa" / "Галле, Унаватуна и Хиккадува"
export const listOf = (site: Site, items: string[]) =>
  new Intl.ListFormat(site.locale, { style: "long", type: "conjunction" }).format(items);
