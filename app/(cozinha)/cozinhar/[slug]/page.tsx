import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CookMode } from "@/components/cook/cook-mode";
import { PersonalProvider } from "@/components/recipe/personal";
import { PersonalLoader } from "@/components/recipe/personal-loader";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentUser } from "@/lib/auth/session";
import { loadEngineCatalog } from "@/lib/catalog/engine-data";
import { getRecipe, type RecipeView } from "@/lib/catalog/queries";
import { RECIPE_SLUG, recipeParams } from "@/lib/catalog/static-params";
import { swapPlanFor } from "@/lib/kitchen/swaps";

export const metadata: Metadata = { title: "Modo cozinha", robots: { index: false } };

export const generateStaticParams = recipeParams;

/** Sem <Suspense> em volta: com ele, o HTML pronto sairia escondido atrás do esqueleto até um script rodar. */
export default async function CookPage({ params }: PageProps<"/cozinhar/[slug]">) {
  const { slug } = await params;
  const recipe = RECIPE_SLUG.test(slug) ? await getRecipe(slug) : null;
  if (!recipe) notFound();
  return (
    <div className="flex min-h-dvh flex-col">
      {recipe.status === "published" ? (
        <Screen recipe={recipe} />
      ) : (
        <Suspense fallback={<Skeleton className="flex-1" />}>
          <Draft recipe={recipe} />
        </Suspense>
      )}
    </div>
  );
}

/** Admin também cozinha receita em revisão: é assim que ela é testada antes de publicar. */
async function Draft({ recipe }: { recipe: NonNullable<RecipeView> }) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") notFound();
  return <Screen recipe={recipe} />;
}

/** Igual para todos, para sair pronta da CDN. O que é da pessoa entra pelo PersonalLoader. */
async function Screen({ recipe }: { recipe: NonNullable<RecipeView> }) {
  const items = recipe.groups.flatMap((g) => g.items);
  const [swapPlan, catalog] = await Promise.all([swapPlanFor(null, items), loadEngineCatalog()]);
  const basics = new Set(catalog.ingredients.filter((i) => i.isHouseholdBasic).map((i) => i.id));
  return (
    <PersonalProvider>
      <CookMode
        recipe={{
          id: recipe.id,
          slug: recipe.slug,
          title: recipe.title,
          baseServings: recipe.baseServings,
          items,
          steps: recipe.steps,
          platingTip: recipe.platingTip,
        }}
        swapPlan={swapPlan}
        basicIds={items.map((i) => i.ingredientId).filter((id) => basics.has(id))}
      />
      <Suspense fallback={null}>
        <PersonalLoader recipe={recipe} />
      </Suspense>
    </PersonalProvider>
  );
}
