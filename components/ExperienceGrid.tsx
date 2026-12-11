"use client";

import { startTransition, useState, ViewTransition } from "react";
import type { Site, Tour } from "@/content/site";
import { Reveal } from "./Reveal";
import { TourCard } from "./TourCard";

type Labels = Site["toursSection"];
type Filter = Labels["categories"][number]["id"];

// Filter chips over the experience cards. Changing the filter runs as a transition,
// so React's <ViewTransition> fades cards in and out and glides the rest into place.
export function ExperienceGrid({ tours, labels }: { tours: { tour: Tour; href: string }[]; labels: Labels }) {
  const { categories, filterLabel } = labels;
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? tours : tours.filter(({ tour }) => tour.category === filter);
  const count = (id: Filter) => (id === "all" ? tours.length : tours.filter(({ tour }) => tour.category === id).length);
  const categoryLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));

  return (
    <>
      <div role="group" aria-label={filterLabel} className="mt-10 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map(({ id, label }) => {
          const active = id === filter;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => startTransition(() => setFilter(id))}
              className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 text-base font-semibold transition-colors duration-300 ${
                active ? "bg-leaf-900 text-white" : "bg-rice text-leaf-900 hover:bg-leaf-100"
              }`}
            >
              {label}
              <span
                className={`grid min-w-6 place-items-center rounded-full px-1.5 text-xs tabular-nums ${
                  active ? "bg-turmeric text-leaf-950" : "bg-leaf-100 text-leaf-700"
                }`}
              >
                {count(id)}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {shown.map((item, i) => (
          <ViewTransition key={item.tour.id} name={`tour-${item.tour.id}`}>
            <Reveal as="li" delay={(i % 3) * 110}>
              <TourCard
                tour={item.tour}
                href={item.href}
                number={tours.indexOf(item) + 1}
                labels={labels}
                category={categoryLabel[item.tour.category]}
              />
            </Reveal>
          </ViewTransition>
        ))}
      </ul>
    </>
  );
}
