import { Eye, FlaskConical } from "lucide-react";
import type { Metadata } from "next";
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
import { getRecipe, type RecipeView } from "@/lib/catalog/queries";
import { STATUS_LABEL } from "@/lib/engine/catalogo";
import { ALLERGEN_NAME } from "@/lib/engine/faltas";
import { PersonalProvider } from "@/components/recipe/personal";
import { PersonalLoader } from "@/components/recipe/personal-loader";
import { swapPlanFor } from "@/lib/kitchen/swaps";
import { recipeJsonLd } from "@/lib/catalog/json-ld";
import { RECIPE_SLUG, recipeParams } from "@/lib/catalog/static-params";
import { RecipeBackLink } from "@/components/recipe/recipe-origin";
import { BRAND } from "@/lib/brand";
import { Skeleton } from "@/components/ui/skeleton";

export const generateStaticParams = recipeParams;

export async function generateMetadata({ params }: PageProps<"/receita/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const recipe = RECIPE_SLUG.test(slug) ? await getRecipe(slug) : null;
  if (!recipe || recipe.status !== "published") return { title: "Receita" };
  const description = recipe.whyGood ?? recipe.subtitle ?? undefined;
  const image = recipe.imageUrl ?? "/brand/og-image.png";
  return {
    title: recipe.title,
    description,
    alternates: { canonical: `/receita/${slug}` },
    // O link compartilhado mostra o prato, não a marca. openGraph da página substitui o do layout inteiro.
    openGraph: {
      type: "article",
      locale: "pt_BR",
      siteName: BRAND.name,
      title: recipe.title,
      description,
      url: `/receita/${slug}`,
      images: [{ url: image, alt: recipe.imageAlt ?? recipe.title }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Sem <Suspense> em volta: com ele, o HTML pronto sairia escondido atrás do esqueleto até um script rodar. */
export default async function RecipePage({ params }: PageProps<"/receita/[slug]">) {
  const { slug } = await params;
  const recipe = RECIPE_SLUG.test(slug) ? await getRecipe(slug) : null;
  if (!recipe) notFound();
  return (
    <main className="mx-auto max-w-6xl space-y-4 px-4 pt-4 pb-8">
      <RecipeBackLink />
      {recipe.status === "published" ? (
        <RecipeArticle recipe={recipe} />
      ) : (
        <Suspense fallback={<Skeleton className="h-[70vh]" />}>
          <Draft recipe={recipe} />
        </Suspense>
      )}
    </main>
  );
}

/** Fora de "publicada", só admin vê (pré-visualização da curadoria). */
async function Draft({ recipe }: { recipe: NonNullable<RecipeView> }) {
  const user = await getCurrentUser();
  if (user?.role !== "admin") notFound();
  return <RecipeArticle recipe={recipe} />;
}

/** Igual para todos, para sair pronta da CDN. O que é da pessoa entra pelo PersonalLoader. */
async function RecipeArticle({ recipe }: { recipe: NonNullable<RecipeView> }) {
  const isPreview = recipe.status !== "published";
  const swapPlan = await swapPlanFor(
    null,
    recipe.groups.flatMap((g) => g.items),
  );
  const diets = recipe.dietTagsComputed.filter((d) => DIET_LABEL[d]);

  return (
    <article className="space-y-6">
      {isPreview ? null : (
        <script
          type="application/ld+json"
          // "<" escapado: um texto da receita nunca fecha a tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd(recipe)).replace(/</g, "\\u003c") }}
        />
      )}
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

      <header className="grid overflow-hidden rounded-card bg-surface cartoon md:grid-cols-2">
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
                  Contém: {recipe.allergensComputed.map((a) => ALLERGEN_NAME[a] ?? a).join(", ")}.
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
      </header>

      <PersonalProvider>
        <RecipeBody
          recipeId={recipe.id}
          title={recipe.title}
          slug={recipe.slug}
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
          published={!isPreview}
          mealTypes={recipe.mealTypes}
          swapPlan={swapPlan}
        />
        <Suspense fallback={null}>
          <PersonalLoader recipe={recipe} />
        </Suspense>
      </PersonalProvider>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="font-display font-bold">{value}</dd>
    </div>
  );
}
