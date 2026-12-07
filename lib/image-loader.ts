export default function imageLoader({ src, width }: { src: string; width: number }) {
  // Remote images and SVGs are served untouched; so is everything in `next dev`,
  // where new photos should show up without running the optimiser.
  if (process.env.NODE_ENV !== "production" || !src.startsWith("/images/") || src.endsWith(".svg")) {
    return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
  }
  return `${src.replace("/images/", "/optimized/").replace(/\.[^.]+$/, "")}-${width}.webp`;
}
