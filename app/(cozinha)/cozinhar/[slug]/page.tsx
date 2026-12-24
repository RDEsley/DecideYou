import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CookMode } from "@/components/cook/cook-mode";
import { Pwa } from "@/components/pwa/pwa";
import { getCurrentUser } from "@/lib/auth/session";
import { loadEngineCatalog } from "@/lib/catalog/engine-data";
import { getRecipe } from "@/lib/catalog/queries";
import { swapPlanFor } from "@/lib/kitchen/swaps";
import { TIMEZONE } from "@/lib/engine/datas";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { MEALS } from "@/lib/preferences/options";
import { getDensity, getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Modo cozinha", robots: { index: false } };

const SLUG = /^[a-z0-9-]{1,80}$/;

export default function CookPage({ params }: PageProps<"/cozinhar/[slug]">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Suspense fallback={<Skeleton className="flex-1" />}>
        <Cook params={params} />
      </Suspense>
    </div>
  );
}

async function Cook({ params }: { params: PageProps<"/cozinhar/[slug]">["params"] }) {
  const user = await getCurrentUser(); // headers() antes do banco
  const { slug } = await params;
  const recipe = SLUG.test(slug) ? await getRecipe(slug) : null;
  if (!recipe) notFound();
  // Admin também cozinha receita em revisão: é assim que ela é testada antes de publicar.
  if (recipe.status !== "published" && user?.role !== "admin") notFound();

  const items = recipe.groups.flatMap((g) => g.items);
  const [density, swapPlan, catalog] = await Promise.all([
    user ? getDensity(user.id) : null,
    swapPlanFor(user?.id ?? null, items, new Date()),
    loadEngineCatalog(),
  ]);
  const prefs = user && recipe.status === "published" ? await getPreferences(user.id) : null;
  const usesGoals = prefs?.kcalTarget != null || prefs?.proteinTargetG != null;
  const meals = MEALS.filter((m) => recipe.mealTypes.includes(m.code)).map((m) => m.code);
  const upcoming = prefs && nextMeal(prefs.meals, clockIn(TIMEZONE, new Date()));
  const diaryMeal = usesGoals ? (meals.find((m) => m === upcoming) ?? meals[0] ?? null) : null;
  const basics = new Set(catalog.ingredients.filter((i) => i.isHouseholdBasic).map((i) => i.id));

  return (
    <>
      <Pwa userId={user?.id ?? null} savePaths={[`/receita/${slug}`, `/cozinhar/${slug}`]} />
      <CookMode
        recipe={{
          id: recipe.id,
          slug,
          title: recipe.title,
          baseServings: recipe.baseServings,
          items,
          steps: recipe.steps.map((s) => ({
            id: s.id,
            textShort: s.textShort,
            textBeginner: s.textBeginner,
            sensoryCue: s.sensoryCue,
            timerSeconds: s.timerSeconds,
            warning: s.warning,
            technique: s.technique && { title: s.technique.title, body: s.technique.body },
            lineIds: s.lineIds,
          })),
          platingTip: recipe.platingTip,
        }}
        swapPlan={swapPlan}
        density={density}
        userId={user?.id ?? null}
        diaryMeal={diaryMeal}
        basicIds={items.map((i) => i.ingredientId).filter((id) => basics.has(id))}
      />
    </>
  );
}
