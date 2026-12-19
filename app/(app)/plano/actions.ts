"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { dateIn, TIMEZONE, weekStart } from "@/lib/engine/datas";
import { canUseRecipe } from "@/lib/kitchen/history";
import {
  addEntry,
  decideEntry,
  fillWeek,
  moveEntry,
  planLeftover,
  removeEntry,
  updateEntry,
  type PlanResult,
} from "@/lib/planning/plan";
import { generateFromPlan } from "@/lib/planning/shopping";
import { day, mealCode, servings } from "@/lib/validators/planning";

const id = z.uuid();
/** Tudo que a tela do plano faz, num formato só e validado. */
const command = z.discriminatedUnion("type", [
  z.object({ type: z.literal("add"), date: day, meal: mealCode, recipeId: id, servings: servings.optional() }),
  z.object({ type: z.literal("decide"), date: day, meal: mealCode }),
  z.object({ type: z.literal("update"), id, servings: servings.optional(), recipeId: id.optional() }),
  z.object({ type: z.literal("status"), id, status: z.enum(["planned", "skipped"]) }),
  z.object({ type: z.literal("move"), id, date: day, meal: mealCode }),
  z.object({ type: z.literal("leftover"), id }),
  z.object({ type: z.literal("remove"), id }),
]);
export type PlanCommand = z.infer<typeof command>;

export async function planAction(raw: PlanCommand): Promise<PlanResult> {
  const user = await requireUser();
  const parsed = command.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Pedido inválido." };
  const c = parsed.data;
  if ("recipeId" in c && c.recipeId && !(await canUseRecipe(c.recipeId, false)))
    return { ok: false, error: "Essa receita não está publicada." };
  const result = await execute(user.id, c);
  if (result.ok) refresh();
  return result;
}

function execute(userId: string, c: PlanCommand): Promise<PlanResult> {
  switch (c.type) {
    case "add":
      return addEntry(userId, c);
    case "decide":
      return decideEntry(userId, c.date, c.meal, weekStart(c.date), new Date());
    case "update":
      return updateEntry(userId, c.id, {
        ...(c.servings ? { servings: c.servings } : {}),
        ...(c.recipeId ? { recipeId: c.recipeId } : {}),
      });
    case "status":
      return updateEntry(userId, c.id, { status: c.status });
    case "move":
      return moveEntry(userId, c.id, c.date, c.meal);
    case "leftover":
      return planLeftover(userId, c.id);
    case "remove":
      return removeEntry(userId, c.id);
  }
}

type CountResult = { ok: true; count: number } | { ok: false; error: string };

export async function fillWeekAction(raw: unknown): Promise<CountResult> {
  const user = await requireUser();
  const start = day.safeParse(raw);
  if (!start.success) return { ok: false, error: "Pedido inválido." };
  const now = new Date();
  const count = await fillWeek(user.id, weekStart(start.data), dateIn(TIMEZONE, now), now);
  refresh();
  return { ok: true, count };
}

export async function shopWeekAction(raw: unknown): Promise<CountResult> {
  const user = await requireUser();
  const start = day.safeParse(raw);
  if (!start.success) return { ok: false, error: "Pedido inválido." };
  return {
    ok: true,
    count: await generateFromPlan(user.id, weekStart(start.data), dateIn(TIMEZONE, new Date())),
  };
}
