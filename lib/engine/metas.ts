/** Diário de metas: soma do dia e alvo da próxima refeição. Sempre estimativa, sem juízo de valor. */

export type Macros = { kcal: number | null; protein: number | null; carb: number | null; fat: number | null };
export type Goals = { kcal: number | null; protein: number | null };

/** Macros de quem comeu `portions` porções. Sem dado continua null (não vira zero). */
export function scaleMacros(perServing: Macros, portions: number): Macros {
  const times = (n: number | null) => (n == null ? null : Math.round(n * portions * 10) / 10);
  return {
    kcal: times(perServing.kcal),
    protein: times(perServing.protein),
    carb: times(perServing.carb),
    fat: times(perServing.fat),
  };
}

export function sumDay(entries: readonly Macros[]): { kcal: number; protein: number; carb: number; fat: number } {
  const total = (key: keyof Macros) => Math.round(entries.reduce((sum, e) => sum + (e[key] ?? 0), 0));
  return { kcal: total("kcal"), protein: total("protein"), carb: total("carb"), fat: total("fat") };
}

/** Quanto cada refeição que falta deveria trazer para fechar o dia perto da meta. */
export function mealTarget(goals: Goals, eaten: { kcal: number; protein: number }, mealsLeft: number): Goals | null {
  if (goals.kcal == null && goals.protein == null) return null;
  const left = Math.max(1, mealsLeft);
  const share = (goal: number | null, had: number) => (goal == null ? null : Math.max(0, goal - had) / left);
  return { kcal: share(goals.kcal, eaten.kcal), protein: share(goals.protein, eaten.protein) };
}

/** 0 a 1: o quanto uma porção encaixa no alvo da refeição. Sem meta fica neutro (0,5). */
export function goalFit(serving: { kcal: number; protein: number }, target: Goals | null | undefined): number {
  const fits: number[] = [];
  // Passar da proteína não atrapalha; nas calorias, longe para cima ou para baixo perde ponto.
  if (target?.protein != null) fits.push(target.protein === 0 ? 1 : Math.min(1, serving.protein / target.protein));
  if (target?.kcal != null)
    fits.push(Math.max(0, 1 - Math.abs(serving.kcal - target.kcal) / Math.max(target.kcal, 300)));
  return fits.length ? fits.reduce((a, b) => a + b, 0) / fits.length : 0.5;
}
