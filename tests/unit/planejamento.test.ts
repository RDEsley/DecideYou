import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildSections,
  buyAmount,
  EMPTY_PREFS,
  renameSection,
  shareText,
  type ShoppingRow,
} from "@/lib/engine/compras";
import { addDays, dateIn, dayMonth, parseDate, shortDay, TIMEZONE, weekDays, weekStart } from "@/lib/engine/datas";
import { safePurchase, type EngineContext } from "@/lib/engine/faltas";
import { goalFit, mealTarget, scaleMacros, sumDay } from "@/lib/engine/metas";
import { buildWeek, findReuse, type WeekRecipe } from "@/lib/engine/semana";
import { flushChecks, queueChecks, readChecks } from "@/lib/planning/check-queue";
import { mealsLeft } from "@/lib/preferences/next-meal";

describe("datas", () => {
  it("usa o dia de quem está no Brasil, não o do servidor", () => {
    expect(dateIn(TIMEZONE, new Date("2026-12-20T01:30:00Z"))).toBe("2026-12-19");
  });

  it("semana começa na segunda e atravessa mês e ano", () => {
    expect(weekStart("2026-12-20")).toBe("2026-12-14");
    expect(weekStart("2026-12-14")).toBe("2026-12-14");
    expect(weekDays("2026-12-28").at(-1)).toBe("2027-01-03");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
  });

  it("recusa datas que não existem", () => {
    expect(parseDate("2026-02-31")).toBeNull();
    expect(parseDate("2026-13-01")).toBeNull();
    expect(parseDate(["2026-01-01"])).toBeNull();
    expect(parseDate("2026-02-28")).toBe("2026-02-28");
    expect(dayMonth("2026-12-19")).toBe("19/12");
    expect(shortDay("2026-12-19")).toContain("19");
  });
});

const ing = (id: string, over = {}) => ({
  id,
  name: id,
  namePlural: null,
  section: "Mercearia",
  defaultUnit: "g",
  unitWeightG: null,
  densityGPerMl: null,
  ...over,
});
const catalog = new Map(
  [
    ing("ovo", { name: "Ovo", namePlural: "Ovos", section: "Ovos e laticínios", defaultUnit: "un", unitWeightG: 50 }),
    ing("arroz", { name: "Arroz" }),
    ing("tomate", { name: "Tomate", section: "Hortifrúti" }),
  ].map((i) => [i.id, i]),
);
let n = 0;
const row = (over: Partial<ShoppingRow>): ShoppingRow => ({
  id: `r${n++}`,
  ingredientId: null,
  customName: null,
  quantityG: null,
  section: null,
  checked: false,
  recipeIds: [],
  ...over,
});

describe("lista de compras", () => {
  it("arredonda para cima na unidade de compra", () => {
    const un = catalog.get("ovo")!;
    expect(buyAmount(120, un)).toBe("3");
    expect(buyAmount(101, un)).toBe("2");
    expect(buyAmount(5, un)).toBe("1");
    const g = catalog.get("arroz")!;
    expect(buyAmount(333, g)).toBe("340 g");
    expect(buyAmount(12, g)).toBe("15 g");
    expect(buyAmount(1210, g)).toBe("1,3 kg");
    expect(buyAmount(null, g)).toBe("");
    expect(buyAmount(184, ing("azeite", { defaultUnit: "ml", densityGPerMl: 0.92 }))).toBe("200 ml");
  });

  it("soma o mesmo ingrediente de receitas diferentes e ordena pelas seções do mercado", () => {
    const s = buildSections(
      [
        row({ ingredientId: "arroz", quantityG: 100, recipeIds: ["a"] }),
        row({ ingredientId: "arroz", quantityG: 150, recipeIds: ["b"] }),
        row({ ingredientId: "ovo", quantityG: 100 }),
        row({ ingredientId: "tomate", quantityG: 80 }),
        row({ ingredientId: "sumiu" }),
        row({ customName: "Papel-toalha" }),
      ],
      catalog,
      EMPTY_PREFS,
    );
    expect(s.map((x) => x.name)).toEqual(["Hortifrúti", "Ovos e laticínios", "Mercearia", "Outros"]);
    expect(s[1]!.lines[0]).toMatchObject({ name: "Ovos", amount: "2" });
    expect(s[2]!.lines[0]).toMatchObject({ amount: "250 g", recipeIds: ["a", "b"] });
  });

  it("com parte já no carrinho, mostra só o que falta", () => {
    const [s] = buildSections(
      [row({ ingredientId: "arroz", quantityG: 100, checked: true }), row({ ingredientId: "arroz", quantityG: 50 })],
      catalog,
      EMPTY_PREFS,
    );
    expect(s!.lines).toHaveLength(1);
    expect(s!.lines[0]).toMatchObject({ amount: "50 g", checked: false });
  });

  it("respeita ordem, nome e seção escolhidos pela pessoa", () => {
    const prefs = renameSection(
      { order: ["Mercearia"], names: {}, overrides: { tomate: "Feira", ovo: "Mercearia" } },
      "Mercearia",
      "Corredor 3",
    );
    const s = buildSections(
      [
        row({ ingredientId: "tomate" }),
        row({ ingredientId: "arroz" }),
        row({ ingredientId: "ovo" }),
        row({ customName: "Gelo", section: "Feira" }),
      ],
      catalog,
      prefs,
    );
    expect(s.map((x) => [x.name, x.lines.length])).toEqual([
      ["Corredor 3", 2],
      ["Feira", 2],
    ]);
    // Renomear de novo parte do nome atual.
    expect(renameSection(prefs, "Corredor 3", "Secos").names.Mercearia).toBe("Secos");
  });

  it("compartilha só o que falta", () => {
    const s = buildSections(
      [
        row({ ingredientId: "arroz", quantityG: 200 }),
        row({ ingredientId: "tomate", checked: true }),
        row({ customName: "Gelo" }),
      ],
      catalog,
      EMPTY_PREFS,
    );
    expect(shareText(s)).toBe("Lista de compras\n\n*Mercearia*\n- Arroz (200 g)\n\n*Outros*\n- Gelo");
    expect(shareText([])).toBe("");
  });

  it("nunca manda comprar o que a pessoa não pode comer", () => {
    const meta = (id: string, allergens: string[] = []) => ({ id, name: id, allergens, dietFlags: [] });
    const ctx: EngineContext = {
      ingredients: new Map([meta("leite", ["milk"]), meta("aveia"), meta("sal")].map((m) => [m.id, m])),
      substitutions: [
        {
          fromId: "leite",
          toId: "aveia",
          role: null,
          ratio: 1.2,
          ratioNote: null,
          flavorNote: null,
          extraStep: null,
          quality: 2,
        },
      ],
      has: () => false,
      userAllergens: ["milk"],
      userDiets: [],
    };
    const line = (ingredientId: string) => ({
      lineId: "l",
      ingredientId,
      importance: "essential" as const,
      role: "liquid",
    });
    expect(safePurchase(line("sal"), ctx)).toEqual({ ingredientId: "sal", ratio: 1 });
    expect(safePurchase(line("leite"), ctx)).toEqual({ ingredientId: "aveia", ratio: 1.2 });
    expect(safePurchase(line("leite"), { ...ctx, has: () => true })).toBeNull();
    expect(safePurchase(line("leite"), { ...ctx, substitutions: [] })).toBeNull();
  });
});

const dish = (id: string, score: number, ...ids: string[]): WeekRecipe => ({
  id,
  score,
  cuisine: null,
  lines: ids.map((ingredientId, i) => ({ ingredientId, role: i ? "base" : "protein", importance: "essential" })),
});

describe("plano da semana", () => {
  const dishes = [dish("a", 0.9, "frango", "salsa"), dish("b", 0.8, "ovo", "arroz"), dish("c", 0.5, "peixe", "salsa")];
  const recipes = new Map(dishes.map((d) => [d.id, d]));
  const days = weekDays("2026-12-14");
  const build = (over = {}) =>
    buildWeek({
      slots: days.map((date) => ({ date, meal: "dinner" })),
      planned: [],
      candidates: () => dishes,
      recipes,
      perishable: new Set(["salsa"]),
      rng: () => 0,
      ...over,
    });

  it("preenche tudo sem repetir em dias seguidos e distribui os pratos", () => {
    const week = build();
    expect(week).toHaveLength(7);
    week.slice(1).forEach((p, i) => expect(p.recipeId).not.toBe(week[i]!.recipeId));
    expect(new Set(week.map((p) => p.recipeId)).size).toBe(3);
  });

  it("não mexe no que já foi escolhido nem repete no mesmo dia", () => {
    const planned = [{ date: days[0]!, meal: "dinner", recipeId: "c" }];
    expect(build({ planned }).some((p) => p.date === days[0])).toBe(false);
    const sameDay = build({
      planned,
      slots: [{ date: days[0]!, meal: "lunch" }],
      candidates: () => [dishes[2]!],
    });
    expect(sameDay).toEqual([]);
  });

  it("ingrediente fresco em comum desempata", () => {
    const [pick] = build({
      planned: [{ date: days[0]!, meal: "dinner", recipeId: "a" }],
      slots: [{ date: days[3]!, meal: "dinner" }],
      candidates: () => [dish("b", 0.5, "ovo", "arroz"), dish("c", 0.5, "peixe", "salsa")],
    });
    expect(pick!.recipeId).toBe("c");
  });

  it("lista o reaproveitamento entre pratos diferentes", () => {
    const planned = [
      { date: days[3]!, meal: "dinner", recipeId: "c" },
      { date: days[1]!, meal: "dinner", recipeId: "a" },
      { date: days[2]!, meal: "dinner", recipeId: "b" },
      { date: days[5]!, meal: "dinner", recipeId: "a" },
    ];
    expect(findReuse(planned, recipes, new Set(["salsa"]))).toEqual([
      {
        ingredientId: "salsa",
        uses: [
          { date: days[1], recipeId: "a" },
          { date: days[3], recipeId: "c" },
        ],
      },
    ]);
  });
});

describe("metas", () => {
  it("escala e soma sem inventar dado que falta", () => {
    const half = scaleMacros({ kcal: 500, protein: 21, carb: null, fat: 10 }, 0.5);
    expect(half).toEqual({ kcal: 250, protein: 10.5, carb: null, fat: 5 });
    expect(sumDay([half, half])).toEqual({ kcal: 500, protein: 21, carb: 0, fat: 10 });
  });

  it("divide o que falta pelas refeições restantes", () => {
    expect(mealTarget({ kcal: 2000, protein: null }, { kcal: 800, protein: 0 }, 2)).toEqual({
      kcal: 600,
      protein: null,
    });
    expect(mealTarget({ kcal: 2000, protein: null }, { kcal: 2500, protein: 0 }, 0)?.kcal).toBe(0);
    expect(mealTarget({ kcal: null, protein: null }, { kcal: 0, protein: 0 }, 3)).toBeNull();
  });

  it("encaixe: neutro sem meta, melhor perto do alvo", () => {
    expect(goalFit({ kcal: 600, protein: 30 }, null)).toBe(0.5);
    expect(goalFit({ kcal: 600, protein: 60 }, { kcal: 600, protein: 30 })).toBe(1);
    expect(goalFit({ kcal: 1500, protein: 0 }, { kcal: 600, protein: 0 })).toBe(0.5);
  });

  it("conta as refeições que ainda faltam no dia", () => {
    const meals = [
      { code: "lunch" as const, time: "12:00" },
      { code: "dinner" as const, time: "20:00" },
    ];
    expect(mealsLeft(meals, { hours: 12, minutes: 40 })).toBe(2);
    expect(mealsLeft(meals, { hours: 13, minutes: 0 })).toBe(1);
    expect(mealsLeft(meals, { hours: 23, minutes: 0 })).toBe(0);
  });
});

describe("fila de marcações", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it("sem sinal guarda só o último estado e separa as contas", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    queueChecks("ana", ["1", "2"], true);
    queueChecks("ana", ["1"], false);
    expect(await flushChecks("ana")).toBe(false);
    expect(readChecks("ana")).toEqual({ 1: false, 2: true });
    expect(readChecks("bia")).toEqual({});
  });

  it("marcar durante o envio não se perde", async () => {
    let calls = 0;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        if (calls++ === 0) queueChecks("ana", ["1"], false);
        return new Response("{}");
      }),
    );
    queueChecks("ana", ["1"], true);
    expect(await flushChecks("ana")).toBe(true);
    expect(calls).toBe(2);
    expect(readChecks("ana")).toEqual({});
  });

  it("erro do servidor mantém a fila; pedido inválido é descartado", async () => {
    queueChecks("ana", ["1"], true);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    expect(await flushChecks("ana")).toBe(false);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 400 })));
    expect(await flushChecks("ana")).toBe(true);
    localStorage.setItem("decideyou:checks", "quebrado");
    expect(readChecks("ana")).toEqual({});
  });
});
