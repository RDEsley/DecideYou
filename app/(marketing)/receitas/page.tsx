import { Check, Search } from "lucide-react";
import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Button, ButtonLink } from "@/components/ui/button";
import { chipClasses } from "@/components/ui/chip";
import { control } from "@/components/ui/control";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/utils";
import { TabsNav } from "@/components/ui/tabs-nav";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { DIET_LABEL, MEAL_LABEL } from "@/components/recipe/recipe-meta";
import { listPublishedRecipes, type ListedRecipe } from "@/lib/catalog/queries";
import { RememberList } from "@/components/recipe/recipe-origin";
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
      <RememberList />
      <PageHeader
        title="Receitas"
        text="Cada uma escrita do zero, com técnica explicada, temperos com o porquê e porções que se ajustam."
      />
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
      <EmptyState
        title="O Dedê está revisando as receitas"
        text="As receitas passam por revisão antes de aparecer aqui. Volte em breve!"
        icon={<LogoMark className="h-20 w-20" animated />}
      />
    );
  const { refeicao, dieta, ver, busca } = await searchParams;
  const query = typeof busca === "string" ? busca.trim().slice(0, 60) : "";
  const words = fold(query).split(/\s+/).filter(Boolean);
  // hasOwn, e não "in": ?refeicao=constructor acharia o protótipo do objeto e derrubaria a página.
  const known = (map: object, v: unknown) => (typeof v === "string" && Object.hasOwn(map, v) ? v : null);
  const key = known(FILTERS, refeicao);
  const diet = known(DIET_LABEL, dieta);
  const found = recipes.filter((r) => {
    if (key && !FILTERS[key]!.test(r)) return false;
    if (diet && !r.dietTags.includes(diet)) return false;
    const text = fold(`${r.isPasta ? "massa macarrão " : ""}${r.title} ${r.subtitle ?? ""} ${r.ingredientNames}`);
    return words.every((w) => text.includes(w));
  });
  const limit = Math.max(PAGE, Number(ver) || 0);
  const shown = found.slice(0, limit);
  const href = (f: string | null, d: string | null, n?: number) => {
    const q = new URLSearchParams();
    if (f) q.set("refeicao", f);
    if (d) q.set("dieta", d);
    if (query) q.set("busca", query);
    if (n) q.set("ver", String(n));
    return q.size ? `/receitas?${q}` : "/receitas";
  };
  return (
    <div className="space-y-5">
      <Form action="/receitas" role="search" className="flex gap-2">
        {key ? <input type="hidden" name="refeicao" value={key} /> : null}
        {diet ? <input type="hidden" name="dieta" value={diet} /> : null}
        <input
          key={query}
          type="search"
          name="busca"
          defaultValue={query}
          maxLength={60}
          aria-label="Buscar receita ou ingrediente"
          placeholder="Prato ou ingrediente"
          className={cn(control, "flex-1")}
        />
        <Button type="submit" variant="outline" aria-label="Buscar">
          <Search className="h-5 w-5" aria-hidden />
        </Button>
      </Form>
      <TabsNav
        label="Filtrar receitas"
        cols={4}
        tabs={[
          { href: href(null, diet), label: "Todas", on: !key },
          ...Object.entries(FILTERS).map(([code, f]) => ({ href: href(code, diet), label: f.label, on: code === key })),
        ]}
      />
      <nav aria-label="Filtrar por dieta">
        <ul className="grid grid-cols-2 gap-2 sm:flex">
          {Object.entries(DIET_LABEL).map(([code, label]) => (
            <li key={code}>
              <Link
                href={href(key, code === diet ? null : code)}
                scroll={false}
                aria-current={code === diet ? "true" : undefined}
                className={chipClasses(code === diet, "w-full px-3 text-sm")}
              >
                {code === diet ? <Check className="h-4 w-4" aria-hidden /> : null}
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <h2 className="text-sm font-bold text-muted">
        <span role="status">
          {found.length} {found.length === 1 ? "receita" : "receitas"}
          {query ? ` com “${query}”` : ""}
        </span>
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {shown.map((r, i) => (
          <li key={r.slug}>
            <RecipeCard recipe={r} priority={i < 3} />
          </li>
        ))}
      </ul>
      {!found.length ? (
        <EmptyState title="Nada encontrado" text="Tente outro nome ou um ingrediente, como “frango”.">
          <ButtonLink href="/receitas" variant="outline">
            Limpar busca e filtros
          </ButtonLink>
        </EmptyState>
      ) : null}
      {found.length > limit ? (
        <div className="text-center">
          <ButtonLink href={href(key, diet, limit + PAGE)} variant="outline" scroll={false}>
            Ver mais receitas
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}
