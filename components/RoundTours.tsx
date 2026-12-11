import Image from "next/image";
import type { Site, Tour } from "@/content/site";
import { tourEnquiryLink } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { RouteMap } from "./RouteMap";

// The map's description, with place names in the page's language.
const mapProps = (site: Site, stops: NonNullable<Tour["mapStops"]>) => ({
  stops,
  names: site.placeNames,
  label: `${site.roundToursSection.mapLabel} ${stops.map((p) => site.placeNames[p] ?? p).join(", ")}`,
});

function Enquire({ site, tour, light = false }: { site: Site; tour: Tour; light?: boolean }) {
  const { button } = site.toursSection;
  return (
    <ExternalLink
      href={tourEnquiryLink(site, tour)}
      aria-label={`${button}: ${tour.title}`}
      className={`btn group/btn ${light ? "bg-turmeric text-leaf-950 hover:bg-[#f5c254]" : "bg-leaf-900 text-white hover:bg-leaf-700"}`}
    >
      <Icon name="whatsapp" />
      {button}
      <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
    </ExternalLink>
  );
}

// A signature multi-day tour: big photo with the route map floating over it, and the plan day by day.
function FeaturedRound({ site, tour, flip }: { site: Site; tour: Tour; flip: boolean }) {
  const s = site.roundToursSection;
  return (
    <article id={tour.id} aria-labelledby={`${tour.id}-title`} className="grid scroll-mt-6 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
        <div className="group relative aspect-4/5 overflow-hidden rounded-[2rem] bg-leaf-900 sm:aspect-5/4 lg:aspect-4/5">
          <Image
            src={tour.photo.src}
            alt={tour.photo.alt}
          style={{ objectPosition: tour.photo.position }}
            fill
            sizes="(min-width: 1024px) 544px, 92vw"
            className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-105"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-leaf-950/80 via-leaf-950/10 to-transparent" />
          <p className="absolute bottom-6 left-6 text-white">
            <span className="block text-7xl leading-none font-semibold tracking-tight md:text-8xl">{tour.duration.split(" ")[0]}</span>
            <span className="text-lg font-medium text-leaf-100">{tour.duration.split(" ").slice(1).join(" ")}</span>
          </p>
        </div>
        {tour.mapStops && (
          <Reveal
            delay={200}
            className={`absolute -bottom-8 w-40 rounded-3xl border border-white/10 bg-leaf-950/85 p-3 shadow-2xl backdrop-blur-md sm:w-48 ${flip ? "-left-3 lg:-left-8" : "-right-3 lg:-right-8"}`}
          >
            <RouteMap {...mapProps(site, tour.mapStops)} />
          </Reveal>
        )}
      </Reveal>

      <Reveal delay={120} className={flip ? "lg:order-1" : ""}>
        <h3 id={`${tour.id}-title`} className="text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl">
          {tour.title}
        </h3>
        <p className="mt-4 text-lg text-leaf-100">{tour.summary}</p>

        <ol aria-label={s.stopsLabel} className="mt-6 flex flex-wrap gap-x-1 gap-y-2 text-base font-medium">
          {tour.route.map((stop, i) => (
            <li key={stop} className="flex items-center gap-1">
              {i > 0 && <Icon name="next" className="size-3.5 text-turmeric" />}
              <span className="rounded-full bg-white/8 px-3 py-1">{stop}</span>
            </li>
          ))}
        </ol>

        <details className="group/details mt-6 rounded-2xl border border-white/10 bg-white/4 open:bg-white/6">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 font-semibold [&::-webkit-details-marker]:hidden">
            {s.planLabel}
            <Icon name="next" className="size-4 transition-transform duration-300 group-open/details:rotate-90" />
          </summary>
          <ol className="relative mx-5 mb-5 space-y-3 border-l-2 border-turmeric/40 pl-5 text-base">
            {tour.plan.map((step) => {
              const [day, ...rest] = step.split(": ");
              return (
                <li key={step} className="relative">
                  <span aria-hidden="true" className="absolute top-2 -left-[27px] size-3 rounded-full bg-turmeric" />
                  {rest.length ? (
                    <>
                      <strong className="font-semibold text-turmeric">{day}</strong> {rest.join(": ")}
                    </>
                  ) : (
                    step
                  )}
                </li>
              );
            })}
          </ol>
        </details>

        <div className="mt-8">
          <Enquire site={site} tour={tour} light />
        </div>
      </Reveal>
    </article>
  );
}

// A shorter trip: compact card with a mini map of where it goes.
function ShortRound({ site, tour, delay }: { site: Site; tour: Tour; delay: number }) {
  return (
    <Reveal as="article" delay={delay} id={tour.id} aria-labelledby={`${tour.id}-title`} className="group flex scroll-mt-6 flex-col overflow-hidden rounded-3xl bg-leaf-900 ring-1 ring-white/10 transition-[translate] duration-500 ease-out-expo hover:-translate-y-1.5">
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={tour.photo.src}
          alt={tour.photo.alt}
          style={{ objectPosition: tour.photo.position }}
          fill
          sizes="(min-width: 1024px) 352px, (min-width: 768px) 46vw, 92vw"
          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.06]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-leaf-900 via-transparent to-transparent" />
        <p className="absolute bottom-3 left-5 flex items-center gap-1.5 font-semibold">
          <Icon name="clock" className="size-4.5" />
          {tour.duration}
        </p>
      </div>
      <div className="flex flex-1 gap-4 p-5 pt-3">
        <div className="flex flex-1 flex-col">
          <h4 id={`${tour.id}-title`} className="text-2xl leading-tight font-semibold">
            {tour.title}
          </h4>
          <p className="mt-2 text-base text-leaf-100">{tour.summary}</p>
          <ul className="mt-3 mb-5 space-y-1 text-base">
            {tour.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-turmeric" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <Enquire site={site} tour={tour} light />
          </div>
        </div>
        {tour.mapStops && (
          <RouteMap
            {...mapProps(site, tour.mapStops)}
            showNames={false}
            className="hidden w-20 shrink-0 self-start sm:block"
          />
        )}
      </div>
    </Reveal>
  );
}

export function RoundTours({ site }: { site: Site }) {
  const s = site.roundToursSection;
  const rounds = site.tours.filter((t) => t.category === "round");
  const transfer = site.tours.find((t) => t.category === "transfer");
  const featured = rounds.filter((t) => t.featured);
  const short = rounds.filter((t) => !t.featured);
  return (
    <section id="round-tours" aria-labelledby="round-tours-heading" className="section relative overflow-hidden bg-leaf-950 text-white">
      {/* Soft glow behind the section, for depth. */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-leaf-700/30 blur-3xl" />

      <div className="wrap relative">
        <Reveal className="max-w-2xl">
          <p className="font-semibold tracking-wide text-turmeric uppercase">{s.eyebrow}</p>
          <h2 id="round-tours-heading" className="heading mt-3">
            {s.heading}
          </h2>
          <p className="mt-5 text-leaf-100">{s.intro}</p>
        </Reveal>

        <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
          {featured.map((tour, i) => (
            <FeaturedRound key={tour.id} site={site} tour={tour} flip={i % 2 === 1} />
          ))}
        </div>

        {short.length > 0 && (
          <>
            <Reveal as="h3" className="mt-28 text-3xl font-semibold tracking-tight md:text-4xl">
              {s.moreHeading}
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {short.map((tour, i) => (
                <ShortRound key={tour.id} site={site} tour={tour} delay={(i % 3) * 110} />
              ))}
            </div>
          </>
        )}

        {transfer && (
          <Reveal
            id={transfer.id}
            className="mt-20 flex scroll-mt-6 flex-col gap-6 rounded-3xl bg-turmeric p-7 text-leaf-950 md:flex-row md:items-center md:justify-between md:p-10"
          >
            <div className="flex gap-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-leaf-950 text-turmeric">
                <Icon name="car" className="size-7" />
              </span>
              <div>
                <h3 className="text-2xl font-semibold md:text-3xl">{site.transferSection.heading}</h3>
                <p className="mt-1 max-w-xl text-base md:text-lg">{site.transferSection.text}</p>
              </div>
            </div>
            <ExternalLink
              href={tourEnquiryLink(site, transfer)}
              className="btn shrink-0 self-start bg-leaf-950 text-white hover:bg-leaf-900 md:self-auto"
            >
              <Icon name="whatsapp" />
              {site.toursSection.button}
            </ExternalLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}
