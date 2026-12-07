import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Esto es fútbol",
    short_name: "Esto es fútbol",
    description:
      "Experiencia inmersiva de fútbol: pasión, estadio y magia en una sola cancha.",
    start_url: "./",
    scope: "./",
    display: "standalone",
    orientation: "portrait",
    background_color: "#050811",
    theme_color: "#050811",
    lang: "es",
    categories: ["sports", "entertainment"],
    icons: [
      {
        src: "./icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
