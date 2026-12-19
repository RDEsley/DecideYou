import type { Metadata } from "next";
import { LogoMark } from "@/components/brand/logo";
import { SavedRecipes } from "@/components/pwa/saved-recipes";

export const metadata: Metadata = { title: "Sem internet", robots: { index: false } };

export default function OfflinePage() {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center gap-4 px-4 py-12 text-center">
      <LogoMark className="h-20 w-20" />
      <h1 className="font-display text-3xl font-extrabold">Sem internet por aqui</h1>
      <p className="text-lg text-muted">As receitas que você já abriu continuam funcionando:</p>
      <SavedRecipes />
    </main>
  );
}
