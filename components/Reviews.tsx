import type { Site } from "@/content/site";
import { ExternalLink } from "./ExternalLink";
import { Reveal } from "./Reveal";

export function Reviews({ site }: { site: Site }) {
  const { heading, items, linksIntro, links } = site.reviews;
  const shown = Object.entries(links).filter(([, url]) => url);
  if (items.length === 0) return null; // hidden until there are real reviews
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="section bg-sand">
      <div className="wrap">
        <h2 id="reviews-heading" className="heading">{heading}</h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((review, i) => (
            <Reveal as="li" delay={i * 110} key={i}>
              <figure className="flex h-full flex-col rounded-2xl bg-rice p-7">
                <blockquote><p>{review.quote}</p></blockquote>
                <figcaption className="mt-auto pt-6 text-base">
                  <span className="block font-semibold">{review.name}</span>
                  <span className="text-muted">{review.detail}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        {shown.length > 0 && (
          <p className="mt-8 flex flex-wrap items-center gap-x-5">
            {linksIntro}
            {shown.map(([name, url]) => (
              <ExternalLink
                key={name}
                href={url}
                className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4 hover:text-leaf-900"
              >
                {name}
              </ExternalLink>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
