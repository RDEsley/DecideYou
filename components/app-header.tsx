import Link from "next/link";
import { AppNav } from "@/components/app-nav";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/preferences/theme-toggle";

/** Cabeçalho de quem está na conta: o mesmo no app e nas páginas públicas (receitas). */
export function AppHeader() {
  return (
    <header className="border-b-2 border-line bg-bg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/hoje" aria-label="DecideYou, ir para Hoje" className="rounded-xl">
          <span className="sm:hidden lg:block">
            <Logo markClassName="h-9 w-9" />
          </span>
          <span className="hidden sm:block lg:hidden">
            <Logo variant="mark" markClassName="h-9 w-9" />
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <AppNav />
          <ThemeToggle signedIn />
          <SignOutButton className="max-sm:hidden" />
        </div>
      </div>
    </header>
  );
}
