import "server-only";
import { asc, eq, inArray } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db, schema } from "@/lib/db/client";
import type { IngredientMeta, RecipeLine, Substitution } from "@/lib/engine/faltas";
import { nutritionPerServing } from "@/lib/engine/nutricao";
import type { RecipeCandidate } from "@/lib/engine/recomendacao";

const s = schema;

export type CatalogIngredient = IngredientMeta & {
  slug: string;
  category: string;
  marketSection: string;
  isHouseholdBasic: boolean;
};

export type EngineRecipe = RecipeCandidate & {
  slug: string;
  title: string;
  subtitle: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
};

/** Tudo que os motores precisam, numa leitura só e em cache (invalidado ao publicar). */
export async function loadEngineCatalog(): Promise<{
  ingredients: CatalogIngredient[];
  substitutions: Substitution[];
  recipes: EngineRecipe[];
}> {
  "use cache";
  cacheTag("recipes", "catalog");
  cacheLife("hours");
  const d = db();
  const [ings, subs, recipes] = await Promise.all([
    d.select().from(s.ingredient).orderBy(asc(s.ingredient.name)),
    d.select().from(s.ingredientSubstitution),
    d.select().from(s.recipe).where(eq(s.recipe.status, "published")),
  ]);
  const lines = recipes.length
    ? await d
        .select()
        .from(s.recipeIngredient)
        .where(
          inArray(
            s.recipeIngredient.recipeId,
            recipes.map((r) => r.id),
          ),
        )
    : [];
  const ingById = new Map(ings.map((i) => [i.id, i]));

  return {
    ingredients: ings.map((i) => ({
      id: i.id,
      slug: i.slug,
      name: i.name,
      category: i.category,
      marketSection: i.marketSection,
      isHouseholdBasic: i.isHouseholdBasic,
      allergens: i.allergenCodes,
      dietFlags: i.dietFlags,
    })),
    substitutions: subs.map((x) => ({
      fromId: x.fromIngredientId,
      toId: x.toIngredientId,
      role: x.contextRole,
      ratio: x.ratio,
      ratioNote: x.ratioNote,
      flavorNote: x.flavorNote,
      extraStep: x.extraStep,
      quality: x.quality,
    })),
    recipes: recipes.map((r) => {
      const own = lines.filter((l) => l.recipeId === r.id);
      const nutrition = nutritionPerServing(
        own.map((l) => {
          const ing = ingById.get(l.ingredientId)!;
          return {
            quantityG: l.quantityG,
            negligible: l.unit === "pitada" || l.unit === "a_gosto",
            per100g: { kcal: ing.kcal100g, protein: ing.protein100g },
          };
        }),
        r.baseServings,
      );
      return {
        id: r.id,
        slug: r.slug,
        title: r.title,
        subtitle: r.subtitle,
        imageUrl: r.imageUrl,
        imageAlt: r.imageAlt,
        tier: r.tier,
        cuisine: r.cuisine,
        difficulty: r.difficulty,
        totalMinutes: r.totalMinutes,
        mealTypes: r.mealTypes,
        moodTags: r.moodTags,
        equipmentRequired: r.equipmentRequired,
        dietTags: r.dietTagsComputed,
        proteinPerServing: nutrition.protein,
        lines: own.map((l): RecipeLine => ({
          lineId: l.id,
          ingredientId: l.ingredientId,
          importance: l.importance,
          role: l.role,
        })),
      };
    }),
  };
}
