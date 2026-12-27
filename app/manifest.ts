import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND.name,
    short_name: BRAND.name,
    description: BRAND.description,
    lang: "pt-BR",
    id: "/hoje",
    categories: ["food", "lifestyle"],
    shortcuts: [
      { name: "O que cozinhar hoje", url: "/hoje" },
      { name: "Lista de compras", url: "/compras" },
      { name: "Receitas", url: "/receitas" },
    ],
    start_url: "/hoje",
    display: "standalone",
    background_color: "#f6ede1",
    theme_color: "#f6ede1",
    icons: [
      { src: "/icon.svg?v=2", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/dede-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/dede-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/dede-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
