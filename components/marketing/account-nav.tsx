import { ButtonLink } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth/session";

/** Visitante vê Entrar/Criar conta; quem já entrou vê o atalho para o app. */
export async function AccountNav() {
  const user = await getCurrentUser();
  if (user)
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
      <ButtonLink href="/entrar" variant="ghost" size="sm">
        Entrar
      </ButtonLink>
      <ButtonLink href="/cadastrar" size="sm">
        Criar conta
      </ButtonLink>
    </>
  );
}
