import type { Metadata, Viewport } from "next";
import { Yaldevi } from "next/font/google";
import { MetaPixel } from "@/components/MetaPixel";
import { site } from "@/content/site";
import "./globals.css";

// Yaldevi was drawn in Colombo by Mooniak. One variable file covers every weight.
const yaldevi = Yaldevi({ subsets: ["latin"], variable: "--font-yaldevi", display: "swap" });

const { title, description, businessName, shareImage } = site.seo;
const image = { url: "/share.jpg", width: 1200, height: 630, alt: shareImage.alt };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: businessName, title, description, locale: "en_US", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export const viewport: Viewport = { themeColor: "#12352b", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={yaldevi.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
