import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { MEAL_LABEL } from "@/components/recipe/recipe-meta";
import { listPublishedRecipes } from "@/lib/catalog/queries";

export const metadata: Metadata = {
  title: "Receitas",
  description: "Receitas escritas do zero, com modo iniciante e porções que se ajustam.",
};

export default function RecipesPage({ searchParams }: PageProps<"/receitas">) {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <header className="max-w-2xl space-y-2">
        <h1 className="font-display text-4xl font-extrabold">Receitas</h1>
        <p className="text-lg text-muted">
          Cada uma escrita do zero, com técnica explicada, temperos com o porquê e porções que se ajustam.
        </p>
      </header>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-card bg-surface-2" />}>
        <RecipeGrid searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function RecipeGrid({ searchParams }: Pick<PageProps<"/receitas">, "searchParams">) {
  await connection(); // lista vem do banco em tempo de requisição (o build não acessa o banco)
  const recipes = await listPublishedRecipes();
  if (!recipes.length)
    return (
      <div className="cartoon flex flex-col items-center gap-3 rounded-card bg-surface p-10 text-center">
        <LogoMark className="h-20 w-20" animated />
        <p className="font-display text-2xl font-extrabold">O Dedê está revisando as receitas</p>
        <p className="max-w-md text-muted">As receitas passam por revisão antes de aparecer aqui. Volte em breve!</p>
      </div>
    );
  const { refeicao } = await searchParams;
  const meal = typeof refeicao === "string" && refeicao in MEAL_LABEL ? refeicao : null;
  const shown = meal ? recipes.filter((r) => r.mealTypes.includes(meal)) : recipes;
  return (
    <div className="space-y-6">
      <nav aria-label="Filtrar por refeição" className="flex flex-wrap gap-2">
        {[[null, "Todas"] as const, ...Object.entries(MEAL_LABEL)].map(([key, label]) => (
          <Link
            key={label}
            href={key ? `/receitas?refeicao=${key}` : "/receitas"}
            aria-current={key === meal ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 font-display font-bold",
              key === meal ? "bg-accent text-[#2B2118]" : "bg-surface hover:bg-surface-2",
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
      <h2 className="text-sm font-bold text-muted">
        {shown.length} {shown.length === 1 ? "receita" : "receitas"}
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((r) => (
          <li key={r.slug}>
            <RecipeCard recipe={r} />
          </li>
        ))}
      </ul>
    </div>
  );
}
