import "server-only";
import { and, asc, eq } from "drizzle-orm";
import { loadEngineCatalog } from "@/lib/catalog/engine-data";
import { db, schema } from "@/lib/db/client";
import { scaleMacros } from "@/lib/engine/metas";

const t = schema.mealLog;

export async function getDiary(userId: string, date: string) {
  return db()
    .select({
      id: t.id,
      meal: t.mealType,
      title: t.title,
      portions: t.portions,
      kcal: t.kcal,
      protein: t.protein,
      carb: t.carb,
      fat: t.fat,
    })
    .from(t)
    .where(and(eq(t.userId, userId), eq(t.date, date)))
    .orderBy(asc(t.createdAt));
}

/** Macros e nome são copiados para o registro: mudar a receita depois não reescreve o passado. */
export async function recipeMeal(recipeId: string, portions: number) {
  const recipe = (await loadEngineCatalog()).recipes.find((r) => r.id === recipeId);
  return recipe ? { recipeId, title: recipe.title, portions, ...scaleMacros(recipe.nutrition, portions) } : null;
}

export async function addRecipeMeal(
  userId: string,
  e: { date: string; meal: string; recipeId: string; portions: number },
): Promise<boolean> {
  const values = await recipeMeal(e.recipeId, e.portions);
  if (!values) return false;
  await db()
    .insert(t)
    .values({ userId, date: e.date, mealType: e.meal, ...values });
  return true;
}

export async function addFreeMeal(
  userId: string,
  e: { date: string; meal: string; title: string; kcal: number | null; protein: number | null },
): Promise<void> {
  await db()
    .insert(t)
    .values({ userId, date: e.date, mealType: e.meal, title: e.title, portions: 1, kcal: e.kcal, protein: e.protein });
}

export async function removeMeal(userId: string, id: string): Promise<void> {
  await db()
    .delete(t)
    .where(and(eq(t.userId, userId), eq(t.id, id)));
}
