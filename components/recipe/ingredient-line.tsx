"use client";

import { ArrowRightLeft } from "lucide-react";
import type { RecipeIngredientView } from "@/lib/catalog/queries";
import { scaleItem } from "@/lib/engine/porcoes";
import type { LineOutcome, SwapInfo } from "@/lib/kitchen/swaps";
import { cn } from "@/lib/utils";

export type DescribedLine = { amount: string; metric: string | null; name: string; prep: string; note: string | null };

/** Quantidade e nome de uma linha, já com porções e troca aplicadas. */
export function describeLine(item: RecipeIngredientView, factor: number, swap?: SwapInfo | null): DescribedLine {
  const scaled = scaleItem(item, factor * (swap?.ratio ?? 1));
  const count = (item.quantity ?? 0) * (item.scales ? factor : 1);
  let name = item.name;
  if (swap) name = swap.name.toLowerCase();
  else if (item.isEgg)
    name = ""; // "3 ovos" já diz o nome
  else if (item.unit === "un" && count >= 1.75 && item.namePlural) name = item.namePlural;
  const prep = !item.prepNote ? "" : swap ? ` (mesmo preparo: ${item.prepNote})` : `, ${item.prepNote}`;
  return { amount: scaled.amount, metric: scaled.metric, name, prep, note: scaled.note };
}

export function LineText({ line }: { line: DescribedLine }) {
  return (
    <>
      <strong className="font-bold">{line.amount}</strong>
      {line.metric ? <span className="text-muted"> ({line.metric})</span> : null} {line.name}
      {line.prep ? <span className="text-muted">{line.prep}</span> : null}
    </>
  );
}

export function MissingHint({
  outcome,
  swap,
  onAccept,
  className = "mb-2 ml-9 text-sm",
}: {
  outcome: LineOutcome;
  swap: SwapInfo | null;
  onAccept: (s: SwapInfo | null) => void;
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
  return (
    <div className={box}>
      <p className="mb-2 font-semibold">
        {outcome.kind === "swap" ? "Troque por algo que você tem:" : "Troca possível (precisa comprar):"}
      </p>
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
    </div>
  );
}
