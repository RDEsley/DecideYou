import { z } from "zod";
import { MAX_SERVINGS, MIN_SERVINGS } from "@/lib/engine/porcoes";

/** "Cozinhei": enviado pelo modo cozinha, na hora ou pela fila offline. */
export const cookReportSchema = z.object({
  id: z.uuid(),
  /** Dono do registro: a fila nunca pode cair na conta de outra pessoa no mesmo aparelho. */
  userId: z.uuid(),
  recipeId: z.uuid(),
  cookedAt: z.iso.datetime(),
  servings: z.number().int().min(MIN_SERVINGS).max(MAX_SERVINGS),
  rating: z.number().int().min(1).max(5).nullable(),
  wouldRepeat: z.boolean().nullable(),
  notes: z.string().trim().max(500),
  substitutions: z.array(z.object({ from: z.string().max(80), to: z.string().max(80) })).max(40),
  usedUp: z.array(z.uuid()).max(60),
});
export type CookReport = z.infer<typeof cookReportSchema>;
