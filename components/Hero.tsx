import { getImageProps } from "next/image";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

// The build also writes AVIF copies of the hero photos, at about half the WebP size.
const avif = (srcSet?: string) => srcSet?.replace(/(\/optimized\/\S+)\.webp/g, "$1.avif");

export function Hero() {
  const { hero, guide, nav, a11y } = site;
  const common = { alt: hero.photo.alt, fill: true, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const { props: desktop } = getImageProps({ ...common, src: hero.photo.src });
  const { props: mobile } = getImageProps({ ...common, src: hero.mobilePhotoSrc || hero.photo.src });

  return (
    <header className="relative isolate flex min-h-[92svh] flex-col bg-leaf-900 text-white md:min-h-svh">
      <picture>
        <source type="image/avif" media="(max-width: 767px)" srcSet={avif(mobile.srcSet)} sizes="100vw" />
        <source media="(max-width: 767px)" srcSet={mobile.srcSet} sizes="100vw" />
        <source type="image/avif" srcSet={avif(desktop.srcSet)} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in the spread props */}
        <img {...desktop} className="-z-20 object-cover" />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-leaf-950/95 via-leaf-950/45 via-45% to-leaf-950/40 md:bg-linear-to-r md:from-leaf-950/85 md:via-leaf-950/40 md:to-transparent"
      />

      <nav aria-label={a11y.menu} className="wrap pt-5 md:pt-8">
        <ul className="-mx-2 flex flex-wrap text-base font-medium md:gap-x-4">
          {Object.entries(nav).map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="inline-flex min-h-11 items-center px-2 underline-offset-8 hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap mt-auto pt-40 pb-14 md:mb-auto md:pt-16 md:pb-24">
        <h1 className="max-w-lg text-6xl leading-[0.95] font-semibold tracking-tight sm:text-7xl lg:text-8xl">
          {site.seo.businessName}
        </h1>
        <p className="mt-5 max-w-md text-xl leading-snug md:mt-7 md:text-2xl">{hero.tagline}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
          <ExternalLink href={whatsappLink()} className="btn bg-whatsapp text-leaf-950 hover:bg-[#4be083]">
            <Icon name="whatsapp" />
            {hero.whatsappButton}
          </ExternalLink>
          <a href="#tours" className="btn bg-rice text-leaf-900 hover:bg-leaf-100">
            {hero.toursButton}
          </a>
        </div>
      </div>
    </header>
  );
}
