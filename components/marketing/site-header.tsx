import { getSessionCookie } from "better-auth/cookies";
import { headers } from "next/headers";
import Link from "next/link";
import { AppHeader } from "@/components/app-header";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/preferences/theme-toggle";
import { ButtonLink } from "@/components/ui/button";

/**
 * Quem tem cookie de sessão continua com a navegação do app; visitante vê Entrar/Criar conta.
 * Checagem otimista (só o cookie, sem banco): as páginas públicas não dependem de env nem de banco.
 */
const hasSession = async () => Boolean(getSessionCookie(await headers()));

export async function SiteHeader() {
  return (await hasSession()) ? <AppHeader /> : <GuestHeader />;
}

/** Espaço para a barra de abas do celular não cobrir o rodapé. */
export async function AppNavSpacer() {
  return (await hasSession()) ? <div className="h-16 sm:hidden" /> : null;
}

export function GuestHeader() {
  return (
    <header className="border-b-2 border-line bg-bg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3">
        <Link href="/" aria-label="DecideYou, página inicial" className="rounded-xl">
          <span className="hidden sm:block">
            <Logo markClassName="h-9 w-9" />
          </span>
          <span className="sm:hidden">
            <Logo variant="mark" markClassName="h-9 w-9" />
          </span>
        </Link>
        <nav aria-label="Principal" className="flex items-center sm:gap-1">
          <ButtonLink href="/receitas" variant="ghost" size="sm" className="max-[359px]:px-1! max-sm:px-2.5">
            Receitas
          </ButtonLink>
          {/* Sem prefetch: o código do login disputaria a rede e o processador com a página que está abrindo. */}
          <ButtonLink
            prefetch={false}
            href="/entrar"
            variant="ghost"
            size="sm"
            className="max-[359px]:px-1! max-sm:px-2.5"
          >
            Entrar
          </ButtonLink>
          <ThemeToggle />
          <ButtonLink prefetch={false} href="/cadastrar" size="sm" className="max-[359px]:px-2! max-sm:px-3">
            Criar conta
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
