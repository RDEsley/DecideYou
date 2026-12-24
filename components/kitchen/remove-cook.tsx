"use client";

import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { removeCookAction } from "@/app/(app)/favoritos/actions";
import { attempt } from "@/lib/attempt";
import { ConfirmButton } from "@/components/ui/confirm-button";

export function RemoveCook({ id, title }: { id: string; title: string }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();
  return (
    <>
      <ConfirmButton
        label={`Apagar ${title} do histórico`}
        ask="Apagar?"
        disabled={busy}
        icon={<Trash2 className="h-4 w-4" aria-hidden />}
        onConfirm={() =>
          start(async () => {
            const r = await attempt(() => removeCookAction(id));
            setError(r.ok ? null : r.error);
          })
        }
      />
      {error ? (
        <p role="alert" className="basis-full text-sm font-bold text-danger">
          {error}
        </p>
      ) : null}
    </>
  );
}
