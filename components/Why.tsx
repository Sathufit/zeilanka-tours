import { site } from "@/content/site";
import { Icon } from "./Icon";

export function Why() {
  return (
    <section id="why" aria-labelledby="why-heading" className="section bg-leaf-900 text-white">
      <div className="wrap">
        <h2 id="why-heading" className="heading">{site.why.heading}</h2>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {site.why.points.map((point) => (
            <li key={point.title} className="flex gap-4 lg:block">
              <Icon name={point.icon} className="size-9 text-turmeric" />
              <div>
                <h3 className="text-xl font-semibold lg:mt-5">{point.title}</h3>
                <p className="mt-1.5 text-base text-leaf-100">{point.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
