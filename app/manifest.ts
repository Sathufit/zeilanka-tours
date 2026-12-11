import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.seo.businessName,
    short_name: "Zeilanka",
    description: site.seo.description,
    start_url: "/",
    display: "browser",
    background_color: "#fdfaf3",
    theme_color: "#12352b",
    icons: [{ src: "/logo.png", sizes: "512x512", type: "image/png" }],
  };
}
