import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { NoticePage } from "@/components/ui/notice-page";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <NoticePage title="Essa panela está vazia" text="A página não existe ou mudou de lugar.">
      <ButtonLink href="/hoje">Ir para Hoje</ButtonLink>
      <ButtonLink href="/receitas" variant="outline">
        Ver receitas
      </ButtonLink>
    </NoticePage>
  );
}
