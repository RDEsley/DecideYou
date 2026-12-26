import { describe, expect, it } from "vitest";
import { scaleItem, scaleText } from "@/lib/engine/porcoes";
import { termsByStep, termsIn } from "@/lib/kitchen/glossario";
import { homeMeasure, WHAT_IS } from "@/lib/kitchen/medidas";
import { INGREDIENTS, RECIPES } from "@/seed/index";

const g = (slug: string, grams: number, prepNote: string | null = null) =>
  homeMeasure({ slug, unit: "g", prepNote }, { grams, ml: null });
const ml = (value: number) => homeMeasure({ slug: "agua", unit: "ml", prepNote: null }, { grams: value, ml: value });

describe("scaleText", () => {
  it.each([
    ["Ponha {2 litros} de água", 2, "Ponha 4 litros de água"],
    ["Ponha {2 litros} de água", 0.5, "Ponha 1 litro de água"],
    ["Ponha {1,5 litro} de água", 1, "Ponha 1 ½ litro de água"],
    ["com {0,5 xícara} da água", 1, "com ½ xícara da água"],
    ["com {0,5 xícara} da água", 4, "com 2 xícaras da água"],
    ["junte {1 colher de sopa} de sal", 3, "junte 3 colheres de sopa de sal"],
    ["abra {4 covas} no molho", 0.5, "abra 2 covas no molho"],
    ["Divida em {4 partes}", 0.25, "Divida em 1 parte"],
    ["uns {150 ml} de suco", 2, "uns 300 ml de suco"],
    ["Asse por 20 minutos", 2, "Asse por 20 minutos"],
  ])("%s × %s", (text, factor, out) => expect(scaleText(text, factor)).toBe(out));

  it("nenhuma receita mostra marca crua, em nenhuma porção", () => {
    for (const r of RECIPES)
      for (let servings = 1; servings <= 12; servings++) {
        const texts = [
          ...[...r.steps, ...r.beginner].map((s) => s.text),
          ...r.groups.flatMap((x) => x.items.map((i) => i.prep ?? "")),
        ];
        for (const t of texts) expect(scaleText(t, servings / r.servings), r.slug).not.toMatch(/[{}]|\b0 /);
      }
  });

  it("a marca só vale em passo, ingrediente e nunca nos avisos", () => {
    for (const r of RECIPES)
      for (const s of [...r.steps, ...r.beginner])
        expect(`${s.cue ?? ""}${s.warning ?? ""}${s.mistake ?? ""}`, r.slug).not.toContain("{");
  });
});

describe("homeMeasure", () => {
  it("traduz peso em embalagem, unidade ou xícara", () => {
    expect(g("tomate-pelado", 400)).toBe("1 lata");
    expect(g("tomate-pelado", 800)).toBe("2 latas");
    expect(g("creme-de-leite", 100)).toBe("½ caixinha");
    expect(g("espaguete", 200)).toBe("2 punhados, cada um da grossura de uma moeda de 1 real");
    expect(g("batata", 1000)).toBe("5 batatas médias");
    expect(g("farinha-de-trigo", 500)).toBe("4 ¼ xícaras");
    expect(g("farinha-de-trigo", 50)).toBe("⅓ xícara mais 1 colher de sopa");
    expect(g("mucarela", 200, "em fatias")).toBe("10 fatias");
    expect(g("carne-moida", 600)).toBeNull();
    expect(ml(200)).toBe("¾ xícara mais 1 colher de sopa");
    expect(ml(240)).toBe("1 xícara");
    expect(ml(60)).toBe("¼ xícara");
  });

  it("não repete o que o preparo já conta nem inventa", () => {
    expect(g("salmao", 360, "{2 filés} com pele")).toBeNull();
    expect(g("ingrediente-novo", 100)).toBeNull();
    expect(homeMeasure({ slug: "ovo", unit: "un", prepNote: null }, { grams: 50, ml: null })).toBeNull();
  });

  it("as explicações são de ingredientes que existem", () => {
    const slugs = new Set(INGREDIENTS.map((i) => i.slug));
    expect(Object.keys(WHAT_IS).filter((s) => !slugs.has(s))).toEqual([]);
  });

  it("todo peso das receitas tem medida de casa ou contagem no preparo", () => {
    const without = new Set<string>();
    for (const r of RECIPES)
      for (const i of r.groups.flatMap((x) => x.items)) {
        if (i.unit !== "g" && i.unit !== "ml") continue;
        const line = { slug: i.i, unit: i.unit, prepNote: i.prep ?? null };
        if (!homeMeasure(line, { grams: i.g, ml: i.unit === "ml" ? i.qty : null }) && !/\d/.test(i.prep ?? ""))
          without.add(i.i);
      }
    expect([...without].sort()).toEqual([
      "carne-moida",
      "chocolate-meio-amargo",
      "maracuja",
      "queijo-coalho",
      "tofu",
      "tortilha-chips",
    ]);
  });
});

describe("glossário", () => {
  it("explica cada palavra uma vez por receita", () => {
    const [first, second] = termsByStep(["Refogue a cebola em fogo médio", "Refogue o alho"]);
    expect(first!.map((t) => t.term)).toEqual(["Refogar", "Fogo baixo, médio e alto"]);
    expect(second).toEqual([]);
  });
  it("não confunde palavras parecidas", () => {
    expect(termsIn("Misture o molho e sirva com o queijo dourado")).toEqual([]);
  });
});

it("gema nunca aparece pela metade", () => {
  expect(scaleItem({ quantity: 3, unit: "un", quantityG: 51, scales: true, whole: true }, 0.5).amount).toBe("2");
});
