import { BookOpenText, ChevronDown, Scale } from "lucide-react";
import type { Term } from "@/lib/kitchen/glossario";
import { cn } from "@/lib/utils";

/** Palavras de cozinha que aparecem no passo, explicadas a um toque. */
export function TermsHelp({ terms, large = false }: { terms: readonly Term[]; large?: boolean }) {
  if (!terms.length) return null;
  return (
    <details className="group rounded-2xl border-2 border-dashed border-line/50">
      <summary
        className={cn(
          "flex min-h-11 cursor-pointer list-none items-center gap-2 px-3 py-2 font-bold",
          large ? "text-base" : "text-sm",
        )}
      >
        <BookOpenText className="h-4 w-4 shrink-0 text-brand" aria-hidden />
        <span className="flex-1">
          O que quer dizer: {terms.map((t) => t.term.charAt(0).toLowerCase() + t.term.slice(1)).join(" · ")}?
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <dl className={cn("space-y-2 px-3 pb-3 leading-relaxed", large ? "text-lg" : "text-sm")}>
        {terms.map((t) => (
          <div key={t.term}>
            <dt className="inline font-display font-extrabold">{t.term}: </dt>
            <dd className="inline">{t.meaning}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

const MEASURES = [
  ["1 xícara", "240 ml. É um copo americano (o de boteco) cheio, mais 3 colheres de sopa."],
  ["1 colher de sopa", "A colher de comer, rasa: passe uma faca por cima para nivelar. São 15 ml."],
  ["1 colher de chá", "A colher pequena, rasa. São 5 ml: 3 dela fazem 1 de sopa."],
  ["½, ⅓, ¼", "Metade, um terço e um quarto da medida. ½ xícara são 8 colheres de sopa; ¼ são 4."],
  ["1 dente de alho", "Um gominho só, não a cabeça inteira."],
  ["1 pitada", "O que cabe entre dois dedos."],
  ["A gosto", "Ponha um pouquinho, prove e decida se quer mais."],
] as const;

export function MeasureGuide() {
  return (
    <details className="group mt-4 rounded-2xl border-2 border-line bg-surface-2">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-3 py-2 font-display font-bold">
        <Scale className="h-5 w-5 shrink-0 text-brand" aria-hidden />
        <span className="flex-1">Como medir sem balança</span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <dl className="space-y-2 px-3 pb-3 text-sm leading-relaxed">
        {MEASURES.map(([name, meaning]) => (
          <div key={name}>
            <dt className="inline font-display font-extrabold">{name}: </dt>
            <dd className="inline">{meaning}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
