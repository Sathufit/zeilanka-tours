import { site, type Tour } from "@/content/site";

const digits = (n: string) => n.replace(/\D/g, "");

export const telLink = (n: string) => `tel:+${digits(n)}`;

export const whatsappLink = (message: string = site.hero.whatsappMessage) =>
  `https://wa.me/${digits(site.contact.whatsapp)}?text=${encodeURIComponent(message)}`;

export const tourEnquiryLink = (tour: Tour) =>
  whatsappLink(
    site.toursSection.whatsappMessage.replaceAll("{tour}", tour.title).replaceAll("{duration}", tour.duration),
  );

export const socialLinks = (
  [
    ["facebook", "Facebook", site.social.facebook],
    ["instagram", "Instagram", site.social.instagram],
    ["google", "Google", site.social.google],
    ["tripadvisor", "TripAdvisor", site.social.tripadvisor],
  ] as const
).filter(([, , url]) => url);
