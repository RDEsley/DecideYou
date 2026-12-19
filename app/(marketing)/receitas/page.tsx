import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { listPublishedRecipes } from "@/lib/catalog/queries";

export const metadata: Metadata = {
  title: "Receitas",
  description: "Receitas curadas, escritas do zero e testadas, com modo iniciante e porções que se ajustam.",
};

export default function RecipesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <header className="max-w-2xl space-y-2">
        <h1 className="font-display text-4xl font-extrabold">Receitas</h1>
        <p className="text-lg text-muted">
          Poucas e boas: cada uma escrita do zero, com técnica explicada, temperos com o porquê e porções que se
          ajustam.
        </p>
      </header>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-card bg-surface-2" />}>
        <RecipeGrid />
      </Suspense>
    </div>
  );
}

async function RecipeGrid() {
  await connection(); // lista vem do banco em tempo de requisição (o build não acessa o banco)
  const recipes = await listPublishedRecipes();
  if (!recipes.length)
    return (
      <div className="cartoon flex flex-col items-center gap-3 rounded-card bg-surface p-10 text-center">
        <LogoMark className="h-20 w-20" animated />
        <p className="font-display text-2xl font-extrabold">O Dedê está testando as receitas</p>
        <p className="max-w-md text-muted">
          Toda receita é cozinhada e revisada por uma pessoa antes de aparecer aqui. Volte em breve!
        </p>
      </div>
    );
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((r) => (
        <li key={r.slug}>
          <RecipeCard recipe={r} />
        </li>
      ))}
    </ul>
  );
}
