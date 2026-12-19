/**
 * Regras do catálogo sem banco: selos de dieta, alergênicos e a checagem
 * "nada de receita boba" (seção 8.2), usada pelo admin antes de publicar.
 */

export type DietFlag = "animal" | "meat" | "fish" | "dairy" | "egg" | "honey" | "gluten";

/** Selos que uma receita ganha a partir dos ingredientes (conservador: considera todos). */
export function computeDietTags(flagsPerIngredient: readonly (readonly string[])[]): string[] {
  const all = new Set(flagsPerIngredient.flat());
  const tags: string[] = [];
  if (!all.has("meat") && !all.has("fish")) tags.push("vegetarian");
  if (
    !all.has("animal") &&
    !all.has("meat") &&
    !all.has("fish") &&
    !all.has("dairy") &&
    !all.has("egg") &&
    !all.has("honey")
  )
    tags.push("vegan");
  if (!all.has("dairy")) tags.push("lactose_free");
  if (!all.has("gluten")) tags.push("gluten_free");
  return tags;
}

export function computeAllergens(allergensPerIngredient: readonly (readonly string[])[]): string[] {
  return [...new Set(allergensPerIngredient.flat())].sort();
}

export type PublishCheckInput = {
  whyGood: string | null;
  platingTip: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  steps: { position: number; isCooking: boolean; sensoryCue: string | null; techniqueId: string | null }[];
  seasoningTipsCount: number;
  ingredients: { name: string; unit: string; quantityG: number | null }[];
};

/**
 * Lista o que falta no conteúdo para publicar. Vazia = pode publicar. Ter sido cozinhada não bloqueia:
 * sem teste, a receita sai com o selo "Ainda não testada" (docs/DECISOES.md, D-027).
 */
export function publishBlockers(r: PublishCheckInput): string[] {
  const out: string[] = [];
  if (!r.whyGood?.trim()) out.push("Falta o “por que essa receita é boa”.");
  if (!r.platingTip?.trim()) out.push("Falta a dica de finalização e apresentação.");
  if (!r.steps.some((s) => s.techniqueId)) out.push("Nenhum passo tem técnica explicada.");
  if (r.seasoningTipsCount < 2) out.push("Precisa de pelo menos 2 temperos explicados.");
  for (const s of r.steps)
    if (s.isCooking && !s.sensoryCue?.trim()) out.push(`Passo ${s.position} vai ao fogo e não tem sinal de ponto.`);
  for (const i of r.ingredients)
    if (i.unit !== "a_gosto" && i.unit !== "pitada" && i.quantityG == null)
      out.push(`“${i.name}” está sem o peso em gramas.`);
  if (r.imageUrl && !r.imageAlt?.trim()) out.push("A foto está sem texto alternativo.");
  return out;
}

export const STATUS_LABEL: Record<string, string> = {
  draft: "Rascunho",
  in_review: "Em revisão",
  tested: "Testada",
  published: "Publicada",
  archived: "Arquivada",
};
