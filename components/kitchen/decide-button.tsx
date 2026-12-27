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
      router.push(`/receita/${result.slug}`);
      return;
    }
    setSpinning(false);
    setShown(null);
    setError(result.error);
  }

  return (
    <div className="relative flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-1">
        <Button block onClick={run} disabled={spinning} aria-describedby="decide-status" className="max-sm:px-2">
          <Dices className={spinning ? "h-5 w-5 shrink-0 motion-safe:animate-spin" : "h-5 w-5 shrink-0"} aria-hidden />
          {spinning ? "Decidindo…" : "Decide pra mim"}
        </Button>
        {children}
      </div>
      <p
        id="decide-status"
        aria-live="polite"
        className={shown ? "truncate text-center font-display text-lg font-bold" : "sr-only"}
      >
        {shown ?? ""}
      </p>
      {error ? <Alert tone="info">{error}</Alert> : null}
    </div>
  );
}
