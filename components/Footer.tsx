import { site, type Photo } from "@/content/site";
import { socialLinks } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

export function Footer() {
  const { guide, footer } = site;
  const used: Photo[] = [site.hero.photo, site.about.photo, ...site.tours.map((t) => t.photo), ...site.gallery.photos];
  const credited = [...new Map(used.filter((p) => p.credit).map((p) => [p.src, p])).values()];

  return (
    <footer className="bg-leaf-950 pt-14 pb-28 text-white">
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-2xl font-semibold">{site.seo.businessName}</p>
            {guide.licenceNumber && (
              <p className="mt-1 text-base text-leaf-200">{footer.licenceLabel} {guide.licenceNumber}</p>
            )}
          </div>
          <ul className="-mx-3 flex">
            {socialLinks.map(([id, name, url]) => (
              <li key={id}>
                <ExternalLink href={url} aria-label={name} className="grid size-12 place-items-center rounded-full hover:bg-leaf-700">
                  <Icon name={id} className="size-6" />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        {credited.length > 0 && (
          <details className="mt-10 text-sm text-leaf-200">
            <summary className="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-4">{footer.creditsLabel}</summary>
            <p className="mt-2">{footer.creditsNote}</p>
            <ul className="mt-3 space-y-1.5 pr-16">
              {credited.map(({ src, alt, credit }) => (
                <li key={src}>
                  <ExternalLink href={credit!.source} className="underline">{alt}</ExternalLink>, {credit!.by},{" "}
                  <ExternalLink href={credit!.licenseUrl} className="underline">{credit!.license}</ExternalLink>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </footer>
  );
}
