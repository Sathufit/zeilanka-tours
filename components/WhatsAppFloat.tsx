import type { Site } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

export function WhatsAppFloat({ site }: { site: Site }) {
  return (
    <ExternalLink
      href={whatsappLink(site)}
      aria-label={site.a11y.floatingWhatsapp}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-15 place-items-center rounded-full bg-whatsapp text-leaf-950 shadow-lg shadow-leaf-950/30 transition-colors hover:bg-[#4be083]"
    >
      <Icon name="whatsapp" className="size-8" />
    </ExternalLink>
  );
}
