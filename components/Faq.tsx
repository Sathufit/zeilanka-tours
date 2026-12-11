import type { Site } from "@/content/site";
import { listOf } from "@/lib/links";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

// "{areas}" in an answer becomes the list of pickup areas.
export const faqAnswer = (site: Site, answer: string) => answer.replaceAll("{areas}", listOf(site, site.pickupAreas));

// Questions travellers search for, as an accordion. The same text goes to Google and Yandex as FAQ data.
export function Faq({ site }: { site: Site }) {
  const { heading, items } = site.faq;
  if (items.length === 0) return null;
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section bg-leaf-100">
      <div className="wrap grid gap-10 md:grid-cols-[4fr_8fr] md:gap-16">
        <Reveal>
          <h2 id="faq-heading" className="heading md:sticky md:top-8">
            {heading}
          </h2>
        </Reveal>
        <div className="divide-y divide-leaf-200 border-y border-leaf-200">
          {items.map(({ q, a }, i) => (
            <Reveal key={q} delay={i * 60}>
              <details className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-rice text-leaf-700 transition-transform duration-300 group-open:rotate-90">
                    <Icon name="next" className="size-4" />
                  </span>
                </summary>
                <p className="max-w-prose pb-6 text-muted">{faqAnswer(site, a)}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
