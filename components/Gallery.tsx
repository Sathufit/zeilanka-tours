import type { Site } from "@/content/site";
import { Lightbox } from "./Lightbox";

export function Gallery({ site }: { site: Site }) {
  const { heading, photos, labels } = site.gallery;
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="section">
      <div className="wrap">
        <h2 id="gallery-heading" className="heading">{heading}</h2>
        <Lightbox photos={photos.map(({ src, alt }) => ({ src, alt }))} labels={labels} />
      </div>
    </section>
  );
}
