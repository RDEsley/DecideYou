"use server";

import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { deletePantryItem, upsertPantryItem } from "@/lib/kitchen/pantry";

const input = z.object({
  ingredientId: z.uuid(),
  hasIt: z.boolean(),
  alwaysHave: z.boolean(),
  expiresOn: z.iso.date().nullable(),
  /** Volta ao padrão do catálogo (básico da casa = tenho). */
  reset: z.boolean().optional(),
});

export type PantryResult = { ok: true } | { ok: false; error: string };

export async function savePantryItemAction(raw: unknown): Promise<PantryResult> {
  const user = await requireUser();
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Pedido inválido." };
  const { ingredientId, reset, ...patch } = parsed.data;
  try {
    if (reset) await deletePantryItem(user.id, ingredientId);
    else await upsertPantryItem(user.id, ingredientId, { ...patch, expiresOn: patch.hasIt ? patch.expiresOn : null });
    return { ok: true };
  } catch {
    return { ok: false, error: "Não consegui salvar agora. Tente de novo." };
  }
}
