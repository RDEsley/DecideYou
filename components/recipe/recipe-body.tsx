"use client";

import {
  AlertTriangle,
  ArrowRightLeft,
  ChevronDown,
  ShoppingBasket,
  Undo2,
  Lightbulb,
  Minus,
  Plus,
  Sparkles,
  Timer,
  Utensils,
} from "lucide-react";
import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { setDensityAction } from "@/app/(app)/actions";
import type { RecipeIngredientView } from "@/lib/catalog/queries";
import type { LineOutcome, SwapInfo, SwapPlan } from "@/lib/kitchen/swaps";
import { factorFor, MAX_SERVINGS, MIN_SERVINGS, scaleItem, scaleWarning } from "@/lib/engine/porcoes";
import { cn } from "@/lib/utils";

type Density = "beginner" | "expert";

export type RecipeBodyProps = {
  baseServings: number;
  groups: { title: string; items: RecipeIngredientView[] }[];
  utensils: string[];
  seasonings: { label: string; why: string; upgrade: boolean }[];
  variations: string[];
  steps: {
    id: string;
    position: number;
    textShort: string;
    textBeginner: string;
    sensoryCue: string | null;
    timerSeconds: number | null;
    warning: string | null;
    commonMistake: string | null;
    technique: { slug: string; title: string; body: string } | null;
    ingredients: string[];
  }[];
  platingTip: string | null;
  pairings: { kind: string; text: string | null; recipe: { slug: string; title: string; status: string } | null }[];
  leftoversNote: string | null;
  storageNote: string | null;
  safetyNote: string | null;
  nutrition: {
    kcal: number;
    protein: number;
    carb: number;
    fat: number;
    fiber: number;
    sodiumMg: number;
    missingCount: number;
  };
  initialDensity: Density | null;
  loggedIn: boolean;
  swapPlan: SwapPlan;
};

const DENSITY_KEY = "decideyou:density";

function subscribeStorage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function readStoredDensity(): Density | null {
  const saved = localStorage.getItem(DENSITY_KEY);
  return saved === "beginner" || saved === "expert" ? saved : null;
}

function formatTimer(seconds: number) {
  const m = Math.round(seconds / 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ""}`.trim() : `${m} min`;
}

export function RecipeBody(p: RecipeBodyProps) {
  const [servings, setServings] = useState(p.baseServings);
  const [chosen, setChosen] = useState<Density | null>(null);
  const stored = useSyncExternalStore(subscribeStorage, readStoredDensity, () => null);
  // Escolha na tela > perfil (logado) > aparelho (visitante) > iniciante.
  const density: Density = chosen ?? p.initialDensity ?? (p.loggedIn ? null : stored) ?? "beginner";
  const [missing, setMissing] = useState<Set<string>>(() => new Set(p.swapPlan.initialMissing));
  const [accepted, setAccepted] = useState<Map<string, SwapInfo>>(new Map());
  const allItems = p.groups.flatMap((g) => g.items);
  const blockedLines = allItems.filter((i) => missing.has(i.id) && p.swapPlan.outcomes[i.id]?.kind === "blocked");
  const toBuy = allItems.filter(
    (i) => missing.has(i.id) && p.swapPlan.outcomes[i.id]?.kind === "swap_buy" && !accepted.has(i.id),
  );

  function accept(lineId: string, swap: SwapInfo | null) {
    setAccepted((prev) => {
      const next = new Map(prev);
      if (swap) next.set(lineId, swap);
      else next.delete(lineId);
      return next;
    });
  }
  const factor = factorFor(servings, p.baseServings);
  const warning = scaleWarning(factor);
  const servingsId = useId();

  function chooseDensity(d: Density) {
    setChosen(d);
    if (p.loggedIn) void setDensityAction(d);
    else localStorage.setItem(DENSITY_KEY, d);
  }

  return (
    <div className="space-y-6">
      {/* Controles */}
      <div className="cartoon flex flex-wrap items-center justify-between gap-4 rounded-card bg-surface p-4">
        <div className="flex items-center gap-3">
          <span id={servingsId} className="font-display font-bold">
            Porções
          </span>
          <div className="flex items-center gap-1" role="group" aria-labelledby={servingsId}>
            <StepperButton
              label="Menos uma porção"
              disabled={servings <= MIN_SERVINGS}
              onClick={() => setServings((s) => s - 1)}
            >
              <Minus className="h-4 w-4" aria-hidden />
            </StepperButton>
            <output aria-live="polite" className="w-10 text-center font-display text-2xl font-extrabold">
              {servings}
            </output>
            <StepperButton
              label="Mais uma porção"
              disabled={servings >= MAX_SERVINGS}
              onClick={() => setServings((s) => s + 1)}
            >
              <Plus className="h-4 w-4" aria-hidden />
            </StepperButton>
          </div>
        </div>
        <fieldset className="flex rounded-full border-2 border-ink bg-surface-2 p-1">
          <legend className="sr-only">Modo de leitura</legend>
          {(
            [
              ["beginner", "Modo Iniciante"],
              ["expert", "Modo Já cozinho"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1.5 font-display text-sm font-bold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-accent",
                density === value ? "bg-ink text-bg" : "text-ink",
              )}
            >
              <input
                type="radio"
                name="density"
                className="sr-only"
                checked={density === value}
                onChange={() => chooseDensity(value)}
              />
              {label}
            </label>
          ))}
        </fieldset>
      </div>
      {warning ? (
        <p
          className="flex items-start gap-2 rounded-2xl border-2 border-ink bg-surface-2 px-4 py-3 text-sm font-semibold"
          role="status"
        >
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {warning}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-6">
          {/* Ingredientes */}
          <Section title="Ingredientes">
            {accepted.size ? (
              <div className="mb-3 rounded-xl border-2 border-ink bg-surface-2 p-3 text-sm" role="status">
                <p className="font-display font-extrabold">Trocas feitas</p>
                <ul className="mt-1 space-y-1">
                  {[...accepted].map(([lineId, swap]) => (
                    <li key={lineId} className="flex flex-wrap items-center gap-2">
                      <span>
                        {allItems.find((i) => i.id === lineId)?.name} → <strong>{swap.name}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => accept(lineId, null)}
                        className="inline-flex min-h-9 items-center gap-1 rounded-full border-2 border-ink px-2 text-xs font-bold"
                      >
                        <Undo2 className="h-3.5 w-3.5" aria-hidden /> Desfazer
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {blockedLines.length ? (
              <div className="mb-3 rounded-xl border-2 border-ink bg-primary-soft/20 p-3 text-sm" role="alert">
                <p className="font-bold">
                  Sem {blockedLines.map((i) => i.name.toLowerCase()).join(" e ")} esta receita não funciona, e não há
                  troca segura.
                </p>
                <Link href="/hoje?atalho=despensa" className="mt-1 inline-block font-bold underline underline-offset-4">
                  Ver o que dá para fazer com o que eu tenho
                </Link>
              </div>
            ) : null}
            {toBuy.length ? (
              <p className="mb-3 flex items-start gap-2 rounded-xl bg-surface-2 px-3 py-2 text-sm font-semibold">
                <ShoppingBasket className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                Para comprar: {toBuy.map((i) => i.name.toLowerCase()).join(", ")} (ou a troca sugerida).
              </p>
            ) : null}
            <p className="-mt-2 mb-3 text-sm text-muted">
              {p.loggedIn ? "Já desmarquei o que não está na sua despensa." : "Desmarque o que não tiver em casa."}
            </p>
            {p.groups.map((g) => (
              <div key={g.title} className="mb-4 last:mb-0">
                <h3 className="mb-2 font-display text-sm font-extrabold tracking-wide text-muted uppercase">
                  {g.title}
                </h3>
                <ul className="space-y-1.5">
                  {g.items.map((item) => {
                    const swap = accepted.get(item.id);
                    const scaled = scaleItem(item, factor * (swap?.ratio ?? 1));
                    const have = !missing.has(item.id);
                    const outcome = p.swapPlan.outcomes[item.id];
                    const count = (item.quantity ?? 0) * (item.scales ? factor : 1);
                    // "3 ovos" já diz o nome; unidades no plural a partir de 2.
                    const name = swap
                      ? swap.name.toLowerCase()
                      : item.isEgg
                        ? ""
                        : item.unit === "un" && count >= 1.75 && item.namePlural
                          ? item.namePlural
                          : item.name;
                    return (
                      <li key={item.id}>
                        <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-1 py-1.5 hover:bg-surface-2">
                          <input
                            type="checkbox"
                            className="mt-1 h-5 w-5 shrink-0 accent-[var(--primary)]"
                            checked={have}
                            onChange={() =>
                              setMissing((prev) => {
                                const next = new Set(prev);
                                if (next.has(item.id)) {
                                  next.delete(item.id);
                                  accept(item.id, null);
                                } else next.add(item.id);
                                return next;
                              })
                            }
                          />
                          <span className={cn("leading-snug", !have && !swap && "text-muted line-through")}>
                            <strong className="font-bold">{scaled.amount}</strong>
                            {scaled.metric ? <span className="text-muted"> ({scaled.metric})</span> : null} {name}
                            {item.prepNote ? (
                              <span className="text-muted">
                                {swap ? ` (mesmo preparo: ${item.prepNote})` : `, ${item.prepNote}`}
                              </span>
                            ) : null}
                            {item.importance === "optional" ? (
                              <span className="ml-1.5 rounded-full border border-ink/40 px-1.5 text-xs font-bold text-muted">
                                opcional
                              </span>
                            ) : null}
                            {scaled.note ? <span className="block text-sm text-muted">{scaled.note}</span> : null}
                          </span>
                        </label>
                        {!have && outcome ? (
                          <MissingHint outcome={outcome} swap={swap ?? null} onAccept={(s) => accept(item.id, s)} />
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </Section>

          {p.utensils.length ? (
            <Section title="Utensílios" Icon={Utensils}>
              <ul className="list-disc space-y-1 pl-5">
                {p.utensils.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </Section>
          ) : null}

          <Section title="Temperos e por quê">
            <ul className="space-y-3">
              {p.seasonings.map((s) => (
                <li key={s.label} className={cn(s.upgrade && "rounded-2xl border-2 border-dashed border-ink/40 p-3")}>
                  <p className="font-display font-extrabold">
                    {s.upgrade ? <Sparkles className="mr-1 inline h-4 w-4 text-primary" aria-hidden /> : null}
                    {s.label}
                    {s.upgrade ? <span className="ml-1 text-sm font-bold text-muted">(upgrade opcional)</span> : null}
                  </p>
                  <p className="text-sm">{s.why}</p>
                </li>
              ))}
            </ul>
            {p.variations.length ? (
              <>
                <h3 className="mt-4 mb-1 font-display font-extrabold">Se quiser variar</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {p.variations.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </Section>
        </div>

        <div className="space-y-6">
          {/* Preparo */}
          <Section title="Modo de preparo">
            <ol className="space-y-5">
              {p.steps.map((step) => (
                <li key={step.id} className="flex gap-3">
                  <span
                    aria-hidden
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-accent font-display font-extrabold text-[#2B2118]"
                  >
                    {step.position}
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="text-[1.05rem] leading-relaxed">
                      <span className="sr-only">Passo {step.position}: </span>
                      {density === "expert" ? step.textShort : step.textBeginner}
                    </p>
                    <div className="flex flex-wrap gap-2 text-sm font-semibold">
                      {step.timerSeconds ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-0.5">
                          <Timer className="h-3.5 w-3.5" aria-hidden /> {formatTimer(step.timerSeconds)}
                        </span>
                      ) : null}
                      {density === "beginner" && step.ingredients.length ? (
                        <span className="text-muted">Usa: {step.ingredients.join(", ")}</span>
                      ) : null}
                    </div>
                    {step.sensoryCue && density === "beginner" ? (
                      <p className="text-sm">
                        <strong className="font-display">Ponto certo:</strong> {step.sensoryCue}.
                      </p>
                    ) : null}
                    {step.warning ? (
                      <p className="flex items-start gap-1.5 text-sm font-semibold text-danger">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                        <span>
                          <span className="sr-only">Atenção: </span>
                          {step.warning}
                        </span>
                      </p>
                    ) : null}
                    {step.commonMistake && density === "beginner" ? (
                      <p className="text-sm text-muted">
                        <strong className="font-display text-ink">Erro comum:</strong> {step.commonMistake}
                      </p>
                    ) : null}
                    {step.technique ? (
                      <details className="group rounded-2xl border-2 border-ink bg-surface-2">
                        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 font-display text-sm font-bold">
                          <span>Como faço isso? · {step.technique.title}</span>
                          <ChevronDown
                            className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                            aria-hidden
                          />
                        </summary>
                        <p className="px-3 pb-3 text-sm leading-relaxed">{step.technique.body}</p>
                      </details>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          {p.platingTip ? (
            <Section title="Finalização e apresentação">
              <p>{p.platingTip}</p>
            </Section>
          ) : null}

          {p.pairings.length ? (
            <Section title="Acompanha bem">
              <ul className="space-y-1.5">
                {p.pairings.map((pair, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-display font-bold text-muted">
                      {pair.kind === "drink" ? "Bebida:" : pair.kind === "dessert" ? "Sobremesa:" : "Junto:"}
                    </span>
                    {pair.recipe && pair.recipe.status === "published" ? (
                      <Link href={`/receita/${pair.recipe.slug}`} className="font-bold underline underline-offset-4">
                        {pair.recipe.title}
                      </Link>
                    ) : (
                      <span>{pair.recipe?.title ?? pair.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          <Section title="Sobras e armazenamento">
            {p.leftoversNote ? <p>{p.leftoversNote}</p> : null}
            {p.storageNote ? <p className="mt-2 text-sm text-muted">{p.storageNote}</p> : null}
            {p.safetyNote ? (
              <p className="mt-3 flex items-start gap-1.5 text-sm font-semibold">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden /> {p.safetyNote}
              </p>
            ) : null}
          </Section>

          <details className="cartoon group rounded-card bg-surface">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 p-5 font-display text-xl font-extrabold">
              Nutrição por porção
              <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="px-5 pb-5">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
                {(
                  [
                    ["Calorias", `${p.nutrition.kcal} kcal`],
                    ["Proteína", `${p.nutrition.protein} g`],
                    ["Carboidratos", `${p.nutrition.carb} g`],
                    ["Gorduras", `${p.nutrition.fat} g`],
                    ["Fibras", `${p.nutrition.fiber} g`],
                    ["Sódio", `${p.nutrition.sodiumMg} mg`],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="font-display text-lg font-extrabold">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-muted">
                Valores estimados a partir dos ingredientes crus, por porção da receita original
                {p.nutrition.missingCount
                  ? `; nutrição parcial: ${p.nutrition.missingCount} ingrediente(s) sem dado`
                  : ""}
                . Sal “a gosto” não entra na conta. O DecideYou não substitui orientação de nutricionista ou médico.
              </p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}

function MissingHint({
  outcome,
  swap,
  onAccept,
}: {
  outcome: LineOutcome;
  swap: SwapInfo | null;
  onAccept: (s: SwapInfo | null) => void;
}) {
  const box = "ml-9 mb-2 rounded-xl border-2 border-dashed border-ink/50 p-3 text-sm";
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
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-surface px-3 font-bold hover:bg-surface-2"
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

function StepperButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-surface shadow-cartoon-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Section({ title, Icon, children }: { title: string; Icon?: typeof Utensils; children: React.ReactNode }) {
  return (
    <section className="cartoon rounded-card bg-surface p-5">
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-extrabold">
        {Icon ? <Icon className="h-5 w-5 text-primary" aria-hidden /> : null}
        {title}
      </h2>
      {children}
    </section>
  );
}
