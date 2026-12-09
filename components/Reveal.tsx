"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type ElementType } from "react";

type Props<T extends ElementType> = { as?: T; delay?: number } & ComponentPropsWithoutRef<T>;

// Fades and lifts its content in the first time it scrolls into view.
// The server renders everything visible; it is only hidden after hydration, and only
// if it is still below the fold, so nothing is lost without JavaScript or for search engines.
// Children can hook into the same state with [data-inview] selectors (see globals.css).
export function Reveal<T extends ElementType = "div">({ as, delay = 0, style, ...rest }: Props<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.92) return; // already on screen
    el.dataset.inview = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.inview = "true";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <Tag ref={ref} data-reveal="" style={{ ...style, "--reveal-delay": `${delay}ms` }} {...rest} />;
}
