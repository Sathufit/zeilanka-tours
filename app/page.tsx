import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Reviews } from "@/components/Reviews";
import { RoundTours } from "@/components/RoundTours";
import { Tours } from "@/components/Tours";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Why } from "@/components/Why";
import { site } from "@/content/site";
import { structuredData } from "@/lib/structured-data";

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only bg-rice text-leaf-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-6 focus:py-3"
      >
        {site.a11y.skip}
      </a>
      <Hero />
      <main id="main">
        <Marquee />
        <About />
        <Tours />
        <RoundTours />
        <Why />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
