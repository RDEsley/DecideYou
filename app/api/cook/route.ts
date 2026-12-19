import { getSessionCookie } from "better-auth/cookies";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { cookReportSchema } from "@/lib/kitchen/cook-report";
import { canUseRecipe, logCook } from "@/lib/kitchen/history";

/**
 * Rota comum em vez de Server Action: a fila offline pode reenviar dias depois, com outra
 * versão do app no ar, e o endereço de uma action muda a cada deploy.
 */
export async function POST(request: Request) {
  // Só JSON: formulário de outro site não consegue mandar este tipo sem passar pelo CORS.
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return NextResponse.json({ error: "Formato inválido." }, { status: 415 });
  // Sem cookie nem consulta o banco.
  const user = getSessionCookie(request) ? await getCurrentUser() : null;
  if (!user) return NextResponse.json({ error: "Entre na sua conta." }, { status: 401 });

  const parsed = cookReportSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  const report = parsed.data;
  if (report.userId !== user.id) return NextResponse.json({ error: "Registro de outra conta." }, { status: 403 });
  if (!(await canUseRecipe(report.recipeId, user.role === "admin")))
    return NextResponse.json({ error: "Receita não encontrada." }, { status: 404 });

  await logCook(user.id, {
    ...report,
    cookedAt: new Date(Math.min(Date.parse(report.cookedAt), Date.now())).toISOString(),
  });
  return NextResponse.json({ ok: true });
}
