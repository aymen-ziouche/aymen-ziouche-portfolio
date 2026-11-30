import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aymen Ziouche",
    short_name: "Aymen",
    description: "Mobile and full-stack engineer in Annaba, Algeria.",
    start_url: "/",
    display: "standalone",
    background_color: "#ff7a45",
    theme_color: "#f08a4b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
