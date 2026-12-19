import { getSessionCookie } from "better-auth/cookies";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { setChecked } from "@/lib/planning/shopping";
import { checkSchema } from "@/lib/validators/planning";

/** Marcações da lista, na hora ou pela fila offline (mesmo motivo de /api/cook para não ser Server Action). */
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return NextResponse.json({ error: "Formato inválido." }, { status: 415 });
  const user = getSessionCookie(request) ? await getCurrentUser() : null;
  if (!user) return NextResponse.json({ error: "Entre na sua conta." }, { status: 401 });

  const parsed = checkSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  if (parsed.data.userId !== user.id) return NextResponse.json({ error: "Lista de outra conta." }, { status: 403 });

  const ids = (checked: boolean) =>
    Object.entries(parsed.data.changes)
      .filter(([, v]) => v === checked)
      .map(([id]) => id);
  for (const checked of [true, false]) if (ids(checked).length) await setChecked(user.id, ids(checked), checked);
  return NextResponse.json({ ok: true });
}
