"use server";

import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { deletePantryItem, upsertPantryItems } from "@/lib/kitchen/pantry";

const item = z.object({
  ingredientId: z.uuid(),
  hasIt: z.boolean(),
  alwaysHave: z.boolean(),
  expiresOn: z.iso.date().nullable(),
});
/** reset: volta ao padrão do catálogo (básico da casa = tenho). */
const input = item.extend({ reset: z.boolean().optional() });

export type PantryResult = { ok: true } | { ok: false; error: string };

const FAILED = { ok: false, error: "Não consegui salvar agora. Tente de novo." } as const;
const clean = (i: z.infer<typeof item>) => ({ ...i, expiresOn: i.hasIt ? i.expiresOn : null });

export async function savePantryItemAction(raw: unknown): Promise<PantryResult> {
  const user = await requireUser();
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Pedido inválido." };
  const { reset, ...patch } = parsed.data;
  try {
    if (reset) await deletePantryItem(user.id, patch.ingredientId);
    else await upsertPantryItems(user.id, [clean(patch)]);
    return { ok: true };
  } catch {
    return FAILED;
  }
}

/** Marcar, limpar ou desfazer vários de uma vez. */
export async function savePantryItemsAction(raw: unknown): Promise<PantryResult> {
  const user = await requireUser();
  const parsed = z.array(item).min(1).max(500).safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Pedido inválido." };
  // Um id repetido faria o banco recusar o lote inteiro.
  const unique = [...new Map(parsed.data.map((i) => [i.ingredientId, clean(i)])).values()];
  try {
    await upsertPantryItems(user.id, unique);
    return { ok: true };
  } catch {
    return FAILED;
  }
}
