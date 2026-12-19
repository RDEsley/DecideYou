/**
 * Plano da semana: preenche os espaços vazios por pontuação, variedade, metas e
 * reaproveitamento de ingredientes frescos. Puro, com rng injetado.
 */
import { addDays } from "./datas";
import { SEMANA } from "./pesos";

export type PlannedMeal = { date: string; meal: string; recipeId: string };
export type Slot = { date: string; meal: string };

export type WeekRecipe = {
  id: string;
  score: number;
  cuisine: string | null;
  lines: readonly { ingredientId: string; role: string; importance: string }[];
};

const mainProtein = (r: WeekRecipe) => r.lines.find((l) => l.role === "protein")?.ingredientId ?? null;

export type WeekInput = {
  slots: readonly Slot[];
  planned: readonly PlannedMeal[];
  /** Candidatas de cada refeição, já filtradas por alergia, dieta e equipamento. */
  candidates: (meal: string) => readonly WeekRecipe[];
  /** Todas as receitas, para conhecer as que já estão no plano. */
  recipes: ReadonlyMap<string, Pick<WeekRecipe, "lines" | "id" | "cuisine">>;
  /** Frescos que estragam se comprados para um prato só. */
  perishable: ReadonlySet<string>;
  rng?: () => number;
};

export function buildWeek(input: WeekInput): PlannedMeal[] {
  const rng = input.rng ?? Math.random;
  const all: PlannedMeal[] = [...input.planned];
  const added: PlannedMeal[] = [];
  const slots = [...input.slots].sort((a, b) => a.date.localeCompare(b.date));

  for (const slot of slots) {
    if (all.some((p) => p.date === slot.date && p.meal === slot.meal)) continue;
    const times = (id: string) => all.filter((p) => p.recipeId === id).length;
    const near = all.filter((p) => p.date >= addDays(slot.date, -1) && p.date <= addDays(slot.date, 1));
    const nearRecipes = near.map((p) => input.recipes.get(p.recipeId)).filter((r) => r !== undefined);
    const nearProteins = new Set(nearRecipes.map((r) => mainProtein({ ...r, score: 0 })).filter(Boolean));
    const fresh = new Set(
      all
        .flatMap((p) => input.recipes.get(p.recipeId)?.lines ?? [])
        .map((l) => l.ingredientId)
        .filter((i) => input.perishable.has(i)),
    );

    let best: { recipe: WeekRecipe; value: number } | null = null;
    for (const r of input.candidates(slot.meal)) {
      // Nunca no mesmo dia; em dias vizinhos só se não houver outra.
      if (all.some((p) => p.date === slot.date && p.recipeId === r.id)) continue;
      const shared = new Set(r.lines.map((l) => l.ingredientId).filter((i) => fresh.has(i))).size;
      const protein = mainProtein(r);
      const value =
        r.score -
        SEMANA.repetir * times(r.id) -
        (near.some((p) => p.recipeId === r.id) ? SEMANA.vizinho : 0) -
        (protein && nearProteins.has(protein) ? SEMANA.mesmaProteina : 0) +
        Math.min(SEMANA.reusoMaximo, SEMANA.reuso * shared) +
        rng() * SEMANA.acaso;
      if (!best || value > best.value) best = { recipe: r, value };
    }
    if (!best) continue;
    const entry = { ...slot, recipeId: best.recipe.id };
    all.push(entry);
    added.push(entry);
  }
  return added;
}

export type Reuse = { ingredientId: string; uses: { date: string; recipeId: string }[] };

/** Frescos usados em mais de um prato da semana ("a salsinha de terça serve na quinta"). */
export function findReuse(
  planned: readonly PlannedMeal[],
  recipes: WeekInput["recipes"],
  perishable: ReadonlySet<string>,
): Reuse[] {
  const uses = new Map<string, Reuse["uses"]>();
  for (const p of [...planned].sort((a, b) => a.date.localeCompare(b.date))) {
    const ids = new Set(recipes.get(p.recipeId)?.lines.map((l) => l.ingredientId));
    for (const id of ids) {
      const had = uses.get(id) ?? [];
      // Prato repetido na semana conta uma vez: a dica é sobre pratos diferentes.
      if (perishable.has(id) && !had.some((u) => u.recipeId === p.recipeId))
        uses.set(id, [...had, { date: p.date, recipeId: p.recipeId }]);
    }
  }
  return [...uses].filter(([, list]) => list.length > 1).map(([ingredientId, list]) => ({ ingredientId, uses: list }));
}
