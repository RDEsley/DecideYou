/**
 * Escrita curta de receitas. Cada ingrediente é uma linha:
 *
 *   slug; quantidade unidade; importância papel; preparo
 *   farinha-de-trigo; 2 xic; E base; peneirada
 *
 * Os gramas são calculados a partir do peso da unidade, da densidade ou da colher cheia, para ninguém
 * digitar conta errada. `=120` depois da unidade força o peso quando a conta não serve.
 */
import type { Unit } from "@/lib/engine/porcoes";
import { INGREDIENTS } from "./ingredientes";
import type { SeedRecipe, SeedRecipeIngredient, SeedStep } from "./types";

const UNITS: Record<string, Unit> = {
  g: "g",
  ml: "ml",
  un: "un",
  xic: "xicara",
  cs: "colher_sopa",
  cc: "colher_cha",
  dente: "dente",
  fatia: "fatia",
  maco: "maco",
  pitada: "pitada",
  gosto: "a_gosto",
};
const IMPORTANCE = { E: "essential", I: "important", O: "optional" } as const;

/** Gramas em 1 colher de sopa rasa (15 ml) do que não é líquido. 1 xícara = 16 colheres (240 ml). */
const SPOON: Record<string, number> = {
  acucar: 12,
  "acucar-mascavo": 12,
  "amendoim-torrado": 9,
  "amido-de-milho": 8,
  "arroz-branco": 12,
  "aveia-em-flocos": 6,
  "cacau-em-po": 6,
  canela: 7.5,
  cebolinha: 4,
  chia: 11,
  "chocolate-meio-amargo": 11,
  "coco-ralado": 5.5,
  coentro: 4,
  colorau: 7.5,
  cominho: 6,
  curcuma: 7.5,
  "curry-em-po": 6,
  "extrato-de-tomate": 16,
  "farinha-de-mandioca": 9,
  "farinha-de-rosca": 7,
  "farinha-de-trigo": 7.5,
  "fermento-quimico": 12,
  "flocao-de-milho": 8,
  fuba: 9,
  gergelim: 9,
  "goma-de-tapioca": 10,
  "iogurte-natural": 15,
  ketchup: 17,
  maionese: 14,
  manjericao: 1.5,
  mel: 21,
  mostarda: 15,
  nozes: 6.5,
  oregano: 3,
  "paprica-defumada": 7,
  "paprica-doce": 7,
  parmesao: 6,
  "pimenta-do-reino": 6,
  requeijao: 18,
  sal: 15,
  salsinha: 4,
  tahine: 15,
};

const bySlug = new Map(INGREDIENTS.map((i) => [i.slug, i]));

function grams(slug: string, qty: number, unit: Unit): number | null {
  const ing = bySlug.get(slug);
  const spoon = SPOON[slug] ?? (ing?.densityGPerMl ? ing.densityGPerMl * 15 : null);
  const times = (n: number | null | undefined) => (n == null ? null : Math.round(qty * n * 10) / 10);
  switch (unit) {
    case "g":
      return qty;
    case "ml":
      return times(ing?.densityGPerMl ?? 1);
    case "colher_sopa":
      return times(spoon);
    case "colher_cha":
      return times(spoon && spoon / 3);
    case "xicara":
      return times(spoon && spoon * 16);
    case "un":
    case "dente":
    case "fatia":
      return times(ing?.unitWeightG);
    default:
      return null;
  }
}

function parseLine(line: string): SeedRecipeIngredient {
  const [slug = "", amount = "", kind = "", prep] = line.split(";").map((x) => x.trim());
  const m = /^(?:([\d.]+) )?([a-z]+)(?:=([\d.]+))?$/.exec(amount);
  const unit = m && UNITS[m[2]!];
  const [imp, role] = kind.split(" ");
  if (!m || !unit || !(imp! in IMPORTANCE) || !role) throw new Error(`Linha de ingrediente inválida: "${line}"`);
  const free = unit === "pitada" || unit === "a_gosto";
  const qty = free ? null : Number(m[1]);
  return {
    i: slug,
    qty,
    unit,
    g: m[3] ? Number(m[3]) : qty == null ? null : grams(slug, qty, unit),
    imp: IMPORTANCE[imp as keyof typeof IMPORTANCE],
    role: role as SeedRecipeIngredient["role"],
    ...(prep ? { prep } : {}),
    ...(free ? { scales: false } : {}),
  };
}

/** Passo. Ter `cue` (o sinal de ponto) significa que o passo vai ao fogo. */
export function passo(text: string, uses = "", extra: Omit<SeedStep, "text" | "uses" | "cooking"> = {}): SeedStep {
  return {
    text,
    ...(uses ? { uses: uses.split(" ") } : {}),
    ...(extra.cue ? { cooking: true } : {}),
    ...extra,
  };
}

/** Linhas da receita com a chave usada em `uses`: `sal` na primeira vez, `sal#2` na segunda. */
export function linesOf(r: Pick<SeedRecipe, "groups">): { key: string; line: SeedRecipeIngredient }[] {
  const seen = new Map<string, number>();
  return r.groups
    .flatMap((g) => g.items)
    .map((line) => {
      const n = (seen.get(line.i) ?? 0) + 1;
      seen.set(line.i, n);
      return { key: n > 1 ? `${line.i}#${n}` : line.i, line };
    });
}

/** Todo preparo de iniciante começa igual: ler, separar e medir. Sai dos dados, para nunca ficar desatualizado. */
export function withSetup(r: SeedRecipe): SeedRecipe {
  const tools = r.utensils.map((u) => u.charAt(0).toLowerCase() + u.slice(1));
  const list = tools.length > 1 ? `${tools.slice(0, -1).join(", ")} e ${tools.at(-1)}` : tools[0];
  const setup = passo(
    `Leia a receita até o fim antes de começar. Separe ${list}. Depois meça todos os ingredientes e deixe à mão.`,
    linesOf(r)
      .map((l) => l.key)
      .join(" "),
  );
  return { ...r, beginner: [setup, ...r.beginner] };
}

type Draft = Omit<SeedRecipe, "groups" | "seasonings"> & {
  groups: Record<string, string>;
  /** [slug ou "" se não está na lista, nome, por quê]. "+" no slug marca o upgrade opcional. */
  seasonings: [string, string, string][];
};

export function receita(d: Draft): SeedRecipe {
  return {
    ...d,
    groups: Object.entries(d.groups).map(([title, text]) => ({
      title,
      items: text
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map(parseLine),
    })),
    seasonings: d.seasonings.map(([i, label, why]) => ({
      label,
      why,
      ...(i && i !== "+" ? { i } : {}),
      ...(i === "+" ? { upgrade: true } : {}),
    })),
  };
}
