import "server-only";
import { loadEngineCatalog, type EngineRecipe } from "@/lib/catalog/engine-data";
import type { EngineContext } from "@/lib/engine/faltas";
import { decide, pickThree, rank, type Mood, type Ranked, type RecommendInput } from "@/lib/engine/recomendacao";
import { expiringSoon, getPantryRows, pantryHas } from "@/lib/kitchen/pantry";
import { getPreferences } from "@/lib/preferences/repo";

export const SHORTCUTS = [
  { code: "despensa", label: "Só com o que tenho" },
  { code: "rapidinho", label: "Rapidinho (até 15 min)" },
  { code: "impressionar", label: "Quero impressionar" },
  { code: "leve", label: "Algo leve" },
  { code: "conforto", label: "Comida de conforto" },
] as const;
export type ShortcutCode = (typeof SHORTCUTS)[number]["code"];

export function filtersFor(shortcut: string | null): RecommendInput["filters"] {
  const mood: Record<string, Mood> = { impressionar: "impress", leve: "light", conforto: "comfort" };
  if (shortcut === "despensa") return { onlyPantry: true };
  if (shortcut === "rapidinho") return { maxMinutes: 15 };
  if (shortcut && mood[shortcut]) return { mood: mood[shortcut] };
  return {};
}

export type KitchenState = {
  ctx: EngineContext;
  input: Omit<RecommendInput, "meal" | "filters" | "rng">;
  recipes: EngineRecipe[];
  expiringNames: string[];
};

/** Monta o contexto dos motores para a pessoa (preferências + despensa + catálogo). */
export async function kitchenFor(userId: string, today: Date): Promise<KitchenState> {
  const [catalog, prefs, rows] = await Promise.all([
    loadEngineCatalog(),
    getPreferences(userId),
    getPantryRows(userId),
  ]);
  const basics = new Set(catalog.ingredients.filter((i) => i.isHouseholdBasic).map((i) => i.id));
  const expiring = expiringSoon(rows, today);
  const byId = new Map(catalog.ingredients.map((i) => [i.id, i]));
  return {
    recipes: catalog.recipes,
    expiringNames: [...expiring].map((id) => byId.get(id)?.name ?? "").filter(Boolean),
    ctx: {
      ingredients: byId,
      substitutions: catalog.substitutions,
      has: pantryHas(rows, basics),
      userAllergens: prefs.allergens,
      userDiets: prefs.dietTags,
    },
    input: {
      userEquipment: prefs.equipment,
      cookingLevel: prefs.cookingLevel,
      proteinTargetG: prefs.proteinTargetG,
      expiring,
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
  const ranked = rank(k.recipes, { ...k.input, meal, filters: filtersFor(shortcut), rng }, k.ctx) as RankedRecipe[];
  return { ranked, three: pickThree(ranked) as RankedRecipe[] };
}

export function decideFor(k: KitchenState, meal: string | null, shortcut: string | null, rng = Math.random) {
  const { ranked } = suggest(k, meal, shortcut, rng);
  return decide(ranked, rng) as RankedRecipe | null;
}
