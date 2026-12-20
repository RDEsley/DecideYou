"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { NoticePage } from "@/components/ui/notice-page";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <NoticePage title="Algo queimou aqui" text="Não consegui carregar esta página. Tente de novo em instantes.">
      <Button onClick={() => retry()}>Tentar de novo</Button>
      <ButtonLink href="/receitas" variant="outline">
        Ver receitas
      </ButtonLink>
    </NoticePage>
  );
}
