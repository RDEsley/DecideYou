"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { removeCook } from "@/lib/kitchen/history";

export async function removeCookAction(raw: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
  const user = await requireUser();
  const id = z.uuid().safeParse(raw);
  if (!id.success) return { ok: false, error: "Pedido inválido." };
  await removeCook(user.id, id.data);
  refresh();
  return { ok: true };
}
