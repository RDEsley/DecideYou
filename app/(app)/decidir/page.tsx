import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { SwipeDeck } from "@/components/kitchen/swipe-deck";
import { requireUser } from "@/lib/auth/session";
import { badgeLabel } from "@/lib/engine/faltas";
import { kitchenFor, SHORTCUTS, suggest } from "@/lib/kitchen/suggest";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { labelOf, MEALS } from "@/lib/preferences/options";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Decidir" };

const DECK_SIZE = 12;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

export default function DecidePage({ searchParams }: PageProps<"/decidir">) {
  return (
    <Suspense fallback={<Skeleton className="mx-auto h-[30rem] max-w-sm" />}>
      <Deck searchParams={searchParams} />
    </Suspense>
  );
}

async function Deck({ searchParams }: { searchParams: PageProps<"/decidir">["searchParams"] }) {
  const user = await requireUser();
  const prefs = await getPreferences(user.id);
  if (!prefs.onboardingDone) redirect("/boas-vindas");
  const params = await searchParams;
  const now = new Date();
  const asked = one(params.refeicao);
  const meal = MEALS.find((m) => m.code === asked)?.code ?? nextMeal(prefs.meals, clockIn("America/Sao_Paulo", now));
  const shortcut = SHORTCUTS.find((s) => s.code === one(params.atalho)) ?? null;

  const kitchen = await kitchenFor(user.id, now);
  const { three, ranked } = suggest(kitchen, meal, shortcut?.code ?? null);
  // As três variadas abrem a pilha; depois vem o resto por pontuação.
  const deck = [...three, ...ranked.filter((r) => !three.includes(r))].slice(0, DECK_SIZE);

  return (
    <div className="space-y-6">
      <header className="text-center">
        <h1 className="font-display text-3xl font-extrabold">
          {meal ? `O que vai ser no ${labelOf(MEALS, meal).toLowerCase()}?` : "O que vai ser?"}
        </h1>
        {shortcut ? (
          <p className="mt-1 font-bold">
            {shortcut.label} ·{" "}
            <Link href={meal ? `/decidir?refeicao=${meal}` : "/decidir"} className="underline underline-offset-4">
              tirar filtro
            </Link>
          </p>
        ) : null}
      </header>
      <SwipeDeck
        key={`${meal}:${shortcut?.code}`}
        cards={deck.map((r) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          subtitle: r.subtitle,
          imageUrl: r.imageUrl,
          imageAlt: r.imageAlt,
          tier: r.tier,
          difficulty: r.difficulty,
          totalMinutes: r.totalMinutes,
          cuisine: r.cuisine,
          badge: r.badge,
          label: badgeLabel(r.badge),
          challenge: r.challenge,
          favorite: kitchen.favorites.has(r.id),
        }))}
      />
    </div>
  );
}
