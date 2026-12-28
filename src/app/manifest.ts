import type { MetadataRoute } from "next";
import { getSiteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  const siteName = getSiteName();
  return {
    name: siteName,
    short_name: "RR Home Pros",
    description:
      "Independent home-services matching network for Shreveport, Bossier City, and nearby Northwest Louisiana cities.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f0e6",
    theme_color: "#8f2d2d",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
