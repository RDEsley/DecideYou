"use client";

import { Check, Search } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useLayoutEffect, useMemo, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { chipClasses } from "@/components/ui/chip";
import { control } from "@/components/ui/control";
import { EmptyState } from "@/components/ui/empty-state";
import { TabsNav } from "@/components/ui/tabs-nav";
import {
  EMPTY_QUERY,
  FILTERS,
  filterRecipes,
  hrefFor,
  PAGE,
  parseQuery,
  type ListItem,
  type ListQuery,
} from "@/lib/catalog/filtro";
import { cn } from "@/lib/utils";
import { RecipeCard } from "./recipe-card";
import { DIET_LABEL } from "./recipe-meta";

/** Troca só o endereço: a lista já está inteira aqui, e filtrar não precisa do servidor. */
const show = (href: string) => window.history.pushState(null, "", href);
const local = (href: string) => (e: { preventDefault: () => void }) => {
  e.preventDefault();
  show(href);
};

/** A página sai pronta, sem filtro e igual para todos; o filtro do endereço entra no navegador (D-056). */
export function RecipeList({ recipes }: { recipes: ListItem[] }) {
  const [q, setQ] = useState<ListQuery>(EMPTY_QUERY);
  const found = useMemo(() => filterRecipes(recipes, q), [recipes, q]);
  const { meal, diet, query, limit } = q;
  const href = (change: Partial<ListQuery>) => hrefFor({ ...q, limit: PAGE, ...change });

  return (
    <div className="space-y-5">
      <Suspense fallback={null}>
        <QueryFromLink onChange={setQ} />
      </Suspense>
      <form
        action="/receitas"
        role="search"
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const asked = String(new FormData(e.currentTarget).get("busca") ?? "");
          show(href({ query: asked.trim().slice(0, 60) }));
        }}
      >
        {meal ? <input type="hidden" name="refeicao" value={meal} /> : null}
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
      </form>
      <TabsNav
        label="Filtrar receitas"
        cols={4}
        onSelect={show}
        tabs={[
          { href: href({ meal: null }), label: "Todas", on: !meal },
          ...Object.entries(FILTERS).map(([code, f]) => ({
            href: href({ meal: code }),
            label: f.label,
            on: code === meal,
          })),
        ]}
      />
      <nav aria-label="Filtrar por dieta">
        <ul className="grid grid-cols-2 gap-2 sm:flex">
          {Object.entries(DIET_LABEL).map(([code, label]) => {
            const on = code === diet;
            const to = href({ diet: on ? null : code });
            return (
              <li key={code}>
                <Link
                  href={to}
                  prefetch={false}
                  onNavigate={local(to)}
                  aria-current={on ? "true" : undefined}
                  className={chipClasses(on, "w-full px-3 text-sm")}
                >
                  {on ? <Check className="h-4 w-4" aria-hidden /> : null}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <h2 className="text-sm font-bold text-muted">
        <span role="status">
          {found.length} {found.length === 1 ? "receita" : "receitas"}
          {query ? ` com “${query}”` : ""}
        </span>
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {found.slice(0, limit).map((r, i) => (
          <li key={r.slug}>
            <RecipeCard recipe={r} priority={i < 3} />
          </li>
        ))}
      </ul>
      {!found.length ? (
        <EmptyState title="Nada encontrado" text="Tente outro nome ou um ingrediente, como “frango”.">
          <ButtonLink href="/receitas" prefetch={false} onNavigate={local("/receitas")} variant="outline">
            Limpar busca e filtros
          </ButtonLink>
        </EmptyState>
      ) : null}
      {found.length > limit ? (
        <div className="text-center">
          <ButtonLink
            href={href({ limit: limit + PAGE })}
            prefetch={false}
            onNavigate={local(href({ limit: limit + PAGE }))}
            variant="outline"
          >
            Ver mais receitas
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}

function QueryFromLink({ onChange }: { onChange: (q: ListQuery) => void }) {
  const params = useSearchParams();
  useLayoutEffect(() => onChange(parseQuery(params)), [params, onChange]);
  return null;
}
