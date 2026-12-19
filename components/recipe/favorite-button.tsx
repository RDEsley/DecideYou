"use client";

import { Heart } from "lucide-react";
import { useState, useTransition } from "react";
import { favoriteAction } from "@/app/(app)/decidir/actions";
import { Button } from "@/components/ui/button";

export function FavoriteButton({ recipeId, initial }: { recipeId: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();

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
    <div className="flex items-center gap-3">
      <Button variant="outline" size="lg" aria-pressed={on} onClick={toggle} disabled={pending}>
        <Heart className={on ? "h-5 w-5 fill-primary text-primary" : "h-5 w-5"} aria-hidden />
        {on ? "Favorita" : "Favoritar"}
      </Button>
      {failed ? (
        <p role="alert" className="text-sm font-bold text-danger">
          Não consegui salvar. Tente de novo.
        </p>
      ) : null}
    </div>
  );
}
