import type { Site } from "@/content/site";
import { experiencesOf, tourEnquiryLink } from "@/lib/links";
import { ExperienceGrid } from "./ExperienceGrid";
import { Reveal } from "./Reveal";

// Day tours and experiences, filterable by category.
export function Tours({ site }: { site: Site }) {
  const { eyebrow, heading, intro } = site.toursSection;
  // Links are built here, on the server, so the filter (a client component) gets plain data.
  const tours = experiencesOf(site).map((tour) => ({ tour, href: tourEnquiryLink(site, tour) }));
  return (
    <section id="tours" aria-labelledby="tours-heading" className="section bg-sand">
      <div className="wrap">
        <Reveal>
          <p className="font-semibold tracking-wide text-leaf-700 uppercase">{eyebrow}</p>
          <h2 id="tours-heading" className="heading mt-3">
            {heading}
          </h2>
          <p className="mt-5 max-w-xl">{intro}</p>
        </Reveal>
        <ExperienceGrid tours={tours} labels={site.toursSection} />
      </div>
    </section>
  );
}
