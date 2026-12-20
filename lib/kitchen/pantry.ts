import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { db, schema } from "@/lib/db/client";

const s = schema;

export type PantryRow = { ingredientId: string; hasIt: boolean; alwaysHave: boolean; expiresOn: string | null };

export async function getPantryRows(userId: string): Promise<PantryRow[]> {
  return db()
    .select({
      ingredientId: s.pantryItem.ingredientId,
      hasIt: s.pantryItem.hasIt,
      alwaysHave: s.pantryItem.alwaysHave,
      expiresOn: s.pantryItem.expiresOn,
    })
    .from(s.pantryItem)
    .where(eq(s.pantryItem.userId, userId));
}

/**
 * Função "tem?" da despensa. Básicos da casa contam como "sempre tenho" até a pessoa
 * dizer o contrário (seção 3.6).
 */
export function pantryHas(rows: readonly PantryRow[], basics: ReadonlySet<string>): (id: string) => boolean {
  const byId = new Map(rows.map((r) => [r.ingredientId, r]));
  return (id) => {
    const row = byId.get(id);
    if (!row) return basics.has(id);
    return row.hasIt || row.alwaysHave;
  };
}

/** Itens que vencem em até 3 dias (contando hoje). */
export function expiringSoon(rows: readonly PantryRow[], today: Date): Set<string> {
  const limit = new Date(today);
  limit.setDate(limit.getDate() + 3);
  const iso = limit.toISOString().slice(0, 10);
  return new Set(rows.filter((r) => r.hasIt && r.expiresOn && r.expiresOn <= iso).map((r) => r.ingredientId));
}

export async function upsertPantryItems(userId: string, rows: readonly PantryRow[]): Promise<void> {
  await db()
    .insert(s.pantryItem)
    .values(rows.map((r) => ({ userId, ...r })))
    .onConflictDoUpdate({
      target: [s.pantryItem.userId, s.pantryItem.ingredientId],
      set: {
        hasIt: sql`excluded.has_it`,
        alwaysHave: sql`excluded.always_have`,
        expiresOn: sql`excluded.expires_on`,
      },
    });
}

export async function deletePantryItem(userId: string, ingredientId: string): Promise<void> {
  await db()
    .delete(s.pantryItem)
    .where(and(eq(s.pantryItem.userId, userId), eq(s.pantryItem.ingredientId, ingredientId)));
}
