"use client";

import { createContext, use, useLayoutEffect, useMemo, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { storeDensity, type Density } from "@/lib/kitchen/density";
import type { SwapPlan } from "@/lib/kitchen/swaps";
import type { MealCode } from "@/lib/preferences/options";
import { cn } from "@/lib/utils";

/** O que muda de pessoa para pessoa numa receita. */
export type Personal = {
  /** null = visitante sem conta. */
  userId: string | null;
  density: Density | null;
  favorite: boolean;
  /** null = o plano genérico, que já veio com a página, serve. */
  swapPlan: SwapPlan | null;
  /** Refeição sugerida para o diário; null = pessoa não usa metas. */
  diaryMeal: MealCode | null;
};

/** null = ainda chegando; "failed" = o servidor não conseguiu ler. */
type PersonalState = Personal | "failed" | null;

const Context = createContext<{ state: PersonalState; set: (s: PersonalState) => void }>({
  state: null,
  set: () => {},
});

/**
 * A receita sai pronta da CDN, igual para todos. O que é da pessoa vem do servidor logo depois, dentro de um
 * <Suspense>, e entra por aqui sem remontar a tela (D-055).
 */
export function PersonalProvider({ children }: { children: React.ReactNode }) {
  const [state, set] = useState<PersonalState>(null);
  const value = useMemo(() => ({ state, set }), [state]);
  return <Context value={value}>{children}</Context>;
}

export function PersonalData({ data }: { data: Personal | "failed" }) {
  const { set } = use(Context);
  useLayoutEffect(() => {
    set(data);
    if (data !== "failed" && data.density) storeDensity(data.density);
  }, [data, set]);
  return null;
}

export function usePersonal() {
  const { state } = use(Context);
  return {
    personal: state === "failed" ? null : state,
    pending: state === null,
    failed: state === "failed",
  };
}

/** Só aparece em aparelho que já teve conta: para o visitante não há o que conferir. */
export const ACCOUNT_ONLY = "hidden [html[data-account]_&]:flex";

/** Enquanto alergias e despensa não chegam, a tela não pode parecer já conferida. */
export function PersonalNotice({ className }: { className?: string }) {
  const { pending, failed } = usePersonal();
  if (failed)
    return (
      <Alert tone="error">
        Não consegui conferir suas alergias e sua despensa. Leia os ingredientes com atenção ou recarregue a página.
      </Alert>
    );
  return pending ? (
    <p className={cn(ACCOUNT_ONLY, "min-h-12 items-center text-sm font-bold text-muted", className)}>
      Conferindo suas alergias e sua despensa…
    </p>
  ) : null;
}
