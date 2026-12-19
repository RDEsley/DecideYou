import { AlarmClock, Check } from "lucide-react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { DecideButton } from "@/components/kitchen/decide-button";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { requireUser } from "@/lib/auth/session";
import { badgeLabel } from "@/lib/engine/faltas";
import { kitchenFor, SHORTCUTS, suggest } from "@/lib/kitchen/suggest";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { labelOf, MEALS } from "@/lib/preferences/options";
import { getPreferences } from "@/lib/preferences/repo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Hoje" };

export default function TodayPage({ searchParams }: PageProps<"/hoje">) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface-2" />}>
      <Today searchParams={searchParams} />
    </Suspense>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;
const TONE = { all: "ok", swaps: "swap", missing: "missing" } as const;
const chip =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink px-4 font-bold whitespace-nowrap";

async function Today({ searchParams }: { searchParams: PageProps<"/hoje">["searchParams"] }) {
  const user = await requireUser();
  const prefs = await getPreferences(user.id);
  if (!prefs.onboardingDone) redirect("/boas-vindas");
  const params = await searchParams;
  await io();
  const now = new Date();

  const upcoming = nextMeal(prefs.meals, clockIn("America/Sao_Paulo", now));
  const asked = one(params.refeicao);
  const meal = MEALS.some((m) => m.code === asked) ? asked : upcoming;
  const askedShortcut = one(params.atalho);
  const shortcut = SHORTCUTS.some((s) => s.code === askedShortcut) ? askedShortcut : null;

  const kitchen = await kitchenFor(user.id, now);
  const { three } = suggest(kitchen, meal, shortcut);
  const name = prefs.displayName || user.name.split(" ")[0];
  const href = (r: string | null, a: string | null, path = "/hoje") => {
    const q = new URLSearchParams();
    if (r) q.set("refeicao", r);
    if (a) q.set("atalho", a);
    return q.size ? `${path}?${q}` : path;
  };

  return (
    <div className="space-y-6">
      <section className="flex items-center gap-4">
        <LogoMark className="h-14 w-14 shrink-0" animated />
        <div>
          <h1 className="font-display text-3xl font-extrabold">Oi, {name}!</h1>
          <p className="text-lg">
            {meal ? (
              <>
                Sugestões para o <strong>{labelOf(MEALS, meal).toLowerCase()}</strong>.
              </>
            ) : (
              "O que vamos cozinhar?"
            )}
          </p>
        </div>
      </section>

      <nav aria-label="Refeição" className="-mx-4 overflow-x-auto px-4 pb-1">
        <ul className="flex gap-2">
          {MEALS.map((m) => (
            <li key={m.code}>
              <Link
                href={href(m.code, shortcut)}
                aria-current={m.code === meal ? "page" : undefined}
                className={cn(chip, m.code === meal ? "bg-ink text-bg" : "bg-surface hover:bg-surface-2")}
              >
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {kitchen.expiringNames.length ? (
        <p className="flex items-start gap-2 rounded-2xl border-2 border-ink bg-accent px-4 py-3 font-semibold text-[#2B2118]">
          <AlarmClock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <span>
            Use logo: <strong>{kitchen.expiringNames.join(", ")}</strong>. As sugestões já dão preferência a eles.
          </span>
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-label="Sugestões">
          {three.length ? (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {three.map((r) => (
                <li key={r.id}>
                  <RecipeCard
                    recipe={r}
                    challenge={r.challenge}
                    badge={{ label: badgeLabel(r.badge), tone: TONE[r.badge.kind] }}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="cartoon rounded-card bg-surface p-8 text-center">
              <p className="font-display text-xl font-extrabold">Nada combina com esse filtro agora</p>
              <p className="mt-1 text-muted">
                {kitchen.recipes.length
                  ? "Tente outra refeição ou outro atalho, ou atualize sua despensa."
                  : "As receitas estão sendo testadas na cozinha e aparecem aqui assim que forem publicadas."}
              </p>
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="cartoon rounded-card bg-surface p-5">
            <DecideButton meal={meal} shortcut={shortcut} titles={three.map((r) => r.title)} />
            <ButtonLink href={href(meal, shortcut, "/decidir")} variant="outline" block>
              Escolher nas cartas
            </ButtonLink>
          </div>
          <nav aria-label="Atalhos" className="cartoon rounded-card bg-surface p-5">
            <h2 className="mb-3 font-display text-lg font-extrabold">Atalhos</h2>
            <ul className="flex flex-wrap gap-2">
              {SHORTCUTS.map((s) => {
                const on = s.code === shortcut;
                return (
                  <li key={s.code}>
                    <Link
                      href={href(meal, on ? null : s.code)}
                      aria-current={on ? "page" : undefined}
                      className={cn(
                        chip,
                        "px-3 text-sm",
                        on ? "bg-accent text-[#2B2118]" : "bg-surface hover:bg-surface-2",
                      )}
                    >
                      {on ? <Check className="h-4 w-4" aria-hidden /> : null}
                      {s.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/despensa" className="mt-4 block text-sm font-bold underline underline-offset-4">
              Atualizar minha despensa
            </Link>
            <Link href="/favoritos" className="mt-3 block text-sm font-bold underline underline-offset-4">
              Favoritos e histórico
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  );
}
