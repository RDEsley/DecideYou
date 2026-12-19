import { describe, expect, it } from "vitest";
import { densityForLevel } from "@/lib/preferences/options";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { DEFAULT_PREFERENCES, preferencesSchema } from "@/lib/validators/preferences";

describe("preferencesSchema", () => {
  it("aceita os padrões", () => {
    expect(preferencesSchema.safeParse(DEFAULT_PREFERENCES).success).toBe(true);
  });

  it("recusa alergias sem consentimento (LGPD art. 11)", () => {
    const r = preferencesSchema.safeParse({ ...DEFAULT_PREFERENCES, allergens: ["peanut"], healthConsent: false });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0]?.path).toEqual(["healthConsent"]);
  });

  it("aceita alergias com consentimento", () => {
    const r = preferencesSchema.safeParse({ ...DEFAULT_PREFERENCES, allergens: ["peanut"], healthConsent: true });
    expect(r.success).toBe(true);
  });

  it("recusa códigos desconhecidos, horários inválidos e refeição repetida", () => {
    expect(preferencesSchema.safeParse({ ...DEFAULT_PREFERENCES, equipment: ["forno-a-lenha"] }).success).toBe(false);
    expect(
      preferencesSchema.safeParse({ ...DEFAULT_PREFERENCES, meals: [{ code: "lunch", time: "25:00" }] }).success,
    ).toBe(false);
    expect(
      preferencesSchema.safeParse({
        ...DEFAULT_PREFERENCES,
        meals: [
          { code: "lunch", time: "12:00" },
          { code: "lunch", time: "13:00" },
        ],
      }).success,
    ).toBe(false);
  });

  it("limita metas a faixas plausíveis", () => {
    expect(preferencesSchema.safeParse({ ...DEFAULT_PREFERENCES, kcalTarget: 100 }).success).toBe(false);
    expect(preferencesSchema.safeParse({ ...DEFAULT_PREFERENCES, proteinTargetG: 120 }).success).toBe(true);
  });
});

describe("densityForLevel", () => {
  it("só quem cozinha bem recebe o modo direto", () => {
    expect(densityForLevel("beginner")).toBe("beginner");
    expect(densityForLevel("intermediate")).toBe("beginner");
    expect(densityForLevel("advanced")).toBe("expert");
  });
});

describe("nextMeal", () => {
  const meals = [
    { code: "dinner", time: "19:30" },
    { code: "breakfast", time: "07:30" },
    { code: "lunch", time: null },
  ] as const;

  it("escolhe a próxima pelo horário, com tolerância de 45 min", () => {
    expect(nextMeal(meals, { hours: 6, minutes: 0 })).toBe("breakfast");
    expect(nextMeal(meals, { hours: 8, minutes: 10 })).toBe("breakfast");
    expect(nextMeal(meals, { hours: 8, minutes: 20 })).toBe("lunch");
    expect(nextMeal(meals, { hours: 15, minutes: 0 })).toBe("dinner");
  });

  it("depois da última volta para a primeira; sem refeições, null", () => {
    expect(nextMeal(meals, { hours: 23, minutes: 0 })).toBe("breakfast");
    expect(nextMeal([], { hours: 12, minutes: 0 })).toBeNull();
  });
});

describe("clockIn", () => {
  it("converte para o fuso de São Paulo", () => {
    expect(clockIn("America/Sao_Paulo", new Date("2026-12-18T15:05:00Z"))).toEqual({ hours: 12, minutes: 5 });
  });
});
