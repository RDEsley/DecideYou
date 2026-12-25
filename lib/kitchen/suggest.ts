import "server-only";
import { loadEngineCatalog, type CatalogIngredient, type EngineRecipe } from "@/lib/catalog/engine-data";
import type { EngineContext, Substitution } from "@/lib/engine/faltas";
import { decide, pickThree, rank, type Mood, type Ranked, type RecommendInput } from "@/lib/engine/recomendacao";
import { recentlyCookedFor, skippedLately, tasteFor } from "@/lib/engine/gosto";
import { getTasteSignals } from "@/lib/kitchen/history";
import { getPantryRows, pantryHas } from "@/lib/kitchen/pantry";
import { dateIn, TIMEZONE } from "@/lib/engine/datas";
import { mealTarget, sumDay, type Goals } from "@/lib/engine/metas";
import { idsByExpiry } from "@/lib/engine/validade";
import { getDiary } from "@/lib/planning/diary";
import { clockIn, mealsLeft } from "@/lib/preferences/next-meal";
import { getPreferences } from "@/lib/preferences/repo";

export const SHORTCUTS = [
  { code: "despensa", label: "Só com o que tenho" },
  { code: "rapidinho", label: "Até 15 min" },
  { code: "impressionar", label: "Impressionar" },
  { code: "leve", label: "Algo leve" },
  { code: "conforto", label: "Conforto" },
] as const;
export type ShortcutCode = (typeof SHORTCUTS)[number]["code"];

export function filtersFor(shortcut: string | null): RecommendInput["filters"] {
  const mood: Record<string, Mood> = { impressionar: "impress", leve: "light", conforto: "comfort" };
  if (shortcut === "despensa") return { onlyPantry: true };
  if (shortcut === "rapidinho") return { maxMinutes: 15 };
  if (shortcut && mood[shortcut]) return { mood: mood[shortcut] };
  return {};
}

type Eaten = ReturnType<typeof sumDay>;

export type KitchenState = {
  ctx: EngineContext;
  input: Omit<RecommendInput, "meal" | "filters" | "rng">;
  recipes: EngineRecipe[];
  catalog: CatalogIngredient[];
  /** Vencem em até 3 dias. */
  expiringNames: string[];
  /** Já passaram da validade: ficam fora da preferência das sugestões. */
  expiredNames: string[];
  goals: Goals;
  /** Soma do diário de hoje (zerada para quem não usa metas). */
  eaten: Eaten;
  /** "Hoje não" das últimas 12 horas. */
  skipped: ReadonlySet<string>;
  favorites: ReadonlySet<string>;
};

const contextFrom = (
  catalog: { ingredients: CatalogIngredient[]; substitutions: Substitution[] },
  rows: Awaited<ReturnType<typeof getPantryRows>>,
  prefs: Awaited<ReturnType<typeof getPreferences>>,
): EngineContext => ({
  ingredients: new Map(catalog.ingredients.map((i) => [i.id, i])),
  substitutions: catalog.substitutions,
  has: pantryHas(rows, new Set(catalog.ingredients.filter((i) => i.isHouseholdBasic).map((i) => i.id))),
  userAllergens: prefs.allergens,
  userDiets: prefs.dietTags,
});

/** Só o que o motor de faltas usa: a página da receita não precisa de histórico nem diário. */
export async function engineContextFor(userId: string): Promise<EngineContext> {
  const [catalog, prefs, rows] = await Promise.all([
    loadEngineCatalog(),
    getPreferences(userId),
    getPantryRows(userId),
  ]);
  return contextFrom(catalog, rows, prefs);
}

/** Monta o contexto dos motores para a pessoa (preferências + despensa + catálogo). */
export async function kitchenFor(userId: string, today: Date): Promise<KitchenState> {
  const [catalog, prefs, rows, signals] = await Promise.all([
    loadEngineCatalog(),
    getPreferences(userId),
    getPantryRows(userId),
    getTasteSignals(userId, today),
  ]);
  const day = dateIn(TIMEZONE, today);
  const ctx = contextFrom(catalog, rows, prefs);
  const { soon: expiring, expired } = idsByExpiry(rows, day);
  const namesOf = (ids: ReadonlySet<string>) =>
    [...ids].map((id) => ctx.ingredients.get(id)?.name ?? "").filter(Boolean);
  const goals = { kcal: prefs.kcalTarget, protein: prefs.proteinTargetG };
  const usesGoals = goals.kcal != null || goals.protein != null;
  const eaten = sumDay(usesGoals ? await getDiary(userId, day) : []);
  return {
    recipes: catalog.recipes,
    catalog: catalog.ingredients,
    skipped: skippedLately(signals, today),
    favorites: signals.favorites,
    expiringNames: namesOf(expiring),
    expiredNames: namesOf(expired),
    goals,
    eaten,
    ctx,
    input: {
      userEquipment: prefs.equipment,
      cookingLevel: prefs.cookingLevel,
      mealTarget: mealTarget(goals, eaten, mealsLeft(prefs.meals, clockIn(TIMEZONE, today))),
      expiring,
      taste: tasteFor(catalog.recipes, signals, today),
      recentlyCooked: recentlyCookedFor(signals, today),
    },
  };
}

type RankedRecipe = Ranked & EngineRecipe;

export function suggest(
  k: KitchenState,
  meal: string | null,
  shortcut: string | null,
  rng: () => number = Math.random,
): { three: RankedRecipe[]; ranked: RankedRecipe[] } {
  const all = rank(k.recipes, { ...k.input, meal, filters: filtersFor(shortcut), rng }, k.ctx) as RankedRecipe[];
  // Recusadas hoje só voltam se não sobrar mais nada.
  const fresh = all.filter((r) => !k.skipped.has(r.id));
  const ranked = fresh.length ? fresh : all;
  return { ranked, three: pickThree(ranked) as RankedRecipe[] };
}

export function decideFor(k: KitchenState, meal: string | null, shortcut: string | null, rng = Math.random) {
  const { ranked } = suggest(k, meal, shortcut, rng);
  return decide(ranked, rng) as RankedRecipe | null;
}
