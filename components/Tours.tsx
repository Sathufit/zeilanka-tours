import { site } from "@/content/site";
import { ExperienceGrid } from "./ExperienceGrid";
import { Reveal } from "./Reveal";

export const experiences = site.tours.filter((t) => !["round", "transfer"].includes(t.category));

// Day tours and experiences, filterable by category.
export function Tours() {
  const { eyebrow, heading, intro } = site.toursSection;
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
        <ExperienceGrid tours={experiences} />
      </div>
    </section>
  );
}
