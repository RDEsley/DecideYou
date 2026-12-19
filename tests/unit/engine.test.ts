import { describe, expect, it } from "vitest";
import { computeAllergens, computeDietTags, publishBlockers, type PublishCheckInput } from "@/lib/engine/catalogo";
import { nutritionPerServing } from "@/lib/engine/nutricao";
import { factorFor, kitchenFraction, scaleItem, scaleWarning, type ScalableItem } from "@/lib/engine/porcoes";

const cup: ScalableItem = { quantity: 1, unit: "xicara", quantityG: 240, scales: true, metric: "ml" };
const flour: ScalableItem = { quantity: 1, unit: "xicara", quantityG: 120, scales: true };
const spoon: ScalableItem = { quantity: 1, unit: "colher_sopa", quantityG: 10, scales: true };
const salt: ScalableItem = { quantity: null, unit: "pitada", quantityG: null, scales: false };
const bayLeaf: ScalableItem = { quantity: 2, unit: "un", quantityG: null, scales: false };
const eggs: ScalableItem = { quantity: 3, unit: "un", quantityG: 150, scales: true, isEgg: true };
const rice: ScalableItem = { quantity: 300, unit: "g", quantityG: 300, scales: true };

describe("factorFor", () => {
  it("limita entre 1 e 12 porções", () => {
    expect(factorFor(4, 4)).toBe(1);
    expect(factorFor(0, 4)).toBe(0.25);
    expect(factorFor(40, 4)).toBe(3);
  });
});

describe("kitchenFraction", () => {
  it.each([
    [0.5, "½"],
    [0.3, "⅓"],
    [0.7, "⅔"],
    [1.5, "1 ½"],
    [2.97, "3"],
    [0.05, "¼"],
  ])("%s → %s", (v, out) => expect(kitchenFraction(v)).toBe(out));
});

describe("scaleItem nos fatores 0,5 · 1 · 1,5 · 2 · 3 · 4", () => {
  it.each([
    [0.5, "½ xícara", "120 ml"],
    [1, "1 xícara", "240 ml"],
    [1.5, "1 ½ xícara", "360 ml"],
    [2, "2 xícaras", "480 ml"],
    [3, "3 xícaras", "720 ml"],
    [4, "4 xícaras", "960 ml"],
  ])("líquido em xícara, fator %s", (f, amount, metric) => {
    const r = scaleItem(cup, f);
    expect(r.amount).toBe(amount);
    expect(r.metric).toBe(metric);
  });

  it("sólido em xícara mostra gramas", () => {
    expect(scaleItem(flour, 1.5)).toMatchObject({ amount: "1 ½ xícara", metric: "180 g", grams: 180 });
  });

  it("colheres arredondam para meia", () => {
    expect(scaleItem(spoon, 1.5).amount).toBe("1 ½ colher de sopa");
    expect(scaleItem(spoon, 0.5).amount).toBe("½ colher de sopa");
    expect(scaleItem(spoon, 3).amount).toBe("3 colheres de sopa");
  });

  it("pitada não escala e pede ajuste acima de 2x", () => {
    expect(scaleItem(salt, 1)).toMatchObject({ amount: "1 pitada", note: null });
    expect(scaleItem(salt, 3)).toMatchObject({ amount: "1 pitada", note: "ajuste a gosto" });
    expect(scaleItem({ ...salt, unit: "a_gosto" }, 4).amount).toBe("a gosto");
  });

  it("itens que não escalam ficam iguais", () => {
    expect(scaleItem(bayLeaf, 4)).toMatchObject({ amount: "2", note: "ajuste a gosto" });
    expect(scaleItem(bayLeaf, 1.5)).toMatchObject({ amount: "2", note: null });
  });

  it("ovos viram inteiros e avisam quando a conta não fecha", () => {
    expect(scaleItem(eggs, 1)).toMatchObject({ amount: "3 ovos", note: null });
    expect(scaleItem(eggs, 0.5).amount).toBe("2 ovos");
    expect(scaleItem(eggs, 0.5).note).toContain("1 gema");
    expect(scaleItem(eggs, 2)).toMatchObject({ amount: "6 ovos", grams: 300 });
    expect(scaleItem({ ...eggs, quantity: 1 }, 0.25).amount).toBe("1 ovo");
  });

  it("gramas arredondam de forma legível", () => {
    expect(scaleItem(rice, 1.5).amount).toBe("450 g");
    expect(scaleItem({ ...rice, quantity: 7, quantityG: 7 }, 0.5).amount).toBe("3,5 g");
    expect(scaleItem({ ...rice, quantity: 33, quantityG: 33 }, 1.5).amount).toBe("50 g");
    expect(scaleItem(rice, 4).amount).toBe("1,2 kg");
    expect(scaleItem({ quantity: 1200, unit: "ml", quantityG: 1200, scales: true }, 1).amount).toBe("1,2 L");
  });

  it("dente, fatia e maço no plural", () => {
    expect(scaleItem({ quantity: 2, unit: "dente", quantityG: 6, scales: true }, 1).amount).toBe("2 dentes");
    expect(scaleItem({ quantity: 1, unit: "maco", quantityG: 30, scales: true }, 1).amount).toBe("1 maço");
    expect(scaleItem({ quantity: 1, unit: "fatia", quantityG: 25, scales: true }, 2).amount).toBe("2 fatias");
    expect(scaleItem({ quantity: 1, unit: "colher_cha", quantityG: 2, scales: true }, 1).amount).toBe(
      "1 colher de chá",
    );
  });

  it("sem peso conhecido não mostra métrica", () => {
    expect(scaleItem({ quantity: 1, unit: "xicara", quantityG: null, scales: true }, 1).metric).toBeNull();
  });
});

describe("scaleWarning", () => {
  it("avisa em fatores extremos", () => {
    expect(scaleWarning(1)).toBeNull();
    expect(scaleWarning(2)).toContain("dobro");
    expect(scaleWarning(0.5)).toContain("metade");
  });
});

describe("nutritionPerServing", () => {
  it("soma pelos gramas e divide pelas porções", () => {
    const r = nutritionPerServing(
      [
        {
          quantityG: 200,
          negligible: false,
          per100g: { kcal: 100, protein: 10, carb: 5, fat: 2, fiber: 1, sodiumMg: 50 },
        },
        { quantityG: null, negligible: true, per100g: {} },
        { quantityG: 50, negligible: false, per100g: { kcal: null } },
      ],
      2,
    );
    expect(r).toMatchObject({ kcal: 100, protein: 10, carb: 5, fat: 2, fiber: 1, sodiumMg: 50, missingCount: 1 });
  });
});

describe("selos de dieta e alergênicos", () => {
  it("calcula pelos ingredientes", () => {
    expect(computeDietTags([["gluten"], []])).toEqual(["vegetarian", "vegan", "lactose_free"]);
    expect(computeDietTags([["animal", "dairy"]])).toEqual(["vegetarian", "gluten_free"]);
    expect(computeDietTags([["animal", "meat"]])).toEqual(["lactose_free", "gluten_free"]);
    expect(computeAllergens([["milk", "egg"], ["egg"]])).toEqual(["egg", "milk"]);
  });
});

describe("publishBlockers (nada de receita boba)", () => {
  const ok: PublishCheckInput = {
    status: "tested",
    whyGood: "Cebola dourada devagar.",
    platingTip: "Salsinha por cima.",
    imageUrl: null,
    imageAlt: null,
    steps: [{ position: 1, isCooking: true, sensoryCue: "até dourar", techniqueId: "t1" }],
    seasoningTipsCount: 2,
    ingredients: [
      { name: "Arroz", unit: "g", quantityG: 100 },
      { name: "Sal", unit: "pitada", quantityG: null },
    ],
  };

  it("receita completa e testada pode publicar", () => {
    expect(publishBlockers(ok)).toEqual([]);
  });

  it("lista tudo o que falta", () => {
    const blockers = publishBlockers({
      ...ok,
      status: "in_review",
      whyGood: " ",
      platingTip: null,
      imageUrl: "/x.jpg",
      steps: [{ position: 2, isCooking: true, sensoryCue: null, techniqueId: null }],
      seasoningTipsCount: 1,
      ingredients: [{ name: "Leite", unit: "xicara", quantityG: null }],
    });
    expect(blockers).toHaveLength(8);
  });
});
