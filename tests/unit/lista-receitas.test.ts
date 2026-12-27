import { describe, expect, it } from "vitest";
import { EMPTY_QUERY, filterRecipes, hrefFor, PAGE, parseQuery, toListItem } from "@/lib/catalog/filtro";
import type { ListedRecipe } from "@/lib/catalog/queries";

const recipe = (slug: string, extra: Partial<ListedRecipe>) =>
  toListItem({
    slug,
    title: slug,
    subtitle: null,
    totalMinutes: 40,
    mealTypes: ["lunch"],
    dietTags: [],
    isPasta: false,
    ingredientNames: "",
    ...extra,
  } as ListedRecipe);
const all = [
  recipe("Carbonara", { isPasta: true, ingredientNames: "Ovo Queijo Queijo", totalMinutes: 20 }),
  recipe("Pão de queijo", { mealTypes: ["snack"], dietTags: ["vegetarian"], ingredientNames: "Polvilho Queijo" }),
];
const slugs = (query: string) => filterRecipes(all, parseQuery(new URLSearchParams(query))).map((r) => r.slug);

describe("lista de receitas", () => {
  it.each([
    ["", 2],
    ["busca=PAO", 1],
    ["busca=macarrao ovo", 1],
    ["busca=queijo&dieta=vegetarian", 1],
    ["refeicao=rapidas", 1],
    ["refeicao=massas&dieta=vegetarian", 0],
    ["refeicao=constructor&dieta=toString", 2],
  ])("%o acha %i", (query, n) => expect(slugs(query)).toHaveLength(n));

  it("o endereço guarda e devolve o mesmo filtro", () => {
    const q = { meal: "massas", diet: "vegan", query: "pão de ló", limit: PAGE * 2 };
    expect(parseQuery(new URL(hrefFor(q), "http://x").searchParams)).toEqual(q);
    expect(hrefFor(EMPTY_QUERY)).toBe("/receitas");
  });

  it.each(["-5", "abc", "1.5", ""])("ver=%o mostra a primeira página", (ver) =>
    expect(parseQuery(new URLSearchParams({ ver })).limit).toBe(PAGE),
  );
});
