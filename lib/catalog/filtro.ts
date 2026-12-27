import { DIET_LABEL, MEAL_LABEL } from "@/components/recipe/recipe-meta";
import type { ListedRecipe, RecipeCard } from "./queries";

/** O que a lista manda para o navegador: o cartão e o texto já pronto para a busca. */
export type ListItem = RecipeCard & { isPasta: boolean; search: string };

/** Compara sem acento nem maiúscula. */
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Cada palavra entra uma vez só: a lista inteira vai junto com a página. */
export function toListItem({ ingredientNames, ...r }: ListedRecipe): ListItem {
  const text = fold(`${r.isPasta ? "massa macarrão " : ""}${r.title} ${r.subtitle ?? ""} ${ingredientNames}`);
  return { ...r, search: [...new Set(text.split(/\s+/))].join(" ") };
}

/** Atalhos da lista: massas, rápidas e as refeições do dia. */
export const FILTERS: Record<string, { label: string; test: (r: ListItem) => boolean }> = {
  massas: { label: "Massas", test: (r) => r.isPasta },
  rapidas: { label: "Rápidas", test: (r) => r.totalMinutes <= 20 },
  ...Object.fromEntries(
    Object.entries(MEAL_LABEL).map(([code, label]) => [
      code,
      { label, test: (r: ListItem) => r.mealTypes.includes(code) },
    ]),
  ),
};

export const PAGE = 24;

export type ListQuery = { meal: string | null; diet: string | null; query: string; limit: number };

export const EMPTY_QUERY: ListQuery = { meal: null, diet: null, query: "", limit: PAGE };

// hasOwn, e não "in": ?refeicao=constructor acharia o protótipo do objeto e derrubaria a página.
const known = (map: object, v: string | null) => (v && Object.hasOwn(map, v) ? v : null);

export function parseQuery(params: { get(name: string): string | null }): ListQuery {
  return {
    meal: known(FILTERS, params.get("refeicao")),
    diet: known(DIET_LABEL, params.get("dieta")),
    query: (params.get("busca") ?? "").trim().slice(0, 60),
    limit: Math.max(PAGE, Math.floor(Number(params.get("ver"))) || 0),
  };
}

export function hrefFor(q: ListQuery): string {
  const p = new URLSearchParams();
  if (q.meal) p.set("refeicao", q.meal);
  if (q.diet) p.set("dieta", q.diet);
  if (q.query) p.set("busca", q.query);
  if (q.limit > PAGE) p.set("ver", String(q.limit));
  return p.size ? `/receitas?${p}` : "/receitas";
}

export function filterRecipes(recipes: readonly ListItem[], q: ListQuery): ListItem[] {
  const words = fold(q.query).split(/\s+/).filter(Boolean);
  return recipes.filter(
    (r) =>
      (!q.meal || FILTERS[q.meal]!.test(r)) &&
      (!q.diet || r.dietTags.includes(q.diet)) &&
      words.every((w) => r.search.includes(w)),
  );
}
