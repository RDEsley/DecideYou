"use client";

import { ArrowRightLeft, TriangleAlert } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import type { RecipeIngredientView } from "@/lib/catalog/queries";
import { scaleItem, scaleText } from "@/lib/engine/porcoes";
import { homeMeasure } from "@/lib/kitchen/medidas";
import type { LineOutcome, SwapInfo } from "@/lib/kitchen/swaps";
import { cn } from "@/lib/utils";

export type DescribedLine = {
  amount: string;
  metric: string | null;
  name: string;
  prep: string;
  note: string | null;
  /** "200 g de espaguete", mas "2 cebolas". */
  of: boolean;
  /** A mesma quantidade em medida de casa ("1 lata"), quando ajuda. */
  home: string | null;
};

/** "2 xícaras de Arroz" lê mal: no meio da frase, só a primeira letra desce (Queijo Minas → queijo Minas). */
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Quantidade e nome de uma linha, já com porções e troca aplicadas. */
export function describeLine(item: RecipeIngredientView, factor: number, swap?: SwapInfo | null): DescribedLine {
  const scaled = scaleItem(item, factor * (swap?.ratio ?? 1));
  const count = (item.quantity ?? 0) * (item.scales ? factor : 1);
  let name = item.name;
  if (swap) name = swap.name;
  else if (item.isEgg)
    name = ""; // "3 ovos" já diz o nome
  else if (item.unit === "un" && count >= 1.75 && item.namePlural) name = item.namePlural;
  const note = item.prepNote && scaleText(item.prepNote, item.scales ? factor : 1);
  const prep = !note ? "" : swap ? ` (mesmo preparo: ${note})` : `, ${note}`;
  // O peso da troca é outro ingrediente: a medida de casa não valeria.
  const home = swap ? null : homeMeasure(item, { grams: scaled.grams, ml: item.unit === "ml" ? count : null });
  return {
    amount: scaled.amount,
    // No sal da água da massa, o peso é só o que o macarrão absorve: mostrar confundiria.
    metric: item.slug === "sal" && /água/.test(item.prepNote ?? "") ? null : scaled.metric,
    name: lowerFirst(name),
    prep,
    note: scaled.note,
    of: item.unit !== "un",
    home,
  };
}

export function LineText({ line }: { line: DescribedLine }) {
  const toTaste = line.amount === "a gosto";
  const exact = toTaste || line.amount === "1 pitada";
  return (
    <>
      {toTaste ? (
        <>
          <span className="inline-block first-letter:uppercase">{line.name}</span>{" "}
          <strong className="font-bold">a gosto</strong>
        </>
      ) : (
        <>
          <strong className="font-bold">{line.amount}</strong>
          {line.metric ? <span className="text-muted"> ({line.metric})</span> : null} {line.of ? "de " : ""}
          {line.name}
        </>
      )}
      {line.prep ? <span className="text-muted">{line.prep}</span> : null}
      {line.home ? (
        <span className="block text-sm text-muted">
          {exact ? "" : "Mais ou menos "}
          {line.home}
        </span>
      ) : null}
    </>
  );
}

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Aviso no alto da receita: ingredientes que a pessoa não pode ou não quer comer e ainda não trocou. */
export function ConflictNotice({
  items,
  conflicts,
  swapped,
}: {
  items: readonly { id: string; name: string }[];
  conflicts: Record<string, string>;
  swapped: (lineId: string) => boolean;
}) {
  const open = items.filter((i) => conflicts[i.id] && !swapped(i.id));
  if (!open.length) return null;
  return (
    <Alert tone="error">
      <p className="font-display text-base font-extrabold">Esta receita precisa de ajuste para você</p>
      <ul>
        {open.map((i) => (
          <li key={i.id}>
            <strong>{i.name}</strong>: {conflicts[i.id]}.
          </li>
        ))}
      </ul>
      <p>Escolha uma troca ou deixe de fora na lista de ingredientes.</p>
    </Alert>
  );
}

/** Motivo ao lado da linha, enquanto ela não for trocada. */
export function ConflictReason({ reason }: { reason: string }) {
  return (
    <span className="mt-0.5 flex items-start gap-1 text-sm font-bold text-danger">
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      {capital(reason)}
    </span>
  );
}

export function MissingHint({
  outcome,
  swap,
  onAccept,
  urgent = false,
  className = "mb-2 ml-9 text-sm",
}: {
  outcome: LineOutcome;
  swap: SwapInfo | null;
  onAccept: (s: SwapInfo | null) => void;
  /** A linha não serve para a pessoa: a troca aparece aberta mesmo que precise comprar. */
  urgent?: boolean;
  className?: string;
}) {
  const box = cn("rounded-xl border-2 border-dashed border-line/50 p-3", className);
  if (outcome.kind === "skip") return <p className={box}>É opcional: pode seguir sem.</p>;
  if (outcome.kind === "without") return <p className={box}>Dá para fazer sem; o prato fica um pouco mais simples.</p>;
  if (outcome.kind === "blocked")
    return (
      <p className={box}>
        Essencial e sem troca segura
        {outcome.blocked.length ? ` (${outcome.blocked.map((b) => `${b.name}: ${b.reason}`).join("; ")})` : ""}.
      </p>
    );
  if (swap)
    return (
      <div className={box}>
        <p>
          Usando <strong>{swap.name}</strong>
          {swap.ratioNote ? ` — ${swap.ratioNote}` : ""}.
        </p>
        {swap.flavorNote ? <p className="text-muted">{swap.flavorNote}</p> : null}
        {swap.extraStep ? <p className="font-semibold">Passo extra: {swap.extraStep}</p> : null}
      </div>
    );
  if (!("swap" in outcome)) return null;
  const options = [outcome.swap, ...outcome.alternatives].slice(0, 3);
  const choices = (
    <>
      <ul className="flex flex-wrap gap-2">
        {options.map((o) => (
          <li key={o.name}>
            <button
              type="button"
              onClick={() => onAccept(o)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-line bg-surface px-3 font-bold hover:bg-surface-2"
            >
              <ArrowRightLeft className="h-4 w-4" aria-hidden />
              {o.name}
              {o.inPantry ? <span className="text-xs text-secondary">(tem)</span> : null}
            </button>
          </li>
        ))}
      </ul>
      {outcome.blocked.length ? (
        <p className="mt-2 text-muted">
          Não sugeri {outcome.blocked.map((b) => `${b.name} (${b.reason})`).join(", ")}.
        </p>
      ) : null}
    </>
  );
  if (outcome.kind === "swap" || urgent)
    return (
      <div className={box}>
        <p className="mb-2 font-semibold">
          {outcome.kind === "swap" ? "Troque por algo que você tem:" : "Troca possível (precisa comprar):"}
        </p>
        {choices}
      </div>
    );
  // Comprar a troca é plano B: fica a um toque, sem alongar a lista.
  return (
    <details className={cn("group", className)}>
      <summary className="inline-flex min-h-9 cursor-pointer items-center gap-1 font-bold text-muted underline underline-offset-4">
        Ver troca possível
      </summary>
      <div className="mt-1 rounded-xl border-2 border-dashed border-line/50 p-3">{choices}</div>
    </details>
  );
}
