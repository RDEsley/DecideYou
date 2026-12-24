import { describe, expect, it } from "vitest";
import {
  badgeLabel,
  candidatesFor,
  conflictFor,
  conflictsIn,
  isSafeFor,
  pantryCoverage,
  resolveMissing,
  type EngineContext,
  type IngredientMeta,
  type RecipeLine,
  type Substitution,
} from "@/lib/engine/faltas";
import { decide, pickThree, rank, type RecipeCandidate } from "@/lib/engine/recomendacao";

const meta = (id: string, name: string, allergens: string[] = [], dietFlags: string[] = []): IngredientMeta => ({
  id,
  name,
  allergens,
  dietFlags,
});

const ING = new Map(
  [
    meta("frango", "Frango", [], ["animal", "meat"]),
    meta("creme", "Creme de leite", ["milk"], ["animal", "dairy"]),
    meta("iogurte", "Iogurte", ["milk"], ["animal", "dairy"]),
    meta("leite-coco", "Leite de coco"),
    meta("ovo", "Ovo", ["egg"], ["animal", "egg"]),
    meta("linhaca", "Linhaça moída"),
    meta("banana", "Banana"),
    meta("farinha", "Farinha", ["wheat_gluten"], ["gluten"]),
    meta("arroz-arboreo", "Arroz arbóreo"),
    meta("vinho", "Vinho branco"),
    meta("caldo-limao", "Caldo + limão"),
    meta("cebolinha", "Cebolinha"),
    meta("salsinha", "Salsinha"),
    meta("feijao-preto", "Feijão preto"),
    meta("carne-seca", "Carne-seca", [], ["animal", "meat"]),
    meta("amendoim", "Amendoim", ["peanut"]),
    meta("castanha", "Castanha", ["tree_nuts"]),
    meta("sal", "Sal"),
  ].map((m) => [m.id, m]),
);

const sub = (fromId: string, toId: string, quality: number, role: string | null = null): Substitution => ({
  fromId,
  toId,
  role,
  ratio: 1,
  ratioNote: null,
  flavorNote: null,
  extraStep: null,
  quality,
});

const SUBS = [
  sub("creme", "iogurte", 2),
  sub("creme", "leite-coco", 2),
  sub("ovo", "linhaca", 2, "binder"),
  sub("ovo", "banana", 1, "binder"),
  sub("vinho", "caldo-limao", 3),
  sub("cebolinha", "salsinha", 2),
  sub("amendoim", "castanha", 2),
];

const ctxWith = (has: string[], extra: Partial<EngineContext> = {}): EngineContext => ({
  ingredients: ING,
  substitutions: SUBS,
  has: (id) => has.includes(id) || id === "sal",
  userAllergens: [],
  userDiets: [],
  ...extra,
});

const line = (ingredientId: string, importance: RecipeLine["importance"], role = "base"): RecipeLine => ({
  lineId: `l-${ingredientId}`,
  ingredientId,
  importance,
  role,
});

const strogonoff = [
  line("frango", "essential", "protein"),
  line("creme", "important", "fat"),
  line("sal", "important"),
];
const bolo = [line("farinha", "essential"), line("ovo", "important", "binder")];
const risoto = [line("arroz-arboreo", "essential"), line("vinho", "important", "acid")];
const omelete = [line("ovo", "essential", "protein"), line("cebolinha", "optional", "garnish")];
const feijoada = [line("feijao-preto", "essential"), line("carne-seca", "essential", "protein")];

describe("faltas e trocas: casos reais", () => {
  it("strogonoff sem creme de leite: troca pelo iogurte que está na despensa", () => {
    const r = resolveMissing(strogonoff, new Set(["l-creme"]), ctxWith(["frango", "iogurte"]));
    expect(r.blocked).toBe(false);
    expect(r.items[0]!.outcome).toMatchObject({ kind: "swap", candidate: { toId: "iogurte", inPantry: true } });
  });

  it("strogonoff sem creme e sem substituto em casa: sugere comprar a troca", () => {
    const r = resolveMissing(strogonoff, new Set(["l-creme"]), ctxWith(["frango"]));
    expect(r.items[0]!.outcome.kind).toBe("swap_buy");
  });

  it("bolo sem ovo: usa a troca de liga, a de melhor qualidade primeiro", () => {
    const r = resolveMissing(bolo, new Set(["l-ovo"]), ctxWith(["farinha", "linhaca", "banana"]));
    const out = r.items[0]!.outcome;
    expect(out.kind).toBe("swap");
    if (out.kind === "swap") {
      expect(out.candidate.toId).toBe("linhaca");
      expect(out.alternatives.map((a) => a.toId)).toEqual(["banana"]);
    }
  });

  it("troca só vale para o mesmo papel: ovo como proteína não vira linhaça", () => {
    const r = resolveMissing(omelete, new Set(["l-ovo"]), ctxWith(["linhaca"]));
    expect(r.blocked).toBe(true);
  });

  it("risoto sem vinho: troca quase igual", () => {
    const r = resolveMissing(risoto, new Set(["l-vinho"]), ctxWith(["arroz-arboreo", "caldo-limao"]));
    expect(r.items[0]!.outcome).toMatchObject({ kind: "swap", candidate: { quality: 3 } });
  });

  it("omelete sem cebolinha: opcional, pode pular, nunca troca de prato", () => {
    const r = resolveMissing(omelete, new Set(["l-cebolinha"]), ctxWith(["ovo", "salsinha"]));
    expect(r.blocked).toBe(false);
    expect(r.items[0]!.outcome.kind).toBe("skip");
  });

  it("feijoada sem feijão preto: essencial sem substituto bloqueia a receita", () => {
    const r = resolveMissing(feijoada, new Set(["l-feijao-preto"]), ctxWith(["carne-seca"]));
    expect(r.blocked).toBe(true);
  });

  it("importante sem substituto: dá para fazer sem", () => {
    const r = resolveMissing([line("vinho", "important")], new Set(["l-vinho"]), {
      ...ctxWith([]),
      substitutions: [],
    });
    expect(r.items[0]!.outcome.kind).toBe("without");
  });

  it("troca que adiciona alergênico declarado é bloqueada e explicada", () => {
    const ctx = ctxWith(["iogurte", "leite-coco"], { userAllergens: ["milk"] });
    const { valid, blocked } = candidatesFor(strogonoff[1]!, ctx);
    expect(valid.map((v) => v.toId)).toEqual(["leite-coco"]);
    expect(blocked[0]).toMatchObject({ name: "Iogurte", reason: expect.stringContaining("leite") });
  });

  it("override da curadoria proíbe uma troca específica", () => {
    const ctx = ctxWith(["iogurte"], { overrides: [{ lineId: "l-creme", toId: "iogurte", allowed: false }] });
    expect(candidatesFor(strogonoff[1]!, ctx).valid.map((v) => v.toId)).toEqual(["leite-coco"]);
  });
});

describe("conflictFor", () => {
  it("explica alergia e dieta", () => {
    expect(conflictFor(ING.get("frango")!, { userAllergens: [], userDiets: ["vegetarian"] })).toContain("vegetariana");
    expect(conflictFor(ING.get("amendoim")!, { userAllergens: ["peanut"], userDiets: [] })).toContain("amendoim");
    expect(conflictFor(ING.get("banana")!, { userAllergens: ["peanut"], userDiets: ["vegan"] })).toBeNull();
  });
});

describe("pantryCoverage (Só com o que tenho)", () => {
  it("tudo em casa", () => {
    const c = pantryCoverage(strogonoff, ctxWith(["frango", "creme"]));
    expect(c).toMatchObject({ eligible: true, importantCoverage: 1, badge: { kind: "all" } });
    expect(badgeLabel(c.badge)).toBe("Você tem tudo");
  });

  it("com troca boa na despensa: substituto vale 0,7", () => {
    const c = pantryCoverage(strogonoff, ctxWith(["frango", "iogurte"]));
    expect(c.badge).toEqual({ kind: "swaps", count: 1 });
    expect(c.importantCoverage).toBeCloseTo((0.7 + 1) / 2);
    expect(badgeLabel(c.badge)).toBe("Tem tudo com 1 troca");
  });

  it("troca de qualidade 1 não conta para cobertura", () => {
    const c = pantryCoverage(bolo, ctxWith(["farinha", "banana"]));
    expect(c.badge).toEqual({ kind: "missing", count: 1 });
  });

  it("sem o essencial não é elegível", () => {
    const c = pantryCoverage(feijoada, ctxWith(["carne-seca"]));
    expect(c.eligible).toBe(false);
    expect(badgeLabel({ kind: "missing", count: 2 })).toBe("Faltam 2 itens");
    expect(badgeLabel({ kind: "swaps", count: 2 })).toBe("Tem tudo com 2 trocas");
  });

  it("itens vencendo dão bônus; opcionais só somam", () => {
    const base = pantryCoverage(omelete, ctxWith(["ovo"]));
    const comVencendo = pantryCoverage(omelete, ctxWith(["ovo", "cebolinha"]), new Set(["ovo"]));
    expect(comVencendo.score).toBeGreaterThan(base.score);
    expect(comVencendo.usesExpiring).toBe(true);
  });
});

describe("ingrediente que não serve para a pessoa", () => {
  const alergica = { userAllergens: ["milk"] };

  it("ter em casa não conta: vira troca, nunca 'Você tem tudo'", () => {
    const comTroca = pantryCoverage(strogonoff, ctxWith(["frango", "creme", "leite-coco"], alergica));
    expect(comTroca.badge).toEqual({ kind: "swaps", count: 1 });
    const semTroca = pantryCoverage(strogonoff, ctxWith(["frango", "creme"], alergica));
    expect(semTroca.badge).toEqual({ kind: "missing", count: 1 });
  });

  it("vale para dieta e não ganha bônus por estar vencendo", () => {
    const c = pantryCoverage(
      strogonoff,
      ctxWith(["frango", "creme"], { userDiets: ["lactose_free"] }),
      new Set(["creme"]),
    );
    expect(c.badge.kind).toBe("missing");
    expect(c.usesExpiring).toBe(false);
  });

  it("aponta cada linha em conflito com o motivo, inclusive opcional", () => {
    const linhas = [...strogonoff, line("amendoim", "optional")];
    const r = conflictsIn(linhas, ctxWith([], { userAllergens: ["milk", "peanut"] }));
    expect(Object.keys(r)).toEqual(["l-creme", "l-amendoim"]);
    expect(r["l-creme"]).toContain("leite");
    expect(conflictsIn(linhas, ctxWith([]))).toEqual({});
  });
});

describe("isSafeFor", () => {
  it("receita com alergênico só passa se a fonte tiver troca ou for opcional", () => {
    const ctx = ctxWith([], { userAllergens: ["peanut"] });
    expect(isSafeFor([line("amendoim", "essential")], ctx)).toBe(true);
    expect(isSafeFor([line("amendoim", "optional")], { ...ctx, substitutions: [] })).toBe(true);
    expect(isSafeFor([line("amendoim", "essential")], { ...ctx, substitutions: [] })).toBe(false);
  });
});

const cand = (id: string, over: Partial<RecipeCandidate> = {}): RecipeCandidate => ({
  id,
  tier: "classic",
  cuisine: id,
  difficulty: 1,
  totalMinutes: 30,
  mealTypes: ["lunch"],
  moodTags: [],
  equipmentRequired: ["stove"],
  dietTags: ["vegetarian", "vegan", "lactose_free", "gluten_free"],
  nutrition: { kcal: 500, protein: 20, carb: 40, fat: 15 },
  lines: [line(`${id}-base`, "essential")],
  ...over,
});

describe("recomendação", () => {
  const ctx = ctxWith(["a-base", "b-base", "c-base", "d-base"]);
  const base = { meal: "lunch", userEquipment: ["stove"], cookingLevel: "beginner" as const, mealTarget: null };

  it("aplica filtros duros: refeição, equipamento, tempo, humor, dieta e alergia", () => {
    const list = [
      cand("a"),
      cand("b", { mealTypes: ["dinner"] }),
      cand("c", { equipmentRequired: ["oven"] }),
      cand("d", { totalMinutes: 90 }),
      cand("e", { dietTags: [], lines: [line("frango", "essential", "protein")] }),
      cand("f", { lines: [line("feijao-preto", "essential"), line("amendoim", "essential")] }),
    ];
    const r = rank(
      list,
      { ...base, filters: { maxMinutes: 45 }, rng: () => 0.9 },
      {
        ...ctx,
        substitutions: [],
        userDiets: ["vegetarian"],
        userAllergens: ["peanut"],
      },
    );
    expect(r.map((x) => x.id)).toEqual(["a"]);
    expect(rank(list, { ...base, filters: { mood: "impress" } }, ctx)).toEqual([]);
  });

  it("dieta sem selo ainda serve se o conflito tiver troca", () => {
    const r = rank(
      [cand("v", { dietTags: [], lines: [line("creme", "important", "fat")] })],
      { ...base, filters: {} },
      { ...ctx, userDiets: ["vegan"] },
    );
    expect(r).toHaveLength(1);
  });

  it("Só com o que tenho exige essenciais e nenhum item faltando", () => {
    const r = rank([cand("a"), cand("x")], { ...base, filters: { onlyPantry: true } }, ctx);
    expect(r.map((x) => x.id)).toEqual(["a"]);
  });

  it("despensa, meta de proteína e novidade pesam na ordem", () => {
    const r = rank(
      [cand("x"), cand("a", { nutrition: { kcal: 500, protein: 40, carb: 40, fat: 15 } }), cand("b")],
      { ...base, mealTarget: { kcal: null, protein: 40 }, filters: {}, recentlyCooked: new Set(["b"]) },
      ctx,
    );
    expect(r.map((x) => x.id)).toEqual(["a", "b", "x"]);
  });

  it("nível: pula receitas dois degraus acima e marca desafio de um degrau", () => {
    const list = [cand("a", { difficulty: 3 }), cand("b", { difficulty: 2 })];
    expect(rank(list, { ...base, filters: {}, rng: () => 0.01 }, ctx).map((x) => [x.id, x.challenge])).toEqual([
      ["b", true],
    ]);
  });

  it("três cartas com diversidade de proteína e mistura de tiers", () => {
    const ranked = rank(
      [
        cand("a", { lines: [line("frango", "essential", "protein")] }),
        cand("b", { lines: [line("frango", "essential", "protein")] }),
        cand("c"),
        cand("d"),
        cand("e", { tier: "simple_special", lines: [line("x", "essential")] }),
      ],
      { ...base, filters: {} },
      ctxWith(["frango", "c-base", "d-base"]),
    );
    const three = pickThree(ranked);
    expect(three).toHaveLength(3);
    expect(three.filter((r) => r.lines[0]!.ingredientId === "frango")).toHaveLength(1);
    expect(three.some((r) => r.tier === "simple_special")).toBe(true);
  });

  it("pickThree completa mesmo sem diversidade e decide sorteia entre os primeiros", () => {
    const ranked = rank([cand("a", { cuisine: "x" }), cand("b", { cuisine: "x" })], { ...base, filters: {} }, ctx);
    expect(pickThree(ranked)).toHaveLength(2);
    expect(decide(ranked, () => 0)!.id).toBe(ranked[0]!.id);
    expect(decide(ranked, () => 0.999)!.id).toBe(ranked[1]!.id);
    expect(decide([])).toBeNull();
  });
});
