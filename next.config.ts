import type { NextConfig } from "next";
import widths from "./lib/image-widths.json";

const nextConfig: NextConfig = {
  output: "export",
  turbopack: { root: import.meta.dirname },
  // The site has a root layout per language, so the 404 page is app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: {
    // A static export has no image server, so scripts/optimize-images.mjs
    // pre-generates every width and this loader points next/image at them.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: widths.deviceSizes,
    imageSizes: widths.imageSizes,
  },
};

export default nextConfig;
