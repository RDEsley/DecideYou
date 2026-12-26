/**
 * Porções e unidades. Uma função só alimenta receita, lista de compras e nutrição.
 * Sem dependência de banco: recebe dados simples e devolve texto pronto para a tela.
 */

export type Unit =
  "g" | "ml" | "un" | "xicara" | "colher_sopa" | "colher_cha" | "pitada" | "a_gosto" | "dente" | "fatia" | "maco";

export type ScalableItem = {
  quantity: number | null;
  unit: Unit;
  quantityG: number | null;
  scales: boolean;
  /** "ml" quando o equivalente métrico deve sair em mililitros (líquidos). */
  metric?: "g" | "ml";
  /** Ovos arredondam para inteiro e avisam. */
  isEgg?: boolean;
  /** Não existe meia: gema, folha de louro, canela em pau. */
  whole?: boolean;
};

export type ScaledItem = {
  amount: string;
  metric: string | null;
  note: string | null;
  /** Gramas equivalentes já escaladas (nutrição e lista de compras). */
  grams: number | null;
};

export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 12;

export function factorFor(servings: number, baseServings: number): number {
  const s = Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, Math.round(servings)));
  return s / baseServings;
}

const FRACTIONS: [number, string][] = [
  [0, ""],
  [1 / 4, "¼"],
  [1 / 3, "⅓"],
  [1 / 2, "½"],
  [2 / 3, "⅔"],
  [3 / 4, "¾"],
  [1, ""],
];

/** Arredonda para a fração de cozinha mais próxima (¼, ⅓, ½, ⅔, ¾). */
export function kitchenFraction(value: number, allowed: number[] = [0, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 1]): string {
  let whole = Math.floor(value);
  const rest = value - whole;
  let best = allowed[0]!;
  for (const a of allowed) if (Math.abs(a - rest) < Math.abs(best - rest)) best = a;
  if (best === 1) {
    whole += 1;
    best = 0;
  }
  if (whole === 0 && best === 0) best = allowed.find((a) => a > 0) ?? 0.25;
  const frac = FRACTIONS.find(([v]) => Math.abs(v - best) < 1e-9)?.[1] ?? "";
  if (whole === 0) return frac;
  return frac ? `${whole} ${frac}` : String(whole);
}

// Em pt-BR: "1 ½ xícara", plural só a partir de 2.
const plural = (n: number, one: string, many: string) => (n >= 2 ? many : one);

function formatMetric(value: number, unit: "g" | "ml"): string {
  const rounded =
    value >= 100 ? Math.round(value / 5) * 5 : value >= 10 ? Math.round(value) : Math.round(value * 10) / 10;
  // A partir de 1 kg / 1 litro, a unidade maior lê melhor ("1,2 kg").
  if (rounded >= 1000) {
    const big = Math.round(rounded / 50) / 20;
    return `${String(big).replace(".", ",")} ${unit === "g" ? "kg" : "L"}`;
  }
  return `${String(rounded).replace(".", ",")} ${unit}`;
}

function unitLabel(unit: Unit, qty: number): string {
  switch (unit) {
    case "xicara":
      return plural(qty, "xícara", "xícaras");
    case "colher_sopa":
      return plural(qty, "colher de sopa", "colheres de sopa");
    case "colher_cha":
      return plural(qty, "colher de chá", "colheres de chá");
    case "dente":
      return plural(qty, "dente", "dentes");
    case "fatia":
      return plural(qty, "fatia", "fatias");
    case "maco":
      return plural(qty, "maço", "maços");
    default:
      return "";
  }
}

export function scaleItem(item: ScalableItem, factor: number): ScaledItem {
  const f = item.scales ? factor : 1;
  const grams = item.quantityG == null ? null : item.quantityG * f;

  if (item.unit === "a_gosto") return { amount: "a gosto", metric: null, note: null, grams };
  if (item.unit === "pitada") {
    const note = !item.scales && factor > 2 ? "ajuste a gosto" : null;
    return { amount: "1 pitada", metric: null, note, grams };
  }

  const qty = (item.quantity ?? 0) * f;
  const fixedNote = !item.scales && factor > 2 ? "ajuste a gosto" : null;

  if (item.unit === "g" || item.unit === "ml") {
    return { amount: formatMetric(qty, item.unit), metric: null, note: fixedNote, grams };
  }

  if (item.isEgg) {
    const whole = Math.max(1, Math.round(qty));
    const off = Math.abs(whole - qty);
    const note =
      off >= 0.25
        ? `a conta exata dá ${kitchenFraction(qty)}, mas ${whole} ${whole > 1 ? "funcionam" : "funciona"} bem`
        : fixedNote;
    return { amount: `${whole} ${plural(whole, "ovo", "ovos")}`, metric: null, note, grams };
  }

  let amountNumber: string;
  if (item.whole) {
    amountNumber = String(Math.max(1, Math.round(qty)));
  } else if (item.unit === "colher_sopa" || item.unit === "colher_cha") {
    amountNumber = kitchenFraction(qty, [0, 1 / 2, 1]);
  } else if (item.unit === "xicara") {
    amountNumber = kitchenFraction(qty);
  } else {
    amountNumber = kitchenFraction(qty, [0, 1 / 2, 1]);
  }
  const numeric = qty < 1 ? 1 : qty;
  const label = unitLabel(item.unit, numeric);
  const metricUnit = item.metric ?? "g";
  const metric = grams == null || item.unit === "un" ? null : formatMetric(grams, metricUnit);
  return {
    amount: label ? `${amountNumber} ${label}` : amountNumber,
    metric,
    note: fixedNote,
    grams,
  };
}

/** Aviso de tempo/forma quando a receita muda muito de tamanho. */
export function scaleWarning(factor: number): string | null {
  if (factor >= 2)
    return "Com o dobro ou mais, use panela ou forma maior, ou faça em duas vezes. O tempo não dobra: confira pelo ponto descrito em cada passo.";
  if (factor <= 0.5)
    return "Com menos da metade, use panela menor e comece a conferir o ponto um pouco antes do tempo indicado.";
  return null;
}

/** Medidas que aceitam metade no meio de um passo; o resto (bolinhas, filés, tigelas) é sempre inteiro. */
const DIVISIBLE = /^(litro|xícara|colher|concha)$/;

/**
 * Quantidades dentro do texto de um passo vêm marcadas: "Ponha {2 litros} de água".
 * Troca cada marca pelo valor da porção escolhida: "Ponha 4 litros de água".
 */
export function scaleText(text: string, factor: number): string {
  return text.replace(/\{(\d+(?:,\d+)?) ([^}]+)\}/g, (_, raw: string, label: string) => {
    const value = Number(raw.replace(",", ".")) * factor;
    if (label === "g" || label === "ml") return formatMetric(value, label);
    const [first = "", ...rest] = label.split(" ");
    const one = first === "colheres" ? "colher" : first.replace(/s$/, "");
    const many = one === "colher" ? "colheres" : `${one}s`;
    const divisible = DIVISIBLE.test(one);
    const amount = divisible
      ? kitchenFraction(value, one === "xícara" ? undefined : [0, 1 / 2, 1])
      : String(Math.max(1, Math.round(value)));
    const count = divisible ? value : Math.round(value);
    return [amount, count >= 1.75 ? many : one, ...rest].join(" ");
  });
}
