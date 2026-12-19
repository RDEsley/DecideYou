import { headers } from "next/headers";
import { auth } from "@/lib/auth/server";
import { exportUserData } from "@/lib/preferences/repo";

/** Download dos dados pessoais em JSON (LGPD art. 18). Só a própria pessoa. */
export async function GET() {
  const requestHeaders = await headers(); // antes do auth(): marca a rota como dinâmica
  const session = await auth().api.getSession({ headers: requestHeaders });
  if (!session) return Response.json({ error: "Não autenticado" }, { status: 401 });

  const data = await exportUserData(session.user.id);
  const date = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="decideyou-meus-dados-${date}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
