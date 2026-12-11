import type { Site } from "@/content/site";

// A slow, endless band of place names. The list is drawn twice so the loop is seamless;
// the copy is hidden from screen readers, and hovering pauses it.
export function Marquee({ site }: { site: Site }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {site.marquee.map((place) => (
        <li key={place} className="flex items-center px-6 text-2xl font-semibold tracking-tight whitespace-nowrap md:text-3xl">
          {place}
          <span aria-hidden="true" className="ml-12 text-turmeric">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group overflow-hidden border-y border-leaf-700/40 bg-leaf-900 py-5 text-leaf-100">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
