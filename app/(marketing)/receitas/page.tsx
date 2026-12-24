import { Search } from "lucide-react";
import type { Metadata } from "next";
import Form from "next/form";
import { connection } from "next/server";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Button, ButtonLink } from "@/components/ui/button";
import { TabsNav } from "@/components/ui/tabs-nav";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { MEAL_LABEL } from "@/components/recipe/recipe-meta";
import { listPublishedRecipes, type ListedRecipe } from "@/lib/catalog/queries";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Receitas",
  description: "Receitas escritas do zero, com modo iniciante e porções que se ajustam.",
};

const PAGE = 24;

/** Atalhos da lista: massas, rápidas e as refeições do dia. */
const FILTERS: Record<string, { label: string; test: (r: ListedRecipe) => boolean }> = {
  massas: { label: "Massas", test: (r) => r.isPasta },
  rapidas: { label: "Rápidas", test: (r) => r.totalMinutes <= 20 },
  ...Object.fromEntries(
    Object.entries(MEAL_LABEL).map(([code, label]) => [
      code,
      { label, test: (r: ListedRecipe) => r.mealTypes.includes(code) },
    ]),
  ),
};

/** Compara sem acento nem maiúscula. */
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export default function RecipesPage({ searchParams }: PageProps<"/receitas">) {
  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 pt-6 pb-10">
      <header className="max-w-3xl space-y-1">
        <h1 className="font-display text-3xl font-extrabold">Receitas</h1>
        <p className="text-lg text-muted">
          Cada uma escrita do zero, com técnica explicada, temperos com o porquê e porções que se ajustam.
        </p>
      </header>
      <Suspense fallback={<Skeleton className="h-dvh" />}>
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
  const { refeicao, ver, busca } = await searchParams;
  const query = typeof busca === "string" ? busca.trim().slice(0, 60) : "";
  const words = fold(query).split(/\s+/).filter(Boolean);
  const key = typeof refeicao === "string" && refeicao in FILTERS ? refeicao : null;
  const found = recipes.filter((r) => {
    if (key && !FILTERS[key]!.test(r)) return false;
    const text = fold(`${r.isPasta ? "massa macarrão " : ""}${r.title} ${r.subtitle ?? ""} ${r.ingredientNames}`);
    return words.every((w) => text.includes(w));
  });
  const limit = Math.max(PAGE, Number(ver) || 0);
  const shown = found.slice(0, limit);
  const href = (f: string | null, n?: number) => {
    const q = new URLSearchParams();
    if (f) q.set("refeicao", f);
    if (query) q.set("busca", query);
    if (n) q.set("ver", String(n));
    return q.size ? `/receitas?${q}` : "/receitas";
  };
  return (
    <div className="space-y-5">
      <Form action="/receitas" role="search" className="flex gap-2">
        {key ? <input type="hidden" name="refeicao" value={key} /> : null}
        <input
          key={query}
          type="search"
          name="busca"
          defaultValue={query}
          maxLength={60}
          aria-label="Buscar receita ou ingrediente"
          placeholder="Prato ou ingrediente"
          className="min-h-12 min-w-0 flex-1 rounded-2xl border-2 border-line bg-surface px-4"
        />
        <Button type="submit" variant="outline" aria-label="Buscar">
          <Search className="h-5 w-5" aria-hidden />
        </Button>
      </Form>
      <TabsNav
        label="Filtrar receitas"
        cols={4}
        tabs={[
          { href: href(null), label: "Todas", on: !key },
          ...Object.entries(FILTERS).map(([code, f]) => ({ href: href(code), label: f.label, on: code === key })),
        ]}
      />
      <h2 className="text-sm font-bold text-muted">
        {found.length} {found.length === 1 ? "receita" : "receitas"}
        {query ? ` com “${query}”` : ""}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {shown.map((r, i) => (
          <li key={r.slug}>
            <RecipeCard recipe={r} priority={i < 3} />
          </li>
        ))}
      </ul>
      {!found.length ? (
        <p className="cartoon rounded-card bg-surface p-6 text-center text-lg text-muted">
          Nada encontrado. Tente outro nome ou um ingrediente, como “frango”.
        </p>
      ) : null}
      {found.length > limit ? (
        <div className="text-center">
          <ButtonLink href={href(key, limit + PAGE)} variant="outline" scroll={false}>
            Ver mais receitas
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}
