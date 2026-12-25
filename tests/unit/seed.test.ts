import { describe, expect, it } from "vitest";
import { linesOf } from "@/seed/escrita";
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

  it("modo iniciante completo: separa tudo antes, tem mais passos e não esquece ingrediente", () => {
    for (const r of RECIPES) {
      expect(r.beginner[0]!.text, r.slug).toMatch(/^Leia a receita/);
      expect(r.beginner.length, r.slug).toBeGreaterThan(r.steps.length);
      const cited = new Set(r.beginner.slice(1).flatMap((s) => s.uses ?? []));
      const forgotten = linesOf(r).filter(({ key }) => !cited.has(key));
      expect(forgotten, r.slug).toEqual([]);
    }
  });
});
