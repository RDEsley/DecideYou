import { describe, expect, it } from "vitest";
import { rank, SIDE_DISH_SLUGS, type RecipeCandidate, type RecommendInput } from "@/lib/engine/recomendacao";
import type { EngineContext } from "@/lib/engine/faltas";
import { RECIPES } from "../../seed";

describe("acompanhamentos", () => {
  it("a lista só cita receitas que existem", () => {
    const slugs = new Set(RECIPES.map((r) => r.slug));
    expect([...SIDE_DISH_SLUGS].filter((s) => !slugs.has(s))).toEqual([]);
  });

  it("não entram nas sugestões", () => {
    const prato: RecipeCandidate = {
      id: "prato",
      tier: "classic",
      cuisine: null,
      difficulty: 1,
      totalMinutes: 30,
      mealTypes: ["lunch"],
      moodTags: [],
      equipmentRequired: [],
      dietTags: [],
      nutrition: { kcal: 400, protein: 20, carb: 40, fat: 10 },
      lines: [],
    };
    const input: RecommendInput = {
      meal: "lunch",
      userEquipment: [],
      cookingLevel: "beginner",
      mealTarget: null,
      filters: {},
    };
    const ctx: EngineContext = {
      ingredients: new Map(),
      substitutions: [],
      has: () => true,
      userAllergens: [],
      userDiets: [],
    };
    const ids = rank([prato, { ...prato, id: "arroz", sideOnly: true }], input, ctx).map((r) => r.id);
    expect(ids).toEqual(["prato"]);
  });
});
