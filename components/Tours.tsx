import Image from "next/image";
import { site, type Tour } from "@/content/site";
import { tourEnquiryLink } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

// `wide` lays the card out side by side, for a last card that would otherwise sit alone.
function TourCard({ tour, wide }: { tour: Tour; wide: boolean }) {
  const { button, routeLabel, highlightsLabel, planLabel } = site.toursSection;
  return (
    <article
      id={tour.id}
      aria-labelledby={`${tour.id}-title`}
      className={`flex h-full scroll-mt-6 flex-col ${wide ? "md:grid md:grid-cols-2 md:items-center md:gap-x-10" : ""}`}
    >
      <div className="relative aspect-3/2 overflow-hidden rounded-2xl bg-leaf-200">
        <Image
          src={tour.photo.src}
          alt={tour.photo.alt}
          fill
          sizes="(min-width: 1152px) 524px, (min-width: 768px) 46vw, 92vw"
          className="object-cover"
        />
      </div>
      <div className={`flex flex-1 flex-col ${wide ? "md:block" : ""}`}>
        <div className="mt-6 flex items-baseline justify-between gap-4">
          <h3 id={`${tour.id}-title`} className="text-2xl leading-tight font-semibold md:text-3xl">
            {tour.title}
          </h3>
          <p className="shrink-0 font-semibold text-leaf-700">{tour.duration}</p>
        </div>
        <p className="mt-2 text-muted">{tour.summary}</p>

        {/* The route, drawn as stops along a line. */}
        <ol aria-label={routeLabel} className="mt-6 flex">
          {tour.route.map((place, i) => (
            <li
              key={i}
              className="relative min-w-0 flex-auto pt-5 pr-2 text-sm leading-tight font-medium last:flex-none last:pr-0"
            >
              {i < tour.route.length - 1 && (
                <span aria-hidden="true" className="absolute top-[5px] left-0 h-0.5 w-full bg-leaf-700" />
              )}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 size-3 rounded-full border-2 border-leaf-700 bg-turmeric"
              />
              {place}
            </li>
          ))}
        </ol>

        <ul aria-label={highlightsLabel} className="mt-6 list-disc space-y-1 pl-5 text-base marker:text-leaf-700">
          {tour.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <details className="mt-4 mb-6 text-base">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-leaf-700 underline underline-offset-4">
            {planLabel}
          </summary>
          <ol className="mt-2 list-decimal space-y-1 pl-5 marker:text-leaf-700">
            {tour.plan.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>

        <ExternalLink
          href={tourEnquiryLink(tour)}
          aria-label={`${button}: ${tour.title}`}
          className="btn mt-auto w-full bg-leaf-900 text-white hover:bg-leaf-700 sm:w-auto sm:self-start"
        >
          <Icon name="whatsapp" />
          {button}
        </ExternalLink>
      </div>
    </article>
  );
}

export function Tours() {
  const { heading, intro, jumpLabel } = site.toursSection;
  const lastIsAlone = site.tours.length % 2 === 1;
  return (
    <section id="tours" aria-labelledby="tours-heading" className="section bg-sand">
      <div className="wrap">
        <h2 id="tours-heading" className="heading">
          {heading}
        </h2>
        <p className="mt-5 max-w-xl">{intro}</p>
        <nav aria-label={jumpLabel} className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {site.tours.map((tour) => (
              <li key={tour.id}>
                <a
                  href={`#${tour.id}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-rice px-4 text-base font-medium transition-colors hover:bg-leaf-900 hover:text-white"
                >
                  {tour.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="mt-12 grid gap-x-10 gap-y-16 md:mt-16 md:grid-cols-2 md:gap-y-20">
          {site.tours.map((tour, i) => {
            const wide = lastIsAlone && i === site.tours.length - 1;
            return (
              <li key={tour.id} className={wide ? "md:col-span-2" : ""}>
                <TourCard tour={tour} wide={wide} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
