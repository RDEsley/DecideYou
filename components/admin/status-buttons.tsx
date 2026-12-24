"use client";

import { useState, useTransition } from "react";
import { changeRecipeStatus } from "@/app/(app)/admin/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";

type Status = "draft" | "in_review" | "tested" | "published" | "archived";

const ACTIONS: Record<Status, { to: Status; label: string; variant: "primary" | "outline" | "ghost" }[]> = {
  draft: [{ to: "in_review", label: "Enviar para revisão", variant: "primary" }],
  in_review: [
    { to: "tested", label: "Cozinhei e revisei", variant: "primary" },
    { to: "published", label: "Publicar sem testar", variant: "outline" },
    { to: "draft", label: "Voltar a rascunho", variant: "ghost" },
  ],
  tested: [
    { to: "published", label: "Publicar", variant: "primary" },
    { to: "in_review", label: "Voltar à revisão", variant: "ghost" },
  ],
  published: [
    { to: "tested", label: "Cozinhei e revisei", variant: "primary" },
    { to: "archived", label: "Arquivar", variant: "outline" },
  ],
  archived: [{ to: "in_review", label: "Reabrir revisão", variant: "outline" }],
};

export function StatusButtons({ slug, status, tested }: { slug: string; status: Status; tested: boolean }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<{ text: string; blockers?: string[] } | null>(null);

  const change = (to: Status) =>
    startTransition(async () => {
      setError(null);
      const r = await attempt(() => changeRecipeStatus({ slug, to }));
      if (!r.ok) setError({ text: r.error, blockers: "blockers" in r ? r.blockers : undefined });
    });

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {ACTIONS[status]
          .filter((a) => !(status === "published" && tested && a.to === "tested"))
          .map((a) =>
            a.to === "archived" ? (
              <ConfirmButton
                key={a.to}
                label={a.label}
                ask="Tirar do ar?"
                variant="outline"
                disabled={pending}
                onConfirm={() => change(a.to)}
              >
                {a.label}
              </ConfirmButton>
            ) : (
              <Button key={a.to} size="sm" variant={a.variant} disabled={pending} onClick={() => change(a.to)}>
                {a.label}
              </Button>
            ),
          )}
      </div>
      {error ? (
        <Alert tone="error">
          {error.text}
          {error.blockers ? (
            <ul className="mt-1 list-disc pl-4 font-normal">
              {error.blockers.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          ) : null}
        </Alert>
      ) : null}
    </div>
  );
}
