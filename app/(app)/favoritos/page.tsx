import { Star } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { ButtonLink } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/session";
import { listFavorites, listHistory } from "@/lib/kitchen/history";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Favoritos e histórico" };

const day = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" });

export default function FavoritesPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl font-extrabold">Favoritos e histórico</h1>
      <Suspense fallback={<Skeleton />}>
        <Lists />
      </Suspense>
    </div>
  );
}

async function Lists() {
  const user = await requireUser();
  const [favorites, history] = await Promise.all([listFavorites(user.id), listHistory(user.id)]);

  return (
    <>
      <section aria-labelledby="favoritas" className="space-y-4">
        <h2 id="favoritas" className="font-display text-2xl font-extrabold">
          Favoritas
        </h2>
        {favorites.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {favorites.map((r) => (
              <li key={r.slug}>
                <RecipeCard recipe={r} />
              </li>
            ))}
          </ul>
        ) : (
          <Empty text="Toque no coração de uma receita para guardar aqui." href="/decidir" action="Ver sugestões" />
        )}
      </section>

      <section aria-labelledby="historico" className="space-y-4">
        <h2 id="historico" className="font-display text-2xl font-extrabold">
          O que você já cozinhou
        </h2>
        {history.length ? (
          <ol className="space-y-3">
            {history.map((h) => (
              <li
                key={h.id}
                className="cartoon flex flex-wrap items-center justify-between gap-4 rounded-card bg-surface p-4"
              >
                <div className="min-w-0 space-y-1">
                  <p className="font-display text-xl font-extrabold">{h.title}</p>
                  <p className="text-sm text-muted">
                    {day.format(h.cookedAt)} · {h.servings} {h.servings > 1 ? "porções" : "porção"}
                    {h.wouldRepeat === true ? " · faria de novo" : ""}
                    {h.wouldRepeat === false ? " · não faria de novo" : ""}
                  </p>
                  {h.rating ? (
                    <p className="flex items-center gap-1 text-sm font-bold">
                      <Star className="h-4 w-4 fill-accent" aria-hidden /> {h.rating} de 5
                    </p>
                  ) : null}
                  {h.substitutions.length ? (
                    <p className="text-sm">Trocas: {h.substitutions.map((s) => `${s.from} → ${s.to}`).join(", ")}</p>
                  ) : null}
                  {h.notes ? <p className="text-sm break-words">“{h.notes}”</p> : null}
                </div>
                {h.status === "published" ? (
                  <ButtonLink href={`/receita/${h.slug}`} variant="outline" size="sm">
                    Fazer de novo
                  </ButtonLink>
                ) : null}
              </li>
            ))}
          </ol>
        ) : (
          <Empty
            text="Termine uma receita no modo cozinha e ela aparece aqui."
            href="/hoje"
            action="Escolher um prato"
          />
        )}
      </section>
    </>
  );
}

function Empty({ text, href, action }: { text: string; href: string; action: string }) {
  return (
    <div className="cartoon space-y-4 rounded-card bg-surface p-6 text-center">
      <p className="text-lg text-muted">{text}</p>
      <ButtonLink href={href} variant="outline">
        {action}
      </ButtonLink>
    </div>
  );
}
