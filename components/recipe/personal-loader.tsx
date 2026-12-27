import { unstable_rethrow } from "next/navigation";
import { Pwa } from "@/components/pwa/pwa";
import { getCurrentUser } from "@/lib/auth/session";
import type { RecipeView } from "@/lib/catalog/queries";
import { TIMEZONE } from "@/lib/engine/datas";
import { isFavorite } from "@/lib/kitchen/history";
import { swapPlanFor } from "@/lib/kitchen/swaps";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { MEALS } from "@/lib/preferences/options";
import { getDensity, getPreferences } from "@/lib/preferences/repo";
import { PersonalData, type Personal } from "./personal";

type Recipe = NonNullable<RecipeView>;

/** Lê a sessão e o que é da pessoa. Sempre dentro de <Suspense>: é a única parte da página que espera o servidor. */
export async function PersonalLoader({ recipe }: { recipe: Recipe }) {
  let data: Personal;
  try {
    data = await load(recipe);
  } catch (e) {
    unstable_rethrow(e);
    console.error("Não consegui ler os dados da pessoa na receita:", e);
    return <PersonalData data="failed" />;
  }
  return (
    <>
      <Pwa userId={data.userId} savePaths={[`/receita/${recipe.slug}`, `/cozinhar/${recipe.slug}`]} />
      <PersonalData data={data} />
    </>
  );
}

async function load(recipe: Recipe): Promise<Personal> {
  const user = await getCurrentUser(); // headers() antes do banco
  if (!user) return { userId: null, density: null, favorite: false, swapPlan: null, diaryMeal: null };
  const [density, favorite, swapPlan, prefs] = await Promise.all([
    getDensity(user.id),
    isFavorite(user.id, recipe.id),
    swapPlanFor(
      user.id,
      recipe.groups.flatMap((g) => g.items),
    ),
    getPreferences(user.id),
  ]);
  const usesGoals = recipe.status === "published" && (prefs.kcalTarget != null || prefs.proteinTargetG != null);
  const meals = MEALS.filter((m) => recipe.mealTypes.includes(m.code)).map((m) => m.code);
  const upcoming = nextMeal(prefs.meals, clockIn(TIMEZONE, new Date()));
  const diaryMeal = usesGoals ? (meals.find((m) => m === upcoming) ?? meals[0] ?? null) : null;
  return { userId: user.id, density, favorite, swapPlan, diaryMeal };
}
