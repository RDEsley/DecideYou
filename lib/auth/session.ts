import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./server";

export type CurrentUser = { id: string; name: string; email: string; role: "user" | "admin" };

/** Camada de acesso: única forma de obter o usuário da sessão no servidor. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  // headers() primeiro: marca o trecho como dinâmico antes de tocar no banco.
  const requestHeaders = await headers();
  const session = await auth().api.getSession({ headers: requestHeaders });
  if (!session) return null;
  const { id, name, email } = session.user;
  const role = (session.user as { role?: string }).role === "admin" ? "admin" : "user";
  return { id, name, email, role };
}

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  return user;
}
