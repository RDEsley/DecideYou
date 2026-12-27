"use client";

import { Heart } from "lucide-react";
import { useState, useTransition } from "react";
import { favoriteAction } from "@/app/(app)/decidir/actions";
import { Button } from "@/components/ui/button";
import { useServerUpdate } from "@/lib/hooks/use-server-update";

export function FavoriteButton({
  recipeId,
  initial,
  version,
}: {
  recipeId: string;
  initial: boolean;
  /** Muda a cada leitura do servidor: `initial` pode voltar igual e ainda assim ser novidade. */
  version: unknown;
}) {
  const [on, setOn] = useState(initial);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  useServerUpdate(version, pending, () => setOn(initial));

  function toggle() {
    const next = !on;
    setOn(next);
    setFailed(false);
    start(async () => {
      const ok = await favoriteAction({ recipeId, on: next }).then(
        (r) => r.ok,
        () => false,
      );
      if (!ok) {
        setOn(!next);
        setFailed(true);
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3 max-sm:grow">
      <Button
        variant="outline"
        size="lg"
        className="max-sm:w-full max-sm:px-4"
        aria-pressed={on}
        onClick={toggle}
        disabled={pending}
      >
        <Heart className={on ? "h-5 w-5 fill-brand text-brand" : "h-5 w-5"} aria-hidden />
        <span>{on ? "Favorita" : "Favoritar"}</span>
      </Button>
      {failed ? (
        <p role="alert" className="text-sm font-bold text-danger">
          Não consegui salvar. Tente de novo.
        </p>
      ) : null}
    </div>
  );
}
