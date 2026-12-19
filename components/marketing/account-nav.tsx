import { getSessionCookie } from "better-auth/cookies";
import { headers } from "next/headers";
import { ButtonLink } from "@/components/ui/button";

/**
 * Visitante vê Entrar/Criar conta; quem tem cookie de sessão vê o atalho para o app.
 * Checagem otimista (só o cookie, sem banco): as páginas públicas não dependem de env nem de banco.
 */
export async function AccountNav() {
  if (getSessionCookie(await headers()))
    return (
      <ButtonLink href="/hoje" size="sm">
        Abrir o app
      </ButtonLink>
    );
  return <GuestNav />;
}

export function GuestNav() {
  return (
    <>
      <ButtonLink href="/entrar" variant="ghost" size="sm" className="max-[359px]:px-2">
        Entrar
      </ButtonLink>
      <ButtonLink href="/cadastrar" size="sm">
        Criar conta
      </ButtonLink>
    </>
  );
}
