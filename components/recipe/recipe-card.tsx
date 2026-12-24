import { CheckCircle2, Repeat2, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import type { RecipeCard as Card } from "@/lib/catalog/queries";
import { Badge, DIET_LABEL, Difficulty, Duration, RecipeImage, TIER_LABEL } from "./recipe-meta";

/**
 * Cartão de receita. No celular, foto ao lado do texto (cabem mais na tela); a partir de 640 px, foto em cima.
 * Cada linha tem altura reservada: cartões vizinhos ficam iguais, com ou sem selo, título curto ou longo.
 *
 * badge: selo da despensa ("Você tem tudo"…); challenge: um degrau acima do nível.
 */
export function RecipeCard({
  recipe,
  badge,
  challenge,
  priority,
}: {
  recipe: Card;
  badge?: { label: string; tone: "ok" | "swap" | "missing" };
  challenge?: boolean;
  priority?: boolean;
}) {
  const diet = recipe.dietTags.filter((t) => t === "vegetarian" || t === "vegan").at(-1);
  const notes = [diet && DIET_LABEL[diet], !recipe.tested && "Não testada"].filter(Boolean).join(" · ");
  return (
    <article className="relative grid h-full grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-card bg-surface cartoon has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand sm:flex sm:flex-col">
      <div className="relative border-r-2 border-line sm:border-r-0 sm:border-b-2">
        <RecipeImage
          src={recipe.imageUrl}
          alt={recipe.imageAlt}
          title={recipe.title}
          priority={priority}
          className="h-full min-h-32 sm:aspect-[4/3] sm:h-auto"
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 8rem"
        />
        <span className="absolute top-3 left-3 hidden sm:block">
          <Badge tone={challenge || recipe.tier === "classic" ? "accent" : "neutral"}>
            {challenge ? "Desafio" : TIER_LABEL[recipe.tier]}
          </Badge>
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
        <h3 className="font-display text-lg leading-tight font-extrabold sm:min-h-[2.5em] sm:text-xl">
          <Link
            href={`/receita/${recipe.slug}`}
            className="line-clamp-2 after:absolute after:inset-0 focus-visible:outline-none"
          >
            {recipe.title}
          </Link>
        </h3>
        <p className="line-clamp-1 min-h-5 text-sm text-muted">{recipe.subtitle}</p>
        {badge ? <PantryBadge {...badge} /> : null}
        <p className="line-clamp-1 min-h-4 text-xs font-bold text-muted">{notes}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1.5 text-sm font-semibold whitespace-nowrap sm:border-t-2 sm:border-line/40 sm:pt-3">
          <Duration minutes={recipe.totalMinutes} />
          <Difficulty level={recipe.difficulty} />
        </div>
      </div>
    </article>
  );
}

export const BADGE_TONE = { all: "ok", swaps: "swap", missing: "missing" } as const;

/** O que a despensa diz do prato: tudo em casa, com troca ou faltando. */
export function PantryBadge({ label, tone }: { label: string; tone: "ok" | "swap" | "missing" }) {
  const Icon = tone === "ok" ? CheckCircle2 : tone === "swap" ? Repeat2 : ShoppingBasket;
  return (
    <p className="flex items-center gap-1.5 text-sm font-bold">
      <Icon className={tone === "ok" ? "h-4 w-4 shrink-0 text-success" : "h-4 w-4 shrink-0 text-brand"} aria-hidden />
      <span className="truncate">{label}</span>
    </p>
  );
}
