import { ChevronLeft, ChevronRight, Recycle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { WeekPlan } from "@/components/planning/week-plan";
import { IconLink } from "@/components/ui/icon-button";
import { PageHeader } from "@/components/ui/page-header";
import { RememberList } from "@/components/recipe/recipe-origin";
import { requireUser } from "@/lib/auth/session";
import { addDays, dateIn, dayMonth, parseDate, TIMEZONE, weekDays, weekdayName, weekStart } from "@/lib/engine/datas";
import { kitchenFor } from "@/lib/kitchen/suggest";
import { getWeek, reuseNotes } from "@/lib/planning/plan";
import { MEALS } from "@/lib/preferences/options";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Plano da semana" };

export default function PlanPage({ searchParams }: PageProps<"/plano">) {
  return (
    <div className="space-y-6">
      <RememberList />
      <PageHeader title="Plano da semana" />
      <Suspense fallback={<Skeleton />}>
        <Week searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Week({ searchParams }: { searchParams: PageProps<"/plano">["searchParams"] }) {
  const user = await requireUser();
  const params = await searchParams;
  const now = new Date();
  const today = dateIn(TIMEZONE, now);
  const start = weekStart(parseDate(params.semana) ?? today);
  const [entries, kitchen, prefs] = await Promise.all([
    getWeek(user.id, start),
    kitchenFor(user.id, now),
    getPreferences(user.id),
  ]);
  // Refeições da pessoa, mais as que já têm prato (a sobra cai no almoço mesmo de quem não marcou almoço).
  const used = new Set([...prefs.meals.map((m) => m.code as string), ...entries.map((e) => e.meal)]);
  const reuse = reuseNotes(entries, kitchen);

  return (
    <>
      <nav aria-label="Semana" className="flex items-center justify-between gap-2">
        <IconLink href={`/plano?semana=${addDays(start, -7)}`} label="Semana anterior" outline>
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </IconLink>
        <p className="text-center font-display text-lg leading-tight font-extrabold">
          {dayMonth(start)} a {dayMonth(addDays(start, 6))}
          {start !== weekStart(today) ? (
            <Link href="/plano" className="block text-sm text-brand underline underline-offset-4">
              Voltar para esta semana
            </Link>
          ) : null}
        </p>
        <IconLink href={`/plano?semana=${addDays(start, 7)}`} label="Próxima semana" outline>
          <ChevronRight className="h-5 w-5" aria-hidden />
        </IconLink>
      </nav>

      <WeekPlan
        key={start}
        start={start}
        today={today}
        days={weekDays(start)}
        meals={MEALS.filter((m) => used.has(m.code)).map(({ code, label }) => ({ code, label }))}
        entries={entries}
        recipes={kitchen.recipes
          .map((r) => ({ id: r.id, title: r.title, meals: r.mealTypes }))
          .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"))}
      />

      {reuse.length ? (
        <section className="rounded-card bg-surface p-5 cartoon" aria-labelledby="reuso">
          <h2 id="reuso" className="flex items-center gap-2 font-display text-xl font-extrabold">
            <Recycle className="h-5 w-5 shrink-0 text-success" aria-hidden /> Compra uma vez, usa mais de uma
          </h2>
          <ReuseList items={reuse.slice(0, REUSE_SHOWN)} />
          {reuse.length > REUSE_SHOWN ? (
            <details className="group">
              <summary className="inline-flex min-h-11 cursor-pointer items-center font-bold underline underline-offset-4 group-open:hidden">
                Ver mais {reuse.length - REUSE_SHOWN}
              </summary>
              <ReuseList items={reuse.slice(REUSE_SHOWN)} />
            </details>
          ) : null}
        </section>
      ) : null}
    </>
  );
}

const REUSE_SHOWN = 4;

function ReuseList({ items }: { items: ReturnType<typeof reuseNotes> }) {
  return (
    <ul className="mt-2 space-y-1">
      {items.map((r) => (
        <li key={r.name}>
          <strong>{r.name}:</strong>{" "}
          {new Intl.ListFormat("pt-BR").format(r.uses.map((u) => `${u.title} (${weekdayName(u.date)})`))}
        </li>
      ))}
    </ul>
  );
}
