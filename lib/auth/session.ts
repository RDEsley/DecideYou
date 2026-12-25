import "server-only";
import { io } from "next/cache";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { isGuestEmail } from "./guest";
import { auth } from "./server";

export type CurrentUser = { id: string; name: string; email: string; role: "user" | "admin"; isGuest: boolean };

/** Camada de acesso: única forma de obter o usuário da sessão no servidor. Layout e página dividem a mesma leitura. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // headers() primeiro: marca o trecho como dinâmico antes de tocar no banco.
  const requestHeaders = await headers();
  await io(); // a sessão lê o relógio: nunca entra no prefetch nem no shell estático
  const session = await auth().api.getSession({ headers: requestHeaders });
  if (!session) return null;
  const { id, name, email } = session.user;
  const role = (session.user as { role?: string }).role === "admin" ? "admin" : "user";
  return { id, name, email, role, isGuest: isGuestEmail(email) };
});

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  // O aviso também diz ao proxy para não mandar de volta: o cookie existe, mas já não vale.
  if (!user) redirect("/entrar?sessao=expirada");
  return user;
}

/** Área de curadoria: quem não é admin recebe 404 (não revela que a rota existe). */
export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireUser();
  if (user.role !== "admin") notFound();
  return user;
}
