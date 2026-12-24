import { CheckCircle2, CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { StatusButtons } from "@/components/admin/status-buttons";
import { Badge } from "@/components/recipe/recipe-meta";
import { requireAdmin } from "@/lib/auth/session";
import { listAllRecipesForAdmin, loadRecipe } from "@/lib/catalog/queries";
import { STATUS_LABEL } from "@/lib/engine/catalogo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Curadoria de receitas", robots: { index: false } };

export default function AdminRecipesPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-extrabold">Curadoria de receitas</h1>
        <p className="text-muted">
          Só publica com a checagem completa. Enquanto ninguém cozinhou, a receita aparece com o selo “Ainda não
          testada”.
        </p>
      </header>
      <Suspense fallback={<Skeleton />}>
        <RecipeTable />
      </Suspense>
    </div>
  );
}

async function RecipeTable() {
  await requireAdmin();
  const rows = await listAllRecipesForAdmin();
  const details = await Promise.all(rows.map((r) => loadRecipe(r.slug)));
  return (
    <ul className="space-y-4">
      {rows.map((r, i) => {
        const blockers = details[i]?.blockers ?? [];
        return (
          <li key={r.id} className="cartoon space-y-3 rounded-card bg-surface p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  <Link href={`/receita/${r.slug}`} className="underline-offset-4 hover:underline">
                    {r.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted">/{r.slug}</p>
              </div>
              <Badge tone={r.status === "published" ? "accent" : "neutral"}>
                {STATUS_LABEL[r.status]}
                {r.status === "published" && !r.tested ? ", sem teste" : ""}
              </Badge>
            </div>
            {blockers.length ? (
              <div className="text-sm">
                <p className="flex items-center gap-1.5 font-bold text-danger">
                  <CircleAlert className="h-4 w-4" aria-hidden /> Falta para publicar:
                </p>
                <ul className="mt-1 list-disc pl-6">
                  {blockers.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="flex items-center gap-1.5 text-sm font-bold">
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden /> Conteúdo completo pela regra “nada de
                receita boba”.
              </p>
            )}
            <StatusButtons slug={r.slug} status={r.status} tested={r.tested} />
          </li>
        );
      })}
    </ul>
  );
}
