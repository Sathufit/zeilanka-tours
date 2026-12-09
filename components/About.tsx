import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function About() {
  const { about, guide } = site;
  const facts = [
    [about.labels.languages, guide.languages.join(", ")],
    [about.labels.experience, guide.yearsOfExperience ? `${guide.yearsOfExperience} ${about.labels.years}` : ""],
    [about.labels.licence, guide.licenceNumber],
    [about.labels.areas, guide.areasCovered.join(", ")],
  ].filter(([, value]) => value);
  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <div className="wrap grid gap-10 md:grid-cols-[5fr_7fr] md:items-start md:gap-16">
        <Reveal className="relative aspect-4/5 overflow-hidden rounded-3xl bg-leaf-200 md:sticky md:top-8">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            fill
            sizes="(min-width: 1152px) 430px, (min-width: 768px) 40vw, 92vw"
            className="object-cover"
          />
        </Reveal>
        <Reveal delay={150}>
          <p className="text-2xl font-semibold text-leaf-700 md:text-3xl">{about.greeting}</p>
          <h2 id="about-heading" className="heading mt-3">{about.heading}</h2>
          <div className="mt-6 max-w-prose space-y-4">
            {about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <blockquote className="mt-8 max-w-prose border-l-4 border-turmeric pl-5 text-xl leading-snug font-medium text-leaf-900 md:text-2xl">
            {about.ambition}
          </blockquote>
          <dl className="mt-10 border-t border-leaf-200">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-x-6 border-b border-leaf-200 py-3.5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-base text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
