import { describe, expect, it } from "vitest";
import { RECIPES, validateSeed } from "@/seed";

describe("seed do catálogo", () => {
  it("não tem referência quebrada nem receita boba", () => {
    expect(validateSeed()).toEqual([]);
  });

  it("tem 60 receitas ou mais, cobrindo as refeições do dia", () => {
    expect(RECIPES.length).toBeGreaterThanOrEqual(60);
    const meals = new Set(RECIPES.flatMap((r) => r.meals));
    for (const m of ["breakfast", "lunch", "snack", "dinner", "supper"]) expect(meals.has(m as never)).toBe(true);
  });
});
