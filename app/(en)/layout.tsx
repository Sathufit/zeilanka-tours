import { Yaldevi } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";
import "../globals.css";

export { viewport } from "@/lib/metadata";

// Yaldevi was drawn in Colombo by Mooniak. One variable file covers every weight.
const yaldevi = Yaldevi({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = buildMetadata(site);

// English lives at the root of the site. Russian has its own root layout in app/(ru).
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={yaldevi.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
