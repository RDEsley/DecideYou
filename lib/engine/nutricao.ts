/** Nutrição por porção, calculada pelos ingredientes crus. Sempre estimativa. */

export type NutrientKey = "kcal" | "protein" | "carb" | "fat" | "fiber" | "sodiumMg";

export type NutritionIngredient = {
  quantityG: number | null;
  /** Pitada e "a gosto" não pesam na conta e não contam como dado faltando. */
  negligible: boolean;
  per100g: Partial<Record<NutrientKey, number | null>>;
};

export type NutritionResult = Record<NutrientKey, number> & { missingCount: number; isEstimate: true };

const KEYS: NutrientKey[] = ["kcal", "protein", "carb", "fat", "fiber", "sodiumMg"];

export function nutritionPerServing(items: readonly NutritionIngredient[], baseServings: number): NutritionResult {
  const totals = Object.fromEntries(KEYS.map((k) => [k, 0])) as Record<NutrientKey, number>;
  let missingCount = 0;
  for (const item of items) {
    if (item.negligible) continue;
    if (item.quantityG == null || item.per100g.kcal == null) {
      missingCount += 1;
      continue;
    }
    for (const k of KEYS) totals[k] += ((item.per100g[k] ?? 0) * item.quantityG) / 100;
  }
  const servings = Math.max(1, baseServings);
  const round = (v: number, step = 1) => Math.round(v / servings / step) * step;
  return {
    kcal: round(totals.kcal, 5),
    protein: round(totals.protein),
    carb: round(totals.carb),
    fat: round(totals.fat),
    fiber: round(totals.fiber),
    sodiumMg: round(totals.sodiumMg, 10),
    missingCount,
    isEstimate: true,
  };
}
