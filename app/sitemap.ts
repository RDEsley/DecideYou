import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { listPublishedRecipes } from "@/lib/catalog/queries";

const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection(); // o build não acessa o banco
  const recipes = await listPublishedRecipes();
  return ["", "/receitas", ...recipes.map((r) => `/receita/${r.slug}`)].map((path) => ({ url: base + path }));
}
