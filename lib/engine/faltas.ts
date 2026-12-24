/**
 * Motor de faltas e trocas (seção 6). Sem banco: recebe a receita, a despensa e a base
 * de substituições e devolve o que fazer com cada ingrediente que falta.
 *
 * Regra de ouro: trocar de prato só quando um ESSENCIAL falta sem substituto viável.
 */

export type Importance = "essential" | "important" | "optional";

export type IngredientMeta = { id: string; name: string; allergens: readonly string[]; dietFlags: readonly string[] };

export type RecipeLine = {
  lineId: string;
  ingredientId: string;
  importance: Importance;
  role: string;
};

export type Substitution = {
  fromId: string;
  toId: string;
  /** null = vale para qualquer papel do ingrediente. */
  role: string | null;
  ratio: number;
  ratioNote: string | null;
  flavorNote: string | null;
  extraStep: string | null;
  /** 1 = quebra-galho, 2 = boa, 3 = quase igual. */
  quality: number;
};

export type Override = { lineId: string; toId: string; allowed: boolean };

export type EngineContext = {
  ingredients: ReadonlyMap<string, IngredientMeta>;
  substitutions: readonly Substitution[];
  /** Tem na despensa (inclui "sempre tenho"). */
  has: (ingredientId: string) => boolean;
  userAllergens: readonly string[];
  userDiets: readonly string[];
  overrides?: readonly Override[];
};

export type Candidate = Substitution & { name: string; inPantry: boolean };
export type BlockedSwap = { name: string; reason: string };

export type MissingOutcome =
  | { kind: "skip" }
  | { kind: "swap"; candidate: Candidate; alternatives: Candidate[] }
  | { kind: "swap_buy"; candidate: Candidate; alternatives: Candidate[] }
  | { kind: "without" }
  | { kind: "blocked" };

const DIET_FORBIDS: Record<string, readonly string[]> = {
  vegetarian: ["meat", "fish"],
  vegan: ["animal", "meat", "fish", "dairy", "egg", "honey"],
  lactose_free: ["dairy"],
  gluten_free: ["gluten"],
};

/** Motivo pelo qual um ingrediente não serve para a pessoa (alergia ou dieta), ou null. */
export function conflictFor(
  meta: IngredientMeta,
  ctx: Pick<EngineContext, "userAllergens" | "userDiets">,
): string | null {
  const allergen = meta.allergens.find((a) => ctx.userAllergens.includes(a));
  if (allergen) return `contém ${ALLERGEN_NAME[allergen] ?? allergen}, que você declarou`;
  for (const diet of ctx.userDiets) {
    const forbidden = DIET_FORBIDS[diet];
    if (forbidden?.some((f) => meta.dietFlags.includes(f))) return `não combina com sua dieta (${DIET_NAME[diet]})`;
  }
  return null;
}

/** Linhas com ingrediente que não serve para a pessoa, com o motivo. Inclui os opcionais. */
export function conflictsIn(
  lines: readonly RecipeLine[],
  ctx: Pick<EngineContext, "ingredients" | "userAllergens" | "userDiets">,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of lines) {
    const meta = ctx.ingredients.get(line.ingredientId);
    const reason = meta && conflictFor(meta, ctx);
    if (reason) out[line.lineId] = reason;
  }
  return out;
}

/** Substitutos de uma linha: válidos primeiro (despensa > qualidade), bloqueados à parte com o motivo. */
export function candidatesFor(line: RecipeLine, ctx: EngineContext): { valid: Candidate[]; blocked: BlockedSwap[] } {
  const valid: Candidate[] = [];
  const blocked: BlockedSwap[] = [];
  for (const sub of ctx.substitutions) {
    if (sub.fromId !== line.ingredientId) continue;
    if (sub.role && sub.role !== line.role) continue;
    const override = ctx.overrides?.find((o) => o.lineId === line.lineId && o.toId === sub.toId);
    if (override && !override.allowed) continue;
    const meta = ctx.ingredients.get(sub.toId);
    if (!meta) continue;
    const conflict = conflictFor(meta, ctx);
    if (conflict) {
      blocked.push({ name: meta.name, reason: conflict });
      continue;
    }
    valid.push({ ...sub, name: meta.name, inPantry: ctx.has(sub.toId) });
  }
  valid.sort((a, b) => Number(b.inPantry) - Number(a.inPantry) || b.quality - a.quality);
  return { valid, blocked };
}

/** O que fazer com cada ingrediente que falta, e se a receita ficou bloqueada. */
export function resolveMissing(lines: readonly RecipeLine[], missingLineIds: ReadonlySet<string>, ctx: EngineContext) {
  const items = lines
    .filter((l) => missingLineIds.has(l.lineId))
    .map((line) => {
      const { valid, blocked } = candidatesFor(line, ctx);
      let outcome: MissingOutcome;
      if (line.importance === "optional") outcome = { kind: "skip" };
      else if (valid[0]?.inPantry) outcome = { kind: "swap", candidate: valid[0], alternatives: valid.slice(1) };
      else if (valid[0]) outcome = { kind: "swap_buy", candidate: valid[0], alternatives: valid.slice(1) };
      else outcome = line.importance === "important" ? { kind: "without" } : { kind: "blocked" };
      return { line, outcome, blockedSwaps: blocked };
    });
  return { items, blocked: items.some((i) => i.outcome.kind === "blocked") };
}

export type PantryBadge = { kind: "all" } | { kind: "swaps"; count: number } | { kind: "missing"; count: number };

/** Cobertura da despensa (seção 6.3). Essenciais precisam de 100% para "Só com o que tenho". */
export function pantryCoverage(
  lines: readonly RecipeLine[],
  ctx: EngineContext,
  expiring: ReadonlySet<string> = new Set(),
) {
  const availability = (line: RecipeLine): "direct" | "swap" | "none" => {
    // Ter em casa não basta: o que a pessoa não pode comer conta como falta e pede troca.
    const meta = ctx.ingredients.get(line.ingredientId);
    if (ctx.has(line.ingredientId) && !(meta && conflictFor(meta, ctx))) return "direct";
    const good = candidatesFor(line, ctx).valid.find((c) => c.inPantry && c.quality >= 2);
    return good ? "swap" : "none";
  };
  let essTotal = 0,
    essOk = 0,
    impTotal = 0,
    impScore = 0,
    optTotal = 0,
    optOk = 0,
    swaps = 0,
    missing = 0;
  for (const line of lines) {
    const a = availability(line);
    if (line.importance === "optional") {
      optTotal += 1;
      if (a === "direct") optOk += 1;
      continue;
    }
    if (a === "swap") swaps += 1;
    if (a === "none") missing += 1;
    if (line.importance === "essential") {
      essTotal += 1;
      if (a !== "none") essOk += 1;
    } else {
      impTotal += 1;
      impScore += a === "direct" ? 1 : a === "swap" ? 0.7 : 0;
    }
  }
  const essentialCoverage = essTotal ? essOk / essTotal : 1;
  const importantCoverage = impTotal ? impScore / impTotal : 1;
  const usesExpiring = lines.some((l) => expiring.has(l.ingredientId) && availability(l) === "direct");
  const optionalBonus = optTotal ? optOk / optTotal : 0;
  const badge: PantryBadge =
    missing > 0 ? { kind: "missing", count: missing } : swaps > 0 ? { kind: "swaps", count: swaps } : { kind: "all" };
  return {
    eligible: essentialCoverage === 1,
    essentialCoverage,
    importantCoverage,
    usesExpiring,
    // Sem os essenciais a receita não sai: a cobertura deles multiplica o resto.
    score: essentialCoverage * (0.7 * importantCoverage + 0.2 * Number(usesExpiring) + 0.1 * optionalBonus),
    badge,
  };
}

/**
 * Receita serve para a pessoa? Cada fonte de alergênico ou de conflito de dieta precisa ser
 * opcional ou ter um substituto sem conflito (seção 7.2).
 */
export function isSafeFor(lines: readonly RecipeLine[], ctx: EngineContext): boolean {
  return lines.every((line) => {
    const meta = ctx.ingredients.get(line.ingredientId);
    if (!meta || !conflictFor(meta, ctx)) return true;
    if (line.importance === "optional") return true;
    return candidatesFor(line, ctx).valid.length > 0;
  });
}

export function badgeLabel(badge: PantryBadge): string {
  if (badge.kind === "all") return "Você tem tudo";
  if (badge.kind === "swaps") return `Tem tudo com ${badge.count} ${badge.count > 1 ? "trocas" : "troca"}`;
  return badge.count > 1 ? `Faltam ${badge.count} itens` : "Falta 1 item";
}

/** Nome curto para o meio da frase ("contém leite"). */
export const ALLERGEN_NAME: Record<string, string> = {
  milk: "leite",
  egg: "ovo",
  wheat_gluten: "trigo/glúten",
  peanut: "amendoim",
  tree_nuts: "castanhas",
  soy: "soja",
  fish: "peixe",
  shellfish: "crustáceos",
  sesame: "gergelim",
};

const DIET_NAME: Record<string, string> = {
  vegetarian: "vegetariana",
  vegan: "vegana",
  lactose_free: "sem lactose",
  gluten_free: "sem glúten",
};

/**
 * O que comprar para uma linha: o próprio ingrediente ou, se ele não serve para a pessoa
 * (alergia ou dieta), a melhor troca. Null = nada a comprar.
 */
export function safePurchase(line: RecipeLine, ctx: EngineContext): { ingredientId: string; ratio: number } | null {
  const meta = ctx.ingredients.get(line.ingredientId);
  if (!meta || !conflictFor(meta, ctx)) return { ingredientId: line.ingredientId, ratio: 1 };
  const best = candidatesFor(line, ctx).valid[0];
  return best && !best.inPantry ? { ingredientId: best.toId, ratio: best.ratio } : null;
}
