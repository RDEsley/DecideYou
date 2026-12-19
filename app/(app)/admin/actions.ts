"use server";

import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/session";
import { loadRecipe } from "@/lib/catalog/queries";
import { db, schema } from "@/lib/db/client";

type Status = "draft" | "in_review" | "tested" | "published" | "archived";

/** Fluxo de curadoria: só estas transições existem. Publicada → testada só registra o teste, sem tirar do ar. */
const TRANSITIONS: Record<Status, Status[]> = {
  draft: ["in_review"],
  in_review: ["tested", "published", "draft"],
  tested: ["published", "in_review"],
  published: ["tested", "archived"],
  archived: ["in_review"],
};

const input = z.object({
  slug: z.string().regex(/^[a-z0-9-]{1,80}$/),
  to: z.enum(["draft", "in_review", "tested", "published", "archived"]),
});

export type StatusResult = { ok: true } | { ok: false; error: string; blockers?: string[] };

export async function changeRecipeStatus(raw: unknown): Promise<StatusResult> {
  const admin = await requireAdmin();
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Pedido inválido." };
  const { slug, to } = parsed.data;

  const recipe = await loadRecipe(slug);
  if (!recipe) return { ok: false, error: "Receita não encontrada." };
  if (!TRANSITIONS[recipe.status].includes(to))
    return { ok: false, error: `Não dá para ir de “${recipe.status}” para “${to}”.` };

  if (to === "published") {
    // A checagem roda de novo no servidor, com o estado atual.
    if (recipe.blockers.length)
      return { ok: false, error: "Ainda falta coisa para publicar.", blockers: recipe.blockers };
  }

  const now = new Date();
  const status = recipe.status === "published" && to === "tested" ? "published" : to;
  await db().transaction(async (tx) => {
    await tx
      .update(schema.recipe)
      .set({
        status,
        ...(to === "tested" ? { testedAt: now, reviewedBy: admin.id } : {}),
        ...(to === "published" ? { publishedAt: now, version: recipe.version + 1 } : {}),
      })
      .where(eq(schema.recipe.id, recipe.id));
    await tx.insert(schema.auditLog).values({
      actorId: admin.id,
      action: "recipe.status",
      entity: "recipe",
      entityId: recipe.id,
      diff: { from: recipe.status, to },
    });
  });

  updateTag("recipes");
  updateTag(`recipe:${slug}`);
  return { ok: true };
}
