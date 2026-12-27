import "server-only";
import { listPublishedRecipes } from "./queries";

/** Endereço que não existe: o Next exige ao menos um, e a página responde "não encontrada" sem ir ao banco. */
const NONE = [{ slug: "__sem-banco__" }];

export const RECIPE_SLUG = /^[a-z0-9-]{1,80}$/;

/**
 * Receitas que já saem prontas do build. Sem banco (CI) ou com ele fora do ar, o build segue: cada receita fica pronta
 * na primeira visita.
 */
export async function recipeParams(): Promise<{ slug: string }[]> {
  if (!process.env.DATABASE_URL) return NONE;
  try {
    const recipes = await listPublishedRecipes();
    return recipes.length ? recipes.map((r) => ({ slug: r.slug })) : NONE;
  } catch (e) {
    console.warn("Build sem as receitas prontas:", e instanceof Error ? e.message : e);
    return NONE;
  }
}
