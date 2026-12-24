import "server-only";
import { and, asc, eq, gte, lte, ne } from "drizzle-orm";
import { db, schema } from "@/lib/db/client";
import { addDays, weekDays } from "@/lib/engine/datas";
import { mealTarget } from "@/lib/engine/metas";
import { MAX_SERVINGS } from "@/lib/engine/porcoes";
import { decide, rank } from "@/lib/engine/recomendacao";
import { buildWeek, findReuse } from "@/lib/engine/semana";
import { kitchenFor, type KitchenState } from "@/lib/kitchen/suggest";
import { getPreferences } from "@/lib/preferences/repo";

const s = schema;
const t = s.mealPlanEntry;

export type PlanResult = { ok: true } | { ok: false; error: string };
export type PlanEntry = {
  id: string;
  date: string;
  meal: string;
  recipeId: string;
  slug: string;
  title: string;
  servings: number;
  leftoverOf: string | null;
  status: "planned" | "cooked" | "skipped";
};

/** Seções cujos itens estragam rápido: vale planejar dois pratos com o mesmo. */
const PERISHABLE = new Set(["Hortifrúti", "Açougue", "Frios e queijos", "Ovos e laticínios"]);
const DEFAULT_SERVINGS = 2;
const NOT_FOUND: PlanResult = { ok: false, error: "Esse prato não está mais no plano." };

export async function getWeek(userId: string, start: string): Promise<PlanEntry[]> {
  return db()
    .select({
      id: t.id,
      date: t.date,
      meal: t.mealType,
      recipeId: t.recipeId,
      slug: s.recipe.slug,
      title: s.recipe.title,
      servings: t.servings,
      leftoverOf: t.leftoverOf,
      status: t.status,
    })
    .from(t)
    .innerJoin(s.recipe, eq(s.recipe.id, t.recipeId))
    .where(and(eq(t.userId, userId), gte(t.date, start), lte(t.date, addDays(start, 6))))
    .orderBy(asc(t.date));
}

export type RecipeOption = { id: string; title: string; meals: readonly string[] };

const perishableOf = (k: KitchenState) =>
  new Set(k.catalog.filter((i) => PERISHABLE.has(i.marketSection) && !i.isHouseholdBasic).map((i) => i.id));

/** Mais usados primeiro: a dica que rende mais aparece antes. */
export function reuseNotes(entries: readonly PlanEntry[], k: KitchenState) {
  const recipes = new Map(k.recipes.map((r) => [r.id, r]));
  const cooking = entries.filter((e) => !e.leftoverOf && e.status !== "skipped");
  return findReuse(cooking, recipes, perishableOf(k))
    .map((r) => ({
      name: k.ctx.ingredients.get(r.ingredientId)?.name ?? "",
      uses: r.uses.map((u) => ({ date: u.date, title: recipes.get(u.recipeId)?.title ?? "" })),
    }))
    .sort((a, b) => b.uses.length - a.uses.length);
}

/** Pontuação com a meta dividida pelas refeições do dia (o plano olha dias inteiros, não o que sobrou de hoje). */
async function planner(userId: string, now: Date) {
  const [kitchen, prefs] = await Promise.all([kitchenFor(userId, now), getPreferences(userId)]);
  const goals = { kcal: prefs.kcalTarget, protein: prefs.proteinTargetG };
  const target = mealTarget(goals, { kcal: 0, protein: 0 }, prefs.meals.length || 3);
  const ranked = (meal: string) =>
    rank(kitchen.recipes, { ...kitchen.input, mealTarget: target, meal, filters: {} }, kitchen.ctx);
  return { kitchen, meals: prefs.meals.map((m) => m.code), ranked };
}

async function insert(
  userId: string,
  date: string,
  meal: string,
  recipeId: string,
  servings: number,
): Promise<PlanResult> {
  const rows = await db()
    .insert(t)
    .values({ userId, date, mealType: meal, recipeId, servings })
    .onConflictDoNothing()
    .returning({ id: t.id });
  return rows.length
    ? { ok: true }
    : { ok: false, error: "Já tem um prato nesse horário. Troque pelo plano da semana." };
}

export async function addEntry(
  userId: string,
  e: { date: string; meal: string; recipeId: string; servings?: number },
): Promise<PlanResult> {
  return insert(userId, e.date, e.meal, e.recipeId, e.servings ?? DEFAULT_SERVINGS);
}

/** "Decide pra mim" de uma célula: evita o que já está na semana, se der. */
export async function decideEntry(
  userId: string,
  date: string,
  meal: string,
  start: string,
  now: Date,
): Promise<PlanResult> {
  const [{ ranked }, week] = await Promise.all([planner(userId, now), getWeek(userId, start)]);
  const list = ranked(meal);
  const used = new Set(week.map((e) => e.recipeId));
  const fresh = list.filter((r) => !used.has(r.id));
  const pick = decide(fresh.length ? fresh : list);
  if (!pick) return { ok: false, error: "Nenhuma receita publicada combina com essa refeição ainda." };
  return insert(userId, date, meal, pick.id, DEFAULT_SERVINGS);
}

/** "Montar semana": só preenche o que está vazio, de hoje em diante. */
export async function fillWeek(userId: string, start: string, today: string, now: Date): Promise<number> {
  const [{ kitchen, meals, ranked }, week] = await Promise.all([planner(userId, now), getWeek(userId, start)]);
  const byMeal = new Map(meals.map((m) => [m as string, ranked(m)]));
  const added = buildWeek({
    slots: weekDays(start)
      .filter((d) => d >= today)
      .flatMap((date) => meals.map((meal) => ({ date, meal }))),
    planned: week,
    candidates: (meal) => byMeal.get(meal) ?? [],
    recipes: new Map(kitchen.recipes.map((r) => [r.id, r])),
    perishable: perishableOf(kitchen),
  });
  if (!added.length) return 0;
  // Conta o que entrou de fato: outra aba pode ter ocupado um horário no meio do caminho.
  const rows = await db()
    .insert(t)
    .values(
      added.map((a) => ({
        userId,
        date: a.date,
        mealType: a.meal,
        recipeId: a.recipeId,
        servings: DEFAULT_SERVINGS,
      })),
    )
    .onConflictDoNothing()
    .returning({ id: t.id });
  return rows.length;
}

async function find(userId: string, id: string) {
  const [row] = await db()
    .select()
    .from(t)
    .where(and(eq(t.userId, userId), eq(t.id, id)));
  return row;
}

export async function updateEntry(
  userId: string,
  id: string,
  patch: { servings?: number; recipeId?: string; status?: "planned" | "skipped" },
): Promise<PlanResult> {
  const rows = await db().transaction(async (tx) => {
    // Trocar o prato desfaz a sobra dele: ela era da receita antiga.
    const leftovers = and(eq(t.userId, userId), eq(t.leftoverOf, id));
    if (patch.recipeId) await tx.delete(t).where(leftovers);
    // Sem fazer o prato não existe sobra: ela acompanha o "não vou fazer" e a volta atrás.
    else if (patch.status)
      await tx
        .update(t)
        .set({ status: patch.status })
        .where(and(leftovers, ne(t.status, "cooked")));
    return tx
      .update(t)
      .set(patch.recipeId ? { ...patch, leftoverOf: null } : patch)
      .where(and(eq(t.userId, userId), eq(t.id, id)))
      .returning({ id: t.id });
  });
  return rows.length ? { ok: true } : NOT_FOUND;
}

/** Tira do plano. Tirar uma sobra devolve as porções extras do prato de origem. */
export async function removeEntry(userId: string, id: string): Promise<PlanResult> {
  const row = await find(userId, id);
  if (!row) return NOT_FOUND;
  await db().transaction(async (tx) => {
    await tx.delete(t).where(and(eq(t.userId, userId), eq(t.id, id)));
    if (!row.leftoverOf) return;
    const [source] = await tx.select().from(t).where(eq(t.id, row.leftoverOf));
    if (source)
      await tx
        .update(t)
        .set({ servings: Math.max(1, source.servings - row.servings) })
        .where(eq(t.id, source.id));
  });
  return { ok: true };
}

/** Faz porções a mais e deixa o almoço do dia seguinte pronto. */
export async function planLeftover(userId: string, id: string): Promise<PlanResult> {
  const row = await find(userId, id);
  if (!row) return NOT_FOUND;
  if (row.leftoverOf) return { ok: false, error: "Esse prato já é uma sobra." };
  if (row.servings * 2 > MAX_SERVINGS)
    return { ok: false, error: `O máximo é ${MAX_SERVINGS} porções por receita. Diminua antes de render sobra.` };
  return db().transaction(async (tx): Promise<PlanResult> => {
    const added = await tx
      .insert(t)
      .values({
        userId,
        date: addDays(row.date, 1),
        mealType: "lunch",
        recipeId: row.recipeId,
        servings: row.servings,
        leftoverOf: row.id,
      })
      .onConflictDoNothing()
      .returning({ id: t.id });
    if (!added.length) return { ok: false, error: "O almoço do dia seguinte já tem prato." };
    await tx
      .update(t)
      .set({ servings: row.servings * 2 })
      .where(eq(t.id, row.id));
    return { ok: true };
  });
}

/** Move para outra célula; se estiver ocupada, os dois trocam de lugar. */
export async function moveEntry(userId: string, id: string, date: string, meal: string): Promise<PlanResult> {
  const row = await find(userId, id);
  if (!row) return NOT_FOUND;
  if (row.date === date && row.mealType === meal) return { ok: true };
  return db().transaction(async (tx): Promise<PlanResult> => {
    const all = await tx.select().from(t).where(eq(t.userId, userId));
    const other = all.find((e) => e.date === date && e.mealType === meal);
    const after = all.map((e) =>
      e.id === row.id ? { ...e, date } : e.id === other?.id ? { ...e, date: row.date } : e,
    );
    const broken = after.some((e) => {
      const source = e.leftoverOf ? after.find((x) => x.id === e.leftoverOf) : null;
      return source && e.date <= source.date;
    });
    if (broken) return { ok: false, error: "A sobra precisa ficar em um dia depois do prato que a rendeu." };
    // Tira o ocupante do caminho antes, por causa da chave única (pessoa, dia, refeição).
    if (other) await tx.delete(t).where(eq(t.id, other.id));
    await tx.update(t).set({ date, mealType: meal }).where(eq(t.id, row.id));
    if (other) {
      await tx.insert(t).values({ ...other, date: row.date, mealType: row.mealType });
      // O delete acima levou as sobras do ocupante junto; devolve.
      const lost = all.filter((e) => e.leftoverOf === other.id && e.id !== row.id);
      if (lost.length) await tx.insert(t).values(lost);
    }
    return { ok: true };
  });
}
