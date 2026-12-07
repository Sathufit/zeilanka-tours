import Image from "next/image";
import { site } from "@/content/site";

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
      <div className="wrap grid gap-10 md:grid-cols-[5fr_7fr] md:items-center md:gap-16">
        <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-leaf-200">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            fill
            sizes="(min-width: 1152px) 430px, (min-width: 768px) 40vw, 92vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 id="about-heading" className="heading">{about.heading}</h2>
          <div className="mt-6 max-w-prose space-y-4">
            {about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <dl className="mt-10 border-t border-leaf-200">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-x-6 border-b border-leaf-200 py-3.5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-base text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
