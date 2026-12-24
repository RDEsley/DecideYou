import { ChevronLeft, ChevronRight, Recycle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { WeekPlan } from "@/components/planning/week-plan";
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
      <h1 className="font-display text-3xl font-extrabold">Plano da semana</h1>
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
  const arrow = "grid h-11 w-11 place-items-center rounded-full border-2 border-line bg-surface hover:bg-surface-2";

  return (
    <>
      <nav aria-label="Semana" className="flex items-center justify-between gap-2">
        <Link href={`/plano?semana=${addDays(start, -7)}`} aria-label="Semana anterior" className={arrow}>
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </Link>
        <p className="font-display text-lg font-extrabold">
          {dayMonth(start)} a {dayMonth(addDays(start, 6))}
        </p>
        <Link href={`/plano?semana=${addDays(start, 7)}`} aria-label="Próxima semana" className={arrow}>
          <ChevronRight className="h-5 w-5" aria-hidden />
        </Link>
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
        <section className="cartoon rounded-card bg-surface p-5" aria-labelledby="reuso">
          <h2 id="reuso" className="flex items-center gap-2 font-display text-xl font-extrabold">
            <Recycle className="h-5 w-5 text-success" aria-hidden /> Compra uma vez, usa mais de uma
          </h2>
          <ul className="mt-2 space-y-1">
            {reuse.map((r) => (
              <li key={r.name}>
                <strong>{r.name}:</strong>{" "}
                {new Intl.ListFormat("pt-BR").format(r.uses.map((u) => `${u.title} (${weekdayName(u.date)})`))}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
