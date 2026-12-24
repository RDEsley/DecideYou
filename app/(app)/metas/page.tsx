import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DiaryEditor } from "@/components/planning/diary-editor";
import { ButtonLink } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/session";
import { loadEngineCatalog } from "@/lib/catalog/engine-data";
import { addDays, dateIn, parseDate, shortDay, TIMEZONE } from "@/lib/engine/datas";
import { sumDay } from "@/lib/engine/metas";
import { getDiary } from "@/lib/planning/diary";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Diário de metas" };

export default function GoalsPage({ searchParams }: PageProps<"/metas">) {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="font-display text-3xl font-extrabold">Diário de metas</h1>
      <Suspense fallback={<Skeleton />}>
        <Diary searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Diary({ searchParams }: { searchParams: PageProps<"/metas">["searchParams"] }) {
  const user = await requireUser();
  const prefs = await getPreferences(user.id);
  if (prefs.kcalTarget == null && prefs.proteinTargetG == null)
    return (
      <div className="cartoon space-y-4 rounded-card bg-surface p-8 text-center">
        <p className="font-display text-xl font-extrabold">Você não usa metas, e tudo bem</p>
        <p className="text-muted">
          Se quiser acompanhar calorias ou proteína, defina uma meta no perfil. O diário aparece aqui e as sugestões
          passam a considerar o que falta no dia.
        </p>
        <ButtonLink href="/perfil" variant="outline">
          Definir no perfil
        </ButtonLink>
      </div>
    );

  const params = await searchParams;
  const now = new Date();
  const today = dateIn(TIMEZONE, now);
  const date = parseDate(params.dia) ?? today;
  const [entries, catalog] = await Promise.all([getDiary(user.id, date), loadEngineCatalog()]);
  const total = sumDay(entries);
  const arrow = "grid h-11 w-11 place-items-center rounded-full border-2 border-line bg-surface hover:bg-surface-2";

  return (
    <>
      <nav aria-label="Dia" className="flex items-center justify-between gap-2">
        <Link href={`/metas?dia=${addDays(date, -1)}`} aria-label="Dia anterior" className={arrow}>
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </Link>
        <p className="font-display text-lg font-extrabold">{date === today ? "Hoje" : shortDay(date)}</p>
        {date < today ? (
          <Link href={`/metas?dia=${addDays(date, 1)}`} aria-label="Próximo dia" className={arrow}>
            <ChevronRight className="h-5 w-5" aria-hidden />
          </Link>
        ) : (
          <span className="w-11" />
        )}
      </nav>

      <section aria-label="Total do dia" className="cartoon space-y-4 rounded-card bg-surface p-5">
        {prefs.kcalTarget != null ? (
          <Meter label="Calorias" unit="kcal" value={total.kcal} goal={prefs.kcalTarget} />
        ) : null}
        {prefs.proteinTargetG != null ? (
          <Meter label="Proteína" unit="g" value={total.protein} goal={prefs.proteinTargetG} />
        ) : null}
        <p className="text-sm text-muted">
          Carboidratos: {total.carb} g · Gorduras: {total.fat} g. Valores estimados; não substituem orientação de
          nutricionista ou médico.
        </p>
      </section>

      <DiaryEditor
        key={date}
        date={date}
        defaultMeal={nextMeal(prefs.meals, clockIn(TIMEZONE, now)) ?? "lunch"}
        entries={entries}
        recipes={catalog.recipes
          .map((r) => ({ id: r.id, title: r.title, kcal: r.nutrition.kcal, protein: r.nutrition.protein }))
          .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"))}
      />
    </>
  );
}

function Meter({ label, unit, value, goal }: { label: string; unit: string; value: number; goal: number }) {
  return (
    <div>
      <p className="flex items-baseline justify-between gap-2">
        <span className="font-display text-lg font-extrabold">{label}</span>
        <span>
          <strong>{value}</strong> de {goal} {unit}
        </span>
      </p>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={Math.min(value, goal)}
        aria-valuetext={`${value} de ${goal} ${unit}`}
        className="mt-1 h-4 overflow-hidden rounded-full border-2 border-line bg-bg"
      >
        {/* Passou da meta: a barra fica cheia, sem cor de alarme. É registro, não cobrança. */}
        <div className="h-full bg-accent" style={{ width: `${Math.min(100, (value / goal) * 100)}%` }} />
      </div>
    </div>
  );
}
