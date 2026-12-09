import Image from "next/image";
import { site, type Tour } from "@/content/site";
import { tourEnquiryLink } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

const categoryLabel = Object.fromEntries(site.toursSection.categories.map((c) => [c.id, c.label]));

// One experience: photo, the essentials, and the full plan folded away under "details".
export function TourCard({ tour, number }: { tour: Tour; number: number }) {
  const { button, routeLabel, highlightsLabel, planLabel } = site.toursSection;
  return (
    <article
      id={tour.id}
      aria-labelledby={`${tour.id}-title`}
      className="group flex h-full scroll-mt-6 flex-col overflow-hidden rounded-3xl bg-rice shadow-[0_1px_2px_rgb(12_39_31/0.06),0_8px_24px_-12px_rgb(12_39_31/0.18)] transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgb(12_39_31/0.06),0_28px_48px_-18px_rgb(12_39_31/0.35)]"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-leaf-200">
        <Image
          src={tour.photo.src}
          alt={tour.photo.alt}
          style={{ objectPosition: tour.photo.position }}
          fill
          sizes="(min-width: 1152px) 370px, (min-width: 768px) 46vw, 92vw"
          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.06]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-leaf-950/70 via-transparent to-leaf-950/25" />
        <p className="absolute top-4 left-4 rounded-full bg-rice/90 px-3 py-1 text-sm font-semibold text-leaf-900 backdrop-blur">
          {categoryLabel[tour.category]}
        </p>
        <p aria-hidden="true" className="absolute top-3 right-4 text-3xl font-semibold text-white/85 tabular-nums">
          {String(number).padStart(2, "0")}
        </p>
        <p className="absolute bottom-4 left-4 flex items-center gap-1.5 text-base font-semibold text-white">
          <Icon name="clock" className="size-4.5" />
          {tour.duration}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 id={`${tour.id}-title`} className="text-2xl leading-tight font-semibold">
          {tour.title}
        </h3>
        <p className="mt-2 text-base text-muted">{tour.summary}</p>

        {/* The route, drawn as stops along a line. */}
        <ol aria-label={routeLabel} className="mt-5 flex">
          {tour.route.map((place, i) => (
            <li key={i} className="relative min-w-0 flex-auto pt-4.5 pr-2 text-sm leading-tight font-medium last:flex-none last:pr-0">
              {i < tour.route.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-[5px] left-0 h-0.5 w-full origin-left bg-leaf-700/70 transition-[scale] duration-700 ease-out-expo group-hover:bg-leaf-700"
                />
              )}
              <span aria-hidden="true" className="absolute top-0 left-0 size-3 rounded-full border-2 border-leaf-700 bg-turmeric" />
              {place}
            </li>
          ))}
        </ol>

        <details className="group/details mt-5 mb-6 text-base">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-leaf-700 [&::-webkit-details-marker]:hidden">
            <Icon name="next" className="size-4 transition-transform duration-300 group-open/details:rotate-90" />
            {planLabel}
          </summary>
          <ul aria-label={highlightsLabel} className="mt-2 list-disc space-y-1 pl-5 marker:text-turmeric">
            {tour.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <ol className="mt-3 list-decimal space-y-1 border-t border-leaf-200 pt-3 pl-5 marker:font-semibold marker:text-leaf-700">
            {tour.plan.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>

        <ExternalLink
          href={tourEnquiryLink(tour)}
          aria-label={`${button}: ${tour.title}`}
          className="btn group/btn mt-auto self-start bg-leaf-900 text-white hover:bg-leaf-700"
        >
          <Icon name="whatsapp" />
          {button}
          <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </ExternalLink>
      </div>
    </article>
  );
}
