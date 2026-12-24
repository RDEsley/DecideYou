import "server-only";
import { loadEngineCatalog } from "@/lib/catalog/engine-data";
import type { RecipeIngredientView } from "@/lib/catalog/queries";
import { conflictsIn, resolveMissing, type EngineContext, type RecipeLine } from "@/lib/engine/faltas";
import { kitchenFor } from "@/lib/kitchen/suggest";

export type SwapInfo = {
  toId: string;
  name: string;
  ratio: number;
  ratioNote: string | null;
  flavorNote: string | null;
  extraStep: string | null;
  inPantry: boolean;
};

/** O que a tela faz se a linha faltar. Serializável para o componente de cliente. */
export type LineOutcome =
  | { kind: "skip" | "without" | "blocked"; blocked: { name: string; reason: string }[] }
  | {
      kind: "swap" | "swap_buy";
      swap: SwapInfo;
      alternatives: SwapInfo[];
      blocked: { name: string; reason: string }[];
    };

export type SwapPlan = {
  initialMissing: string[];
  outcomes: Record<string, LineOutcome>;
  /** Linhas que não servem para a pessoa (alergia ou dieta) e o motivo. */
  conflicts: Record<string, string>;
};

const info = (c: SwapInfo): SwapInfo => ({
  toId: c.toId,
  name: c.name,
  ratio: c.ratio,
  ratioNote: c.ratioNote,
  flavorNote: c.flavorNote,
  extraStep: c.extraStep,
  inPantry: c.inPantry,
});

/**
 * Pré-calcula, linha a linha, a saída do motor de faltas. Logado: usa despensa, alergias e
 * dieta e já desmarca o que não tem ou não pode comer. Visitante: trocas genéricas, nada desmarcado.
 */
export async function swapPlanFor(
  userId: string | null,
  items: readonly RecipeIngredientView[],
  today: Date,
): Promise<SwapPlan> {
  let ctx: EngineContext;
  if (userId) ctx = (await kitchenFor(userId, today)).ctx;
  else {
    const catalog = await loadEngineCatalog();
    const basics = new Set(catalog.ingredients.filter((i) => i.isHouseholdBasic).map((i) => i.id));
    ctx = {
      ingredients: new Map(catalog.ingredients.map((i) => [i.id, i])),
      substitutions: catalog.substitutions,
      has: (id) => basics.has(id),
      userAllergens: [],
      userDiets: [],
    };
  }
  const lines: RecipeLine[] = items.map((i) => ({
    lineId: i.id,
    ingredientId: i.ingredientId,
    importance: i.importance,
    role: i.role,
  }));
  const { items: resolved } = resolveMissing(lines, new Set(lines.map((l) => l.lineId)), ctx);
  const outcomes: Record<string, LineOutcome> = {};
  for (const { line, outcome, blockedSwaps } of resolved) {
    outcomes[line.lineId] =
      outcome.kind === "swap" || outcome.kind === "swap_buy"
        ? {
            kind: outcome.kind,
            swap: info(outcome.candidate),
            alternatives: outcome.alternatives.map(info),
            blocked: blockedSwaps,
          }
        : { kind: outcome.kind, blocked: blockedSwaps };
  }
  const conflicts = conflictsIn(lines, ctx);
  return {
    outcomes,
    conflicts,
    initialMissing: userId
      ? lines.filter((l) => conflicts[l.lineId] || !ctx.has(l.ingredientId)).map((l) => l.lineId)
      : [],
  };
}
