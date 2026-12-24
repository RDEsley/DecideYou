import { ArrowLeft, Eye, FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RecipeBody } from "@/components/recipe/recipe-body";
import {
  Badge,
  DIET_LABEL,
  Difficulty,
  formatMinutes,
  MEAL_LABEL,
  RecipeImage,
  TIER_LABEL,
} from "@/components/recipe/recipe-meta";
import { getCurrentUser } from "@/lib/auth/session";
import { getRecipe } from "@/lib/catalog/queries";
import { STATUS_LABEL } from "@/lib/engine/catalogo";
import { Pwa } from "@/components/pwa/pwa";
import { isFavorite } from "@/lib/kitchen/history";
import { swapPlanFor } from "@/lib/kitchen/swaps";
import { getDensity } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

const SLUG = /^[a-z0-9-]{1,80}$/;

export async function generateMetadata({ params }: PageProps<"/receita/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const recipe = SLUG.test(slug) ? await getRecipe(slug) : null;
  if (!recipe || recipe.status !== "published") return { title: "Receita" };
  return { title: recipe.title, description: recipe.whyGood ?? recipe.subtitle ?? undefined };
}

export default function RecipePage({ params }: PageProps<"/receita/[slug]">) {
  return (
    <main className="mx-auto max-w-6xl space-y-4 px-4 pt-4 pb-8">
      <Link href="/receitas" className="inline-flex min-h-11 items-center gap-2 font-display font-bold hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Receitas
      </Link>
      <Suspense fallback={<Skeleton className="h-[70vh]" />}>
        <Recipe params={params} />
      </Suspense>
    </main>
  );
}

async function Recipe({ params }: { params: PageProps<"/receita/[slug]">["params"] }) {
  const user = await getCurrentUser(); // headers() antes do banco
  const { slug } = await params;
  if (!SLUG.test(slug)) notFound();
  const recipe = await getRecipe(slug);
  if (!recipe) notFound();
  const isPreview = recipe.status !== "published";
  // Fora de "publicada", só admin vê (pré-visualização da curadoria).
  if (isPreview && user?.role !== "admin") notFound();
  const [density, favorite, swapPlan] = await Promise.all([
    user ? getDensity(user.id) : null,
    user ? isFavorite(user.id, recipe.id) : false,
    swapPlanFor(
      user?.id ?? null,
      recipe.groups.flatMap((g) => g.items),
      new Date(),
    ),
  ]);
  const diets = recipe.dietTagsComputed.filter((d) => DIET_LABEL[d]);

  return (
    <article className="space-y-6">
      {isPreview ? (
        <p className="flex items-center gap-2 rounded-2xl border-2 border-line bg-accent px-4 py-3 font-display font-bold text-accent-ink">
          <Eye className="h-5 w-5" aria-hidden /> Pré-visualização ({STATUS_LABEL[recipe.status]}): só admins veem esta
          página.
        </p>
      ) : null}
      {!isPreview && !recipe.testedAt ? (
        <p className="flex items-start gap-2 rounded-2xl border-2 border-line bg-surface-2 px-4 py-3">
          <FlaskConical className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <span>
            <strong className="font-display">Ainda não testada na nossa cozinha.</strong> Use os sinais de ponto mais do
            que o relógio e prove antes de ajustar o sal.
          </span>
        </p>
      ) : null}

      <header className="cartoon grid overflow-hidden rounded-card bg-surface md:grid-cols-2">
        <RecipeImage
          src={recipe.imageUrl}
          alt={recipe.imageAlt}
          title={recipe.title}
          priority
          className="aspect-[4/3] border-b-2 border-line md:aspect-auto md:min-h-80 md:border-r-2 md:border-b-0"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <div className="flex flex-col gap-4 p-6">
          <div className="flex flex-wrap gap-1.5">
            <Badge tone={recipe.tier === "classic" ? "accent" : "neutral"}>{TIER_LABEL[recipe.tier]}</Badge>
            {recipe.mealTypes.map((m) => (
              <Badge key={m}>{MEAL_LABEL[m] ?? m}</Badge>
            ))}
          </div>
          <div>
            <h1 className="font-display text-4xl leading-tight font-extrabold">{recipe.title}</h1>
            {recipe.subtitle ? <p className="mt-1 text-lg text-muted">{recipe.subtitle}</p> : null}
            {recipe.originNote ? <p className="mt-1 text-sm font-bold text-muted">{recipe.originNote}</p> : null}
          </div>
          {recipe.whyGood ? (
            <p className="rounded-2xl border-2 border-line bg-surface-2 p-4">
              <strong className="font-display">Por que é boa: </strong>
              {recipe.whyGood}
            </p>
          ) : null}
          <dl className="mt-auto grid grid-cols-2 gap-3 text-sm lg:grid-cols-4">
            <Fact label="Tempo ativo" value={formatMinutes(recipe.activeMinutes)} />
            <Fact label="Tempo total" value={formatMinutes(recipe.totalMinutes)} />
            <Fact label="Rende" value={`${recipe.baseServings} ${recipe.baseServings > 1 ? "porções" : "porção"}`} />
            <div>
              <dt className="text-muted">Dificuldade</dt>
              <dd className="font-display font-bold">
                <Difficulty level={recipe.difficulty} />
              </dd>
            </div>
          </dl>
          {diets.length || recipe.allergensComputed.length ? (
            <p className="text-sm">
              {diets.length ? <span className="font-bold">{diets.map((d) => DIET_LABEL[d]).join(" · ")}</span> : null}
              {recipe.allergensComputed.length ? (
                <span className="block text-muted">
                  Contém: {recipe.allergensComputed.map((a) => ALLERGEN_TEXT[a] ?? a).join(", ")}.
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
      </header>

      <Pwa userId={user?.id ?? null} savePaths={[`/receita/${slug}`, `/cozinhar/${slug}`]} />
      <RecipeBody
        recipeId={recipe.id}
        title={recipe.title}
        slug={slug}
        favorite={favorite}
        baseServings={recipe.baseServings}
        groups={recipe.groups}
        utensils={recipe.utensils}
        seasonings={recipe.seasonings}
        variations={recipe.variations}
        steps={recipe.steps}
        platingTip={recipe.platingTip}
        pairings={recipe.pairings}
        leftoversNote={recipe.leftoversNote}
        storageNote={recipe.storageNote}
        safetyNote={recipe.safetyNote}
        nutrition={recipe.nutrition}
        initialDensity={density}
        loggedIn={Boolean(user)}
        canPlan={Boolean(user) && !isPreview}
        mealTypes={recipe.mealTypes}
        swapPlan={swapPlan}
      />
    </article>
  );
}

const ALLERGEN_TEXT: Record<string, string> = {
  milk: "leite",
  egg: "ovo",
  wheat_gluten: "trigo/glúten",
  peanut: "amendoim",
  tree_nuts: "castanhas",
  soy: "soja",
  fish: "peixe",
  shellfish: "crustáceos",
  sesame: "gergelim",
};

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="font-display font-bold">{value}</dd>
    </div>
  );
}
