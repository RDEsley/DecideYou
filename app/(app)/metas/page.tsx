import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { DiaryEditor } from "@/components/planning/diary-editor";
import { ButtonLink } from "@/components/ui/button";
import { Meter } from "@/components/planning/meter";
import { EmptyState } from "@/components/ui/empty-state";
import { IconLink } from "@/components/ui/icon-button";
import { PageHeader } from "@/components/ui/page-header";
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
      <PageHeader title="Diário de metas" />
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
      <EmptyState
        title="Você não usa metas, e tudo bem"
        text="Se quiser acompanhar calorias ou proteína, defina uma meta no perfil. O diário aparece aqui e as sugestões passam a considerar o que falta no dia."
      >
        <ButtonLink href="/perfil" variant="outline">
          Definir no perfil
        </ButtonLink>
      </EmptyState>
    );

  const params = await searchParams;
  const now = new Date();
  const today = dateIn(TIMEZONE, now);
  const date = parseDate(params.dia) ?? today;
  const [entries, catalog] = await Promise.all([getDiary(user.id, date), loadEngineCatalog()]);
  const total = sumDay(entries);

  return (
    <>
      <nav aria-label="Dia" className="flex items-center justify-between gap-2">
        <IconLink href={`/metas?dia=${addDays(date, -1)}`} label="Dia anterior" outline>
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </IconLink>
        <p className="font-display text-lg font-extrabold">{date === today ? "Hoje" : shortDay(date)}</p>
        {date < today ? (
          <IconLink href={`/metas?dia=${addDays(date, 1)}`} label="Próximo dia" outline>
            <ChevronRight className="h-5 w-5" aria-hidden />
          </IconLink>
        ) : (
          <span className="w-11" />
        )}
      </nav>

      <section aria-label="Total do dia" className="space-y-4 rounded-card bg-surface p-5 cartoon">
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
