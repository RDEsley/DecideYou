import { z } from "zod";
import { ALLERGENS, COOKING_LEVELS, DIETS, EQUIPMENT, MEALS, THEMES, codes } from "@/lib/preferences/options";

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use o formato HH:MM");
const optionalTarget = (min: number, max: number, what: string) =>
  z
    .number({ message: `${what} precisa ser um número` })
    .int(`${what} precisa ser um número inteiro`)
    .min(min, `${what}: mínimo ${min}`)
    .max(max, `${what}: máximo ${max}`)
    .nullable();

/** Tudo que o onboarding e o perfil gravam. Mesmo formato nos dois fluxos. */
export const preferencesSchema = z
  .object({
    displayName: z.string().trim().max(40, "Use até 40 caracteres").nullable(),
    cookingLevel: z.enum(codes(COOKING_LEVELS)),
    meals: z
      .array(z.object({ code: z.enum(codes(MEALS)), time: time.nullable() }))
      .max(MEALS.length)
      .refine((list) => new Set(list.map((m) => m.code)).size === list.length, "Refeição repetida"),
    dietTags: z.array(z.enum(codes(DIETS))).max(DIETS.length),
    kcalTarget: optionalTarget(800, 6000, "Calorias"),
    proteinTargetG: optionalTarget(10, 400, "Proteína"),
    equipment: z.array(z.enum(codes(EQUIPMENT))).max(EQUIPMENT.length),
    theme: z.enum(codes(THEMES)),
    /** Dado sensível (saúde): só é gravado com consentimento específico. */
    allergens: z.array(z.enum(codes(ALLERGENS))).max(ALLERGENS.length),
    healthConsent: z.boolean(),
  })
  .refine((p) => p.allergens.length === 0 || p.healthConsent, {
    path: ["healthConsent"],
    message: "Para guardar alergias, precisamos do seu consentimento.",
  });

export type PreferencesInput = z.infer<typeof preferencesSchema>;

export const DEFAULT_PREFERENCES: PreferencesInput = {
  displayName: null,
  cookingLevel: "beginner",
  meals: [
    { code: "breakfast", time: "07:30" },
    { code: "lunch", time: "12:30" },
    { code: "dinner", time: "19:30" },
  ],
  dietTags: [],
  kcalTarget: null,
  proteinTargetG: null,
  equipment: ["stove", "microwave"],
  theme: "system",
  allergens: [],
  healthConsent: false,
};
