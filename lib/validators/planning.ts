import { z } from "zod";
import { parseDate } from "@/lib/engine/datas";
import { MAX_SERVINGS, MIN_SERVINGS } from "@/lib/engine/porcoes";
import { MEALS, type MealCode } from "@/lib/preferences/options";

export const mealCode = z.enum(MEALS.map((m) => m.code) as [MealCode, ...MealCode[]]);
export const day = z.string().refine((v) => parseDate(v) !== null, "Data inválida");
export const servings = z.number().int().min(MIN_SERVINGS).max(MAX_SERVINGS);
export const sectionName = z.string().trim().min(1).max(40);

export const checkSchema = z.object({
  /** Dono da fila: nunca aplica na lista de outra conta. */
  userId: z.uuid(),
  changes: z.record(z.uuid(), z.boolean()).refine((c) => Object.keys(c).length <= 500),
});
