"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { addFreeMeal, addRecipeMeal, removeMeal } from "@/lib/planning/diary";
import { day, mealCode } from "@/lib/validators/planning";

type Result = { ok: true } | { ok: false; error: string };

const recipeMeal = z.object({
  date: day,
  meal: mealCode,
  recipeId: z.uuid(),
  portions: z.number().min(0.25).max(10),
});
const freeMeal = z.object({
  date: day,
  meal: mealCode,
  title: z.string().trim().min(1).max(80),
  kcal: z.number().min(0).max(5000).nullable(),
  protein: z.number().min(0).max(400).nullable(),
});

export async function addMealAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const recipe = recipeMeal.safeParse(raw);
  if (recipe.success) {
    if (!(await addRecipeMeal(user.id, recipe.data))) return { ok: false, error: "Essa receita não está publicada." };
  } else {
    const free = freeMeal.safeParse(raw);
    if (!free.success) return { ok: false, error: "Confira o nome e os números." };
    await addFreeMeal(user.id, free.data);
  }
  refresh();
  return { ok: true };
}

export async function removeMealAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const id = z.uuid().safeParse(raw);
  if (!id.success) return { ok: false, error: "Pedido inválido." };
  await removeMeal(user.id, id.data);
  refresh();
  return { ok: true };
}
