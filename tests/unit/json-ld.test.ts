import { describe, expect, it } from "vitest";
import { recipeJsonLd } from "@/lib/catalog/json-ld";

describe("recipeJsonLd", () => {
  it("monta a receita com imagem absoluta, tempo ISO e quantidades", () => {
    const r = recipeJsonLd({
      slug: "arroz",
      title: "Arroz",
      whyGood: null,
      subtitle: "Soltinho",
      imageUrl: "/images/arroz.webp",
      totalMinutes: 30,
      baseServings: 1,
      mealTypes: ["lunch"],
      groups: [
        {
          items: [
            {
              id: "1",
              name: "Arroz",
              namePlural: null,
              quantity: 200,
              unit: "g",
              quantityG: 200,
              scales: true,
              metric: "g",
              isEgg: false,
              slug: "farinha-de-trigo",
              whole: false,
              prepNote: null,
              importance: "essential",
              ingredientId: "a",
              role: "base",
            },
          ],
        },
      ],
      steps: { beginner: [{ text: "Lave e cozinhe." }] },
      nutrition: { kcal: 260.4, protein: 5.2 },
    });
    expect(r).toMatchObject({
      description: "Soltinho",
      totalTime: "PT30M",
      recipeYield: "1 porção",
      recipeCategory: ["Almoço"],
      recipeIngredient: ["200 g Arroz"],
      nutrition: { calories: "260 kcal" },
    });
    expect(r.image).toMatch(/^https?:\/\/.+\/images\/arroz\.webp$/);
  });
});
