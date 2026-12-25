/**
 * Motor de recomendação (seção 7): filtros duros, pontuação ponderada, diversidade
 * e sorteio do "Decide pra mim". Puro e determinístico com um rng injetado.
 */
import { isSafeFor, pantryCoverage, type EngineContext, type PantryBadge, type RecipeLine } from "./faltas";
import { goalFit, type Goals, type Macros } from "./metas";
import { CHANCE_DESAFIO, PESOS, TOP_SORTEIO } from "./pesos";

export type Mood = "comfort" | "light" | "impress" | "quick" | "meal_prep";

/** Acompanhamentos: seguem no catálogo e nas combinações, mas não são sugeridos como refeição. */
export const SIDE_DISH_SLUGS: ReadonlySet<string> = new Set([
  "arroz-branco-soltinho",
  "feijao-carioca-caseiro",
  "batata-doce-airfryer",
]);

export type RecipeCandidate = {
  id: string;
  /** Só acompanha outro prato. */
  sideOnly?: boolean;
  tier: "classic" | "simple_special";
  cuisine: string | null;
  difficulty: number;
  totalMinutes: number;
  mealTypes: readonly string[];
  moodTags: readonly string[];
  equipmentRequired: readonly string[];
  dietTags: readonly string[];
  /** Por porção. */
  nutrition: Macros & { kcal: number; protein: number };
  lines: readonly RecipeLine[];
};

export type RecommendInput = {
  meal: string | null;
  /** Vazio = pessoa não informou; não filtra. */
  userEquipment: readonly string[];
  cookingLevel: "beginner" | "intermediate" | "advanced";
  /** Quanto a refeição deveria trazer para o dia fechar perto da meta. Null = pessoa não usa metas. */
  mealTarget: Goals | null;
  filters: { maxMinutes?: number; mood?: Mood; onlyPantry?: boolean };
  /** Notas/aceites anteriores por receita (0..1). Sem histórico = 0,5. */
  taste?: ReadonlyMap<string, number>;
  /** Receitas feitas nos últimos 7 dias. */
  recentlyCooked?: ReadonlySet<string>;
  expiring?: ReadonlySet<string>;
  rng?: () => number;
};

export type Ranked = RecipeCandidate & { score: number; badge: PantryBadge; challenge: boolean };

const LEVEL = { beginner: 1, intermediate: 2, advanced: 3 } as const;
/** Dietas que são filtro duro; low_carb e high_protein só pesam na pontuação. */
const HARD_DIETS = new Set(["vegetarian", "vegan", "lactose_free", "gluten_free"]);

export function rank(candidates: readonly RecipeCandidate[], input: RecommendInput, ctx: EngineContext): Ranked[] {
  const rng = input.rng ?? Math.random;
  const level = LEVEL[input.cookingLevel];
  const out: Ranked[] = [];

  for (const r of candidates) {
    if (r.sideOnly) continue;
    if (input.meal && !r.mealTypes.includes(input.meal)) continue;
    if (input.userEquipment.length && !r.equipmentRequired.every((e) => input.userEquipment.includes(e))) continue;
    if (input.filters.maxMinutes && r.totalMinutes > input.filters.maxMinutes) continue;
    if (input.filters.mood && !r.moodTags.includes(input.filters.mood)) continue;
    // Dieta: o selo da receita resolve; se não tiver, ainda pode servir com trocas.
    const dietsOk = ctx.userDiets.filter((d) => HARD_DIETS.has(d)).every((d) => r.dietTags.includes(d));
    if (!dietsOk && !isSafeFor(r.lines, { ...ctx, userAllergens: [] })) continue;
    if (!isSafeFor(r.lines, { ...ctx, userDiets: [] })) continue;

    const coverage = pantryCoverage(r.lines, ctx, input.expiring);
    if (input.filters.onlyPantry && (!coverage.eligible || coverage.badge.kind === "missing")) continue;

    const challenge = r.difficulty === level + 1 && rng() < CHANCE_DESAFIO;
    if (r.difficulty > level && !challenge && r.difficulty - level > 1) continue;
    const difficultyFit = challenge ? 0.8 : 1 - Math.abs(r.difficulty - level) / 2;
    const goal = goalFit(r.nutrition, input.mealTarget);
    const taste = input.taste?.get(r.id) ?? 0.5;
    const novelty = input.recentlyCooked?.has(r.id) ? 0 : 1;
    const moodFit = input.filters.mood ? 1 : 0.5;

    const score =
      PESOS.despensa * coverage.score +
      PESOS.metas * goal +
      PESOS.gosto * taste +
      PESOS.novidade * novelty +
      PESOS.dificuldade * difficultyFit +
      PESOS.humor * moodFit;
    out.push({ ...r, score, badge: coverage.badge, challenge });
  }
  return out.sort((a, b) => b.score - a.score);
}

const mainProtein = (r: RecipeCandidate) => r.lines.find((l) => l.role === "protein")?.ingredientId ?? null;

/**
 * Três cartas: no máximo 1 por proteína principal e por cozinha, e pelo menos
 * 1 Clássico e 1 Simples e caprichado quando houver os dois (seção 7.3/7.4).
 */
export function pickThree(ranked: readonly Ranked[]): Ranked[] {
  const picked: Ranked[] = [];
  const proteins = new Set<string>();
  const cuisines = new Set<string>();
  for (const r of ranked) {
    if (picked.length === 3) break;
    const p = mainProtein(r);
    if (p && proteins.has(p)) continue;
    if (r.cuisine && cuisines.has(r.cuisine)) continue;
    picked.push(r);
    if (p) proteins.add(p);
    if (r.cuisine) cuisines.add(r.cuisine);
  }
  // Completa sem as regras de diversidade se faltar opção.
  for (const r of ranked) {
    if (picked.length === 3) break;
    if (!picked.includes(r)) picked.push(r);
  }
  for (const tier of ["classic", "simple_special"] as const) {
    if (picked.length < 3 || picked.some((r) => r.tier === tier)) continue;
    const swapIn = ranked.find((r) => r.tier === tier && !picked.includes(r));
    if (swapIn) picked[picked.length - 1] = swapIn;
  }
  return picked;
}

/** "Decide pra mim": sorteio ponderado pela pontuação entre os primeiros. */
export function decide(ranked: readonly Ranked[], rng: () => number = Math.random): Ranked | null {
  const pool = ranked.slice(0, TOP_SORTEIO);
  if (!pool.length) return null;
  const total = pool.reduce((sum, r) => sum + r.score, 0);
  let ticket = rng() * total;
  for (const r of pool) {
    ticket -= r.score;
    if (ticket <= 0) return r;
  }
  return pool[pool.length - 1]!;
}
