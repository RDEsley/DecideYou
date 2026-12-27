"use client";

import { Dices } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { decideAction } from "@/app/(app)/hoje/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";

const ROULETTE_MS = 1100;

/** Roleta curta (até 1,2 s) e abre a receita sorteada. Sem animação com movimento reduzido. */
export function DecideButton({
  meal,
  shortcut,
  titles,
  children,
}: {
  meal: string | null;
  shortcut: string | null;
  titles: string[];
  /** Ação ao lado do sorteio (ver nas cartas). */
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const [spinning, setSpinning] = useState(false);
  const [shown, setShown] = useState<string | null>(null);
  /** Só o resultado é lido em voz alta, não cada nome que passa. */
  const [chosen, setChosen] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  /** Número do sorteio em andamento; muda quando a pessoa sai da tela. */
  const turn = useRef(0);

  // Quem sai no meio não é levado à receita depois, e quem volta encontra o botão pronto para outro sorteio.
  useEffect(
    () => () => {
      turn.current += 1;
      clearInterval(timer.current ?? undefined);
    },
    [],
  );
  useResetOnHide(setSpinning, false);
  useResetOnHide(setShown, null);
  useResetOnHide(setChosen, null);

  async function run() {
    const mine = ++turn.current;
    setError(null);
    setSpinning(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    if (!reduce && titles.length > 1) {
      timer.current = setInterval(() => setShown(titles[i++ % titles.length] ?? null), 90);
    }
    const [result] = await Promise.all([
      attempt(() => decideAction({ meal, shortcut })),
      new Promise((r) => setTimeout(r, reduce ? 0 : ROULETTE_MS)),
    ]);
    if (mine !== turn.current) return;
    if (timer.current) clearInterval(timer.current);
    if (result.ok) {
      setShown(result.title);
      setChosen(result.title);
      router.push(`/receita/${result.slug}`);
      return;
    }
    setSpinning(false);
    setShown(null);
    setError(result.error);
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {/* Os nomes passam por cima dos botões, no mesmo espaço: nome comprido não pode mexer no resto da tela. */}
      <div className="relative grid grid-cols-2 gap-3 xl:grid-cols-1">
        <Button block onClick={run} disabled={spinning} className="max-sm:px-2">
          <Dices className="h-5 w-5 shrink-0" aria-hidden />
          Decide pra mim
        </Button>
        {children}
        {spinning ? (
          <div
            aria-hidden
            className="absolute inset-0 flex items-center justify-center gap-3 overflow-hidden rounded-3xl border-2 border-line bg-accent px-4 text-accent-ink"
          >
            <Dices className="h-5 w-5 shrink-0 motion-safe:animate-spin" />
            <span className="line-clamp-2 min-w-0 text-center font-display leading-tight font-bold break-words">
              {shown ?? "Decidindo…"}
            </span>
          </div>
        ) : null}
      </div>
      <p role="status" className="sr-only">
        {chosen ? `Escolhido: ${chosen}` : spinning ? "Decidindo…" : ""}
      </p>
      {error ? <Alert tone="info">{error}</Alert> : null}
    </div>
  );
}
