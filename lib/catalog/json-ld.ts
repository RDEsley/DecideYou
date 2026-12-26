import { MEALS } from "@/lib/preferences/options";
import { scaleItem, scaleText } from "@/lib/engine/porcoes";
import type { getRecipe, RecipeIngredientView } from "./queries";

type Recipe = NonNullable<Awaited<ReturnType<typeof getRecipe>>>;
type Input = Pick<Recipe, "slug" | "title" | "whyGood" | "subtitle" | "imageUrl" | "totalMinutes" | "baseServings"> & {
  mealTypes: readonly string[];
  groups: readonly { items: readonly RecipeIngredientView[] }[];
  steps: { beginner: readonly { text: string }[] };
  nutrition: { kcal: number; protein: number };
};

const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

/** Dados da receita no formato que buscadores e leitores de link entendem (schema.org/Recipe). */
export function recipeJsonLd(r: Input) {
  const meals = MEALS.filter((m) => r.mealTypes.includes(m.code)).map((m) => m.label);
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: r.title,
    description: r.whyGood ?? r.subtitle ?? undefined,
    image: r.imageUrl ? new URL(r.imageUrl, base).href : undefined,
    url: `${base}/receita/${r.slug}`,
    inLanguage: "pt-BR",
    author: { "@type": "Organization", name: "DecideYou" },
    totalTime: `PT${r.totalMinutes}M`,
    recipeYield: `${r.baseServings} ${r.baseServings > 1 ? "porções" : "porção"}`,
    recipeCategory: meals.length ? meals : undefined,
    recipeIngredient: r.groups.flatMap((g) => g.items.map((i) => `${scaleItem(i, 1).amount} ${i.name}`.trim())),
    recipeInstructions: r.steps.beginner.map((s) => ({ "@type": "HowToStep", text: scaleText(s.text, 1) })),
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${Math.round(r.nutrition.kcal)} kcal`,
      proteinContent: `${Math.round(r.nutrition.protein)} g`,
    },
  };
}
