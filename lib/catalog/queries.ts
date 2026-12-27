import "server-only";
import { asc, desc, eq, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db, schema } from "@/lib/db/client";
import { publishBlockers } from "@/lib/engine/catalogo";
import { nutritionPerServing } from "@/lib/engine/nutricao";
import type { Unit } from "@/lib/engine/porcoes";

const s = schema;

export type RecipeCard = {
  slug: string;
  title: string;
  subtitle: string | null;
  tier: "classic" | "simple_special";
  difficulty: number;
  totalMinutes: number;
  mealTypes: readonly string[];
  dietTags: readonly string[];
  imageUrl: string | null;
  imageAlt: string | null;
  /** Uma pessoa já cozinhou e revisou. */
  tested: boolean;
};

/** Cartão da lista pública, com o que a busca e o filtro de massas precisam. */
export type ListedRecipe = RecipeCard & { isPasta: boolean; ingredientNames: string };

export const cardColumns = {
  slug: s.recipe.slug,
  title: s.recipe.title,
  subtitle: s.recipe.subtitle,
  tier: s.recipe.tier,
  difficulty: s.recipe.difficulty,
  totalMinutes: s.recipe.totalMinutes,
  mealTypes: s.recipe.mealTypes,
  dietTags: s.recipe.dietTagsComputed,
  imageUrl: s.recipe.imageUrl,
  imageAlt: s.recipe.imageAlt,
  tested: sql<boolean>`${s.recipe.testedAt} is not null`,
};

/** Receitas publicadas (vitrine pública). Cache compartilhado, invalidado ao publicar. */
export async function listPublishedRecipes(): Promise<ListedRecipe[]> {
  "use cache: remote";
  cacheTag("recipes");
  cacheLife("catalogo");
  return db()
    .select({
      ...cardColumns,
      isPasta: sql<boolean>`coalesce(bool_or(${s.ingredient.category} = 'massas'), false)`,
      ingredientNames: sql<string>`coalesce(string_agg(${s.ingredient.name}, ' '), '')`,
    })
    .from(s.recipe)
    .leftJoin(s.recipeIngredient, eq(s.recipeIngredient.recipeId, s.recipe.id))
    .leftJoin(s.ingredient, eq(s.ingredient.id, s.recipeIngredient.ingredientId))
    .where(eq(s.recipe.status, "published"))
    .groupBy(s.recipe.id)
    .orderBy(asc(s.recipe.title));
}

/** Inteiros por natureza: "½ gema" não ajuda ninguém. */
const WHOLE = new Set(["gema", "louro", "canela-em-pau"]);

export type RecipeIngredientView = {
  slug: string;
  whole: boolean;
  id: string;
  name: string;
  namePlural: string | null;
  quantity: number | null;
  unit: Unit;
  quantityG: number | null;
  scales: boolean;
  metric: "g" | "ml";
  isEgg: boolean;
  prepNote: string | null;
  importance: "essential" | "important" | "optional";
  ingredientId: string;
  role: string;
};

export type RecipeMode = "beginner" | "expert";

export type RecipeStepView = {
  id: string;
  text: string;
  sensoryCue: string | null;
  timerSeconds: number | null;
  warning: string | null;
  commonMistake: string | null;
  technique: { title: string; body: string } | null;
  /** Linhas da lista de ingredientes que entram neste passo. */
  lineIds: string[];
};

export type RecipeView = Awaited<ReturnType<typeof loadRecipe>>;

/** Receita completa, em qualquer status (a página decide quem pode ver). */
export async function getRecipe(slug: string) {
  "use cache: remote";
  cacheTag("recipes", `recipe:${slug}`);
  cacheLife("catalogo");
  return loadRecipe(slug);
}

/** Sem cache: o admin precisa do estado atual ao mudar status. */
export async function loadRecipe(slug: string) {
  const d = db();
  const recipe = await d.query.recipe.findFirst({ where: eq(s.recipe.slug, slug) });
  if (!recipe) return null;

  const [groups, items, steps, tips, pairings] = await Promise.all([
    d
      .select()
      .from(s.recipeIngredientGroup)
      .where(eq(s.recipeIngredientGroup.recipeId, recipe.id))
      .orderBy(asc(s.recipeIngredientGroup.position)),
    d
      .select({ ri: s.recipeIngredient, ing: s.ingredient })
      .from(s.recipeIngredient)
      .innerJoin(s.ingredient, eq(s.ingredient.id, s.recipeIngredient.ingredientId))
      .where(eq(s.recipeIngredient.recipeId, recipe.id))
      .orderBy(asc(s.recipeIngredient.position)),
    d
      .select({ step: s.recipeStep, technique: s.technique })
      .from(s.recipeStep)
      .leftJoin(s.technique, eq(s.technique.id, s.recipeStep.techniqueId))
      .where(eq(s.recipeStep.recipeId, recipe.id))
      .orderBy(asc(s.recipeStep.position)),
    d.select().from(s.seasoningTip).where(eq(s.seasoningTip.recipeId, recipe.id)).orderBy(asc(s.seasoningTip.position)),
    d
      .select({ p: s.recipePairing, paired: { slug: s.recipe.slug, title: s.recipe.title, status: s.recipe.status } })
      .from(s.recipePairing)
      .leftJoin(s.recipe, eq(s.recipe.id, s.recipePairing.pairedRecipeId))
      .where(eq(s.recipePairing.recipeId, recipe.id)),
  ]);

  const toView = ({ ri, ing }: (typeof items)[number]): RecipeIngredientView => ({
    id: ri.id,
    name: ing.name,
    namePlural: ing.namePlural,
    quantity: ri.quantity,
    unit: ri.unit,
    quantityG: ri.quantityG,
    scales: ri.scales,
    metric: ing.defaultUnit === "ml" ? "ml" : "g",
    slug: ing.slug,
    isEgg: ing.slug === "ovo",
    whole: WHOLE.has(ing.slug),
    prepNote: ri.prepNote,
    importance: ri.importance,
    ingredientId: ri.ingredientId,
    role: ri.role,
  });

  const stepsFor = (mode: RecipeMode): RecipeStepView[] =>
    steps
      .filter(({ step }) => step.mode === mode)
      .map(({ step, technique }) => ({
        id: step.id,
        text: step.text,
        sensoryCue: step.sensoryCue,
        timerSeconds: step.timerSeconds,
        warning: step.warning,
        commonMistake: step.commonMistake,
        technique: technique && { title: technique.title, body: technique.bodyMd },
        lineIds: step.ingredientIds,
      }));
  const nutrition = nutritionPerServing(
    items.map(({ ri, ing }) => ({
      quantityG: ri.quantityG,
      negligible: ri.unit === "pitada" || ri.unit === "a_gosto",
      per100g: {
        kcal: ing.kcal100g,
        protein: ing.protein100g,
        carb: ing.carb100g,
        fat: ing.fat100g,
        fiber: ing.fiber100g,
        sodiumMg: ing.sodiumMg100g,
      },
    })),
    recipe.baseServings,
  );

  return {
    ...recipe,
    groups: groups.map((g) => ({
      title: g.title,
      items: items.filter(({ ri }) => ri.groupId === g.id).map(toView),
    })),
    steps: { beginner: stepsFor("beginner"), expert: stepsFor("expert") },
    seasonings: tips.map((t) => ({ label: t.label, why: t.why, upgrade: t.optionalUpgrade })),
    pairings: pairings.map(({ p, paired }) => ({
      kind: p.kind,
      text: p.pairedText,
      recipe: paired?.slug ? paired : null,
    })),
    nutrition,
    blockers: publishBlockers({
      whyGood: recipe.whyGood,
      platingTip: recipe.platingTip,
      imageUrl: recipe.imageUrl,
      imageAlt: recipe.imageAlt,
      seasoningTipsCount: tips.length,
      steps: steps.map(({ step }) => ({
        position: step.position,
        isCooking: step.isCooking,
        sensoryCue: step.sensoryCue,
        techniqueId: step.techniqueId,
      })),
      ingredients: items.map(({ ri, ing }) => ({ name: ing.name, unit: ri.unit, quantityG: ri.quantityG })),
    }),
  };
}

/* ------------------------------ Admin ------------------------------ */

export async function listAllRecipesForAdmin() {
  return db()
    .select({ ...cardColumns, id: s.recipe.id, status: s.recipe.status, updatedAt: s.recipe.updatedAt })
    .from(s.recipe)
    .orderBy(desc(s.recipe.updatedAt));
}
