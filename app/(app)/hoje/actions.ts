"use server";

import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { db, schema } from "@/lib/db/client";
import { decideFor, kitchenFor, SHORTCUTS } from "@/lib/kitchen/suggest";
import { MEALS } from "@/lib/preferences/options";

const input = z.object({
  meal: z.enum(MEALS.map((m) => m.code) as [string, ...string[]]).nullable(),
  shortcut: z.enum(SHORTCUTS.map((s) => s.code) as [string, ...string[]]).nullable(),
});

export type DecideResult = { ok: true; slug: string; title: string } | { ok: false; error: string };

/** "Decide pra mim": sorteia ponderado entre as melhores e registra a escolha para o gosto aprendido. */
export async function decideAction(raw: unknown): Promise<DecideResult> {
  const user = await requireUser();
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Pedido inválido." };
  const { meal, shortcut } = parsed.data;
  const kitchen = await kitchenFor(user.id, new Date());
  const pick = decideFor(kitchen, meal, shortcut);
  if (!pick) return { ok: false, error: "Nenhuma receita combina com esse filtro agora. Tente outro atalho." };
  await db()
    .insert(schema.recommendationFeedback)
    .values({ userId: user.id, recipeId: pick.id, action: "accepted", context: { meal, shortcut, via: "decide" } });
  return { ok: true, slug: pick.slug, title: pick.title };
}
