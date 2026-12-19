import { describe, expect, it } from "vitest";
import {
  recentlyCookedFor,
  reorderDeck,
  skippedLately,
  tasteFor,
  type DeckCard,
  type TasteSignals,
} from "@/lib/engine/gosto";

const now = new Date("2026-12-19T12:00:00Z");
const ago = (days: number) => new Date(now.getTime() - days * 86_400_000);
const signals = (patch: Partial<TasteSignals> = {}): TasteSignals => ({
  cooked: [],
  favorites: new Set(),
  feedback: [],
  ...patch,
});
const recipes = [
  { id: "a", cuisine: "italiana" },
  { id: "b", cuisine: "italiana" },
  { id: "c", cuisine: null },
];

describe("tasteFor", () => {
  it("sem sinal não opina", () => {
    expect(tasteFor(recipes, signals(), now).size).toBe(0);
  });

  it("nota alta sobe, nota baixa desce, e respinga na mesma cozinha", () => {
    const cooked = (rating: number, wouldRepeat: boolean | null = null) =>
      tasteFor(recipes, signals({ cooked: [{ recipeId: "a", cookedAt: ago(1), rating, wouldRepeat }] }), now);
    expect(cooked(5).get("a")!).toBeGreaterThan(0.5);
    expect(cooked(5).get("b")!).toBeGreaterThan(0.5);
    expect(cooked(5).get("b")!).toBeLessThan(cooked(5).get("a")!);
    expect(cooked(1).get("a")!).toBeLessThan(0.5);
    expect(cooked(3, true).get("a")!).toBeGreaterThan(cooked(3, false).get("a")!);
    expect(cooked(5).has("c")).toBe(false);
  });

  it("recusa perde metade da força em 14 dias", () => {
    const at = (days: number) =>
      0.5 -
      tasteFor(
        [{ id: "c", cuisine: null }],
        signals({ feedback: [{ recipeId: "c", action: "skipped", createdAt: ago(days) }] }),
        now,
      ).get("c")!;
    expect(at(0)).toBeGreaterThan(0);
    expect(at(14)).toBeCloseTo(at(0) / 2);
  });

  it("aceite e favorito sobem, e a nota nunca sai de 0 a 1", () => {
    const list = (action: "accepted" | "skipped" | "favorited", n: number) =>
      Array.from({ length: n }, () => ({ recipeId: "c", action, createdAt: now }));
    const taste = (patch: Partial<TasteSignals>) => tasteFor(recipes, signals(patch), now).get("c");
    expect(taste({ feedback: list("accepted", 1) })!).toBeGreaterThan(0.5);
    expect(taste({ favorites: new Set(["c"]) })!).toBeGreaterThan(0.5);
    expect(taste({ feedback: list("accepted", 50) })).toBe(1);
    expect(taste({ feedback: list("skipped", 50) })).toBe(0);
    expect(taste({ feedback: list("favorited", 3) })).toBeUndefined();
  });
});

describe("novidade e recusas do dia", () => {
  it("conta 7 dias, menos favoritas", () => {
    const cooked = [
      { recipeId: "a", cookedAt: ago(2), rating: null, wouldRepeat: null },
      { recipeId: "b", cookedAt: ago(8), rating: null, wouldRepeat: null },
      { recipeId: "c", cookedAt: ago(2), rating: null, wouldRepeat: null },
    ];
    expect([...recentlyCookedFor(signals({ cooked, favorites: new Set(["c"]) }), now)]).toEqual(["a"]);
  });

  it("'hoje não' vale 12 horas", () => {
    const feedback = [
      { recipeId: "a", action: "skipped" as const, createdAt: ago(0.2) },
      { recipeId: "b", action: "skipped" as const, createdAt: ago(0.8) },
      { recipeId: "c", action: "accepted" as const, createdAt: ago(0.1) },
    ];
    expect([...skippedLately(signals({ feedback }), now)]).toEqual(["a"]);
  });
});

describe("reorderDeck", () => {
  const card = (id: string, totalMinutes: number, cuisine: string | null, badge: DeckCard["badge"]): DeckCard => ({
    id,
    totalMinutes,
    cuisine,
    badge,
  });
  const rest = [
    card("lenta", 60, "italiana", { kind: "missing", count: 1 }),
    card("rapida", 10, "italiana", { kind: "missing", count: 4 }),
    card("media", 30, "brasileira", { kind: "swaps", count: 1 }),
    card("pronta", 40, null, { kind: "all" }),
  ];
  const ids = (list: DeckCard[]) => list.map((c) => c.id);

  it("ajusta pela razão sem perder cartas", () => {
    expect(ids(reorderDeck(rest, "too_long", []))).toEqual(["rapida", "media", "pronta", "lenta"]);
    expect(ids(reorderDeck(rest, "no_ingredients", []))).toEqual(["pronta", "media", "lenta", "rapida"]);
    expect(ids(reorderDeck(rest, "not_in_mood", [rest[0]!]))).toEqual(["media", "pronta", "lenta", "rapida"]);
  });
});
