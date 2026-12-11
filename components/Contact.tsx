import type { Site } from "@/content/site";
import { listOf, socialLinks, telLink, telegramLink, whatsappLink } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

const link = "inline-flex min-h-11 items-center gap-2 font-semibold break-all underline-offset-4 hover:underline";

export function Contact({ site }: { site: Site }) {
  const { contact, hero } = site;
  const { heading, intro, labels } = site.contactSection;
  const telegram = telegramLink(site);
  const follow = socialLinks(site).filter(([id]) => id === "facebook" || id === "instagram");
  const map = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=${contact.mapZoom}&output=embed`;
  const row = "grid items-center border-b border-leaf-200 py-1.5 sm:grid-cols-[8rem_1fr]";
  const term = "pt-1.5 text-base text-muted sm:pt-0";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section">
      <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 id="contact-heading" className="heading">{heading}</h2>
          <p className="mt-5 max-w-md">{intro}</p>
          <ExternalLink href={whatsappLink(site)} className="btn mt-7 w-full bg-whatsapp text-leaf-950 hover:bg-[#4be083] sm:w-auto">
            <Icon name="whatsapp" />
            {hero.whatsappButton}
          </ExternalLink>
          <dl className="mt-9 border-t border-leaf-200">
            <div className={row}>
              <dt className={term}>{labels.whatsapp}</dt>
              <dd><ExternalLink href={whatsappLink(site)} className={link}>{contact.whatsapp}</ExternalLink></dd>
            </div>
            {telegram && (
              <div className={row}>
                <dt className={term}>{labels.telegram}</dt>
                <dd><ExternalLink href={telegram} className={link}>@{contact.telegram.replace(/^@/, "")}</ExternalLink></dd>
              </div>
            )}
            <div className={row}>
              <dt className={term}>{labels.phone}</dt>
              <dd><a href={telLink(contact.phone)} className={link}>{contact.phone}</a></dd>
            </div>
            {contact.email && (
              <div className={row}>
                <dt className={term}>{labels.email}</dt>
                <dd><a href={`mailto:${contact.email}`} className={link}>{contact.email}</a></dd>
              </div>
            )}
            <div className={row}>
              <dt className={term}>{labels.base}</dt>
              <dd className="flex min-h-11 items-center font-semibold">
                {[contact.street, contact.town, site.countryName].filter(Boolean).join(", ")}
              </dd>
            </div>
            {site.pickupAreas.length > 0 && (
              <div className={row}>
                <dt className={term}>{labels.pickup}</dt>
                <dd className="flex min-h-11 items-center py-1.5 font-semibold">{listOf(site, site.pickupAreas)}</dd>
              </div>
            )}
            {follow.length > 0 && (
              <div className={row}>
                <dt className={term}>{labels.follow}</dt>
                <dd className="flex flex-wrap gap-x-6">
                  {follow.map(([id, name, url]) => (
                    <ExternalLink key={id} href={url} className={link}>
                      <Icon name={id} /> {name}
                    </ExternalLink>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
        <iframe
          src={map}
          title={`${labels.map} ${contact.mapQuery}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full rounded-2xl border-0 bg-leaf-200 md:h-full"
        />
      </div>
    </section>
  );
}
