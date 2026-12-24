import "server-only";
import { cardColumns } from "@/lib/catalog/queries";
import { and, desc, eq, gte, inArray, isNull } from "drizzle-orm";
import { db, schema } from "@/lib/db/client";
import type { ReasonCode, TasteSignals } from "@/lib/engine/gosto";
import { dateIn, TIMEZONE } from "@/lib/engine/datas";
import { recipeMeal } from "@/lib/planning/diary";
import type { CookReport } from "@/lib/kitchen/cook-report";

const s = schema;

export async function getTasteSignals(userId: string, now: Date): Promise<TasteSignals> {
  const d = db();
  const since = new Date(now.getTime() - 60 * 86_400_000); // depois disso a recusa já não pesa
  const [cooked, favorites, feedback] = await Promise.all([
    d
      .select({
        recipeId: s.cookLog.recipeId,
        cookedAt: s.cookLog.cookedAt,
        rating: s.cookLog.rating,
        wouldRepeat: s.cookLog.wouldRepeat,
      })
      .from(s.cookLog)
      .where(eq(s.cookLog.userId, userId))
      .orderBy(desc(s.cookLog.cookedAt))
      .limit(200),
    d.select({ id: s.favorite.recipeId }).from(s.favorite).where(eq(s.favorite.userId, userId)),
    d
      .select({
        recipeId: s.recommendationFeedback.recipeId,
        action: s.recommendationFeedback.action,
        createdAt: s.recommendationFeedback.createdAt,
      })
      .from(s.recommendationFeedback)
      .where(and(eq(s.recommendationFeedback.userId, userId), gte(s.recommendationFeedback.createdAt, since))),
  ]);
  return { cooked, favorites: new Set(favorites.map((f) => f.id)), feedback };
}

export async function recordFeedback(
  userId: string,
  entry: { recipeId: string; action: "accepted" | "skipped"; reason?: ReasonCode | null; context?: unknown },
) {
  await db()
    .insert(s.recommendationFeedback)
    .values({ userId, ...entry });
}

export async function setFavorite(userId: string, recipeId: string, on: boolean) {
  if (on) await db().insert(s.favorite).values({ userId, recipeId }).onConflictDoNothing();
  else
    await db()
      .delete(s.favorite)
      .where(and(eq(s.favorite.userId, userId), eq(s.favorite.recipeId, recipeId)));
}

export async function isFavorite(userId: string, recipeId: string): Promise<boolean> {
  const rows = await db()
    .select({ id: s.favorite.recipeId })
    .from(s.favorite)
    .where(and(eq(s.favorite.userId, userId), eq(s.favorite.recipeId, recipeId)));
  return rows.length > 0;
}

/** Existe e está publicada (ou a pessoa é admin testando a receita). */
export async function canUseRecipe(recipeId: string, isAdmin: boolean): Promise<boolean> {
  const [row] = await db().select({ status: s.recipe.status }).from(s.recipe).where(eq(s.recipe.id, recipeId));
  return Boolean(row && (isAdmin || row.status === "published"));
}

/** Grava o histórico e, se a pessoa confirmou, tira da despensa o que acabou. Reenvio não duplica. */
export async function logCook(userId: string, report: CookReport): Promise<void> {
  const cookedOn = dateIn(TIMEZONE, new Date(report.cookedAt));
  const meal = report.diary && (await recipeMeal(report.recipeId, report.diary.portions));
  await db().transaction(async (tx) => {
    const inserted = await tx
      .insert(s.cookLog)
      .values({
        id: report.id,
        userId,
        recipeId: report.recipeId,
        cookedAt: new Date(report.cookedAt),
        servings: report.servings,
        rating: report.rating,
        wouldRepeat: report.wouldRepeat,
        notes: report.notes || null,
        substitutionsUsed: report.substitutions,
      })
      .onConflictDoNothing()
      .returning({ id: s.cookLog.id });
    if (!inserted.length) return;
    await tx
      .update(s.mealPlanEntry)
      .set({ status: "cooked" })
      .where(
        and(
          eq(s.mealPlanEntry.userId, userId),
          eq(s.mealPlanEntry.recipeId, report.recipeId),
          eq(s.mealPlanEntry.date, cookedOn),
          isNull(s.mealPlanEntry.leftoverOf),
        ),
      );
    if (meal) await tx.insert(s.mealLog).values({ userId, date: cookedOn, mealType: report.diary!.meal, ...meal });
    if (!report.usedUp.length) return;
    // Só ids que existem: um ingrediente removido do catálogo não pode derrubar o registro.
    const known = await tx
      .select({ id: s.ingredient.id })
      .from(s.ingredient)
      .where(inArray(s.ingredient.id, report.usedUp));
    const gone = { hasIt: false, alwaysHave: false, expiresOn: null };
    if (known.length)
      await tx
        .insert(s.pantryItem)
        .values(known.map(({ id }) => ({ userId, ingredientId: id, ...gone })))
        .onConflictDoUpdate({ target: [s.pantryItem.userId, s.pantryItem.ingredientId], set: gone });
  });
}

export async function listFavorites(userId: string) {
  return db()
    .select(cardColumns)
    .from(s.favorite)
    .innerJoin(s.recipe, eq(s.recipe.id, s.favorite.recipeId))
    .where(and(eq(s.favorite.userId, userId), eq(s.recipe.status, "published")))
    .orderBy(desc(s.favorite.createdAt));
}

export async function listHistory(userId: string) {
  return db()
    .select({
      id: s.cookLog.id,
      cookedAt: s.cookLog.cookedAt,
      servings: s.cookLog.servings,
      rating: s.cookLog.rating,
      wouldRepeat: s.cookLog.wouldRepeat,
      notes: s.cookLog.notes,
      substitutions: s.cookLog.substitutionsUsed,
      slug: s.recipe.slug,
      title: s.recipe.title,
      status: s.recipe.status,
    })
    .from(s.cookLog)
    .innerJoin(s.recipe, eq(s.recipe.id, s.cookLog.recipeId))
    .where(eq(s.cookLog.userId, userId))
    .orderBy(desc(s.cookLog.cookedAt))
    .limit(50);
}

/** Tira um registro do histórico (toque errado, teste). O diário e o plano não mudam. */
export async function removeCook(userId: string, id: string): Promise<void> {
  await db()
    .delete(s.cookLog)
    .where(and(eq(s.cookLog.userId, userId), eq(s.cookLog.id, id)));
}
