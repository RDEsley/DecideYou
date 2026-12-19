"use server";

import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { REASONS } from "@/lib/engine/gosto";
import { canUseRecipe, recordFeedback, setFavorite } from "@/lib/kitchen/history";

const reason = z.enum(REASONS.map((r) => r.code) as [(typeof REASONS)[number]["code"]]);
const swipe = z.object({ recipeId: z.uuid(), action: z.enum(["accepted", "skipped"]), reason: reason.nullable() });
const favorite = z.object({ recipeId: z.uuid(), on: z.boolean() });

export async function swipeAction(raw: unknown): Promise<{ ok: boolean }> {
  const user = await requireUser();
  const parsed = swipe.safeParse(raw);
  if (!parsed.success || !(await canUseRecipe(parsed.data.recipeId, user.role === "admin"))) return { ok: false };
  await recordFeedback(user.id, { ...parsed.data, context: { via: "swipe" } });
  return { ok: true };
}

export async function favoriteAction(raw: unknown): Promise<{ ok: boolean }> {
  const user = await requireUser();
  const parsed = favorite.safeParse(raw);
  if (!parsed.success || !(await canUseRecipe(parsed.data.recipeId, user.role === "admin"))) return { ok: false };
  await setFavorite(user.id, parsed.data.recipeId, parsed.data.on);
  return { ok: true };
}
