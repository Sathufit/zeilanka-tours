import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import type { Site } from "@/content/site";
import { experiencesOf, whatsappLink } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

// The build also writes AVIF copies of the hero photos, at about half the WebP size.
const avif = (srcSet?: string) => srcSet?.replace(/(\/optimized\/\S+)\.webp/g, "$1.avif");

// Each line of the hero rises in a beat after the one before (with the animate-rise class).
const beat = (step: number): CSSProperties => ({ animationDelay: `${150 + step * 120}ms` });

export function Hero({ site }: { site: Site }) {
  const { hero, nav, a11y, seo, tours, languageSwitch } = site;
  // Menu links only for sections that are on the page.
  const links = Object.entries(nav).filter(([id]) => id !== "reviews" || site.reviews.items.length > 0);
  const common = { alt: hero.photo.alt, fill: true, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const { props: desktop } = getImageProps({ ...common, src: hero.photo.src });
  const { props: mobile } = getImageProps({ ...common, src: hero.mobilePhotoSrc || hero.photo.src });

  const experiences = experiencesOf(site).length;
  const rounds = tours.filter((t) => t.category === "round").length;
  const stats = [
    { value: String(experiences), label: hero.stats.experiences },
    { value: String(rounds), label: hero.stats.rounds },
  ];

  return (
    <header className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-leaf-900 text-white">
      <picture className="absolute inset-0 -z-20 animate-kenburns">
        <source type="image/avif" media="(max-width: 767px)" srcSet={avif(mobile.srcSet)} sizes="100vw" />
        <source media="(max-width: 767px)" srcSet={mobile.srcSet} sizes="100vw" />
        <source type="image/avif" srcSet={avif(desktop.srcSet)} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in the spread props */}
        <img {...desktop} className="object-cover" />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-leaf-950/95 via-leaf-950/45 via-45% to-leaf-950/40 md:bg-linear-to-r md:from-leaf-950/90 md:via-leaf-950/45 md:to-transparent"
      />

      <div className="wrap animate-rise pt-5 md:pt-7">
        <a href={site.path} className="inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element -- a small SVG, nothing to optimise */}
          <img src="/logo-white.svg" alt={seo.businessName} width={835} height={250} className="h-10 w-auto md:h-12" />
        </a>
      </div>
      <nav aria-label={a11y.menu} className="wrap pt-2 md:pt-3">
        <ul className="-mx-2 flex flex-wrap text-base font-medium md:gap-x-3">
          {links.map(([id, label], i) => (
            <li key={id} style={beat(i * 0.4)} className="animate-rise">
              <a
                href={`#${id}`}
                className="relative inline-flex min-h-11 items-center px-2 after:absolute after:inset-x-2 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-turmeric after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {label}
              </a>
            </li>
          ))}
          <li style={beat(links.length * 0.4)} className="animate-rise ml-auto">
            <a
              href={languageSwitch.href}
              hrefLang={languageSwitch.hrefLang}
              lang={languageSwitch.hrefLang}
              aria-label={languageSwitch.label}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/35 px-3.5 text-sm font-semibold tracking-wide transition-colors hover:bg-white/15"
            >
              <span aria-hidden="true">{languageSwitch.short}</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="wrap mt-auto pt-32 pb-24 md:mb-auto md:pt-16 md:pb-28">
        <p style={beat(1)} className="animate-rise flex items-center gap-2 font-semibold tracking-wide text-turmeric uppercase">
          <Icon name="pin" className="size-5" />
          {hero.eyebrow}
        </p>
        <h1
          style={beat(2)} className="animate-rise mt-4 max-w-2xl text-6xl leading-[0.92] font-semibold tracking-tight sm:text-7xl lg:text-[7.5rem]"
        >
          {seo.businessName}
        </h1>
        <p style={beat(3)} className="animate-rise mt-6 max-w-md text-xl leading-snug md:mt-8 md:text-2xl">
          {hero.tagline}
        </p>
        <div style={beat(4)} className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
          <ExternalLink href={whatsappLink(site)} className="btn bg-whatsapp text-leaf-950 shadow-lg shadow-black/20 hover:bg-[#4be083]">
            <Icon name="whatsapp" />
            {hero.whatsappButton}
          </ExternalLink>
          <a href="#tours" className="btn group/btn bg-rice text-leaf-900 hover:bg-leaf-100">
            {hero.toursButton}
            <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </a>
        </div>

        <ul style={beat(5)} className="animate-rise mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/20 pt-6 md:mt-16">
          {stats.map(({ value, label }) => (
            <li key={label} className="flex items-baseline gap-2 text-base text-leaf-100">
              <span className="text-4xl font-semibold text-white tabular-nums">{value}</span>
              {label}
            </li>
          ))}
          <li className="flex items-center gap-2 text-base text-leaf-100">
            <Icon name="car" className="size-6 text-turmeric" />
            {hero.stats.transfers}
          </li>
        </ul>
      </div>

      <a
        href="#main"
        aria-label={hero.scrollLabel}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-nudge rounded-full border border-white/40 p-2.5 text-white/80 transition-colors hover:bg-white/10 md:block"
      >
        <Icon name="arrowDown" className="size-5" />
      </a>
    </header>
  );
}
