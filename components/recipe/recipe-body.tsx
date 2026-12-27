"use client";

import {
  AlertTriangle,
  ChefHat,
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
import { useSearchParams } from "next/navigation";
import { Suspense, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { setDensityAction } from "@/app/(app)/actions";
import type { RecipeIngredientView, RecipeStepView } from "@/lib/catalog/queries";
import { loadSession, saveSession, stepInOtherMode } from "@/lib/kitchen/cook-session";
import { onStoredDensity, readStoredDensity, storeDensity, type Density } from "@/lib/kitchen/density";
import type { SwapInfo, SwapPlan } from "@/lib/kitchen/swaps";
import { factorFor, MAX_SERVINGS, MIN_SERVINGS, scaleText, scaleWarning } from "@/lib/engine/porcoes";
import { termsByStep } from "@/lib/kitchen/glossario";
import { WHAT_IS } from "@/lib/kitchen/medidas";
import { useServerUpdate } from "@/lib/hooks/use-server-update";
import { cn } from "@/lib/utils";
import { RecipePlanning } from "@/components/planning/recipe-planning";
import { Button, buttonClasses } from "@/components/ui/button";
import { MeasureGuide, TermsHelp } from "./beginner-help";
import { FavoriteButton } from "./favorite-button";
import { ACCOUNT_ONLY, PersonalNotice, usePersonal } from "./personal";
import { ShareButton } from "./share-button";
import { ConflictNotice, ConflictReason, describeLine, LineText, MissingHint } from "./ingredient-line";

export type RecipeBodyProps = {
  title: string;
  recipeId: string;
  slug: string;
  baseServings: number;
  groups: { title: string; items: RecipeIngredientView[] }[];
  utensils: string[];
  seasonings: { label: string; why: string; upgrade: boolean }[];
  variations: string[];
  /** Uma lista por modo: o Iniciante tem mais passos, não só textos maiores. */
  steps: Record<Density, RecipeStepView[]>;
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
  published: boolean;
  mealTypes: string[];
  /** Trocas genéricas, sem despensa nem alergia. As da pessoa chegam depois (ver personal.tsx). */
  swapPlan: SwapPlan;
};

/** No celular as duas colunas viram uma só: o preparo vem logo depois dos ingredientes, e a leitura extra (`order-1`) fica no fim. */
const COLUMN = "max-lg:contents lg:flex lg:flex-col lg:gap-6";

/** "Alho, Sal": o mesmo ingrediente em duas linhas aparece uma vez só. */
function namesIn(step: RecipeStepView, items: readonly RecipeIngredientView[]) {
  return [...new Set(items.filter((i) => step.lineIds.includes(i.id)).map((i) => i.name))].join(", ");
}

function formatTimer(seconds: number) {
  const m = Math.round(seconds / 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ""}`.trim() : `${m} min`;
}

/**
 * Porções pedidas no link (vêm do plano, do histórico e de quem compartilhou). Lidas no navegador, porque a página
 * pronta é a mesma para qualquer link.
 */
function ServingsFromLink({ onChange }: { onChange: (servings: number | null) => void }) {
  const asked = useSearchParams().get("porcoes");
  const applied = useRef<string | null>(null);
  useLayoutEffect(() => {
    // A tela guardada volta com o que a pessoa escolheu: o mesmo link só vale uma vez.
    if (applied.current === asked) return;
    applied.current = asked;
    const n = Number(asked);
    onChange(asked && Number.isInteger(n) && n >= MIN_SERVINGS && n <= MAX_SERVINGS ? n : null);
  }, [asked, onChange]);
  return null;
}

export function RecipeBody(p: RecipeBodyProps) {
  const { personal, pending } = usePersonal();
  const userId = personal?.userId ?? null;
  const swapPlan = personal?.swapPlan ?? p.swapPlan;
  const [servings, setServings] = useState(p.baseServings);
  const [chosen, setChosen] = useState<Density | null>(null);
  const stored = useSyncExternalStore(onStoredDensity, readStoredDensity, () => null);
  // Escolha na tela > perfil (logado) > aparelho > iniciante.
  const density: Density = chosen ?? personal?.density ?? stored ?? "beginner";
  const [missing, setMissing] = useState<Set<string>>(() => new Set(swapPlan.initialMissing));
  const [accepted, setAccepted] = useState<Map<string, SwapInfo>>(new Map());
  // A despensa chegou ou mudou: remarca o que falta. Se voltou igual, as escolhas da pessoa ficam.
  useServerUpdate(swapPlan.initialMissing.join(), false, () => {
    setMissing(new Set(swapPlan.initialMissing));
    setAccepted(new Map());
  });
  const allItems = p.groups.flatMap((g) => g.items);
  const steps = p.steps[density];
  const blockedLines = allItems.filter((i) => missing.has(i.id) && swapPlan.outcomes[i.id]?.kind === "blocked");
  const toBuy = allItems.filter(
    (i) => missing.has(i.id) && swapPlan.outcomes[i.id]?.kind === "swap_buy" && !accepted.has(i.id),
  );

  // O que falta de verdade: opcional fica de fora e troca que já está em casa não se compra.
  const shopping = allItems
    .filter((i) => missing.has(i.id) && i.importance !== "optional" && !accepted.get(i.id)?.inPantry)
    .map((i) => ({ lineId: i.id, toId: accepted.get(i.id)?.toId ?? null }));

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
  const portions = servings > 1 ? `${servings} porções` : "1 porção";
  const beginner = density === "beginner";
  const terms = useMemo(() => termsByStep(p.steps.beginner.map((s) => s.text)), [p.steps.beginner]);

  function chooseDensity(d: Density) {
    setChosen(d);
    storeDensity(d);
    if (userId) void setDensityAction(d).catch(() => {});
  }

  /** Leva porções, trocas e faltas para o modo cozinha; mantém o passo e os timers se já tinha começado. */
  function handOff() {
    const previous = loadSession(p.slug);
    const before = p.steps[previous?.density ?? density].length;
    saveSession(p.slug, {
      servings,
      density,
      swaps: Object.fromEntries(accepted),
      missing: [...missing],
      autoMissing: pending,
      step: stepInOtherMode(previous?.step ?? 0, before, steps.length),
      timers: previous?.timers ?? [],
    });
  }

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <ServingsFromLink onChange={(n) => setServings(n ?? p.baseServings)} />
      </Suspense>
      <ConflictNotice items={allItems} conflicts={swapPlan.conflicts} swapped={(id) => accepted.has(id)} />
      <div className="flex flex-wrap gap-3">
        {/* <a> de propósito: o carregamento completo passa pelo service worker e funciona sem internet. */}
        <a
          href={`/cozinhar/${p.slug}`}
          onClick={handOff}
          className={cn(buttonClasses({ size: "lg" }), "min-w-0 max-sm:w-full max-sm:px-3")}
        >
          <ChefHat className="h-6 w-6" aria-hidden /> Começar a cozinhar
        </a>
        {personal?.userId ? (
          <FavoriteButton recipeId={p.recipeId} initial={personal.favorite} version={personal} />
        ) : pending ? (
          <Button variant="outline" size="lg" disabled className={cn(ACCOUNT_ONLY, "max-sm:grow max-sm:px-4")}>
            Favoritar
          </Button>
        ) : null}
        <ShareButton
          title={p.title}
          text={`Olha esta receita: ${p.title}, passo a passo no DecideYou.`}
          path={`/receita/${p.slug}${servings === p.baseServings ? "" : `?porcoes=${servings}`}`}
          className="max-sm:grow"
        />
      </div>

      <PersonalNotice />
      {userId && p.published ? (
        <RecipePlanning recipeId={p.recipeId} servings={servings} mealTypes={p.mealTypes} toBuy={shopping} />
      ) : null}

      {/* Controles */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-card bg-surface p-4 cartoon">
        <div className="flex min-w-0 flex-1 basis-72 flex-wrap items-center gap-x-3 gap-y-1">
          <span id={servingsId} className="font-display font-bold">
            Para quantas porções?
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
          <p className="w-full text-sm text-muted">
            1 porção serve 1 pessoa. Ingredientes e passos já estão na conta certa para {portions}.
            {servings === p.baseServings ? null : (
              <button
                type="button"
                onClick={() => setServings(p.baseServings)}
                className="ml-1.5 min-h-9 font-bold text-ink underline underline-offset-4"
              >
                Voltar para {p.baseServings}
              </button>
            )}
          </p>
        </div>
        <fieldset className="flex rounded-full border-2 border-line bg-surface-2 p-1">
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
          className="flex items-start gap-2 rounded-2xl border-2 border-line bg-surface-2 px-4 py-3 text-sm font-semibold"
          role="status"
        >
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {warning}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className={COLUMN}>
          {/* Ingredientes */}
          <Section title={`Ingredientes para ${portions}`}>
            {accepted.size ? (
              <div className="mb-3 rounded-xl border-2 border-line bg-surface-2 p-3 text-sm" role="status">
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
                        className="inline-flex min-h-9 items-center gap-1 rounded-full border-2 border-line px-2 text-xs font-bold"
                      >
                        <Undo2 className="h-3.5 w-3.5" aria-hidden /> Desfazer
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {blockedLines.length ? (
              <div className="mb-3 rounded-xl border-2 border-line bg-primary/20 p-3 text-sm" role="alert">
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
              {userId
                ? "Já desmarquei o que falta na sua despensa ou não serve para você."
                : "Desmarque o que não tiver em casa."}
            </p>
            {p.groups.map((g) => (
              <div key={g.title} className="mb-4 last:mb-0">
                <h3 className="mb-2 font-display text-sm font-extrabold tracking-wide text-muted uppercase">
                  {g.title}
                </h3>
                <ul className="space-y-1.5">
                  {g.items.map((item) => {
                    const swap = accepted.get(item.id);
                    const line = describeLine(item, factor, swap);
                    const have = !missing.has(item.id);
                    const outcome = swapPlan.outcomes[item.id];
                    const conflict = swapPlan.conflicts[item.id];
                    return (
                      <li key={item.id}>
                        <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-1 py-1.5 hover:bg-surface-2">
                          <input
                            type="checkbox"
                            className="mt-1 h-5 w-5 shrink-0 accent-[var(--brand)]"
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
                          <span className="leading-snug">
                            <span className={cn(!have && !swap && "text-muted line-through")}>
                              <LineText line={line} />
                            </span>
                            {item.importance === "optional" ? (
                              <span className="ml-1.5 rounded-full border border-line/40 px-1.5 text-xs font-bold text-muted">
                                opcional
                              </span>
                            ) : null}
                            {line.note ? <span className="block text-sm text-muted">{line.note}</span> : null}
                            {conflict && !swap ? <ConflictReason reason={conflict} /> : null}
                          </span>
                        </label>
                        {beginner && WHAT_IS[item.slug] && !swap ? (
                          <details className="ml-9 text-sm">
                            <summary className="inline-flex min-h-9 cursor-pointer items-center font-bold text-muted underline underline-offset-4">
                              O que é?<span className="sr-only"> {item.name}</span>
                            </summary>
                            <p className="pb-2 leading-relaxed">{WHAT_IS[item.slug]}</p>
                          </details>
                        ) : null}
                        {!have && outcome ? (
                          <MissingHint
                            outcome={outcome}
                            swap={swap ?? null}
                            urgent={Boolean(conflict)}
                            onAccept={(s) => accept(item.id, s)}
                          />
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            {beginner ? <MeasureGuide /> : null}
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

          <Section title="Temperos e por quê" className="max-lg:order-1">
            <ul className="space-y-3">
              {p.seasonings.map((s) => (
                <li key={s.label} className={cn(s.upgrade && "rounded-2xl border-2 border-dashed border-line/40 p-3")}>
                  <p className="font-display font-extrabold">
                    {s.upgrade ? <Sparkles className="mr-1 inline h-4 w-4 text-brand" aria-hidden /> : null}
                    {s.label}
                    {s.upgrade ? (
                      <span className="ml-1 text-sm font-bold text-muted">(toque especial, opcional)</span>
                    ) : null}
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

        <div className={COLUMN}>
          {/* Preparo */}
          <Section title="Modo de preparo">
            <ol className="space-y-5">
              {steps.map((step, i) => (
                <li key={step.id} className="flex gap-3">
                  <span
                    aria-hidden
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-line bg-accent font-display font-extrabold text-accent-ink"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="text-[1.05rem] leading-relaxed">
                      <span className="sr-only">Passo {i + 1}: </span>
                      {scaleText(step.text, factor)}
                    </p>
                    <div className="flex flex-wrap gap-2 text-sm font-semibold">
                      {step.timerSeconds ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-0.5">
                          <Timer className="h-3.5 w-3.5" aria-hidden /> {formatTimer(step.timerSeconds)}
                        </span>
                      ) : null}
                      {density === "beginner" && step.lineIds.length && step.lineIds.length < allItems.length ? (
                        <span className="text-muted">Usa: {namesIn(step, allItems)}</span>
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
                    {beginner ? <TermsHelp terms={terms[i] ?? []} /> : null}
                    {step.technique ? (
                      <details className="group rounded-2xl border-2 border-line bg-surface-2">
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
            <Section title="Acompanha bem" className="max-lg:order-1">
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

          <Section title="Sobras e armazenamento" className="max-lg:order-1">
            {p.leftoversNote ? <p>{p.leftoversNote}</p> : null}
            {p.storageNote ? <p className="mt-2 text-sm text-muted">{p.storageNote}</p> : null}
            {p.safetyNote ? (
              <p className="mt-3 flex items-start gap-1.5 text-sm font-semibold">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden /> {p.safetyNote}
              </p>
            ) : null}
          </Section>

          <details className="group rounded-card bg-surface cartoon max-lg:order-1">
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
      className="grid h-11 w-11 place-items-center rounded-full border-2 border-line bg-surface shadow-cartoon-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Section({
  title,
  Icon,
  className,
  children,
}: {
  title: string;
  Icon?: typeof Utensils;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("rounded-card bg-surface p-5 cartoon", className)}>
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-extrabold">
        {Icon ? <Icon className="h-5 w-5 text-brand" aria-hidden /> : null}
        {title}
      </h2>
      {children}
    </section>
  );
}
