/**
 * Lista de compras: soma o mesmo ingrediente de várias receitas (tudo em gramas) e
 * devolve na unidade em que se compra. Puro, sem banco.
 */

export type BuyableIngredient = {
  id: string;
  name: string;
  namePlural: string | null;
  section: string;
  defaultUnit: string;
  unitWeightG: number | null;
  densityGPerMl: number | null;
};

export type ShoppingRow = {
  id: string;
  ingredientId: string | null;
  customName: string | null;
  /** Null = "a gosto" ou item escrito à mão. */
  quantityG: number | null;
  section: string | null;
  checked: boolean;
  recipeIds: readonly string[];
};

export type ShoppingPrefs = {
  /** Seções na ordem do mercado da pessoa. */
  order: readonly string[];
  /** Nome do catálogo → nome escolhido. */
  names: Readonly<Record<string, string>>;
  /** Ingrediente → seção escolhida. */
  overrides: Readonly<Record<string, string>>;
};

export const EMPTY_PREFS: ShoppingPrefs = { order: [], names: {}, overrides: {} };
export const DEFAULT_ORDER = [
  "Hortifrúti",
  "Açougue",
  "Frios e queijos",
  "Ovos e laticínios",
  "Padaria",
  "Mercearia",
  "Bebidas",
  "Outros",
];
export const OTHER = "Outros";

export type ShoppingLine = {
  key: string;
  /** Linhas do banco somadas aqui. */
  ids: string[];
  ingredientId: string | null;
  name: string;
  amount: string;
  checked: boolean;
  recipeIds: string[];
};
export type ShoppingSection = { name: string; lines: ShoppingLine[] };

const number = (n: number) => String(n).replace(".", ",");

/** Arredonda sempre para cima: na compra, faltar é pior que sobrar. */
export function buyAmount(grams: number | null, ing: BuyableIngredient): string {
  if (grams == null || grams <= 0) return "";
  if (ing.defaultUnit === "un" && ing.unitWeightG) {
    // A folga evita comprar 3 quando a soma dá 2,02 por arredondamento da receita.
    return String(Math.max(1, Math.ceil(grams / ing.unitWeightG - 0.1)));
  }
  const ml = ing.defaultUnit === "ml";
  const value = ml ? grams / (ing.densityGPerMl ?? 1) : grams;
  const step = value < 50 ? 5 : value < 500 ? 10 : 50;
  const rounded = Math.ceil(value / step - 1e-6) * step;
  if (rounded >= 1000) return `${number(Math.ceil(rounded / 100) / 10)} ${ml ? "L" : "kg"}`;
  return `${rounded} ${ml ? "ml" : "g"}`;
}

export function sectionOf(
  row: Pick<ShoppingRow, "ingredientId" | "section">,
  catalogSection: string,
  p: ShoppingPrefs,
) {
  const chosen = row.ingredientId ? p.overrides[row.ingredientId] : row.section;
  if (chosen) return chosen;
  return p.names[catalogSection] ?? catalogSection;
}

export function buildSections(
  rows: readonly ShoppingRow[],
  ingredients: ReadonlyMap<string, BuyableIngredient>,
  prefs: ShoppingPrefs,
): ShoppingSection[] {
  const groups = new Map<string, ShoppingRow[]>();
  for (const r of rows) {
    const key = r.ingredientId ?? r.id;
    groups.set(key, [...(groups.get(key) ?? []), r]);
  }

  const sections = new Map<string, ShoppingLine[]>();
  for (const [key, group] of groups) {
    const first = group[0]!;
    const ing = first.ingredientId ? ingredients.get(first.ingredientId) : undefined;
    if (first.ingredientId && !ing) continue; // saiu do catálogo
    // Se ainda falta comprar uma parte, a linha mostra só essa parte.
    const open = group.filter((r) => !r.checked);
    const counted = open.length ? open : group;
    const withGrams = counted.filter((r) => r.quantityG != null);
    const grams = withGrams.length ? withGrams.reduce((sum, r) => sum + r.quantityG!, 0) : null;
    const amount = ing ? buyAmount(grams, ing) : "";
    const line: ShoppingLine = {
      key,
      ids: counted.map((r) => r.id),
      ingredientId: first.ingredientId,
      name: ing
        ? (ing.defaultUnit === "un" && Number(amount) > 1 && ing.namePlural) || ing.name
        : (first.customName ?? ""),
      amount,
      checked: open.length === 0,
      recipeIds: [...new Set(counted.flatMap((r) => r.recipeIds))],
    };
    const section = sectionOf(first, ing?.section ?? OTHER, prefs);
    sections.set(section, [...(sections.get(section) ?? []), line]);
  }

  const order = [...prefs.order, ...DEFAULT_ORDER.map((s) => prefs.names[s] ?? s)];
  const position = (name: string) => (order.includes(name) ? order.indexOf(name) : order.length);
  return [...sections]
    .map(([name, lines]) => ({ name, lines: lines.sort((a, b) => a.name.localeCompare(b.name, "pt-BR")) }))
    .sort((a, b) => position(a.name) - position(b.name) || a.name.localeCompare(b.name, "pt-BR"));
}

/** Texto para mandar no WhatsApp: só o que falta comprar. */
export function shareText(sections: readonly ShoppingSection[]): string {
  const blocks = sections
    .map((s) => ({ name: s.name, lines: s.lines.filter((l) => !l.checked) }))
    .filter((s) => s.lines.length)
    .map((s) => `*${s.name}*\n${s.lines.map((l) => `- ${l.name}${l.amount ? ` (${l.amount})` : ""}`).join("\n")}`);
  return blocks.length ? `Lista de compras\n\n${blocks.join("\n\n")}` : "";
}

/** Renomeia uma seção onde quer que ela apareça; nome já existente junta as duas. */
export function renameSection(p: ShoppingPrefs, from: string, to: string): ShoppingPrefs {
  const names = { ...p.names };
  for (const s of DEFAULT_ORDER) if ((names[s] ?? s) === from) names[s] = to;
  return {
    names,
    overrides: Object.fromEntries(Object.entries(p.overrides).map(([id, s]) => [id, s === from ? to : s])),
    order: [...new Set(p.order.map((s) => (s === from ? to : s)))],
  };
}
