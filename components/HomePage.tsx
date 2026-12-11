import type { Site } from "@/content/site";
import { structuredData } from "@/lib/structured-data";
import { About } from "./About";
import { Contact } from "./Contact";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { Reviews } from "./Reviews";
import { RoundTours } from "./RoundTours";
import { Tours } from "./Tours";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { Why } from "./Why";

// The whole one-page site, in whichever language `site` is written in.
export function HomePage({ site }: { site: Site }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only bg-rice text-leaf-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-6 focus:py-3"
      >
        {site.a11y.skip}
      </a>
      <Hero site={site} />
      <main id="main">
        <Marquee site={site} />
        <About site={site} />
        <Tours site={site} />
        <RoundTours site={site} />
        <Why site={site} />
        <Gallery site={site} />
        <Reviews site={site} />
        <Faq site={site} />
        <Contact site={site} />
      </main>
      <Footer site={site} />
      <WhatsAppFloat site={site} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(site)).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
