import { Golos_Text } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { siteRu } from "@/content/site.ru";
import { buildMetadata } from "@/lib/metadata";
import "../globals.css";

export { viewport } from "@/lib/metadata";

// Yaldevi has no Cyrillic letters, so Russian uses Golos Text, a typeface made for Russian.
const golos = Golos_Text({ subsets: ["latin", "cyrillic"], variable: "--font-body", display: "swap" });

export const metadata = buildMetadata(siteRu);

export default function RussianLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={golos.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
