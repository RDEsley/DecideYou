"use client";

import { AlertTriangle, ArrowLeft, ArrowRight, BellRing, ChevronDown, Timer, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ConflictNotice,
  ConflictReason,
  describeLine,
  LineText,
  MissingHint,
} from "@/components/recipe/ingredient-line";
import { PersonalNotice, usePersonal } from "@/components/recipe/personal";
import { TermsHelp } from "@/components/recipe/beginner-help";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import type { RecipeIngredientView, RecipeStepView } from "@/lib/catalog/queries";
import { factorFor, scaleText } from "@/lib/engine/porcoes";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { termsIn } from "@/lib/kitchen/glossario";
import {
  clearSession,
  formatClock,
  loadSession,
  previewScript,
  saveSession,
  type CookSession,
} from "@/lib/kitchen/cook-session";
import { onStoredDensity, readStoredDensity } from "@/lib/kitchen/density";
import type { SwapInfo, SwapPlan } from "@/lib/kitchen/swaps";
import { cn } from "@/lib/utils";
import { CookFinish } from "./cook-finish";
import { useTimers, useWakeLock } from "./use-cook-helpers";
import { Skeleton } from "@/components/ui/skeleton";

export type CookModeProps = {
  recipe: {
    id: string;
    slug: string;
    title: string;
    baseServings: number;
    items: RecipeIngredientView[];
    steps: Record<"beginner" | "expert", RecipeStepView[]>;
    platingTip: string | null;
  };
  /** Trocas genéricas. As da pessoa, com alergias e despensa, chegam depois (ver personal.tsx). */
  swapPlan: SwapPlan;
  /** Ingredientes básicos (sal, óleo…) não entram na pergunta "o que acabou?". */
  basicIds: string[];
};

/** A sessão vive no aparelho, então a tela completa só monta no cliente. Até lá, vale a prévia. */
export function CookMode(props: CookModeProps) {
  return useHydrated() ? <Cooking {...props} /> : <Preview {...props} />;
}

const STEP_TITLE = "font-display text-lg font-extrabold text-muted outline-none";
const STEP_TEXT = "text-[1.4rem] leading-relaxed font-semibold sm:text-[1.75rem]";

function stepTitle(index: number, total: number, servings: number) {
  return `Passo ${index + 1} de ${total} · ${servings} ${servings > 1 ? "porções" : "porção"}`;
}

/**
 * Prévia que vem pronta do servidor, com os passos e os botões já funcionando (ver `previewScript`).
 * O script mexe no HTML antes do React, por isso os avisos de diferença ficam desligados aqui.
 */
function Preview({ recipe, swapPlan }: CookModeProps) {
  const density = "beginner";
  const steps = recipe.steps[density];
  const fresh = { servings: recipe.baseServings, missing: swapPlan.initialMissing };
  if (!steps.length) return <Skeleton className="flex-1" />;
  return (
    <div className="group/preview flex flex-1 flex-col" suppressHydrationWarning>
      <CookHeader recipe={recipe} index={0} total={steps.length} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 group-data-resume/preview:invisible">
        {steps.map((step, i) => (
          <div key={step.id} data-step={i} hidden={i > 0} className="space-y-5" suppressHydrationWarning>
            <h1 className={STEP_TITLE}>{stepTitle(i, steps.length, recipe.baseServings)}</h1>
            <p className={STEP_TEXT}>{scaleText(step.text, 1)}</p>
            <StepNotes step={step} density={density} />
            <PersonalNotice />
          </div>
        ))}
      </main>
      <div className={cn(BOTTOM_BAR, "group-data-resume/preview:invisible")}>
        <StepNav index={0} total={steps.length} />
      </div>
      <script dangerouslySetInnerHTML={{ __html: previewScript(recipe.slug, fresh) }} />
    </div>
  );
}

const BOTTOM_BAR = "sticky bottom-0 border-t-2 border-line bg-bg pb-[env(safe-area-inset-bottom)]";

/** `go` só existe depois que o React assume; na prévia, quem responde ao toque é o `data-go`. */
function StepNav({ index, total, go }: { index: number; total: number; go?: (delta: number) => void }) {
  return (
    <nav aria-label="Passos" className="mx-auto grid max-w-3xl grid-cols-[1fr_2fr] gap-3 px-4 py-3">
      <Button
        variant="outline"
        size="lg"
        disabled={index === 0}
        data-go={-1}
        onClick={go && (() => go(-1))}
        suppressHydrationWarning
      >
        <ArrowLeft className="h-5 w-5" aria-hidden /> Voltar
      </Button>
      <Button size="lg" data-go={1} onClick={go && (() => go(1))}>
        {index === total - 1 ? "Terminei!" : "Próximo"} <ArrowRight className="h-5 w-5" aria-hidden />
      </Button>
    </nav>
  );
}

function StepNotes({ step, density }: { step: RecipeStepView; density: "beginner" | "expert" }) {
  return (
    <>
      {step.warning ? (
        <p className="flex items-start gap-2 text-lg font-bold text-danger">
          <AlertTriangle className="mt-1 h-5 w-5 shrink-0" aria-hidden /> {step.warning}
        </p>
      ) : null}
      {step.sensoryCue ? (
        <p className="text-lg">
          <strong className="font-display">Ponto certo:</strong> {step.sensoryCue}.
        </p>
      ) : null}
      {step.commonMistake && density === "beginner" ? (
        <p className="text-lg text-muted">
          <strong className="font-display text-ink">Erro comum:</strong> {step.commonMistake}
        </p>
      ) : null}
    </>
  );
}

function CookHeader({
  recipe,
  index,
  total,
}: {
  recipe: Pick<CookModeProps["recipe"], "slug" | "title">;
  index: number;
  total: number;
}) {
  return (
    <header className="border-b-2 border-line bg-bg">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-2">
        <p className="min-w-0 flex-1 truncate font-display font-extrabold">{recipe.title}</p>
        <a
          href={`/receita/${recipe.slug}`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-display font-bold hover:bg-surface-2"
        >
          <X className="h-5 w-5" aria-hidden /> Fechar
        </a>
      </div>
      <div
        role="progressbar"
        aria-label="Progresso da receita"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index}
        className="h-2 bg-surface-2"
      >
        <div
          data-bar
          className="h-full bg-primary transition-[width]"
          style={{ width: `${(index / total) * 100}%` }}
          suppressHydrationWarning
        />
      </div>
    </header>
  );
}

function Cooking({ recipe, swapPlan: generic, basicIds }: CookModeProps) {
  const { personal, pending } = usePersonal();
  const swapPlan = personal?.swapPlan ?? generic;
  const stored = useSyncExternalStore(onStoredDensity, readStoredDensity, () => null);
  const [session, setSession] = useState<Omit<CookSession, "savedAt">>(() => {
    const saved = loadSession(recipe.slug);
    if (saved) return { ...saved, step: Math.max(0, saved.step) };
    return {
      servings: recipe.baseServings,
      step: 0,
      swaps: {},
      missing: swapPlan.initialMissing,
      autoMissing: true,
      timers: [],
    };
  });
  const [closed, setClosed] = useState(false);
  const { timers, swaps, missing, servings } = session;
  const density = session.density ?? personal?.density ?? stored ?? "beginner";
  const factor = factorFor(servings, recipe.baseServings);
  const steps = recipe.steps[density];
  const total = steps.length;
  // A sessão guardada pode ser de uma versão da receita com mais passos.
  const index = Math.min(session.step, total);
  const step = steps[index];
  const finished = index >= total;
  // Os dados da pessoa chegaram com a tela já em uso: marca o que falta e avisa no passo em que ela está.
  const [arrived, setArrived] = useState<{ data: typeof personal; index: number }>({ data: null, index: 0 });
  if (personal && personal !== arrived.data) {
    setArrived({ data: personal, index: arrived.data ? arrived.index : index });
    if (session.autoMissing) setSession({ ...session, missing: swapPlan.initialMissing, autoMissing: false });
  }
  const { now, unlockSound } = useTimers(timers);
  const heading = useRef<HTMLHeadingElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  useWakeLock();

  useEffect(() => {
    if (closed) clearSession(recipe.slug);
    else saveSession(recipe.slug, session);
  }, [recipe.slug, session, closed]);

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [index]);

  function go(delta: number) {
    moved.current = true;
    // Trava o modo: se o perfil chegar depois com outro, a contagem de passos mudaria no meio do preparo.
    setSession((s) => ({ ...s, density, step: Math.min(total, Math.max(0, Math.min(total, s.step) + delta)) }));
  }

  function startTimer(id: string, seconds: number) {
    unlockSound();
    const start = Date.now();
    const timer = {
      id: `${id}:${start}`,
      label: `Passo ${index + 1}`,
      endsAt: start + seconds * 1000,
      totalSeconds: seconds,
    };
    setSession((s) => ({ ...s, timers: [...s.timers, timer] }));
  }

  const stopTimer = (id: string) => setSession((s) => ({ ...s, timers: s.timers.filter((t) => t.id !== id) }));

  function setSwap(lineId: string, swap: SwapInfo | null) {
    setSession((s) => {
      const next = { ...s.swaps };
      if (swap) next[lineId] = swap;
      else delete next[lineId];
      return { ...s, swaps: next };
    });
  }

  function toggleMissing(lineId: string) {
    setSwap(lineId, null);
    setSession((s) => ({
      ...s,
      autoMissing: false,
      missing: s.missing.includes(lineId) ? s.missing.filter((m) => m !== lineId) : [...s.missing, lineId],
    }));
  }

  const stepItems = step ? recipe.items.filter((i) => step.lineIds.includes(i.id)) : [];
  const stepTimerRunning = step ? timers.some((t) => t.id.startsWith(`${step.id}:`)) : false;

  return (
    <div
      className="flex flex-1 flex-col"
      onTouchStart={(e) => {
        const t = e.touches[0];
        touch.current = t && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchEnd={(e) => {
        const from = touch.current;
        const t = e.changedTouches[0];
        touch.current = null;
        if (!from || !t || finished) return;
        const dx = t.clientX - from.x;
        // Só deslize claramente horizontal: rolar a tela não pode trocar de passo.
        if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(t.clientY - from.y)) go(dx < 0 ? 1 : -1);
      }}
    >
      <CookHeader recipe={recipe} index={index} total={total} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        {finished || !step ? (
          <CookFinish
            recipe={recipe}
            account={pending ? "checking" : personal ? "ready" : "failed"}
            userId={personal?.userId ?? null}
            diaryMeal={personal?.diaryMeal ?? null}
            servings={servings}
            swaps={swaps}
            pantryItems={recipe.items.filter((i) => !missing.includes(i.id) && !basicIds.includes(i.ingredientId))}
            onBack={() => go(-1)}
            onDone={() => setClosed(true)}
          />
        ) : (
          <div className="space-y-5">
            <h1 ref={heading} tabIndex={-1} className={STEP_TITLE}>
              {stepTitle(index, total, servings)}
            </h1>
            {index === 0 || index === arrived.index ? (
              <ConflictNotice
                items={recipe.items}
                conflicts={swapPlan.conflicts}
                swapped={(id) => Boolean(swaps[id])}
              />
            ) : null}
            <p className={STEP_TEXT}>{scaleText(step.text, factor)}</p>
            <StepNotes step={step} density={density} />
            <PersonalNotice />
            {step.timerSeconds ? (
              <Button
                variant="secondary"
                size="lg"
                disabled={stepTimerRunning}
                onClick={() => startTimer(step.id, step.timerSeconds!)}
              >
                <Timer className="h-6 w-6" aria-hidden />
                {stepTimerRunning ? "Timer ligado" : `Ligar timer de ${formatClock(step.timerSeconds)}`}
              </Button>
            ) : null}

            {stepItems.length ? (
              <section aria-label="Ingredientes deste passo" className="rounded-card bg-surface p-4 cartoon">
                <h2 className="mb-2 font-display text-lg font-extrabold">Neste passo</h2>
                <ul className="divide-y-2 divide-ink/10">
                  {stepItems.map((item) => {
                    const swap = swaps[item.id] ?? null;
                    const isMissing = missing.includes(item.id);
                    const outcome = swapPlan.outcomes[item.id];
                    return (
                      <li key={item.id} className="py-2 text-lg">
                        <div className="flex items-center justify-between gap-3">
                          <span>
                            <span className={cn(isMissing && !swap && "text-muted line-through")}>
                              <LineText line={describeLine(item, factor, swap)} />
                            </span>
                            {swapPlan.conflicts[item.id] && !swap ? (
                              <ConflictReason reason={swapPlan.conflicts[item.id]!} />
                            ) : null}
                            {swap ? (
                              <span className="block text-base text-muted">no lugar de {item.name.toLowerCase()}</span>
                            ) : null}
                          </span>
                          <Chip
                            on={isMissing}
                            aria-label={`Não tenho ${item.name}`}
                            onClick={() => toggleMissing(item.id)}
                            className="shrink-0 text-sm"
                          >
                            Não tenho
                          </Chip>
                        </div>
                        {isMissing && outcome ? (
                          <MissingHint
                            outcome={outcome}
                            swap={swap}
                            urgent={Boolean(swapPlan.conflicts[item.id])}
                            onAccept={(s) => setSwap(item.id, s)}
                            className="mt-2 text-base"
                          />
                        ) : null}
                        {isMissing && outcome?.kind === "blocked" ? (
                          <a
                            href="/hoje?atalho=despensa"
                            className="mt-2 inline-block text-base font-bold underline underline-offset-4"
                          >
                            Ver outros pratos com o que eu tenho
                          </a>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null}

            {density === "beginner" ? <TermsHelp key={`termos-${step.id}`} terms={termsIn(step.text)} large /> : null}
            {step.technique ? (
              <details key={step.id} className="group rounded-2xl border-2 border-line bg-surface-2">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 py-2 font-display font-bold">
                  Como faço isso? · {step.technique.title}
                  <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="px-4 pb-4 text-lg whitespace-pre-line">{step.technique.body}</p>
              </details>
            ) : null}
          </div>
        )}
      </main>

      <div className={BOTTOM_BAR}>
        {timers.length ? (
          <ul
            aria-label="Timers"
            className={cn("mx-auto flex max-w-3xl flex-wrap gap-2 px-4 pt-3", finished && "pb-3")}
          >
            {timers.map((t) => {
              const left = (t.endsAt - now) / 1000;
              const over = left <= 0;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => stopTimer(t.id)}
                    aria-label={over ? `${t.label}: pronto! Dispensar` : `${t.label}: cancelar timer`}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line px-4 font-display font-bold tabular-nums",
                      over ? "bg-accent text-accent-ink motion-safe:animate-bounce" : "bg-surface",
                    )}
                  >
                    {over ? <BellRing className="h-5 w-5" aria-hidden /> : <Timer className="h-5 w-5" aria-hidden />}
                    {t.label}: {over ? "pronto!" : formatClock(left)}
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
        <p role="status" className="sr-only">
          {timers
            .filter((t) => t.endsAt <= now)
            .map((t) => `${t.label}: tempo esgotado.`)
            .join(" ")}
        </p>
        {finished ? null : <StepNav index={index} total={total} go={go} />}
      </div>
    </div>
  );
}
