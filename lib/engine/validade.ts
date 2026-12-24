import { addDays } from "./datas";

/** "Usar logo" vale do dia de hoje até três dias à frente. */
const SOON_DAYS = 3;

export type Expiry = "expired" | "soon" | null;

/** Situação da validade no dia da pessoa (datas "AAAA-MM-DD"). */
export function expiryOf(expiresOn: string | null, today: string): Expiry {
  if (!expiresOn) return null;
  if (expiresOn < today) return "expired";
  return expiresOn <= addDays(today, SOON_DAYS) ? "soon" : null;
}

type Row = { ingredientId: string; hasIt: boolean; expiresOn: string | null };

/** Separa o que vence logo do que já venceu: só o primeiro ganha preferência nas sugestões. */
export function idsByExpiry(rows: readonly Row[], today: string): Record<"soon" | "expired", Set<string>> {
  const out = { soon: new Set<string>(), expired: new Set<string>() };
  for (const r of rows) {
    const kind = r.hasIt && expiryOf(r.expiresOn, today);
    if (kind) out[kind].add(r.ingredientId);
  }
  return out;
}
