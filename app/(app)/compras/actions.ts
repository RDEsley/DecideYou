"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { renameSection } from "@/lib/engine/compras";
import { canUseRecipe } from "@/lib/kitchen/history";
import {
  addManualItem,
  addRecipeItems,
  getShoppingPrefs,
  removeItems,
  renameManualSection,
  saveShoppingPrefs,
  setItemSection,
  storeBought,
} from "@/lib/planning/shopping";
import { sectionName, servings } from "@/lib/validators/planning";

type Result = { ok: true; count?: number } | { ok: false; error: string };
const INVALID: Result = { ok: false, error: "Pedido inválido." };
const ids = z.array(z.uuid()).min(1).max(200);

export async function addItemAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const text = z.string().trim().min(1).max(80).safeParse(raw);
  if (!text.success) return { ok: false, error: "Escreva o nome do item (até 80 letras)." };
  if (!(await addManualItem(user.id, text.data)))
    return { ok: false, error: "Sua lista está cheia. Tire o que já comprou para adicionar mais." };
  refresh();
  return { ok: true };
}

const recipeItems = z.object({
  recipeId: z.uuid(),
  servings,
  lines: z
    .array(z.object({ lineId: z.uuid(), toId: z.uuid().nullable() }))
    .min(1)
    .max(60),
});

export async function addRecipeItemsAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const parsed = recipeItems.safeParse(raw);
  if (!parsed.success || !(await canUseRecipe(parsed.data.recipeId, user.role === "admin"))) return INVALID;
  return { ok: true, count: await addRecipeItems(user.id, parsed.data) };
}

export async function removeItemsAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const parsed = ids.safeParse(raw);
  if (!parsed.success) return INVALID;
  await removeItems(user.id, parsed.data);
  refresh();
  return { ok: true };
}

export async function storeBoughtAction(): Promise<Result> {
  const user = await requireUser();
  const count = await storeBought(user.id);
  refresh();
  return { ok: true, count };
}

const move = z.object({ ids, ingredientId: z.uuid().nullable(), section: sectionName });

/** Muda a seção de um item e lembra para as próximas listas. */
export async function moveItemAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const parsed = move.safeParse(raw);
  if (!parsed.success) return INVALID;
  const { ingredientId, section } = parsed.data;
  if (ingredientId) {
    const prefs = await getShoppingPrefs(user.id);
    await saveShoppingPrefs(user.id, { ...prefs, overrides: { ...prefs.overrides, [ingredientId]: section } });
  } else await setItemSection(user.id, parsed.data.ids, section);
  refresh();
  return { ok: true };
}

export async function renameSectionAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const parsed = z.object({ from: sectionName, to: sectionName }).safeParse(raw);
  if (!parsed.success) return { ok: false, error: "O nome da seção precisa ter de 1 a 40 letras." };
  const { from, to } = parsed.data;
  await saveShoppingPrefs(user.id, renameSection(await getShoppingPrefs(user.id), from, to));
  await renameManualSection(user.id, from, to);
  refresh();
  return { ok: true };
}

export async function orderSectionsAction(raw: unknown): Promise<Result> {
  const user = await requireUser();
  const parsed = z.array(sectionName).max(60).safeParse(raw);
  if (!parsed.success) return INVALID;
  const prefs = await getShoppingPrefs(user.id);
  // Seções que não estão na lista de hoje mantêm o lugar depois das visíveis.
  await saveShoppingPrefs(user.id, { ...prefs, order: [...new Set([...parsed.data, ...prefs.order])] });
  refresh();
  return { ok: true };
}
