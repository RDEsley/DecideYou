/**
 * Gosto aprendido (seção 7.3): notas, favoritos, aceites e recusas viram uma nota de 0 a 1
 * por receita. Recusas perdem peso com meia-vida de 14 dias. Puro, sem banco.
 */
import { GOSTO } from "./pesos";

export type TasteSignals = {
  cooked: readonly { recipeId: string; cookedAt: Date; rating: number | null; wouldRepeat: boolean | null }[];
  favorites: ReadonlySet<string>;
  feedback: readonly { recipeId: string; action: "accepted" | "skipped" | "rejected" | "favorited"; createdAt: Date }[];
};

const DAY = 86_400_000;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const decay = (from: Date, now: Date) =>
  0.5 ** (Math.max(0, now.getTime() - from.getTime()) / DAY / GOSTO.meiaVidaDias);

/** Só devolve receitas com algum sinal (direto ou pela cozinha); o motor usa 0,5 para as demais. */
export function tasteFor(
  recipes: readonly { id: string; cuisine: string | null }[],
  signals: TasteSignals,
  now: Date,
): Map<string, number> {
  const delta = new Map<string, number>();
  const add = (id: string, value: number) => delta.set(id, (delta.get(id) ?? 0) + value);

  for (const id of signals.favorites) add(id, GOSTO.favorito);
  for (const c of signals.cooked) {
    if (c.rating != null) add(c.recipeId, ((c.rating - 3) / 2) * GOSTO.nota);
    if (c.wouldRepeat != null) add(c.recipeId, c.wouldRepeat ? GOSTO.fariaDeNovo : -GOSTO.fariaDeNovo);
  }
  for (const f of signals.feedback) {
    if (f.action === "favorited") continue; // já contado pela lista de favoritos
    add(f.recipeId, (f.action === "accepted" ? GOSTO.aceite : -GOSTO.recusa) * decay(f.createdAt, now));
  }

  // Gostar de uma receita ajuda um pouco as outras da mesma cozinha.
  const byCuisine = new Map<string, number[]>();
  for (const r of recipes) {
    const d = delta.get(r.id);
    if (r.cuisine && d !== undefined)
      byCuisine.set(r.cuisine, [...(byCuisine.get(r.cuisine) ?? []), clamp(0.5 + d) - 0.5]);
  }
  const out = new Map<string, number>();
  for (const r of recipes) {
    const own = delta.get(r.id);
    const list = r.cuisine ? byCuisine.get(r.cuisine) : undefined;
    const cuisine = list ? (list.reduce((a, b) => a + b, 0) / list.length) * GOSTO.cozinha : 0;
    if (own !== undefined || cuisine) out.set(r.id, clamp(0.5 + (own ?? 0) + cuisine));
  }
  return out;
}

/** Feitas nos últimos 7 dias, menos as favoritas (que podem repetir). */
export function recentlyCookedFor(signals: TasteSignals, now: Date): Set<string> {
  const limit = now.getTime() - 7 * DAY;
  return new Set(
    signals.cooked
      .filter((c) => c.cookedAt.getTime() >= limit && !signals.favorites.has(c.recipeId))
      .map((c) => c.recipeId),
  );
}

/** "Hoje não" vale por 12 horas. */
export function skippedLately(signals: TasteSignals, now: Date): Set<string> {
  const limit = now.getTime() - DAY / 2;
  return new Set(
    signals.feedback
      .filter((f) => (f.action === "skipped" || f.action === "rejected") && f.createdAt.getTime() >= limit)
      .map((f) => f.recipeId),
  );
}

export const REASONS = [
  { code: "too_long", label: "Muito demorado" },
  { code: "no_ingredients", label: "Não tenho os ingredientes" },
  { code: "not_in_mood", label: "Não estou a fim disso" },
] as const;
export type ReasonCode = (typeof REASONS)[number]["code"];

export type DeckCard = {
  id: string;
  totalMinutes: number;
  cuisine: string | null;
  badge: { kind: "all" | "swaps" | "missing"; count?: number };
};

/** Reordena as cartas que faltam conforme o motivo da recusa. Não tira nenhuma da pilha. */
export function reorderDeck<T extends DeckCard>(rest: readonly T[], reason: ReasonCode, refused: readonly T[]): T[] {
  const lacking = (c: T) =>
    c.badge.kind === "missing" ? 100 + (c.badge.count ?? 0) : c.badge.kind === "swaps" ? 1 : 0;
  const cuisines = new Set(refused.map((c) => c.cuisine).filter(Boolean));
  const key: Record<ReasonCode, (c: T) => number> = {
    too_long: (c) => c.totalMinutes,
    no_ingredients: lacking,
    not_in_mood: (c) => (c.cuisine && cuisines.has(c.cuisine) ? 1 : 0),
  };
  return [...rest].sort((a, b) => key[reason](a) - key[reason](b));
}
