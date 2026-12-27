import { getSessionCookie } from "better-auth/cookies";
import { AlarmClock, CalendarX2, Check, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { DecideButton } from "@/components/kitchen/decide-button";
import { RememberList } from "@/components/recipe/recipe-origin";
import { BADGE_TONE, RecipeCard } from "@/components/recipe/recipe-card";
import { MEAL_LABEL } from "@/components/recipe/recipe-meta";
import { requireUser } from "@/lib/auth/session";
import { badgeLabel } from "@/lib/engine/faltas";
import { kitchenFor, SHORTCUTS, suggest } from "@/lib/kitchen/suggest";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { labelOf, MEALS } from "@/lib/preferences/options";
import { getPreferences } from "@/lib/preferences/repo";
import { ButtonLink } from "@/components/ui/button";
import { chipClasses } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/empty-state";
import { Meter } from "@/components/planning/meter";
import { LinkPending } from "@/components/ui/link-pending";
import { TabsNav } from "@/components/ui/tabs-nav";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Hoje" };

export default function TodayPage({ searchParams }: PageProps<"/hoje">) {
  return (
    <>
      <RememberList />
      <Suspense fallback={<TodayShell />}>
        <Today searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;
/** "Leite, Ovo, Pão e mais 4": o aviso não pode empurrar as sugestões para fora da tela. */
const someOf = (names: string[], max = 4) =>
  names.length > max ? `${names.slice(0, max).join(", ")} e mais ${names.length - max}` : names.join(", ");

/** Sai pronto da CDN: a tela aparece na hora, no formato final, enquanto o servidor escolhe os pratos. */
function TodayShell() {
  return (
    <div className="space-y-6">
      <header>
        <p className="font-display text-3xl font-extrabold">Oi!</p>
        <p className="text-lg">Escolhendo suas sugestões…</p>
      </header>
      <TabsNav
        label="Refeição"
        cols={5}
        tabs={MEALS.map((m) => ({ href: `/hoje?refeicao=${m.code}`, label: MEAL_LABEL[m.code] ?? m.label, on: false }))}
      />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_19rem] xl:grid-rows-[auto_1fr]">
        <Skeleton className="h-14 xl:col-start-2 xl:h-40" />
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-5 xl:col-start-1 xl:row-span-2 xl:row-start-1">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-36 sm:h-96" />
          ))}
        </div>
      </div>
    </div>
  );
}

async function Today({ searchParams }: { searchParams: PageProps<"/hoje">["searchParams"] }) {
  // O proxy não passa por aqui (D-056): sem cookie, vai entrar e volta para este mesmo endereço.
  if (!getSessionCookie(await headers())) {
    const { refeicao, atalho } = await searchParams;
    const back = new URLSearchParams();
    if (one(refeicao)) back.set("refeicao", one(refeicao)!);
    if (one(atalho)) back.set("atalho", one(atalho)!);
    redirect(`/entrar?next=${encodeURIComponent(back.size ? `/hoje?${back}` : "/hoje")}`);
  }
  const user = await requireUser();
  await io();
  const now = new Date();
  // Juntas: em sequência, cada ida ao banco atrasaria a tela inteira.
  const [prefs, kitchen, params] = await Promise.all([getPreferences(user.id), kitchenFor(user.id, now), searchParams]);
  if (!prefs.onboardingDone) redirect("/boas-vindas");

  const upcoming = nextMeal(prefs.meals, clockIn("America/Sao_Paulo", now));
  const asked = one(params.refeicao);
  const meal = MEALS.some((m) => m.code === asked) ? asked : upcoming;
  const askedShortcut = one(params.atalho);
  const shortcut = SHORTCUTS.some((s) => s.code === askedShortcut) ? askedShortcut : null;

  const { three } = suggest(kitchen, meal, shortcut);
  const { goals, eaten } = kitchen;
  const name = prefs.displayName || user.name.split(" ")[0];
  const href = (r: string | null, a: string | null, path = "/hoje") => {
    const q = new URLSearchParams();
    if (r) q.set("refeicao", r);
    if (a) q.set("atalho", a);
    return q.size ? `${path}?${q}` : path;
  };

  return (
    <div className="space-y-6">
      <header>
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
      </header>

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

      {/* No celular a decisão em um toque vem antes das cartas; no desktop vai para a coluna ao lado. */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_19rem] xl:grid-rows-[auto_1fr]">
        <div className="xl:col-start-2 xl:rounded-card xl:bg-surface xl:p-5 xl:cartoon">
          <DecideButton meal={meal} shortcut={shortcut} titles={three.map((r) => r.title)}>
            <ButtonLink href={href(meal, shortcut, "/decidir")} variant="outline" block className="max-sm:px-2">
              Ver nas cartas
            </ButtonLink>
          </DecideButton>
        </div>

        <section aria-labelledby="sugestoes" className="xl:col-start-1 xl:row-span-2 xl:row-start-1">
          <h2 id="sugestoes" className="sr-only">
            Sugestões
          </h2>
          {three.length ? (
            <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-5">
              {three.map((r) => (
                <li key={r.id}>
                  <RecipeCard
                    recipe={r}
                    challenge={r.challenge}
                    badge={{ label: badgeLabel(r.badge), tone: BADGE_TONE[r.badge.kind] }}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="Nada combina com esse filtro agora"
              text={
                kitchen.recipes.length
                  ? "Tente outra refeição ou outro atalho, ou atualize sua despensa."
                  : "As receitas estão em revisão e aparecem aqui assim que forem publicadas."
              }
            >
              {shortcut ? (
                <ButtonLink href={href(meal, null)} variant="outline">
                  Tirar o atalho
                </ButtonLink>
              ) : (
                <ButtonLink href="/despensa" variant="outline">
                  Abrir a despensa
                </ButtonLink>
              )}
            </EmptyState>
          )}
        </section>

        <aside className="grid gap-4 self-start md:auto-cols-fr md:grid-flow-col xl:col-start-2 xl:block xl:space-y-4">
          {goals.kcal != null || goals.protein != null ? (
            <section className="relative space-y-3 rounded-card bg-surface p-5 cartoon hover:bg-surface-2">
              <h2 className="flex items-center justify-between font-display text-lg font-extrabold">
                <Link href="/metas" className="after:absolute after:inset-0">
                  Seu dia
                </Link>
                <ChevronRight className="h-5 w-5" aria-hidden />
              </h2>
              {goals.kcal != null ? <Meter label="Calorias" unit="kcal" value={eaten.kcal} goal={goals.kcal} /> : null}
              {goals.protein != null ? (
                <Meter label="Proteína" unit="g" value={eaten.protein} goal={goals.protein} />
              ) : null}
            </section>
          ) : null}
          <nav aria-label="Atalhos" className="rounded-card bg-surface p-5 cartoon">
            <h2 className="mb-3 font-display text-lg font-extrabold">Atalhos</h2>
            <ul className="grid grid-cols-2 gap-2">
              {SHORTCUTS.map((s) => {
                const on = s.code === shortcut;
                return (
                  <li key={s.code} className="first:col-span-2">
                    <Link
                      href={href(meal, on ? null : s.code)}
                      aria-current={on ? "page" : undefined}
                      className={chipClasses(on, "relative w-full px-2 text-center text-sm")}
                    >
                      {on ? <Check className="h-4 w-4" aria-hidden /> : null}
                      {s.label}
                      <LinkPending />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-2 text-center text-sm lg:hidden">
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
