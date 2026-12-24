import { AlarmClock, CalendarX2, Check } from "lucide-react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { DecideButton } from "@/components/kitchen/decide-button";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { MEAL_LABEL } from "@/components/recipe/recipe-meta";
import { requireUser } from "@/lib/auth/session";
import { badgeLabel } from "@/lib/engine/faltas";
import { kitchenFor, SHORTCUTS, suggest } from "@/lib/kitchen/suggest";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { labelOf, MEALS } from "@/lib/preferences/options";
import { getPreferences } from "@/lib/preferences/repo";
import { ButtonLink } from "@/components/ui/button";
import { TabsNav } from "@/components/ui/tabs-nav";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Hoje" };

export default function TodayPage({ searchParams }: PageProps<"/hoje">) {
  return (
    <Suspense fallback={<Skeleton />}>
      <Today searchParams={searchParams} />
    </Suspense>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;
/** "Leite, Ovo, Pão e mais 4": o aviso não pode empurrar as sugestões para fora da tela. */
const someOf = (names: string[], max = 4) =>
  names.length > max ? `${names.slice(0, max).join(", ")} e mais ${names.length - max}` : names.join(", ");
const TONE = { all: "ok", swaps: "swap", missing: "missing" } as const;
const chip =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-line px-4 font-bold whitespace-nowrap";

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

      <TabsNav
        label="Refeição"
        cols={5}
        tabs={MEALS.map((m) => ({
          href: href(m.code, shortcut),
          label: MEAL_LABEL[m.code] ?? m.label,
          on: m.code === meal,
        }))}
      />

      {kitchen.expiringNames.length ? (
        <p className="flex items-start gap-2 rounded-2xl border-2 border-line bg-accent px-4 py-3 font-semibold text-accent-ink">
          <AlarmClock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <span>
            Use logo: <strong>{someOf(kitchen.expiringNames)}</strong>. As sugestões já dão preferência.
          </span>
        </p>
      ) : null}
      {kitchen.expiredNames.length ? (
        <p className="flex items-start gap-2 rounded-2xl border-2 border-line bg-surface px-4 py-3 font-semibold">
          <CalendarX2 className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden />
          <span>
            Passou da validade: <strong>{someOf(kitchen.expiredNames)}</strong>.{" "}
            <Link href="/despensa" className="font-bold underline underline-offset-4">
              Conferir na despensa
            </Link>
          </span>
        </p>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <section aria-labelledby="sugestoes">
          <h2 id="sugestoes" className="sr-only">
            Sugestões
          </h2>
          {three.length ? (
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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
                  : "As receitas estão em revisão e aparecem aqui assim que forem publicadas."}
              </p>
            </div>
          )}
        </section>

        <aside className="grid gap-4 md:grid-cols-2 xl:block xl:space-y-4">
          <div className="cartoon rounded-card bg-surface p-5">
            <DecideButton meal={meal} shortcut={shortcut} titles={three.map((r) => r.title)} />
            <ButtonLink href={href(meal, shortcut, "/decidir")} variant="outline" block>
              Escolher nas cartas
            </ButtonLink>
          </div>
          <nav aria-label="Atalhos" className="cartoon rounded-card bg-surface p-5">
            <h2 className="mb-3 font-display text-lg font-extrabold">Atalhos</h2>
            <ul className="grid grid-cols-2 gap-2">
              {SHORTCUTS.map((s) => {
                const on = s.code === shortcut;
                return (
                  <li key={s.code} className="first:col-span-2">
                    <Link
                      href={href(meal, on ? null : s.code)}
                      aria-current={on ? "page" : undefined}
                      className={cn(
                        chip,
                        "w-full justify-center px-2 text-center text-sm",
                        on ? "bg-accent text-accent-ink" : "bg-surface hover:bg-surface-2",
                      )}
                    >
                      {on ? <Check className="h-4 w-4" aria-hidden /> : null}
                      {s.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-2 text-center text-sm">
              <Link
                href="/receitas"
                className="flex min-h-11 items-center justify-center font-bold underline underline-offset-4"
              >
                Todas as receitas
              </Link>
              <Link
                href="/favoritos"
                className="flex min-h-11 items-center justify-center font-bold underline underline-offset-4"
              >
                Favoritos
              </Link>
            </div>
          </nav>
        </aside>
      </div>
    </div>
  );
}
