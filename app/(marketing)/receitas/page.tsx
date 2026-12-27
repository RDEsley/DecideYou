import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { RecipeList } from "@/components/recipe/recipe-list";
import { RememberList } from "@/components/recipe/recipe-origin";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { toListItem } from "@/lib/catalog/filtro";
import { listPublishedRecipes } from "@/lib/catalog/queries";

export const metadata: Metadata = {
  title: "Receitas",
  description: "Receitas escritas do zero, com modo iniciante e porções que se ajustam.",
};

export default function RecipesPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 pt-6 pb-10">
      <RememberList />
      <PageHeader
        title="Receitas"
        text="Cada uma escrita do zero, com técnica explicada, temperos com o porquê e porções que se ajustam."
      />
      {process.env.BUILD_HAS_DB ? (
        <Recipes />
      ) : (
        // Build sem banco (CI): a lista só é lida quando alguém abre a página.
        <Suspense fallback={<Skeleton className="h-dvh" />}>
          <RecipesLater />
        </Suspense>
      )}
    </main>
  );
}

async function RecipesLater() {
  await connection();
  return <Recipes />;
}

async function Recipes() {
  const recipes = await listPublishedRecipes();
  if (!recipes.length)
    return (
      <EmptyState
        title="O Dedê está revisando as receitas"
        text="As receitas passam por revisão antes de aparecer aqui. Volte em breve!"
        icon={<LogoMark className="h-20 w-20" animated />}
      />
    );
  return <RecipeList recipes={recipes.map(toListItem)} />;
}
