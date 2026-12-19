import { CheckCircle2, Repeat2, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import type { RecipeCard as Card } from "@/lib/catalog/queries";
import { Badge, DIET_LABEL, Difficulty, Duration, RecipeImage, TIER_LABEL } from "./recipe-meta";

/** badge: selo da despensa ("Você tem tudo"…); challenge: um degrau acima do nível. */
export function RecipeCard({
  recipe,
  badge,
  challenge,
}: {
  recipe: Card;
  badge?: { label: string; tone: "ok" | "swap" | "missing" };
  challenge?: boolean;
}) {
  const diets = recipe.dietTags.filter((t) => t === "vegetarian" || t === "vegan").slice(-1);
  return (
    <article className="cartoon group relative flex flex-col overflow-hidden rounded-card bg-surface">
      <RecipeImage
        src={recipe.imageUrl}
        alt={recipe.imageAlt}
        title={recipe.title}
        className="aspect-[4/3] border-b-2 border-ink"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          <Badge tone={recipe.tier === "classic" ? "accent" : "neutral"}>{TIER_LABEL[recipe.tier]}</Badge>
          {challenge ? <Badge tone="accent">Desafio</Badge> : null}
          {recipe.tested ? null : <Badge>Ainda não testada</Badge>}
          {diets.map((d) => (
            <Badge key={d}>{DIET_LABEL[d]}</Badge>
          ))}
        </div>
        <h3 className="font-display text-xl leading-tight font-extrabold">
          <Link href={`/receita/${recipe.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {recipe.title}
          </Link>
        </h3>
        {recipe.subtitle ? <p className="text-sm text-muted">{recipe.subtitle}</p> : null}
        {badge ? <PantryBadge {...badge} /> : null}
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm font-semibold">
          <Duration minutes={recipe.totalMinutes} />
          <Difficulty level={recipe.difficulty} />
        </div>
      </div>
    </article>
  );
}

function PantryBadge({ label, tone }: { label: string; tone: "ok" | "swap" | "missing" }) {
  const Icon = tone === "ok" ? CheckCircle2 : tone === "swap" ? Repeat2 : ShoppingBasket;
  return (
    <p className="inline-flex items-center gap-1.5 text-sm font-bold">
      <Icon className={tone === "ok" ? "h-4 w-4 text-success" : "h-4 w-4 text-primary"} aria-hidden />
      {label}
    </p>
  );
}
