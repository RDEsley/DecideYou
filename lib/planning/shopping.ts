import "server-only";
import { and, eq, inArray } from "drizzle-orm";
import { loadEngineCatalog } from "@/lib/catalog/engine-data";
import { db, schema } from "@/lib/db/client";
import { buildSections, EMPTY_PREFS, type ShoppingPrefs, type ShoppingSection } from "@/lib/engine/compras";
import { addDays } from "@/lib/engine/datas";
import { candidatesFor, safePurchase } from "@/lib/engine/faltas";
import { factorFor } from "@/lib/engine/porcoes";
import { kitchenFor } from "@/lib/kitchen/suggest";

const s = schema;

export async function getShoppingPrefs(userId: string): Promise<ShoppingPrefs> {
  const [row] = await db().select().from(s.shoppingPrefs).where(eq(s.shoppingPrefs.userId, userId));
  return row ? { order: row.sectionOrder, names: row.sectionNames, overrides: row.overrides } : EMPTY_PREFS;
}

export async function saveShoppingPrefs(userId: string, p: ShoppingPrefs): Promise<void> {
  const values = { sectionOrder: [...p.order], sectionNames: { ...p.names }, overrides: { ...p.overrides } };
  await db()
    .insert(s.shoppingPrefs)
    .values({ userId, ...values })
    .onConflictDoUpdate({ target: s.shoppingPrefs.userId, set: values });
}

export async function getShoppingList(
  userId: string,
): Promise<{ sections: ShoppingSection[]; titles: Record<string, string> }> {
  const [rows, prefs, catalog] = await Promise.all([
    db().select().from(s.shoppingItem).where(eq(s.shoppingItem.userId, userId)),
    getShoppingPrefs(userId),
    loadEngineCatalog(),
  ]);
  const ingredients = new Map(catalog.ingredients.map((i) => [i.id, { ...i, section: i.marketSection }]));
  return {
    sections: buildSections(rows, ingredients, prefs),
    titles: Object.fromEntries(catalog.recipes.map((r) => [r.id, r.title])),
  };
}

/** Faltantes de uma receita. Repetir o toque atualiza a quantidade em vez de somar de novo. */
export async function addRecipeItems(
  userId: string,
  input: { recipeId: string; servings: number; lines: { lineId: string; toId: string | null }[] },
): Promise<number> {
  const d = db();
  const [[recipe], lines, { ctx }] = await Promise.all([
    d.select({ base: s.recipe.baseServings }).from(s.recipe).where(eq(s.recipe.id, input.recipeId)),
    d.select().from(s.recipeIngredient).where(eq(s.recipeIngredient.recipeId, input.recipeId)),
    kitchenFor(userId, new Date()),
  ]);
  if (!recipe) return 0;
  const factor = factorFor(input.servings, recipe.base);
  const totals = new Map<string, number | null>();
  for (const wanted of input.lines) {
    const line = lines.find((l) => l.id === wanted.lineId);
    if (!line) continue;
    const asked = { lineId: line.id, ingredientId: line.ingredientId, importance: line.importance, role: line.role };
    const sub = wanted.toId ? candidatesFor(asked, ctx).valid.find((x) => x.toId === wanted.toId) : undefined;
    const buy = sub ? { ingredientId: sub.toId, ratio: sub.ratio } : safePurchase(asked, ctx);
    if (!buy) continue;
    const grams = line.quantityG == null ? null : line.quantityG * (line.scales ? factor : 1) * buy.ratio;
    addTo(totals, buy.ingredientId, grams);
  }
  if (!totals.size) return 0;
  await d.transaction(async (tx) => {
    const mine = and(eq(s.shoppingItem.userId, userId), eq(s.shoppingItem.origin, `recipe:${input.recipeId}`));
    await tx.delete(s.shoppingItem).where(and(mine, eq(s.shoppingItem.checked, false)));
    await tx.insert(s.shoppingItem).values(
      [...totals].map(([ingredientId, quantityG]) => ({
        userId,
        ingredientId,
        quantityG,
        origin: `recipe:${input.recipeId}`,
        recipeIds: [input.recipeId],
      })),
    );
  });
  return totals.size;
}

function addTo(totals: Map<string, number | null>, id: string, grams: number | null) {
  const had = totals.get(id);
  totals.set(id, grams == null && had == null ? null : (had ?? 0) + (grams ?? 0));
}

/**
 * Compras da semana: soma o que falta para os pratos planejados de hoje em diante.
 * Refaz só o que ela mesma criou e ainda não foi comprado.
 */
export async function generateFromPlan(userId: string, start: string, today: string): Promise<number> {
  const d = db();
  const [entries, { recipes: published, ctx }] = await Promise.all([
    d
      .select()
      .from(s.mealPlanEntry)
      .where(and(eq(s.mealPlanEntry.userId, userId), eq(s.mealPlanEntry.status, "planned"))),
    kitchenFor(userId, new Date()),
  ]);
  const end = addDays(start, 6);
  // Sobra não entra: a quantidade dela já está nas porções do prato de origem.
  const cooking = entries.filter((e) => !e.leftoverOf && e.date >= start && e.date <= end && e.date >= today);
  const recipes = new Map(published.map((r) => [r.id, r]));

  const totals = new Map<string, number | null>();
  const sources = new Map<string, Set<string>>();
  for (const e of cooking) {
    const recipe = recipes.get(e.recipeId);
    if (!recipe) continue;
    const factor = factorFor(e.servings, recipe.baseServings);
    for (const line of recipe.lines) {
      if (line.importance === "optional") continue;
      const buy = safePurchase(line, ctx);
      if (!buy || ctx.has(buy.ingredientId)) continue;
      const grams = line.quantityG == null ? null : line.quantityG * (line.scales ? factor : 1) * buy.ratio;
      addTo(totals, buy.ingredientId, grams);
      sources.set(buy.ingredientId, (sources.get(buy.ingredientId) ?? new Set()).add(e.recipeId));
    }
  }

  const origin = `plan:${start}`;
  return d.transaction(async (tx) => {
    const mine = and(eq(s.shoppingItem.userId, userId), eq(s.shoppingItem.origin, origin));
    await tx.delete(s.shoppingItem).where(and(mine, eq(s.shoppingItem.checked, false)));
    // O que já está no carrinho desconta do que falta.
    for (const bought of await tx.select().from(s.shoppingItem).where(mine)) {
      if (!bought.ingredientId || !totals.has(bought.ingredientId)) continue;
      const left = (totals.get(bought.ingredientId) ?? 0) - (bought.quantityG ?? 0);
      if (left > 1) totals.set(bought.ingredientId, left);
      else totals.delete(bought.ingredientId);
    }
    if (totals.size)
      await tx.insert(s.shoppingItem).values(
        [...totals].map(([ingredientId, quantityG]) => ({
          userId,
          ingredientId,
          quantityG,
          origin,
          recipeIds: [...(sources.get(ingredientId) ?? [])],
        })),
      );
    return totals.size;
  });
}

/** Nenhuma lista de mercado chega perto disso: é um teto contra abuso. */
const MAX_ITEMS = 300;

/** Item escrito à mão; se for um ingrediente do catálogo, entra como ele (seção e despensa certas). */
export async function addManualItem(userId: string, text: string): Promise<boolean> {
  if ((await db().$count(s.shoppingItem, eq(s.shoppingItem.userId, userId))) >= MAX_ITEMS) return false;
  const fold = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  const { ingredients } = await loadEngineCatalog();
  const wanted = fold(text);
  const hit = ingredients.find((i) => fold(i.name) === wanted || (i.namePlural && fold(i.namePlural) === wanted));
  await db()
    .insert(s.shoppingItem)
    .values({ userId, origin: "manual", ingredientId: hit?.id ?? null, customName: hit ? null : text });
  return true;
}

const own = (userId: string, ids: string[]) => and(eq(s.shoppingItem.userId, userId), inArray(s.shoppingItem.id, ids));

export async function setChecked(userId: string, ids: string[], checked: boolean): Promise<void> {
  await db().update(s.shoppingItem).set({ checked }).where(own(userId, ids));
}

export async function removeItems(userId: string, ids: string[]): Promise<void> {
  await db().delete(s.shoppingItem).where(own(userId, ids));
}

/** Seção de um item escrito à mão (ingrediente do catálogo usa as preferências). */
export async function setItemSection(userId: string, ids: string[], section: string): Promise<void> {
  await db().update(s.shoppingItem).set({ section }).where(own(userId, ids));
}

export async function renameManualSection(userId: string, from: string, to: string): Promise<void> {
  await db()
    .update(s.shoppingItem)
    .set({ section: to })
    .where(and(eq(s.shoppingItem.userId, userId), eq(s.shoppingItem.section, from)));
}

/** Guarda os comprados na despensa e limpa da lista. */
export async function storeBought(userId: string): Promise<number> {
  return db().transaction(async (tx) => {
    const bought = await tx
      .delete(s.shoppingItem)
      .where(and(eq(s.shoppingItem.userId, userId), eq(s.shoppingItem.checked, true)))
      .returning({ ingredientId: s.shoppingItem.ingredientId });
    const ids = [...new Set(bought.map((b) => b.ingredientId).filter((id) => id !== null))];
    const fresh = { hasIt: true, expiresOn: null };
    if (ids.length)
      await tx
        .insert(s.pantryItem)
        .values(ids.map((ingredientId) => ({ userId, ingredientId, alwaysHave: false, ...fresh })))
        .onConflictDoUpdate({ target: [s.pantryItem.userId, s.pantryItem.ingredientId], set: fresh });
    return ids.length;
  });
}
